import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const api = process.env.NODE_ENV === 'production' 
  ? '' 
  : 'http://localhost:5000';


function App() {
  return (
    <Router>
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/course/:id" element={<CourseView />} />
            <Route path="/admin" element={<AdminPage />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
</Routes>

    </Router>
  );
}

function Home() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div className="container">
          <Link to="/" className="navbar-brand fw-bold" style={{color: '#10b981', fontSize: '24px'}}>
            NKNS Learning
          </Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-lg-center">
              <li className="nav-item">
                <a className="nav-link" href="#curriculum">Curriculum</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#trainers">Trainers</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#pricing">Pricing</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#faq">FAQ</a>
              </li>
              <li className="nav-item mt-2 mt-lg-0">
                <Link to="/login" className="btn ms-lg-3 w-100" style={{background: '#3b82f6', color: 'white', border: 'none'}}>
                  Signup/Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={{background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'}}>
        <div className="container py-4 py-md-5">
          <div className="row">
            <div className="col-md-8 mb-4 mb-md-0">
              <p className="text-white mb-2">Become a Digital Marketer in 18 Weeks</p>
              <h1 className="display-5 display-md-4 fw-bold text-white mb-4">Digital Marketing Program with Job Assurance</h1>
              
              <div className="row mb-4">
                <div className="col-6 col-md-3 mb-3">
                  <div className="bg-white p-2 p-md-3 rounded text-center">
                    <small className="text-muted d-block">Next Batch</small>
                    <h6 className="h5 mb-0">January</h6>
                  </div>
                </div>
                <div className="col-6 col-md-3 mb-3">
                  <div className="bg-white p-2 p-md-3 rounded text-center">
                    <small className="text-muted d-block">Available Seats</small>
                    <h6 className="h5 mb-0">29/60</h6>
                  </div>
                </div>
                <div className="col-6 col-md-6 mb-3">
                  <div className="bg-white p-2 p-md-3 rounded text-center">
                    <small className="text-muted d-block">Taught by experts from</small>
                    <h6 className="mb-0">Google, Amazon, Flipkart, Zomato</h6>
                  </div>
                </div>
                <div className="col-6 col-md-6">
                  <div className="bg-white p-2 p-md-3 rounded text-center">
                    <small className="text-muted d-block">Designed for</small>
                    <h6 className="mb-0">Freshers &amp; Early Working Professionals</h6>
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-3 text-white mb-3">
                <div>
                  <h3 className="mb-0">4.51 ⭐</h3>
                </div>
                <div className="border-start border-white ps-3 d-none d-md-block">
                  <h5 className="mb-0">1.2 Lacs+ Learners</h5>
                </div>
                <div className="d-md-none">
                  <h5 className="mb-0">1.2 Lacs+ Learners</h5>
                </div>
              </div>

              <Link to="/login" className="btn btn-lg px-4 px-md-5 py-3 mt-3 w-100 w-md-auto" style={{background: '#ff6b35', color: 'white', fontWeight: 'bold', border: 'none'}}>
                Enroll Now - ₹1,60,000
              </Link>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded shadow p-4">
                <h5 className="text-center mb-4" style={{color: '#10b981'}}>Key Highlights</h5>
                <div className="mb-3">
                  <h3 style={{color: '#10b981'}} className="mb-0">1600+</h3>
                  <p className="text-muted mb-0">Students Placed</p>
                </div>
                <div className="mb-3">
                  <h3 style={{color: '#10b981'}} className="mb-0">12 LPA</h3>
                  <p className="text-muted mb-0">Highest CTC</p>
                </div>
                <div className="mb-3">
                  <h3 style={{color: '#10b981'}} className="mb-0">10</h3>
                  <p className="text-muted mb-0">Assured Interviews</p>
                </div>
                <div className="mb-3">
                  <h3 style={{color: '#10b981'}} className="mb-0">1000+</h3>
                  <p className="text-muted mb-0">Hiring Partners</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hiring Partners */}
      <div className="bg-light py-4">
        <div className="container text-center">
          <h6 className="mb-2">The Program has been created in collaboration with Managers from</h6>
          <h3 className="fw-bold" style={{color: '#10b981'}}>1000+ Hiring Partners</h3>
          <p className="text-muted mb-0">Google, Amazon, Flipkart, Swiggy, Microsoft, and more...</p>
        </div>
      </div>

      {/* Program Curriculum */}
      <div className="container py-4 py-md-5" id="curriculum">
        <div className="text-center mb-4 mb-md-5">
          <h2 className="fw-bold">Program Curriculum</h2>
          <p className="text-muted">Our curriculum is designed to make you a finest marketer</p>
        </div>

        <div className="row">
          <div className="col-12 col-md-10 mx-auto">
            {[
              {
                title: 'Module 1: Digital Marketing Fundamentals',
                topics: ['Kickstarting your Journey', 'Business Models & Competitor Research', 'Customer Persona Creation', 'Marketing Funnels', 'Brand Analysis Project']
              },
              {
                title: 'Module 2: Social Media Marketing',
                topics: ['Instagram Marketing Strategy', 'Content Creation & Calendar', 'LinkedIn Marketing', 'YouTube Strategy', 'Campaign Optimization']
              },
              {
                title: 'Module 3: Search Engine Optimization',
                topics: ['SEO Fundamentals', 'Keyword Research', 'On-Page & Technical SEO', 'Off-Page SEO', 'Website Audit', 'SEO Strategy for Brands']
              },
              {
                title: 'Module 4: Performance Marketing',
                topics: ['Google Analytics', 'Google Ads Campaigns', 'Meta Advertising', 'Email Marketing', 'Influencer & Affiliate Marketing']
              }
            ].map((module, idx) => (
              <div key={idx} className="card mb-3 shadow-sm">
                <div className="card-header" style={{background: '#10b981', color: 'white'}}>
                  <h6 className="h5 mb-0">{module.title}</h6>
                </div>
                <div className="card-body">
                  <ul className="list-unstyled mb-0">
                    {module.topics.map((topic, i) => (
                      <li key={i} className="mb-2">✓ {topic}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tools Section */}
      <div className="bg-light py-4 py-md-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Master Industry-Relevant Tools</h2>
          <div className="d-flex flex-wrap justify-content-center gap-3 gap-md-4">
            {['Google Analytics', 'Google Ads', 'Meta Business Suite', 'Canva', 'SEMrush', 'Mailchimp'].map((tool, i) => (
              <div key={i} className="bg-white rounded shadow-sm px-3 px-md-4 py-2 py-md-3">
                <strong style={{fontSize: '14px'}}>{tool}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="container py-4 py-md-5" id="pricing">
        <div className="text-center mb-4 mb-md-5">
          <h2 className="fw-bold">Upcoming Batches</h2>
          <p className="text-muted">We offer both offline and online classes</p>
        </div>

        <div className="row">
          <div className="col-12 col-md-6 mb-4">
            <div className="card h-100 shadow">
              <div className="card-body text-center p-4 p-md-5">
                <h4 className="mb-4">ONLINE BATCH</h4>
                <h4 className="text-decoration-line-through text-muted">₹1,75,000</h4>
                <h2 className="fw-bold mb-3" style={{color: '#10b981'}}>₹1,60,000</h2>
                <p className="text-muted">(All Inclusive)</p>
                <hr />
                <p><strong>Upcoming Batch:</strong> January 2026</p>
                <Link to="/login" className="btn btn-lg w-100 mt-3" style={{background: '#ff6b35', color: 'white', border: 'none'}}>Enroll Now</Link>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 mb-4">
            <div className="card h-100 shadow border-success">
              <div className="card-body text-center p-4 p-md-5">
                <div className="badge bg-success text-white mb-3">RECOMMENDED</div>
                <h4 className="mb-4">OFFLINE CLASSROOM BATCH</h4>
                <h4 className="text-decoration-line-through text-muted">₹1,75,000</h4>
                <h2 className="fw-bold mb-3" style={{color: '#10b981'}}>₹1,60,000</h2>
                <p className="text-muted">(All Inclusive)</p>
                <hr />
                <p><strong>Upcoming Batch:</strong> January 2026</p>
                <Link to="/login" className="btn btn-lg w-100 mt-3" style={{background: '#ff6b35', color: 'white', border: 'none'}}>Enroll Now</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trainers */}
      <div className="bg-light py-4 py-md-5" id="trainers">
        <div className="container">
          <div className="text-center mb-4 mb-md-5">
            <h2 className="fw-bold">Meet Your Trainers</h2>
            <p className="text-muted">You will be mentored by practitioners who are masters of their trade</p>
          </div>

          <div className="row">
            {[
              {name: 'Rajesh Kumar', role: 'Senior Digital Marketer'},
              {name: 'Priya Sharma', role: 'Growth Marketing Lead'},
              {name: 'Amit Verma', role: 'SEO Specialist'},
              {name: 'Neha Singh', role: 'Social Media Expert'}
            ].map((trainer, i) => (
              <div key={i} className="col-6 col-md-3 mb-4">
                <div className="card text-center shadow-sm">
                  <div className="card-body p-3">
                    <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                         style={{width: '60px', height: '60px', fontSize: '28px', background: '#10b981', color: 'white'}}>
                      👤
                    </div>
                    <h6 className="mb-1" style={{fontSize: '14px'}}>{trainer.name}</h6>
                    <small className="text-muted" style={{fontSize: '12px'}}>{trainer.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <div className="container py-4 py-md-5">
        <div className="text-center mb-4 mb-md-5">
          <h2 className="fw-bold">Our Success Stories</h2>
          <p className="text-muted">Students who achieved remarkable career transitions through our program</p>
        </div>

        <div className="row">
          {[
            {name: 'Anil Kumar', from: 'Sales Executive', to: 'Social Media Manager'},
            {name: 'Riya Patel', from: 'Student', to: 'SEO Specialist'},
            {name: 'Vikram Singh', from: 'BCA Graduate', to: 'Digital Marketing Executive'},
            {name: 'Sneha Reddy', from: 'Engineering Student', to: 'Performance Marketer'}
          ].map((story, i) => (
            <div key={i} className="col-6 col-md-3 mb-4">
              <div className="card shadow-sm">
                <div className="card-body text-center p-3">
                  <h6 style={{fontSize: '14px'}}>{story.name}</h6>
                  <small className="text-muted d-block" style={{fontSize: '11px'}}>{story.from}</small>
                  <div className="my-2" style={{color: '#10b981'}}>→</div>
                  <small style={{color: '#10b981', fontSize: '12px'}}><strong>{story.to}</strong></small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certification */}
      <div style={{background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'}} className="py-4 py-md-5">
        <div className="container text-center text-white">
          <h2 className="fw-bold mb-3">Get Industry Recognised Certification</h2>
          <p className="mb-4">Showcase your expertise with our prestigious Certification</p>
          <div className="bg-white text-dark d-inline-block p-3 p-md-4 rounded shadow" style={{maxWidth: '500px', width: '100%'}}>
            <h5 className="mb-2">NKNS Learning Digital Marketing</h5>
            <h6 style={{color: '#10b981'}}>Job Assurance Program</h6>
            <h5 className="text-decoration-line-through text-muted mt-3">₹1,75,000</h5>
            <h3 className="fw-bold" style={{color: '#10b981'}}>₹1,60,000/-</h3>
            <p className="text-muted mb-0" style={{fontSize: '14px'}}>Get this program for as low as 8000/- on No Cost EMI</p>
            <hr />
            <div className="row text-start mt-3">
              <div className="col-6">
                <small className="text-muted">Duration</small>
                <p className="mb-0"><strong>18 weeks</strong></p>
              </div>
              <div className="col-6">
                <small className="text-muted">Cohort Intake</small>
                <p className="mb-0"><strong>30 Seats</strong></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="container py-4 py-md-5" id="faq">
        <div className="text-center mb-4 mb-md-5">
          <h2 className="fw-bold">Still have Doubts?</h2>
          <p className="text-muted">We have answered some of the frequent questions for you!</p>
        </div>

        <div className="row">
          <div className="col-12 col-md-8 mx-auto">
            {[
              {q: 'What are the prerequisites for this course?', a: 'A Laptop is mandatory. This is primarily because all your projects are industry-level and you need proper tools.'},
              {q: 'What is the job assurance guarantee?', a: 'On successful completion, our placements team will ensure that you apply to 10 partnered jobs per week, helping you crack up to 10 assured interviews.'},
              {q: 'What is the course duration?', a: 'This is an 18-week intensive program available in both offline classroom and online batches.'},
              {q: 'What is the course fee?', a: 'The fees is Rs 1,60,000/- inclusive of GST. EMI options available starting from Rs 8,000/month.'}
            ].map((faq, i) => (
              <div key={i} className="card mb-3 shadow-sm">
                <div className="card-header bg-white" style={{cursor: 'pointer'}} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="mb-0" style={{fontSize: '14px', paddingRight: '10px'}}>{faq.q}</h6>
                    <span style={{color: '#10b981', fontSize: '20px', fontWeight: 'bold', flexShrink: 0}}>{openFaq === i ? '−' : '+'}</span>
                  </div>
                </div>
                {openFaq === i && (
                  <div className="card-body">
                    <p className="mb-0" style={{fontSize: '14px'}}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div style={{background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'}} className="py-4 py-md-5">
        <div className="container text-center text-white">
          <h2 className="fw-bold mb-4">Ready to Transform Your Career?</h2>
          <Link to="/login" className="btn btn-lg px-4 px-md-5 py-3 w-100 w-md-auto" style={{background: '#ff6b35', color: 'white', fontWeight: 'bold', border: 'none', maxWidth: '400px'}}>
            Enroll Now - ₹1,60,000
          </Link>
          <p className="mt-3 mb-0"><small>Limited seats available • January 2026 Batch</small></p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-dark text-white py-4">
        <div className="container">
          <div className="row">
            <div className="col-12 col-md-6 mb-3 mb-md-0 text-center text-md-start">
              <h5 style={{color: '#10b981'}}>NKNS Learning</h5>
              <p className="text-muted mb-0">Transforming careers through quality education</p>
            </div>
            <div className="col-12 col-md-6 text-center text-md-end">
              <p className="mb-1">© 2025 NKNS Learning. All rights reserved.</p>
              <p className="text-muted mb-0"><small>Terms & Conditions | Privacy Policy</small></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}






function Login() {
  const [activeTab, setActiveTab] = useState('signup');
  
  const handleGoogleLogin = () => {
    window.location.href = api + '/auth/google';
  };

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'}}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card shadow-lg border-0" style={{borderRadius: '20px', overflow: 'hidden'}}>
              {/* Header */}
              <div className="text-center pt-5 pb-3" style={{background: 'white'}}>
                <h2 className="fw-bold mb-2" style={{color: '#10b981'}}>NKNS Learning</h2>
                <p className="text-muted">Start your learning journey today</p>
              </div>

              {/* Tabs */}
              <div className="d-flex border-bottom">
                <button 
                  className={`btn flex-fill py-3 ${activeTab === 'signup' ? 'border-bottom border-3' : ''}`}
                  style={{
                    borderColor: activeTab === 'signup' ? '#10b981' : 'transparent',
                    background: 'white',
                    color: activeTab === 'signup' ? '#10b981' : '#6b7280',
                    fontWeight: activeTab === 'signup' ? 'bold' : 'normal',
                    borderRadius: 0
                  }}
                  onClick={() => setActiveTab('signup')}
                >
                  Sign Up
                </button>
                <button 
                  className={`btn flex-fill py-3 ${activeTab === 'login' ? 'border-bottom border-3' : ''}`}
                  style={{
                    borderColor: activeTab === 'login' ? '#10b981' : 'transparent',
                    background: 'white',
                    color: activeTab === 'login' ? '#10b981' : '#6b7280',
                    fontWeight: activeTab === 'login' ? 'bold' : 'normal',
                    borderRadius: 0
                  }}
                  onClick={() => setActiveTab('login')}
                >
                  Sign In
                </button>
              </div>

              {/* Content */}
              <div className="card-body p-5">
                {activeTab === 'signup' ? (
                  <div>
                    <h4 className="text-center mb-4">Create Your Account</h4>
                    <p className="text-center text-muted mb-4">Join 1.2 Lacs+ learners and start your digital marketing journey</p>
                    
                    <div className="d-grid gap-3 mb-4">
                      <button 
                        onClick={handleGoogleLogin}
                        className="btn btn-lg d-flex align-items-center justify-content-center gap-2 border"
                        style={{background: 'white', color: '#333'}}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        <span>Continue with Google</span>
                      </button>
                    </div>

                    <div className="text-center">
                      <small className="text-muted">
                        By signing up, you agree to our <a href="#" style={{color: '#10b981'}}>Terms</a> and <a href="#" style={{color: '#10b981'}}>Privacy Policy</a>
                      </small>
                    </div>

                    <div className="mt-4 p-3 rounded" style={{background: '#f0fdf4', border: '1px solid #10b981'}}>
                      <div className="d-flex align-items-start gap-2">
                        <span style={{color: '#10b981', fontSize: '20px'}}>✓</span>
                        <div>
                          <small className="d-block"><strong>Instant Access</strong></small>
                          <small className="text-muted">Get access to all courses immediately after signup</small>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h4 className="text-center mb-4">Welcome Back!</h4>
                    <p className="text-center text-muted mb-4">Sign in to continue your learning journey</p>
                    
                    <div className="d-grid gap-3 mb-4">
                      <button 
                        onClick={handleGoogleLogin}
                        className="btn btn-lg d-flex align-items-center justify-content-center gap-2 border"
                        style={{background: 'white', color: '#333'}}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        <span>Sign in with Google</span>
                      </button>
                    </div>

                    <div className="text-center mb-4">
                      <small className="text-muted">
                        Secure sign in with your Google account
                      </small>
                    </div>

                    <div className="mt-4 p-3 rounded" style={{background: '#f0fdf4', border: '1px solid #10b981'}}>
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <span style={{color: '#10b981'}}>✓</span>
                        <small><strong>Resume where you left off</strong></small>
                      </div>
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <span style={{color: '#10b981'}}>✓</span>
                        <small><strong>Track your progress</strong></small>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <span style={{color: '#10b981'}}>✓</span>
                        <small><strong>Access certificates</strong></small>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="card-footer bg-light text-center py-3 border-0">
                {activeTab === 'signup' ? (
                  <small className="text-muted">
                    Already have an account? <button className="btn btn-link p-0" style={{color: '#10b981', textDecoration: 'none'}} onClick={() => setActiveTab('login')}>Sign In</button>
                  </small>
                ) : (
                  <small className="text-muted">
                    Don't have an account? <button className="btn btn-link p-0" style={{color: '#10b981', textDecoration: 'none'}} onClick={() => setActiveTab('signup')}>Sign Up</button>
                  </small>
                )}
              </div>
            </div>

            {/* Back to Home */}
            <div className="text-center mt-4">
              <Link to="/" className="text-white text-decoration-none">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


function Courses() {
  const [courses, setCourses] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(api + '/auth/me', {withCredentials: true})
      .then(r => {
        setUser(r.data);
        // Redirect admin to dashboard
        if(r.data.role === 'admin') {
          navigate('/admin/dashboard');
        }
      })
      .catch(() => window.location.href = '/login');
    
    axios.get(api + '/courses')
      .then(r => setCourses(r.data));
  }, [navigate]);

  if(!user) return <div className="container mt-5 text-center">Loading...</div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>My Courses</h2>
          <p className="text-muted">Welcome, {user.name}</p>
        </div>
        <div>
          <a href={api + '/auth/logout'} className="btn btn-outline-danger">Logout</a>
        </div>
      </div>
      
      <div className="row">
        {courses.length === 0 ? (
          <div className="col-12 text-center py-5">
            <h4 className="text-muted">No courses available yet</h4>
            <p className="text-muted">Check back soon for new courses!</p>
          </div>
        ) : (
          courses.map(c => (
            <div key={c._id} className="col-md-4 mb-3">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{c.name}</h5>
                  <p className="card-text">{c.desc}</p>
                  <Link to={'/course/' + c._id} className="btn btn-primary">View Course</Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


function CourseView() {
  const {id} = useParams();
  const [course, setCourse] = useState(null);
  const [vid, setVid] = useState(0);
  const [docs, setDocs] = useState([]);
  const [showDoc, setShowDoc] = useState(null);
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    axios.get(api + '/courses/' + id).then(r => setCourse(r.data));
    axios.get(api + '/docs/' + id).then(r => setDocs(r.data));
  }, [id]);

  const getYoutubeId = (url) => {
    if (!url) return '';
    const patterns = [
      /(?:youtube\.com\/watch[?]v=|youtu\.be\/|youtube\.com\/embed\/)([^&?/]+)/,
      /^([a-zA-Z0-9_-]{11})$/
    ];
    for (let pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return '';
  };

  const handleSummarize = async (docId) => {
    setLoading(true);
    setSummary('');
    try {
      let r = await axios.post(api + '/docs/' + docId + '/summarize');
      setSummary(r.data.summary);
    } catch(err) {
      setSummary('Error generating summary.');
    }
    setLoading(false);
  };

  const handleSelectContent = (type, index, doc) => {
    if(type === 'video') {
      setVid(index);
      setShowDoc(null);
    } else {
      setShowDoc(doc);
    }
    setSummary('');
    setShowSidebar(false); // Close sidebar on mobile after selection
  };

  if(!course) return <div className="container mt-5">Loading...</div>;

  return (
    <div>
      {/* Mobile Header */}
      <div className="d-md-none bg-white border-bottom sticky-top">
        <div className="d-flex justify-content-between align-items-center p-3">
          <Link to="/courses" className="btn btn-sm btn-outline-secondary">
            ← Back
          </Link>
          <h6 className="mb-0">{course.name}</h6>
          <button 
            className="btn btn-sm btn-primary"
            onClick={() => setShowSidebar(!showSidebar)}
          >
            {showSidebar ? 'Hide' : 'Menu'}
          </button>
        </div>
      </div>

      <div className="container-fluid">
        <div className="row">
          {/* Sidebar - Desktop always visible, Mobile toggle */}
          <div className={`col-md-3 bg-light p-3 ${showSidebar ? '' : 'd-none d-md-block'}`} 
               style={{maxHeight: '100vh', overflowY: 'auto', position: 'sticky', top: 0}}>
            <Link to="/courses" className="btn btn-sm btn-outline-secondary mb-3 d-none d-md-block">
              ← Back to Courses
            </Link>
            <h5 className="d-none d-md-block">{course.name}</h5>
            <hr />
            <h6>Lessons</h6>
            {course.videos && course.videos.map((v, i) => (
              <div 
                key={i} 
                className={`card mb-2 ${vid === i && !showDoc ? 'border-primary bg-light' : ''}`}
                onClick={() => handleSelectContent('video', i, null)} 
                style={{cursor: 'pointer'}}
              >
                <div className="card-body p-2">
                  <small><strong>{i + 1}.</strong> {v.title}</small><br />
                  <small className="text-muted">{v.time}</small>
                </div>
              </div>
            ))}
            
            {docs.length > 0 && (
              <>
                <h6 className="mt-3">Documents</h6>
                {docs.map(d => (
                  <div 
                    key={d._id} 
                    className={`card mb-2 ${showDoc && showDoc._id === d._id ? 'border-primary bg-light' : ''}`}
                    onClick={() => handleSelectContent('doc', null, d)} 
                    style={{cursor: 'pointer'}}
                  >
                    <div className="card-body p-2">
                      <small>{d.title}</small>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
          
          {/* Main Content */}
          <div className="col-md-9 p-3 p-md-4">
            {showDoc ? (
              <div>
                <h4 className="mb-3">{showDoc.title}</h4>
                <hr />
                {showDoc.fileUrl ? (
                  <div className="mb-3">
                    {showDoc.fileType && showDoc.fileType.includes('pdf') ? (
                      <div className="ratio ratio-4x3 ratio-md-16x9">
                        <iframe 
                          src={api + showDoc.fileUrl} 
                          title={showDoc.title}
                          className="border rounded"
                        ></iframe>
                      </div>
                    ) : (
                      <a href={api + showDoc.fileUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                        Download Document
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="bg-light p-3 p-md-4 rounded">
                    <p style={{whiteSpace: 'pre-wrap'}}>{showDoc.text}</p>
                  </div>
                )}
                
                <button 
                  className="btn btn-info mt-3 w-100 w-md-auto" 
                  onClick={() => handleSummarize(showDoc._id)}
                  disabled={loading}
                >
                  {loading ? 'Generating...' : 'Summarize with AI'}
                </button>
                
                {summary && (
                  <div className="alert alert-success mt-3">
                    <h6>AI Summary:</h6>
                    <p className="mb-0">{summary}</p>
                  </div>
                )}
              </div>
            ) : course.videos && course.videos[vid] ? (
              <div>
                <h4 className="mb-3">{course.videos[vid].title}</h4>
                <hr />
                <div className="ratio ratio-16x9 mb-3">
                  <iframe 
                    src={'https://www.youtube.com/embed/' + getYoutubeId(course.videos[vid].url)}
                    allowFullScreen
                    title={course.videos[vid].title}
                    className="rounded"
                  ></iframe>
                </div>
                <div className="mt-3">
                  <p><strong>Duration:</strong> {course.videos[vid].time}</p>
                </div>
              </div>
            ) : (
              <div className="text-center mt-5 py-5">
                <h4 className="text-muted">Select a lesson or document</h4>
                <button 
                  className="btn btn-primary mt-3 d-md-none"
                  onClick={() => setShowSidebar(true)}
                >
                  Open Menu
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


function AdminPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('courses');
  const [courses, setCourses] = useState([]);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseForm, setCourseForm] = useState({name: '', desc: '', instructor: '', videos: []});
  const [docForm, setDocForm] = useState({cid: '', title: '', text: ''});
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    axios.get(api + '/auth/me', {withCredentials: true})
      .then(r => {
        if(r.data.role !== 'admin') {
          navigate('/courses');
        } else {
          setUser(r.data);
        }
      })
      .catch(() => navigate('/login'));
    
    loadCourses();
  }, [navigate]);

  const loadCourses = () => {
    axios.get(api + '/courses').then(r => setCourses(r.data));
  };

  const handleAddVideo = () => {
    setCourseForm({...courseForm, videos: [...courseForm.videos, {title: '', url: '', time: ''}]});
  };

  const handleVideoChange = (i, field, val) => {
    let vids = [...courseForm.videos];
    vids[i][field] = val;
    setCourseForm({...courseForm, videos: vids});
  };

  const handleSaveCourse = async (e) => {
    e.preventDefault();
    try {
      if(editingCourse) {
        await axios.put(api + '/courses/' + editingCourse, courseForm, {withCredentials: true});
        setMsg('Course updated!');
      } else {
        await axios.post(api + '/courses', courseForm, {withCredentials: true});
        setMsg('Course created!');
      }
      setCourseForm({name: '', desc: '', instructor: '', videos: []});
      setEditingCourse(null);
      loadCourses();
    } catch(err) {
      setMsg('Error: ' + err.response?.data?.error || err.message);
    }
  };

  const handleEditCourse = (c) => {
    setEditingCourse(c._id);
    setCourseForm({name: c.name, desc: c.desc, instructor: c.instructor || '', videos: c.videos || []});
  };

  const handleDeleteCourse = async (id) => {
    if(!window.confirm('Delete this course?')) return;
    await axios.delete(api + '/courses/' + id, {withCredentials: true});
    loadCourses();
    setMsg('Course deleted!');
  };

  const handleUploadDoc = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('cid', docForm.cid);
    fd.append('title', docForm.title);
    fd.append('text', docForm.text);
    if(file) fd.append('file', file);

    try {
      await axios.post(api + '/docs', fd, {
        withCredentials: true,
        headers: {'Content-Type': 'multipart/form-data'}
      });
      setMsg('Document uploaded!');
      setDocForm({cid: '', title: '', text: ''});
      setFile(null);
    } catch(err) {
      setMsg('Error: ' + err.response?.data?.error || err.message);
    }
  };

  if(!user) return <div>Loading...</div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Admin Panel</h2>
        <Link to="/courses" className="btn btn-secondary">Back to Courses</Link>
      </div>

      {msg && <div className="alert alert-info">{msg}</div>}

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button className={`nav-link ${tab === 'courses' ? 'active' : ''}`} onClick={() => setTab('courses')}>
            Manage Courses
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${tab === 'docs' ? 'active' : ''}`} onClick={() => setTab('docs')}>
            Upload Documents
          </button>
        </li>
      </ul>

      {tab === 'courses' && (
        <div className="row">
          <div className="col-md-6">
            <h4>{editingCourse ? 'Edit Course' : 'Add New Course'}</h4>
            <form onSubmit={handleSaveCourse}>
              <div className="mb-3">
                <label className="form-label">Course Name</label>
                <input type="text" className="form-control" value={courseForm.name} onChange={e => setCourseForm({...courseForm, name: e.target.value})} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea className="form-control" rows="3" value={courseForm.desc} onChange={e => setCourseForm({...courseForm, desc: e.target.value})} required></textarea>
              </div>
              <div className="mb-3">
                <label className="form-label">Instructor</label>
                <input type="text" className="form-control" value={courseForm.instructor} onChange={e => setCourseForm({...courseForm, instructor: e.target.value})} />
              </div>
              <h5>Videos</h5>
              {courseForm.videos.map((v, i) => (
                <div key={i} className="border p-2 mb-2">
                  <input type="text" className="form-control mb-1" placeholder="Video Title" value={v.title} onChange={e => handleVideoChange(i, 'title', e.target.value)} required />
                  <input type="text" className="form-control mb-1" placeholder="YouTube URL" value={v.url} onChange={e => handleVideoChange(i, 'url', e.target.value)} required />
                  <input type="text" className="form-control" placeholder="Duration" value={v.time} onChange={e => handleVideoChange(i, 'time', e.target.value)} />
                </div>
              ))}
              <button type="button" className="btn btn-sm btn-secondary mb-3" onClick={handleAddVideo}>+ Add Video</button>
              <div>
                <button type="submit" className="btn btn-primary me-2">{editingCourse ? 'Update' : 'Create'} Course</button>
                {editingCourse && <button type="button" className="btn btn-secondary" onClick={() => {setEditingCourse(null); setCourseForm({name: '', desc: '', instructor: '', videos: []});}}>Cancel</button>}
              </div>
            </form>
          </div>
          <div className="col-md-6">
            <h4>Existing Courses</h4>
            {courses.map(c => (
              <div key={c._id} className="card mb-2">
                <div className="card-body">
                  <h5>{c.name}</h5>
                  <p className="mb-2">{c.desc}</p>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => handleEditCourse(c)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDeleteCourse(c._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'docs' && (
        <div className="row">
          <div className="col-md-8">
            <form onSubmit={handleUploadDoc}>
              <div className="mb-3">
                <label className="form-label">Select Course</label>
                <select className="form-control" value={docForm.cid} onChange={e => setDocForm({...docForm, cid: e.target.value})} required>
                  <option value="">-- Choose --</option>
                  {courses.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Document Title</label>
                <input type="text" className="form-control" value={docForm.title} onChange={e => setDocForm({...docForm, title: e.target.value})} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Upload PDF (optional)</label>
                <input type="file" className="form-control" accept=".pdf" onChange={e => setFile(e.target.files[0])} />
                <small className="text-muted">If no file, provide text content below</small>
              </div>
              <div className="mb-3">
                <label className="form-label">Text Content (optional if PDF uploaded)</label>
                <textarea className="form-control" rows="10" value={docForm.text} onChange={e => setDocForm({...docForm, text: e.target.value})} placeholder="Paste content here if not uploading PDF..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Upload Document</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({courses: 0, docs: 0});
  const [courses, setCourses] = useState([]);
  const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    // Check if user is admin
    axios.get(api + '/auth/me', {withCredentials: true})
      .then(r => {
        if(r.data.role !== 'admin') {
          navigate('/courses');
        } else {
          setUser(r.data);
        }
      })
      .catch(() => navigate('/login'));

    // Load courses
    axios.get(api + '/courses').then(r => {
      setCourses(r.data);
      setStats(prev => ({...prev, courses: r.data.length}));
      
      // Count all documents
      let totalDocs = 0;
      Promise.all(
        r.data.map(c => axios.get(api + '/docs/' + c._id))
      ).then(responses => {
        responses.forEach(resp => {
          totalDocs += resp.data.length;
        });
        setStats(prev => ({...prev, docs: totalDocs}));
      });
    });
  }, [navigate]);

  if(!user) return <div className="container mt-5 text-center">Loading...</div>;

  return (
    <div>
      {/* Admin Navbar */}
      <nav className="navbar navbar-dark shadow-sm" style={{background: '#10b981'}}>
        <div className="container-fluid">
          <div className="d-flex align-items-center">
            <button 
              className="btn btn-light btn-sm me-2 d-md-none"
              onClick={() => setShowSidebar(!showSidebar)}
            >
              ☰
            </button>
            <span className="navbar-brand fw-bold mb-0">
              <span style={{fontSize: '18px'}} className="d-none d-sm-inline">NKNS Learning</span>
              <span style={{fontSize: '18px'}} className="d-inline d-sm-none">NKNS</span>
              <span className="badge bg-white text-success ms-2" style={{fontSize: '10px'}}>Admin</span>
            </span>
          </div>
          <div className="d-flex align-items-center">
            <span className="text-white me-2 d-none d-md-inline" style={{fontSize: '14px'}}>Welcome, {user.name}</span>
            <a href={api + '/auth/logout'} className="btn btn-light btn-sm">Logout</a>
          </div>
        </div>
      </nav>

      <div className="container-fluid">
        <div className="row">
          {/* Sidebar - Toggle on Mobile */}
          <div className={`col-md-2 bg-light p-0 ${showSidebar ? 'd-block' : 'd-none d-md-block'}`} 
               style={{minHeight: '90vh', position: showSidebar ? 'fixed' : 'relative', 
                       zIndex: 1000, width: showSidebar ? '250px' : 'auto'}}>
            <div className="p-3">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="text-muted mb-0">MENU</h6>
                <button 
                  className="btn btn-sm btn-close d-md-none"
                  onClick={() => setShowSidebar(false)}
                ></button>
              </div>
              <div className="list-group list-group-flush">
                <button 
                  className="list-group-item list-group-item-action active border-0" 
                  style={{background: '#10b981', color: 'white'}}
                  onClick={() => setShowSidebar(false)}
                >
                  📊 Dashboard
                </button>
                <Link 
                  to="/admin" 
                  className="list-group-item list-group-item-action border-0"
                  onClick={() => setShowSidebar(false)}
                >
                  📚 Manage Courses
                </Link>
                <Link 
                  to="/admin" 
                  className="list-group-item list-group-item-action border-0"
                  onClick={() => setShowSidebar(false)}
                >
                  📄 Upload Documents
                </Link>
              </div>
            </div>
          </div>

          {/* Overlay for mobile sidebar */}
          {showSidebar && (
            <div 
              className="d-md-none"
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0,0,0,0.5)',
                zIndex: 999
              }}
              onClick={() => setShowSidebar(false)}
            ></div>
          )}

          {/* Main Content */}
          <div className="col-md-10 col-12">
            <div className="p-3 p-md-4">
              <div className="d-flex justify-content-between align-items-center mb-3 mb-md-4">
                <h3 className="h4 h-md-2 mb-0">Admin Dashboard</h3>
                <span className="badge bg-success d-md-none">Welcome, {user.name.split(' ')[0]}</span>
              </div>

              {/* Stats Cards */}
              <div className="row mb-3 mb-md-4">
                <div className="col-12 col-sm-6 col-md-4 mb-3">
                  <div className="card shadow-sm border-0" style={{background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'}}>
                    <div className="card-body text-white p-3">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h6 className="mb-1" style={{fontSize: '12px'}}>Total Courses</h6>
                          <h3 className="mb-0">{stats.courses}</h3>
                        </div>
                        <div style={{fontSize: '36px', opacity: 0.5}}>📚</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-12 col-sm-6 col-md-4 mb-3">
                  <div className="card shadow-sm border-0" style={{background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'}}>
                    <div className="card-body text-white p-3">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h6 className="mb-1" style={{fontSize: '12px'}}>Total Documents</h6>
                          <h3 className="mb-0">{stats.docs}</h3>
                        </div>
                        <div style={{fontSize: '36px', opacity: 0.5}}>📄</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-12 col-sm-6 col-md-4 mb-3">
                  <div className="card shadow-sm border-0" style={{background: 'linear-gradient(135deg, #ff6b35 0%, #f44336 100%)'}}>
                    <div className="card-body text-white p-3">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h6 className="mb-1" style={{fontSize: '12px'}}>Active Students</h6>
                          <h3 className="mb-0">1.2K+</h3>
                        </div>
                        <div style={{fontSize: '36px', opacity: 0.5}}>👥</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="row mb-3 mb-md-4">
                <div className="col-12">
                  <div className="card shadow-sm">
                    <div className="card-header bg-white">
                      <h6 className="mb-0">Quick Actions</h6>
                    </div>
                    <div className="card-body p-3">
                      <div className="d-flex gap-2 flex-column flex-sm-row">
                        <Link to="/admin" className="btn btn-success w-100 w-sm-auto">
                          + Add New Course
                        </Link>
                        <Link to="/admin" className="btn btn-primary w-100 w-sm-auto">
                          + Upload Document
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Courses List */}
              <div className="row">
                <div className="col-12 mb-4">
                  <div className="card shadow-sm">
                    <div className="card-header bg-white d-flex justify-content-between align-items-center">
                      <h6 className="mb-0">All Courses</h6>
                      <Link to="/admin" className="btn btn-sm btn-success">Manage</Link>
                    </div>
                    <div className="card-body p-2 p-md-3">
                      {courses.length === 0 ? (
                        <div className="text-center py-4 text-muted">
                          <p>No courses yet</p>
                          <Link to="/admin" className="btn btn-success">Create First Course</Link>
                        </div>
                      ) : (
                        <>
                          {/* Mobile Card View */}
                          <div className="d-md-none">
                            {courses.map(c => (
                              <div key={c._id} className="card mb-2 shadow-sm">
                                <div className="card-body p-3">
                                  <div className="d-flex justify-content-between align-items-start mb-2">
                                    <div style={{flex: 1}}>
                                      <h6 className="mb-1" style={{fontSize: '14px'}}>{c.name}</h6>
                                      <small className="text-muted d-block mb-2" style={{fontSize: '12px'}}>{c.desc}</small>
                                      <div className="d-flex gap-3">
                                        <small className="text-muted">📹 {c.videos?.length || 0} videos</small>
                                        <small className="text-muted">👤 {c.instructor || 'N/A'}</small>
                                      </div>
                                    </div>
                                    <Link to="/admin" className="btn btn-sm btn-outline-primary">Edit</Link>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Desktop Table View */}
                          <div className="d-none d-md-block table-responsive">
                            <table className="table table-hover mb-0">
                              <thead>
                                <tr>
                                  <th>Course Name</th>
                                  <th>Videos</th>
                                  <th>Instructor</th>
                                  <th>Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {courses.map(c => (
                                  <tr key={c._id}>
                                    <td>
                                      <strong>{c.name}</strong>
                                      <br />
                                      <small className="text-muted">{c.desc}</small>
                                    </td>
                                    <td>{c.videos?.length || 0} videos</td>
                                    <td>{c.instructor || 'N/A'}</td>
                                    <td>
                                      <Link to="/admin" className="btn btn-sm btn-outline-primary">Edit</Link>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



export default App;
