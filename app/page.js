export default function Page() {
  const [email, setEmail] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('professional');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const features = [
    { title: 'Lightning Fast', description: 'Optimized performance that scales with your needs', icon: '⚡' },
    { title: 'Secure & Reliable', description: 'Enterprise-grade security with 99.9% uptime', icon: '🔒' },
    { title: 'Easy Integration', description: 'Seamlessly integrate with your existing tools', icon: '🔗' },
    { title: '24/7 Support', description: 'Round-the-clock assistance whenever you need it', icon: '💬' },
    { title: 'Analytics Dashboard', description: 'Real-time insights to drive your decisions', icon: '📊' },
    { title: 'Custom Solutions', description: 'Tailored features to match your requirements', icon: '🎯' }
  ];

  const testimonials = [
    { name: 'Sarah Johnson', role: 'CEO at TechCorp', content: 'Generated App has transformed how we handle our business operations. Absolutely game-changing!', avatar: '👩‍💼' },
    { name: 'Michael Chen', role: 'Product Manager', content: 'The best investment we made this year. The ROI has been incredible.', avatar: '👨‍💼' },
    { name: 'Emily Rodriguez', role: 'Marketing Director', content: 'Intuitive, powerful, and reliable. Everything we needed in one platform.', avatar: '👩‍💻' }
  ];

  const plans = [
    { name: 'Starter', price: '$9', features: ['10 Users', '2GB Storage', 'Email Support', 'Basic Analytics'], color: '#6366f1' },
    { name: 'Professional', price: '$29', features: ['50 Users', '10GB Storage', 'Priority Support', 'Advanced Analytics', 'API Access'], color: '#8b5cf6', popular: true },
    { name: 'Enterprise', price: '$99', features: ['Unlimited Users', 'Unlimited Storage', 'Dedicated Support', 'Custom Features', 'SLA Guarantee'], color: '#ec4899' }
  ];

  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        zIndex: 1000,
        padding: '1rem 2rem',
        boxShadow: '0 2px 20px rgba(0,0,0,0.1)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Generated App
          </div>
          
          <div style={{ display: 'none', '@media (min-width: 768px)': { display: 'flex' }, gap: '2rem', alignItems: 'center' }}>
            {['Features', 'Pricing', 'Testimonials', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  color: '#4b5563',
                  transition: 'color 0.3s',
                  ':hover': { color: '#667eea' }
                }}
              >
                {item}
              </button>
            ))}
            <button style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              padding: '0.5rem 1.5rem',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '1rem',
              transition: 'transform 0.3s, box-shadow 0.3s',
              ':hover': { transform: 'translateY(-2px)', boxShadow: '0 10px 25px rgba(102, 126, 234, 0.4)' }
            }}>
              Get Started
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{
              display: 'block',
              '@media (min-width: 768px)': { display: 'none' },
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer'
            }}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {isMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'white',
            padding: '1rem',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            {['Features', 'Pricing', 'Testimonials', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  color: '#4b5563',
                  padding: '0.5rem',
                  textAlign: 'left',
                  width: '100%'
                }}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '2rem',
        paddingTop: '5rem'
      }}>
        <div style={{ maxWidth: '1200px', textAlign: 'center', color: 'white' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 'bold', marginBottom: '1.5rem', lineHeight: 1.2 }}>
            Transform Your Business with
            <br />
            <span style={{ color: '#fbbf24' }}>Generated App</span>
          </h1>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: 0.95, maxWidth: '600px', margin: '0 auto 2rem' }}>
            The all-in-one solution that empowers your team, streamlines workflows, and drives growth. Experience the future of business management.
          </p>
          
          <form onSubmit={handleEmailSubmit} style={{ display: 'flex', gap: '1rem', maxWidth: '500px', margin: '0 auto 2rem', flexDirection: ['column', 'row'] }}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                flex: 1,
                padding: '1rem 1.5rem',
                borderRadius: '50px',
                border: 'none',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              style={{
                background: '#fbbf24',
                color: '#1f2937',
                border: 'none',
                padding: '1rem 2rem',
                borderRadius: '50px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold',
                transition: 'transform 0.3s, box-shadow 0.3s',
                ':hover': { transform: 'translateY(-2px)', boxShadow: '0 10px 25px rgba(251, 191, 36, 0.4)' }
              }}
            >
              Start Free Trial
            </button>
          </form>

          {isSubmitted && (
            <div style={{
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '1rem 2rem',
              borderRadius: '10px',
              display: 'inline-block',
              animation: 'slideIn 0.5s ease'
            }}>
              ✨ Welcome aboard! Check your email for next steps.
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '5rem 2rem', background: '#f9fafb' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '1rem', color: '#1f2937' }}>
            Powerful Features
          </h2>
          <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '3rem', fontSize: '1.125rem' }}>
            Everything you need to succeed in one platform
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: ['1fr', 'repeat(2, 1fr)', 'repeat(3, 1fr)'], gap: '2rem' }}>
            {features.map((feature, index) => (
              <div
                key={index}
                style={{
                  background: 'white',
                  padding: '2rem',
                  borderRadius: '15px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  ':hover': { transform: 'translateY(-5px)', boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{feature.icon}</div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#1f2937' }}>{feature.title}</h3>
                <p style={{ color: '#6b7280', lineHeight: 1.6 }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={{ padding: '5rem 2rem', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '1rem', color: '#1f2937' }}>
            Simple, Transparent Pricing
          </h2>
          <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '3rem', fontSize: '1.125rem' }}>
            Choose the perfect plan for your business
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: ['1fr', 'repeat(3, 1fr)'], gap: '2rem' }}>
            {plans.map((plan) => (
              <div
                key={plan.name}
                onClick={() => setSelectedPlan(plan.name.toLowerCase())}
                style={{
                  background: selectedPlan === plan.name.toLowerCase() ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'white',
                  padding: '2rem',
                  borderRadius: '15px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  cursor: 'pointer',
                  position: 'relative',
                  ':hover': { transform: 'translateY(-5px)', boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }
                }}
              >
                {plan.popular && (
                  <div style={{
                    position: 'absolute',
                    top: '-10px',
                    right: '20px',
                    background: '#fbbf24',
                    color: '#1f2937',
                    padding: '0.25rem 1rem',
                    borderRadius: '20px',
                    fontSize: '0.875rem',
                    fontWeight: 'bold'
                  }}>
                    MOST POPULAR
                  </div>
                )}
                
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: selectedPlan === plan.name.toLowerCase() ? 'white' : '#1f2937' }}>
                  {plan.name}
                </h3>
                <div style={{ fontSize: '3rem', fontWeight: 'bold', color: selectedPlan === plan.name.toLowerCase() ? 'white' : plan.color }}>
                  {plan.price}
                  <span style={{ fontSize: '1rem', fontWeight: 'normal' }}>/month</span>
                </div>
                
                <ul style={{ listStyle: 'none', padding: 0, margin: '2rem 0' }}>
                  {plan.features.map((feature, idx) => (
                    <li key={idx} style={{ marginBottom: '1rem', color: selectedPlan === plan.name.toLowerCase() ? 'white' : '#6b7280' }}>
                      ✓ {feature}
                    </li>
                  ))}
                </ul>
                
                <button style={{
                  width: '100%',
                  padding: '1rem',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  background: selectedPlan === plan.name.toLowerCase() ? 'white' : plan.color,
                  color: selectedPlan === plan.name.toLowerCase() ? plan.color : 'white',
                  transition: 'transform 0.3s',
                  ':hover': { transform: 'scale(1.05)' }
                }}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" style={{ padding: '5rem 2rem', background: '#f9fafb' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '1rem', color: '#1f2937' }}>
            What Our Customers Say
          </h2>
          <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '3rem', fontSize: '1.125rem' }}>
            Join thousands of satisfied users worldwide
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: ['1fr', 'repeat(3, 1fr)'], gap: '2rem' }}>
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                style={{
                  background: 'white',
                  padding: '2rem',
                  borderRadius: '15px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  transition: 'transform 0.3s',
                  ':hover': { transform: 'translateY(-5px)' }
                }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{testimonial.avatar}</div>
                <p style={{ color: '#4b5563', lineHeight: 1.6, marginBottom: '1.5rem', fontStyle: 'italic' }}>
                  "{testimonial.content}"
                </p>
                <div>
                  <div style={{ fontWeight: 'bold', color: '#1f2937' }}>{testimonial.name}</div>
                  <div style={{ color: '#6b7280', fontSize: '0.875rem' }}>{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: '5rem 2rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', color: 'white' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Get in Touch</h2>
          <p style={{ fontSize: '1.125rem', marginBottom: '3rem', opacity: 0.95 }}>
            Have questions? We'd love to hear from you.
          </p>
          
          <form onSubmit={handleContactSubmit} style={{ background: 'white', padding: '2rem', borderRadius: '15px', textAlign: 'left' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4b5563', fontWeight: '500' }}>
                Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  fontSize: '1rem',
                  outline: 'none',
                  ':focus': { borderColor: '#667eea' }
                }}
              />
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4b5563', fontWeight: '500' }}>
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  fontSize: '1rem',
                  outline: 'none',
                  ':focus': { borderColor: '#667eea' }
                }}
              />
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4b5563', fontWeight: '500' }}>
                Message
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={4}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  fontSize: '1rem',
                  outline: 'none',
                  resize: 'vertical',
                  ':focus': { borderColor: '#667eea' }
                }}
              />
            </div>
            
            <button
              type="submit"
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: '1rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'transform 0.3s, box-shadow 0.3s',
                ':hover': { transform: 'translateY(-2px)', boxShadow: '0 10px 25px rgba(102, 126, 234, 0.4)' }
              }}
            >
              Send Message
            </button>
            
            {isSubmitted && (
              <div style={{
                background: '#10b981',
                color: 'white',
                padding: '1rem',
                borderRadius: '8px',
                marginTop: '1rem',
                textAlign: 'center'
              }}>
                ✅ Message sent successfully! We'll get back to you soon.
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#1f2937', color: 'white', padding: '3rem 2rem 1rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: ['1fr', 'repeat(4, 1fr)'], gap: '2rem', marginBottom: '2rem' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Generated App
            </h3>
            <p style={{ color: '#9ca3af', lineHeight: 1.6 }}>
              Empowering businesses worldwide with innovative solutions.
            </p>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1rem', color: '#f3f4f6' }}>Product</h4>
            <ul style={{ listStyle: 'none', padding: 0, color: '#9ca3af' }}>
              {['Features', 'Pricing', 'Security', 'Roadmap'].map((item) => (
                <li key={item} style={{ marginBottom: '0.5rem', cursor: 'pointer', ':hover': { color: '#667eea' } }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1rem', color: '#f3f4f6' }}>Company</h4>
            <ul style={{ listStyle: 'none', padding: 0, color: '#9ca3af' }}>
              {['About', 'Blog', 'Careers', 'Contact'].map((item) => (
                <li key={item} style={{ marginBottom: '0.5rem', cursor: 'pointer', ':hover': { color: '#667eea' } }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1rem', color: '#f3f4f6' }}>Connect</h4>
            <div style={{ display: 'flex', gap: '1rem', fontSize: '1.5rem' }}>
              {['📧', '💬', '🐦', '💼'].map((icon, index) => (
                <div key={index} style={{ cursor: 'pointer', transition: 'transform 0.3s', ':hover': { transform: 'scale(1.2)' } }}>
                  {icon}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div style={{ textAlign: 'center', paddingTop: '2rem', borderTop: '1px solid #374151', color: '#9ca3af' }}>
          <p>&copy; 2024 Generated App. All rights reserved.</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}