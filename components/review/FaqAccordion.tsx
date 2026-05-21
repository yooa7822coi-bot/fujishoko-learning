'use client'

import { useState } from 'react'
import type { ReviewFaq } from '@/types/review'

export function FaqAccordion({ faqs }: { faqs: ReviewFaq[] }) {
  return (
    <div className="flex flex-col gap-3">
      {faqs.map((faq, i) => (
        <FaqItem key={i} question={faq.question} answer={faq.answer} />
      ))}
    </div>
  )
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-5 py-4 text-left bg-white hover:bg-gray-50 transition-colors"
        aria-expanded={open}
      >
        <div className="flex items-start gap-3 pr-4">
          <span className="shrink-0 text-emerald-600 font-bold text-sm mt-0.5">Q</span>
          <span className="font-medium text-gray-900 text-sm leading-relaxed">{question}</span>
        </div>
        <span
          className={`shrink-0 text-gray-400 text-sm transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          ▼
        </span>
      </button>
      {open && (
        <div className="bg-emerald-50 border-t border-gray-200 px-5 py-4">
          <div className="flex items-start gap-3">
            <span className="shrink-0 text-emerald-600 font-bold text-sm mt-0.5">A</span>
            <p className="text-sm text-gray-700 leading-relaxed">{answer}</p>
          </div>
        </div>
      )}
    </div>
  )
}
