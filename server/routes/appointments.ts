import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import { getSupabaseAdmin, isSupabaseConfigured } from '../supabase.js';
import { appointmentRateLimiter, honeypotCheck } from '../rateLimiter.js';
import { notifyClinicOwnerOfAppointment } from '../notifications.js';

export const appointmentRouter = Router();

const DATA_DIR = path.resolve(process.cwd(), 'data');
const LOCAL_APPOINTMENTS_FILE = path.resolve(DATA_DIR, 'appointments.json');

/**
 * Generate a secure, unique appointment reference.
 * Format: RMH-YYYY-XXXXXX (e.g. RMH-2026-K7M9P2)
 */
function generateAppointmentReference(): string {
  const year = new Date().getFullYear();
  const randomChars = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `RMH-${year}-${randomChars}`;
}

async function saveAppointmentLocally(record: Record<string, any>): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let existing: any[] = [];
  try {
    const raw = await fs.readFile(LOCAL_APPOINTMENTS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    existing = [];
  }
  existing.unshift(record);
  await fs.writeFile(LOCAL_APPOINTMENTS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

/**
 * POST /api/appointments
 * Validates, stores a new appointment enquiry (Supabase PostgreSQL when configured,
 * or local server storage fallback prior to Supabase provisioning),
 * and automatically notifies the clinic owner via Email and WhatsApp.
 */
appointmentRouter.post(
  '/',
  appointmentRateLimiter,
  honeypotCheck,
  async (req: Request, res: Response): Promise<void> => {
    try {
      const {
        patient_name,
        phone,
        email,
        service,
        preferred_date,
        preferred_time,
        clinic_location,
        message,
        source,
        preferred_channel
      } = req.body;

      // 1. Validate Patient Name
      if (!patient_name || typeof patient_name !== 'string') {
        res.status(400).json({
          success: false,
          error: 'Patient name is required.'
        });
        return;
      }
      const trimmedName = patient_name.trim();
      if (trimmedName.length < 2 || trimmedName.length > 100) {
        res.status(400).json({
          success: false,
          error: 'Patient name must be between 2 and 100 characters.'
        });
        return;
      }

      // 2. Validate Phone Number
      if (!phone || typeof phone !== 'string') {
        res.status(400).json({
          success: false,
          error: 'Contact phone number is required.'
        });
        return;
      }
      const digitsOnly = phone.replace(/\D/g, '');
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        res.status(400).json({
          success: false,
          error: 'Please provide a valid 10 to 15 digit telephone number.'
        });
        return;
      }

      // 3. Optional Email Validation
      let trimmedEmail: string | null = null;
      if (email && typeof email === 'string' && email.trim().length > 0) {
        trimmedEmail = email.trim().slice(0, 100);
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
          res.status(400).json({
            success: false,
            error: 'Please provide a valid email address.'
          });
          return;
        }
      }

      // 4. Validate Service
      if (!service || typeof service !== 'string') {
        res.status(400).json({
          success: false,
          error: 'Requested service is required.'
        });
        return;
      }
      const trimmedService = service.trim().slice(0, 100);

      // 5. Validate Preferred Date (Defaults to today if submitted from general contact form)
      let targetDate = preferred_date;
      if (!targetDate || typeof targetDate !== 'string') {
        targetDate = new Date().toISOString().split('T')[0];
      }
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(targetDate)) {
        res.status(400).json({
          success: false,
          error: 'Preferred date must be in YYYY-MM-DD format.'
        });
        return;
      }
      const parsedDate = new Date(targetDate);
      if (isNaN(parsedDate.getTime())) {
        res.status(400).json({
          success: false,
          error: 'Invalid appointment date provided.'
        });
        return;
      }

      // 6. Validate Clinic Location
      const trimmedLocation =
        clinic_location && typeof clinic_location === 'string'
          ? clinic_location.trim().slice(0, 150)
          : 'Main Hospital – Shishu Dangi';

      // 7. Validate Optional Fields
      const trimmedTime =
        preferred_time && typeof preferred_time === 'string'
          ? preferred_time.trim().slice(0, 50)
          : null;

      const trimmedMessage =
        message && typeof message === 'string'
          ? message.trim().slice(0, 1000)
          : null;

      const validSource: 'appointment_modal' | 'contact_form' =
        source === 'contact_form' ? 'contact_form' : 'appointment_modal';

      const validChannel: 'both' | 'whatsapp' | 'email' =
        preferred_channel === 'whatsapp' || preferred_channel === 'email'
          ? preferred_channel
          : 'both';

      const reference = generateAppointmentReference();
      let storedAppointment: any = null;
      let storageBackend: 'supabase' | 'local_server' = 'local_server';

      // 8. Persist Appointment
      if (isSupabaseConfigured()) {
        const supabase = getSupabaseAdmin();
        if (!supabase) {
          res.status(500).json({
            success: false,
            error: 'Internal server error: Could not initialize database client.'
          });
          return;
        }

        const { data, error: dbError } = await supabase
          .from('appointments')
          .insert({
            reference,
            patient_name: trimmedName,
            phone: digitsOnly,
            email: trimmedEmail,
            service: trimmedService,
            preferred_date: targetDate,
            preferred_time: trimmedTime,
            clinic_location: trimmedLocation,
            message: trimmedMessage,
            source: validSource,
            status: 'pending'
          })
          .select(
            'id, reference, patient_name, phone, email, service, preferred_date, preferred_time, clinic_location, status, created_at'
          )
          .single();

        if (dbError || !data) {
          console.error('Database insertion error:', dbError);
          res.status(500).json({
            success: false,
            error: `Failed to save appointment in database: ${dbError?.message || 'Unknown error'}`
          });
          return;
        }

        storedAppointment = data;
        storageBackend = 'supabase';
      } else {
        const createdAt = new Date().toISOString();
        const localRecord = {
          id: crypto.randomUUID(),
          reference,
          patient_name: trimmedName,
          phone: digitsOnly,
          email: trimmedEmail,
          service: trimmedService,
          preferred_date: targetDate,
          preferred_time: trimmedTime,
          clinic_location: trimmedLocation,
          message: trimmedMessage,
          source: validSource,
          status: 'pending',
          created_at: createdAt
        };
        await saveAppointmentLocally(localRecord);
        storedAppointment = localRecord;
        storageBackend = 'local_server';
      }

      // 9. Automatically Notify Clinic Owner via Email &/or WhatsApp
      const notifications = await notifyClinicOwnerOfAppointment(
        {
          reference: storedAppointment.reference,
          patient_name: storedAppointment.patient_name,
          phone: storedAppointment.phone,
          email: storedAppointment.email,
          service: storedAppointment.service,
          preferred_date: storedAppointment.preferred_date,
          preferred_time: storedAppointment.preferred_time,
          clinic_location: storedAppointment.clinic_location,
          message: trimmedMessage,
          source: validSource,
          created_at: storedAppointment.created_at
        },
        validChannel
      );

      // 10. Return Successful Response with authoritative Reference + honest notification states
      res.status(201).json({
        success: true,
        reference: storedAppointment.reference,
        storage: storageBackend,
        preferred_channel: validChannel,
        notifications,
        message: 'Your appointment enquiry has been safely received and stored.',
        appointment: {
          id: storedAppointment.id,
          reference: storedAppointment.reference,
          patient_name: storedAppointment.patient_name,
          phone: storedAppointment.phone,
          email: storedAppointment.email,
          service: storedAppointment.service,
          preferred_date: storedAppointment.preferred_date,
          preferred_time: storedAppointment.preferred_time,
          clinic_location: storedAppointment.clinic_location,
          status: storedAppointment.status,
          created_at: storedAppointment.created_at
        }
      });
    } catch (err: any) {
      console.error('Unexpected appointment submission error:', err);
      res.status(500).json({
        success: false,
        error: 'An unexpected server error occurred while processing your appointment.'
      });
    }
  }
);
