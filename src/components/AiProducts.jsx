import React, { useState } from 'react'

const PLANS = [
  {
    name: 'Lumora Core',
    commitment: '6-Month Term',
    ctaText: 'Request Pricing',
    ctaLink: '#',
  },
  {
    name: 'Lumora AI',
    commitment: '6-Month Term',
    ctaText: 'Request Pricing',
    ctaLink: '#',
  },
  {
    name: 'Lumora AI+',
    commitment: '6-Month Term',
    ctaText: 'Request Pricing',
    ctaLink: '#',
  },
]

const FEATURES = [
  {
    name: 'Lumora CRM',
    val1: '$99/mo',
    val2: '$99/mo',
    val3: '$99/mo',
  },
  {
    name: 'EMR Integration',
    val1: 'tick',
    val2: 'tick',
    val3: 'tick',
  },
  {
    name: 'Live Support',
    val1: 'cross',
    val2: 'tick',
    val3: 'tick',
  },
  {
    name: 'AI Website Chat',
    val1: 'cross',
    val2: 'tick',
    val3: 'tick',
  },
  {
    name: 'AI Text Assistant',
    val1: 'cross',
    val2: 'tick',
    val3: 'tick',
  },
  {
    name: 'AI Review Requests',
    val1: 'cross',
    val2: 'cross',
    val3: 'tick',
  },
  {
    name: 'AI Lost-Lead Follow-Up',
    val1: 'cross',
    val2: 'cross',
    val3: 'tick',
  },
  {
    name: 'Managed Ads',
    val1: 'cross',
    val2: 'Included',
    val3: 'Included',
  },
  {
    name: 'AI Phone Receptionist',
    val1: 'Setup Fee + Usage',
    val2: 'Setup Fee + Usage',
    val3: 'Setup Fee + Usage',
  },
]

export default function AiProducts() {
  const [openAccordions, setOpenAccordions] = useState({ 0: false, 1: false, 2: false })

  const toggleAccordion = (index) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [index]: !prev[index],
    }))
  }

  const renderValue = (val) => {
    if (val === 'tick') {
      return <span className="tick" />
    }
    if (val === 'cross') {
      return <span className="cross" />
    }
    return <span className="body">{val}</span>
  }

  return (
    <section className="products nav-blue patch-ai bg-grid relative" id="offerings">
      <div className="gradBlobs anima fade in">
        <div
          className="gradBlobs__orb gradBlobs__orb--purple"
          style={{
            '--x': '95%',
            '--y': '25%',
            '--size': '45rem',
            '--blur': '8rem',
            background:
              'radial-gradient(closest-side, rgba(177, 90, 248, 0.85) 0%, rgba(177, 90, 248, 0) 100%)',
            opacity: 0.95,
          }}
        />
        <div
          className="gradBlobs__orb gradBlobs__orb--orange"
          style={{
            '--x': '5%',
            '--y': '75%',
            '--size': '50rem',
            '--blur': '8rem',
            background:
              'radial-gradient(closest-side, rgba(255, 98, 43, 0.85) 0%, rgba(255, 98, 43, 0) 100%)',
            opacity: 0.95,
          }}
        />
      </div>
      <div className="products__top" id="sticky-watch">
        <h2 className="h1 h-anim anima in" data-spanner="h-word">
          <span className="h-line">
            <span className="h-word" data-i="1" data-content="The">
              The
            </span>{' '}
            <span className="h-word" data-i="2" data-content="Lumora">
              Lumora
            </span>
          </span>
          <span className="h-line">
            <span className="h-word" data-i="1" data-content="Pricing">
              Pricing
            </span>{' '}
            <span className="h-word" data-i="2" data-content="Plans">
              Plans
            </span>
          </span>
        </h2>
      </div>
      <div className="products__plans">
        <div className="products__leftCol">
          <div className="products__leftBox">
            <div className="products__leftBoxTop">
              <span className="subheading">Choose a Plan</span>
              <div className="products__leftBoxIcon">
                <img src="/images/arrow-down-right.svg" alt="" />
              </div>
            </div>
            <div className="products__leftBoxBottom">
              Pick the plan that fits your clinic
            </div>
          </div>

          <div className="products__featureNamesColumn">
            {FEATURES.map((feat, idx) => (
              <div key={idx} className="products__featureNameRow">
                <span className="body">{feat.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="products__rightArea">
          <div className="products__sticky">
            <div className="products__stickyInner">
              {PLANS.map((plan, i) => (
                <div key={i} className="products__productHeader">
                  <h3>{plan.name}</h3>
                  <p>{plan.commitment}</p>
                  <a href={plan.ctaLink} className="button button--ai">
                    <span className="button__inner">{plan.ctaText}</span>
                    <span className="button__inner">{plan.ctaText}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
          <div className="products__planValuesColumns">
            <div className="products__planValueCol">
              {FEATURES.map((feat, idx) => (
                <div key={idx} className="products__featureValueRow">
                  {renderValue(feat.val1)}
                </div>
              ))}
            </div>
            <div className="products__planValueCol">
              {FEATURES.map((feat, idx) => (
                <div key={idx} className="products__featureValueRow">
                  {renderValue(feat.val2)}
                </div>
              ))}
            </div>
            <div className="products__planValueCol">
              {FEATURES.map((feat, idx) => (
                <div key={idx} className="products__featureValueRow">
                  {renderValue(feat.val3)}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="products__mobile">
          {PLANS.map((plan, planIdx) => {
            const isOpen = !!openAccordions[planIdx]
            const valKey = `val${planIdx + 1}`

            return (
              <div
                key={planIdx}
                className={`products__productAccordion accordion ${isOpen ? 'accordion--expanded' : ''
                  }`}
              >
                <div
                  className="accordion__heading products__productHeader"
                  onClick={() => toggleAccordion(planIdx)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="products__productAccordionIcon" />
                  <h3>{plan.name}</h3>
                  <p>{plan.commitment}</p>
                </div>

                <div
                  className="products__accordionInner accordion__content"
                  style={{
                    maxHeight: isOpen ? '1000px' : '0px',
                    opacity: isOpen ? 1 : 0,
                    overflow: 'hidden',
                    transition:
                      'max-height 0.4s cubic-bezier(0.5, 0, 0.25, 1), opacity 0.3s ease',
                  }}
                >
                  <div className="accordion__inner">
                    {FEATURES.map((feat, featIdx) => {
                      const val = feat[valKey]
                      const isDesc = val !== 'tick' && val !== 'cross'

                      return (
                        <div key={featIdx} className="products__feature">
                          <div>
                            <p className="body">{feat.name}</p>
                          </div>
                          <div className={isDesc ? 'desc' : ''}>
                            {renderValue(val)}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <a href={plan.ctaLink} className="button button--ai">
                  <span className="button__inner">Request</span>
                  <span className="button__inner">Request</span>
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
