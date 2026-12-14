import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FAQItem {
  question: string;
  answer: string;
}

const DEFAULT_FAQS: FAQItem[] = [
  {
    question: 'How do I schedule an appointment with your doctors?',
    answer: 'You can request an appointment using our online booking enquiry form, call our reception directly at 89270 15850 / 90936 76582, or chat on WhatsApp. Consultations are scheduled by prior appointment to ensure dedicated one-on-one attention.'
  },
  {
    question: 'What conditions do your physiotherapists treat?',
    answer: 'Our team evaluates back and neck discomfort, joint stiffness, arthritis-related mobility restrictions, sports injuries, post-fracture recovery, frozen shoulder, sciatica, and neurological rehabilitation support (stroke, Parkinsonism, nerve injuries).'
  },
  {
    question: 'Are home visits available for patients unable to travel?',
    answer: 'Yes. For elderly individuals, post-surgical recovery, or bedridden patients in the Matigara and Siliguri areas, we provide professional home visits scheduled through advance consultation.'
  },
  {
    question: 'Where are your consultation chambers located?',
    answer: 'Our main hospital is located in Shishu Dangi, Post Matigara, Darjeeling (734010). We also operate three consultation chambers: Chamber I at Munni Singh Sadan (Matigara), Chamber II at Chunabhati Khaprail (Matigara), and Chamber III at Sector 37D, Gurgaon (+91 94443 03332).'
  },
  {
    question: 'How can I enquire about Ayurvedic medicines or orthotic equipment?',
    answer: 'You can view our product catalogues on the website and click the WhatsApp enquiry button on any item. For orthotics, spinal braces, or prosthetic fittings, you can also reach our equipment desk directly at 89270-15850 / 91267-34881.'
  }
];

interface FAQAccordionProps {
  items?: FAQItem[];
  title?: string;
  subtitle?: string;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({
  items = DEFAULT_FAQS,
  title = 'Frequently Asked Questions',
  subtitle = 'Quick answers to common questions about our services and appointments'
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {title && (
        <div className="text-center mb-8 space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{title}</h3>
          {subtitle && <p className="text-xs sm:text-sm text-slate-600">{subtitle}</p>}
        </div>
      )}

      <div className="space-y-3">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="bg-white rounded-xl border border-slate-200/90 overflow-hidden shadow-xs transition-colors hover:border-slate-300"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:bg-slate-50"
                aria-expanded={isOpen}
              >
                <span className="text-sm sm:text-base font-semibold text-slate-900">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#075B35]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100/80 animate-in fade-in duration-150">
                  <div className="pt-3">{item.answer}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
