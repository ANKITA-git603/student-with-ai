import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { Check, Sparkles, Loader2, ArrowRight } from 'lucide-react';
import './Services.css';

const ServicesPage = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'annually'
  const [subscribingTo, setSubscribingTo] = useState(null);

  useEffect(() => {
    fetch('/api/services/plans')
      .then(res => res.json())
      .then(data => {
        setPlans(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  const handleSubscribe = (planId) => {
    setSubscribingTo(planId);
    // Simulate checkout process
    setTimeout(() => {
      alert(`Successfully subscribed to ${planId}! Redirecting to dashboard...`);
      setSubscribingTo(null);
    }, 1500);
  };

  return (
    <div style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      
      <main className="services-page">
        <div className="container">
          <div className="pricing-header">
            <h1 className="pricing-title">Simple pricing for a <span className="gradient-text">smarter future.</span></h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
              Whether you are a student leveling up your career, a teacher building your audience, or an institution managing thousands, we have a plan for you.
            </p>

            <div className="billing-toggle">
              <div 
                className={`toggle-option ${billingCycle === 'monthly' ? 'active' : ''}`}
                onClick={() => setBillingCycle('monthly')}
              >
                Monthly
              </div>
              <div 
                className={`toggle-option ${billingCycle === 'annually' ? 'active' : ''}`}
                onClick={() => setBillingCycle('annually')}
              >
                Annually (Save 20%)
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex-center" style={{ height: '300px' }}>
              <Loader2 className="animate-spin gradient-text" size={40} />
            </div>
          ) : (
            <div className="pricing-grid">
              {plans.map(plan => (
                <div key={plan.id} className={`pricing-card ${plan.recommended ? 'recommended' : ''}`}>
                  {plan.recommended && <div className="recommended-badge">Most Popular</div>}
                  
                  <div className="plan-name">{plan.name}</div>
                  <div className="plan-price">
                    <span className="price-currency">$</span>
                    {billingCycle === 'monthly' ? plan.priceMonthly : plan.priceAnnually}
                    <span className="price-period">/mo</span>
                  </div>
                  <div className="plan-desc">{plan.description}</div>
                  
                  <ul className="plan-features">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="feature-item">
                        <Check size={18} className="feature-icon" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button 
                    className={plan.recommended ? "btn-primary" : "btn-secondary"} 
                    style={{ width: '100%', padding: '12px', fontSize: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
                    onClick={() => handleSubscribe(plan.id)}
                    disabled={subscribingTo === plan.id}
                  >
                    {subscribingTo === plan.id ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : plan.id === 'plan_institution' ? (
                      <ArrowRight size={18} />
                    ) : (
                      <Sparkles size={18} />
                    )}
                    {subscribingTo === plan.id ? 'Processing...' : plan.cta}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <FloatingAIAssistant />
    </div>
  );
};

export default ServicesPage;
