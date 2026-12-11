import React, { useState } from 'react'

const FAQ_DATA = [
  {
    num: '01',
    question: "What is Lumora CRM?",
    answer:
      "Lumora CRM is the hub that keeps your clinic organized. It was designed around how clinics actually work, not adapted from generic sales software. Every inquiry, message, and booking lives in one place, with automated emails, landing pages, and workflows built in.",
  },
  {
    num: '02',
    question: "How natural does the AI receptionist sound?",
    answer:
      "Very natural. It learns from a knowledge base built around your clinic, speaks in a warm, conversational tone, and responds without the awkward pauses people expect from older voice bots. Most callers simply feel like they reached a friendly, well-informed front desk. If a question needs a person, it hands the call over smoothly.",
  },
  {
    num: '03',
    question: "What does “integration” mean here?",
    answer:
      "Every Lumora tool leads to one result: a confirmed appointment on your calendar. With supported practice-management systems, Lumora can book and reschedule real appointments directly. Where a direct connection isn’t available yet, it books into your calendar and keeps your team updated. Either way, everything stays in sync.",
  },
  {
    num: '04',
    question: "How does the AI know what to say?",
    answer:
      "Before launch, we work with you to build a detailed knowledge base: your services, pricing guidelines, policies, tone of voice, and the questions patients ask most. From day one, Lumora answers the way your best front-desk team member would. Its main goal is to guide people toward booking a consultation or first visit, and it stays focused on that.",
  },
  {
    num: '05',
    question: "Do I need technical skills to use Lumora?",
    answer:
      "Not at all. We handle the setup, hosting, and connections between your tools behind the scenes. You won’t need a developer or any technical knowledge. Once Lumora is live, you simply see new bookings arrive and check in on conversations whenever you like.",
  },
  {
    num: '06',
    question: "Is ad management really included?",
    answer:
      "Yes. On the Lumora AI and AI+ plans, we manage your Google Ads campaigns, including landing pages, tracking setup, and ad copy. For social ads, we share proven creative ideas and practical guidance each month so you can run them with confidence.",
  },
  {
    num: '07',
    question: "What other AI tools are included?",
    answer:
      "Lumora includes a growing set of AI tools made for clinic owners. They help with everyday work like drafting patient emails, creating ad ideas, and summarizing busy weeks. Each tool is shaped for clinic workflows, so you get useful results without spending time writing complicated prompts.",
  },
  {
    num: '08',
    question: "How does usage-based pricing work for the phone receptionist?",
    answer:
      "You pay a one-time setup fee, then only for the minutes the receptionist actually spends on calls. Busy month? Your cost rises with the extra calls. Quieter month? You pay less. Your cost follows your call volume instead of a fixed monthly rate.",
  },
  {
    num: '09',
    question: "Which leads does AI follow-up focus on?",
    answer:
      "The ones that slip away when your team gets busy: people who asked about treatment but never booked, patients who planned to check their insurance and went quiet, and inquiries that showed real interest and then stopped replying. Lumora reaches out to them automatically and politely, so you don’t have to remember who needs a nudge.",
  },
]

export default function AiFaqs() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faqs nav-blue patch-ai bg-grid relative overflow-visible" id="faqs">
      <div className="gradBlobs anima fade in" style={{ overflow: 'visible' }}>
        {/* Top Left Glow */}
        <div
          className="gradBlobs__orb gradBlobs__orb--purple"
          style={{
            '--x': '5%',
            '--y': '12%',
            '--size': '45rem',
            '--blur': '8rem',
            background:
              'radial-gradient(closest-side, rgba(177, 90, 248, 0.85) 0%, rgba(177, 90, 248, 0) 100%)',
            opacity: 0.9,
          }}
        />
        {/* Top Right Glow */}
        <div
          className="gradBlobs__orb gradBlobs__orb--orange"
          style={{
            '--x': '95%',
            '--y': '12%',
            '--size': '45rem',
            '--blur': '8rem',
            background:
              'radial-gradient(closest-side, rgba(255, 98, 43, 0.85) 0%, rgba(255, 98, 43, 0) 100%)',
            opacity: 0.9,
          }}
        />
        {/* Mid Left Ambient Glow */}
        <div
          className="gradBlobs__orb gradBlobs__orb--purple"
          style={{
            '--x': '0%',
            '--y': '50%',
            '--size': '40rem',
            '--blur': '8rem',
            background:
              'radial-gradient(closest-side, rgba(177, 90, 248, 0.6) 0%, rgba(177, 90, 248, 0) 100%)',
            opacity: 0.8,
          }}
        />
        {/* Gap Transition Orbs to Footer */}
        <div
          className="gradBlobs__orb gradBlobs__orb--orange"
          style={{
            '--x': '25%',
            '--y': '98%',
            '--size': '50rem',
            '--blur': '7rem',
            background:
              'radial-gradient(closest-side, rgba(255, 98, 43, 0.95) 0%, rgba(255, 98, 43, 0.8) 40%, rgba(255, 98, 43, 0) 100%)',
            opacity: 1,
          }}
        />
        <div
          className="gradBlobs__orb gradBlobs__orb--purple"
          style={{
            '--x': '75%',
            '--y': '98%',
            '--size': '55rem',
            '--blur': '7rem',
            background:
              'radial-gradient(closest-side, rgba(177, 90, 248, 0.98) 0%, rgba(177, 90, 248, 0.8) 40%, rgba(177, 90, 248, 0) 100%)',
            opacity: 1,
          }}
        />
      </div>
      <div className="faqs__headingWrap relative z-[2]">
        <h2
          className="h1 h-anim anima in"
          data-spanner="h-word"
          style={{
            filter:
              'drop-shadow(0 0 20px rgba(177, 90, 248, 0.9)) drop-shadow(0 0 38px rgba(255, 137, 81, 0.75))',
          }}
        >
          <span className="h-line">
            <span className="h-word" data-i="1" data-content="FAQs">
              FAQs
            </span>
          </span>
        </h2>
      </div>
      <div className="faqs__inner">
        {FAQ_DATA.map((item, idx) => {
          const isOpen = openIndex === idx

          return (
            <div
              key={idx}
              className={`faq accordion ${isOpen ? 'accordion--expanded' : ''}`}
            >
              <div className="faq__inner">
                <div
                  className="faq__header accordion__heading"
                  onClick={() => toggleFaq(idx)}
                >
                  <div className="faq__numBadge">{item.num}</div>
                  <span>{item.question}</span>
                  <div className="faq__arrow accordion__toggle">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s ease',
                      }}
                    >
                      <path
                        d="M3 6L8 11L13 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>

                <div
                  className="accordion__content"
                  style={{
                    maxHeight: isOpen ? '500px' : '0px',
                    opacity: isOpen ? 1 : 0,
                    overflow: 'hidden',
                    transition:
                      'max-height 0.4s cubic-bezier(0.5, 0, 0.25, 1), opacity 0.3s ease',
                  }}
                >
                  <div className="accordion__inner faq__content">
                    <div className="body">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
