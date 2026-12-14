
"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Phone,
  CalendarDays,
  ShieldCheck,
  Star,
  Clock,
  MapPin,
  Smile,
  Sparkles,
  HeartPulse,
  CheckCircle2,
  MessageCircle,
  Baby,
  Stethoscope,
  Scan,
  Syringe,
  Bone,
  Activity,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
} from "react-icons/fa6";

import { useState, type FormEvent } from "react";


const treatments = [
  { number: "01", title: "General Dentistry", description: "Complete dental checkups, cleaning and preventive oral care.", icon: Stethoscope },
  { number: "02", title: "Teeth Whitening", description: "Professional whitening for a naturally brighter smile.", icon: Sparkles },
  { number: "03", title: "Dental Implants", description: "Modern tooth replacement solutions for confident smiles.", icon: Activity },
  { number: "04", title: "Root Canal Treatment", description: "Advanced treatment to save damaged or infected teeth.", icon: HeartPulse },
  { number: "05", title: "Orthodontics & Braces", description: "Correct teeth alignment and improve your bite.", icon: Smile },
  { number: "06", title: "Clear Aligners", description: "Discreet teeth straightening with clear aligner technology.", icon: ShieldCheck },
  { number: "07", title: "Pediatric Dentistry", description: "Gentle and friendly dental care for children.", icon: Baby },
  { number: "08", title: "Cosmetic Dentistry", description: "Enhance the appearance and confidence of your smile.", icon: Sparkles },
  { number: "09", title: "Smile Makeover", description: "Personalized smile enhancement treatments.", icon: Smile },
  { number: "10", title: "Crowns & Bridges", description: "Restore damaged and missing teeth with dental restorations.", icon: Bone },
  { number: "11", title: "Dentures", description: "Comfortable tooth replacement options.", icon: Stethoscope },
  { number: "12", title: "Wisdom Tooth Removal", description: "Professional assessment and extraction when necessary.", icon: Syringe },
  { number: "13", title: "Gum Treatment", description: "Care for gum inflammation and periodontal problems.", icon: HeartPulse },
  { number: "14", title: "Oral Surgery", description: "Specialist surgical dental care and treatment.", icon: Activity },
  { number: "15", title: "Dental X-Ray & Diagnostics", description: "Modern diagnostic imaging for treatment planning.", icon: Scan },
  { number: "16", title: "Emergency Dental Care", description: "Assessment for urgent dental pain and problems.", icon: ShieldCheck },
];


const features = [
  "Experienced dental specialists",
  "Advanced diagnostic technology",
  "Personalized treatment plans",
  "Comfort-focused patient care",
];


const clinicDetails = {
  phone: "917060955200",
  whatsapp: "917060955200",
  email: "care@lumoradental.com",
  address: "Hapur, Uttar Pradesh, India",
  rating: "4.9/5.0",
  reviews: "1,250+",
  weekday: "Monday – Saturday | 10 AM – 8 PM",
  sunday: "Sunday | 10 AM – 2 PM",
};

const doctors = [
  {
    name: "Dr. Ayaan Siddiqui",
    specialty: "Senior Dental Surgeon",
    qualifications: "BDS, MDS",
    experience: "12 years experience",
    expertise: "General Dentistry · Oral Surgery",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=85",
    whatsapp: clinicDetails.whatsapp,
  },
  {
    name: "Dr. Sara Khan",
    specialty: "Orthodontist",
    qualifications: "BDS, MDS",
    experience: "9 years experience",
    expertise: "Braces · Clear Aligners",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=85",
    whatsapp: clinicDetails.whatsapp,
  },
  {
    name: "Dr. Rehan Ahmed",
    specialty: "Implantologist",
    qualifications: "BDS, MDS",
    experience: "10 years experience",
    expertise: "Dental Implants · Restorative Dentistry",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=85",
    whatsapp: clinicDetails.whatsapp,
  },
  {
    name: "Dr. Meera Sharma",
    specialty: "Pediatric Dentist",
    qualifications: "BDS, MDS",
    experience: "8 years experience",
    expertise: "Children's Dentistry · Preventive Care",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=85",
    whatsapp: clinicDetails.whatsapp,
  },
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com/",
    icon: FaInstagram,
  },
  {
    name: "Facebook",
    href: "https://facebook.com/",
    icon: FaFacebookF,
  },
  {
    name: "X",
    href: "https://x.com/",
    icon: FaXTwitter,
  },
];




export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleAppointmentSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const selectedDoctor = doctors.find(
      (doctor) => doctor.name === String(formData.get("doctor"))
    );

    if (!selectedDoctor) {
      alert("Please select a doctor.");
      return;
    }

    const patientName = String(formData.get("patientName") || "");
    const phone = String(formData.get("phone") || "");
    const email = String(formData.get("email") || "Not provided");
    const treatment = String(formData.get("treatment") || "");
    const date = String(formData.get("date") || "");
    const time = String(formData.get("time") || "");
    const message = String(formData.get("message") || "No additional message");

    const whatsappMessage = [
      " *NEW APPOINTMENT REQUEST*",
      "",
      "*Lumora Dental Hospital*",
      `Patient: ${patientName}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Doctor: ${selectedDoctor.name}`,
      `Treatment: ${treatment}`,
      `Preferred date: ${date}`,
      `Preferred time: ${time}`,
      `Message: ${message}`,
      "",
      "Please contact the patient to confirm the appointment.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/${selectedDoctor.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Treatments", "#treatments"],
    ["Doctors", "#doctors"],
    ["Facilities", "#facilities"],
    ["Reviews", "#reviews"],
    ["Contact", "#contact"],
    ["Gallery", "#gallery"],
  ];

  return (
    <main>
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">
            <Smile size={25} />
          </span>
          <span>
            <strong>LUMORA</strong>
            <small>DENTAL HOSPITAL</small>
          </span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navLinks.map(([name, href]) => (
            <a
              href={href}
              key={name}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>

        <a href="#appointment" className="nav-cta">
          Book Appointment <ArrowUpRight size={17} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            ADVANCED DENTAL & ORAL CARE
          </div>

          <h1>
            Your smile deserves
            <br />
            <span>exceptional care.</span>
          </h1>

          <p className="hero-description">
            Discover a better dental experience where modern
            technology meets compassionate care. Because
            every smile has a story worth protecting.
          </p>

          <div className="hero-actions">
            <a href="#appointment" className="primary-btn">
              Book Your Visit <ArrowRight size={18} />
            </a>

            <a href="#treatments" className="secondary-btn">
              Explore Treatments
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-icon">
              <ShieldCheck size={21} />
            </div>
            <div>
              <strong>Care you can trust</strong>
              <small>Patient-first dental experience</small>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIcRdUvA0tyfVGJi0nCxmwTZDp0Hj0n1C0lmkUrB8g5g&s=10?auto=format&fit=crop&w=1200&q=85"
            alt="Modern dental treatment room"
          />

          <div className="floating-card">
            <div className="floating-icon">
              <Star size={20} fill="currentColor" />
            </div>
            <div>
              <strong>Exceptional Care</strong>
              <small>Comfort in every visit</small>
            </div>
          </div>

          <div className="image-caption">
            <span>01 / 04</span>
            <span>THE ART OF HEALTHY SMILES</span>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="trust-strip">
        <div>
          <ShieldCheck />
          <span>Patient-focused care</span>
        </div>
        <div>
          <Activity />
          <span>Modern technology</span>
        </div>
        <div>
          <HeartPulse />
          <span>Personalized treatments</span>
        </div>
        <div>
          <Clock />
          <span>Convenient appointments</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about section-padding" id="about">
        <div className="section-label">A DIFFERENT KIND OF DENTISTRY</div>

        <div className="about-grid">
          <div>
            <h2>
              Dentistry with a
              <br />
              <span>human touch.</span>
            </h2>
          </div>

          <div className="about-text">
            <p>
              At Lumora, we believe a healthy smile begins with
              feeling comfortable, understood and cared for.
              Our approach combines modern dental practices
              with attention to every individual.
            </p>

            <a href="#facilities" className="text-link">
              Discover our approach <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <div className="feature-item" key={feature}>
              <CheckCircle2 size={19} />
              {feature}
            </div>
          ))}
        </div>
      </section>

      {/* TREATMENTS */}
      <section className="treatments section-padding" id="treatments">
        <div className="section-top">
          <div>
            <div className="section-label">OUR SPECIALITIES</div>
            <h2>
              Complete care for
              <br />
              <span>every smile.</span>
            </h2>
          </div>

          <a href="#appointment" className="outline-btn">
            Book a consultation <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="treatment-grid">
          {treatments.map((item) => {
            const Icon = item.icon;

            return (
              <article className="treatment-card" key={item.number}>
                <div className="card-top">
                  <span>{item.number}</span>
                  <div className="treatment-icon">
                    <Icon size={24} />
                  </div>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <a href="#appointment" aria-label={`Book ${item.title}`}>
                  <ArrowUpRight size={20} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* OUR DOCTORS */}
      <section className="doctors-section section-padding" id="doctors">
        <div className="section-label">MEET YOUR DENTAL CARE TEAM</div>
        <div className="section-top doctors-heading">
          <div>
            <h2>
              Skilled hands.
              <br />
              <span>Thoughtful care.</span>
            </h2>
            <p>Get to know the specialists who make your comfort and oral health their priority.</p>
          </div>
          <a href="#appointment" className="outline-btn">
            Book with a specialist <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="doctors-grid">
          {doctors.map((doctor) => (
            <article className="doctor-card" key={doctor.name}>
              <div className="doctor-image-wrap">
                <img src={doctor.image} alt={doctor.name} />
              </div>
              <div className="doctor-info">
                <span className="doctor-specialty">{doctor.specialty}</span>
                <h3>{doctor.name}</h3>
                <p className="doctor-qualification">{doctor.qualifications} · {doctor.experience}</p>
                <p className="doctor-expertise">{doctor.expertise}</p>
                <a href="#appointment" className="doctor-book-link">
                  Request appointment <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="demo-disclaimer">Doctor names, portraits, qualifications and experience are fictional demonstration content.</p>
      </section>

      {/* FACILITIES */}
      <section className="facilities section-padding" id="facilities">
        <div className="facilities-grid">
          <div className="facility-image">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=85"
              alt="Contemporary dental clinic interior"
            />
          </div>

          <div className="facility-content">
            <div className="section-label">THE LUMORA EXPERIENCE</div>
            <h2>
              Thoughtful spaces.
              <br />
              <span>Advanced care.</span>
            </h2>

            <p>
              Every detail of our dental experience is
              designed around comfort, precision and
              personalized attention.
            </p>

            <ul>
              <li><CheckCircle2 /> Modern treatment rooms</li>
              <li><CheckCircle2 /> Advanced dental equipment</li>
              <li><CheckCircle2 /> Hygienic clinical environment</li>
              <li><CheckCircle2 /> Comfortable patient lounge</li>
            </ul>

            <a href="#appointment" className="primary-btn">
              Experience Lumora <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>


{/* CLINIC GALLERY */}
<section className="gallery-section section-padding" id="gallery">
  <div className="section-label">A CLOSER LOOK AT LUMORA</div>

  <div className="section-top">
    <div>
      <h2>
        Designed around
        <br />
        <span>your comfort.</span>
      </h2>
      <p>Explore our modern dental environment and patient spaces.</p>
    </div>
  </div>

  <div className="gallery-grid">
    <img
      src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85"
      alt="Modern dental clinic"
    />
    <img
      src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1000&q=85"
      alt="Dental treatment room"
    />
    <img
      src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1000&q=85"
      alt="Dental care"
    />
    <img
      src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=85"
      alt="Dental consultation"
    />
  </div>
</section>


      {/* APPOINTMENT */}
      <section className="appointment section-padding" id="appointment">
        <div className="appointment-box">
          <div className="section-label">YOUR JOURNEY STARTS HERE</div>

          <h2>
            Ready for a healthier,
            <br />
            <span>happier smile?</span>
          </h2>

          <p>
            Take the first step towards better oral health.
            Schedule your dental consultation with Lumora.
          </p>

          <form className="appointment-form" onSubmit={handleAppointmentSubmit}>
            <div className="appointment-form-grid">
              <label>
                Full name *
                <input name="patientName" type="text" placeholder="Enter patient name" autoComplete="name" required />
              </label>

              <label>
                Mobile number *
                <input name="phone" type="tel" placeholder="e.g. 9876543210" autoComplete="tel" pattern="[0-9+\\s()-]{8,15}" required />
              </label>

              <label>
                Email address
                <input name="email" type="email" placeholder="you@example.com" autoComplete="email" />
              </label>

              <label>
                Select doctor *
                <select name="doctor" defaultValue="" required>
                  <option value="" disabled>Choose a specialist</option>
                  {doctors.map((doctor) => (
                    <option value={doctor.name} key={doctor.name}>{doctor.name} — {doctor.specialty}</option>
                  ))}
                </select>
              </label>

              <label>
                Treatment required *
                <select name="treatment" defaultValue="" required>
                  <option value="" disabled>Select a treatment</option>
                  {treatments.map((treatment) => (
                    <option value={treatment.title} key={treatment.number}>{treatment.title}</option>
                  ))}
                </select>
              </label>

              <label>
                Preferred date *
                <input name="date" type="date" required />
              </label>

              <label>
                Preferred time *
                <select name="time" defaultValue="" required>
                  <option value="" disabled>Select a time</option>
                  <option>10:00 AM – 12:00 PM</option>
                  <option>12:00 PM – 2:00 PM</option>
                  <option>2:00 PM – 4:00 PM</option>
                  <option>4:00 PM – 6:00 PM</option>
                  <option>6:00 PM – 8:00 PM</option>
                </select>
              </label>

              <label className="appointment-message-field">
                Additional message
                <textarea name="message" rows={4} placeholder="Briefly describe your concern (optional)" />
              </label>
            </div>

            <button type="submit" className="appointment-btn">
              Send Appointment on WhatsApp <MessageCircle size={18} />
            </button>
            <div className="appointment-note">
              <CalendarDays size={17} />
              Your WhatsApp app will open with the appointment details. Please press Send to submit your request. The clinic will confirm availability.
            </div>
          </form>
        </div>
      </section>

      
{/* CONTACT */}
<section className="contact section-padding" id="contact">
  <div>
    <div className="section-label">GET IN TOUCH</div>
    <h2>
      Let's take care
      <br />
      <span>of your smile.</span>
    </h2>

    <div className="rating-card">
      <Star fill="currentColor" />
      <strong>{clinicDetails.rating}</strong>
      <span>{clinicDetails.reviews} sample reviews</span>
    </div>
  </div>

  <div className="contact-details">
    <div>
      <Phone />
      <span>
        <small>CALL US</small>
        <strong>{clinicDetails.phone}</strong>
      </span>
    </div>

    <div>
      <MapPin />
      <span>
        <small>VISIT US</small>
        <strong>{clinicDetails.address}</strong>
      </span>
    </div>

    <div>
      <Clock />
      <span>
        <small>OPENING HOURS</small>
        <strong>{clinicDetails.weekday}</strong>
      </span>
    </div>

    <div>
      <CalendarDays />
      <span>
        <small>SUNDAY HOURS</small>
        <strong>{clinicDetails.sunday}</strong>
      </span>
    </div>

    <div>
      <MessageCircle />
      <span>
        <small>EMAIL</small>
        <strong>{clinicDetails.email}</strong>
      </span>
    </div>
  </div>
</section>


      
{/* FOOTER */}
<footer className="footer">
  <div className="footer-main">
    <a href="#home" className="brand footer-brand">
      <span className="brand-icon"><Smile size={25} /></span>
      <span>
        <strong>LUMORA</strong>
        <small>DENTAL HOSPITAL</small>
      </span>
    </a>

    <p>Where Every Smile Shines.</p>

    <div className="footer-socials">
      {socialLinks.map((social) => {
        const Icon = social.icon;
        return (
          <a
            href={social.href}
            key={social.name}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            title={social.name}
          >
            <Icon size={19} />
          </a>
        );
      })}
    </div>
  </div>

  <div className="footer-bottom">
    <span>© {new Date().getFullYear()} Lumora Dental Hospital.</span>
    <span>· All rights reserved.</span>
  </div>
</footer>


<a
  className="whatsapp-float"
  href={`https://wa.me/${clinicDetails.whatsapp}`}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Chat with Lumora on WhatsApp"
>
  <MessageCircle size={25} />
  <span>Chat with us</span>
</a>


    </main>
  );
}
