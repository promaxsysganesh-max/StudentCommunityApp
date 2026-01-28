import './landingPage.css'

function App() {
  const scrollToServices = () => {
    const section = document.getElementById('services')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* HERO SECTION */}
      <header className="hero">
        <div className="overlay">
          <h1>Student Community</h1>
          <p>
            One platform for every student need — accommodation, food,
            academics, health, transport & more.
          </p>
          <button onClick={scrollToServices}>
            Explore Services
          </button>
        </div>
      </header>

      {/* ABOUT SECTION */}
      <section className="about">
        <h2>What is Student Facility Aggregator System?</h2>
        <p>
          The Student Facility Aggregator System is a centralized digital marketplace
          designed to serve students across India — urban or rural, college or university.
          It connects students with verified local service providers for daily essentials,
          academics, and emergencies.
        </p>
      </section>

      {/* FEATURES */}
      <section className="features" id="services">
        <h2>Our Services</h2>
        <div className="cards">
          <div className="card hostel"><span>🏠 Hostels & PGs</span></div>
          <div className="card food"><span>🍽️ Mess & Meal Services</span></div>
          <div className="card laundry"><span>🧺 Laundry</span></div>
          <div className="card books"><span>📚 Notes, Books & Projects</span></div>
          <div className="card medical"><span>🏥 Medical & Emergency Help</span></div>
          <div className="card transport"><span>🚌 Transport</span></div>
          <div className="card events"><span>🎉 Events & Activities</span></div>
          <div className="card essentials"><span>🛍️ Daily Essentials</span></div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Built for Every Student in India</h2>
        <p>
          One app. Multiple services. Verified providers.
        </p>
        <button>Join the Community</button>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Promaxsys Software Solutions. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App
