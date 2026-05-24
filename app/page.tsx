"use client";
import "./globals.css";
import { useState, useEffect, useRef } from "react";
import { Check, ChevronDown, Phone, MapPin, Clock, Shield } from "lucide-react";

/* ═══════════════════════════════════════════════════════════
   CONFIG — swap images & copy here when going live
═══════════════════════════════════════════════════════════ */
const BRAND   = "MAKO KEY";
const SUB     = "Mobile Detailing";
const REVEAL  = 9500; // ms before hero content appears

const IMG = {
  // Zoom sequence — replace with aerial shots of client's actual area
  sat:    "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=80",
  hood:   "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80",
  street: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1920&q=80",
  arrive: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=1920&q=80",
  // Service section images — replace with client's real photos
  ext:    "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=1400&q=80",
  int_:   "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=80",
};

const SERVICES = [
  {
    id: "exterior",
    label: "SERVICE 01",
    name: "The Exterior",
    price: "$89",
    desc: "A full hand wash, clay bar decontamination, tire and rim deep clean, and a showroom-grade spray wax. Your paint, brought back to life.",
    img: IMG.ext,
    flip: false,
    includes: ["Hand wash & dry", "Clay bar treatment", "Tire & rim detail", "Window cleaning (ext)", "Spray wax"],
  },
  {
    id: "interior",
    label: "SERVICE 02",
    name: "The Interior",
    price: "$129",
    desc: "Every surface vacuumed, wiped, conditioned, and restored. Your cabin will feel brand new from the moment you open the door.",
    img: IMG.int_,
    flip: true,
    includes: ["Full vacuum", "Dashboard & console", "Seat cleaning", "Carpet extraction", "Interior windows"],
  },
];

const PLANS = [
  {
    tier: "Essential",
    note: "Exterior only",
    price: "$89",
    hot: false,
    items: ["Hand wash & dry", "Tire & rim detail", "Window cleaning (ext)", "Spray wax", "~1.5 hrs"],
  },
  {
    tier: "Standard",
    note: "Interior + Exterior",
    price: "$199",
    hot: true,
    items: ["Everything in Essential", "Full interior vacuum", "Dashboard wipe-down", "Seat cleaning", "Interior windows", "~3 hrs"],
  },
  {
    tier: "Signature",
    note: "The full experience",
    price: "$299",
    hot: false,
    items: ["Everything in Standard", "Clay bar treatment", "Paint decontamination", "Leather conditioning", "Odor elimination", "~5 hrs"],
  },
];

const STEPS = [
  { n: "01", title: "Book Online", body: "Pick your service, date, and drop your address. Takes two minutes." },
  { n: "02", title: "We Show Up", body: "Our team arrives with everything — water, power, product. You do nothing." },
  { n: "03", title: "Drive Away Proud", body: "Your car is handed back detailed, protected, and ready to turn heads." },
];

/* ═══════════════════════════════════════════════════════════
   HOOK — IntersectionObserver scroll reveal
═══════════════════════════════════════════════════════════ */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

/* ═══════════════════════════════════════════════════════════
   NAV
═══════════════════════════════════════════════════════════ */
function Nav({ visible }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      padding: "1.3rem 2.5rem",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(6,6,6,0.9)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
      transition: "all 0.5s ease",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(-16px)",
      pointerEvents: visible ? "all" : "none",
    }}>
      <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.72rem", letterSpacing: "0.32em", color: "#fff", fontWeight: 600 }}>
        {BRAND}
        <span style={{ color: "rgba(255,255,255,0.35)", fontWeight: 300, marginLeft: "0.6rem" }}>· {SUB}</span>
      </div>
      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {["Services", "Pricing"].map(l => (
          <button key={l} style={{
            background: "none", border: "none",
            fontFamily: "'Montserrat',sans-serif", fontSize: "0.55rem",
            letterSpacing: "0.22em", color: "rgba(255,255,255,0.55)", cursor: "pointer",
          }}>{l.toUpperCase()}</button>
        ))}
        <button style={{
          background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.28)",
          color: "#fff", padding: "0.5rem 1.3rem", cursor: "pointer",
          fontFamily: "'Montserrat',sans-serif", fontSize: "0.55rem", letterSpacing: "0.22em", fontWeight: 500,
          backdropFilter: "blur(10px)",
        }}>BOOK NOW</button>
      </div>
    </nav>
  );
}

/* ═══════════════════════════════════════════════════════════
   ZOOM HERO
═══════════════════════════════════════════════════════════ */
function ZoomHero({ onReveal }) {
  const [shown, setShown] = useState(false);

  return (
    <div style={{ position: "relative", height: "100vh", overflow: "hidden", background: "#000" }}>
      <video
        autoPlay
        muted
        playsInline
        onEnded={() => { setShown(true); onReveal?.(); }}
        style={{
          position: "absolute", inset: 0,
          width: "100%", height: "100%",
          objectFit: "cover",
        }}
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 5,
        background: "rgba(0,0,0,0.45)",
        opacity: shown ? 1 : 0.2,
        transition: "opacity 1.5s ease",
      }} />

      {/* Hero copy — shows when video ends */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 6,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        textAlign: "center", color: "#fff", padding: "2rem",
        opacity: shown ? 1 : 0, transform: shown ? "translateY(0)" : "translateY(32px)",
        transition: "opacity 2s ease 0.3s, transform 2s ease 0.3s",
        pointerEvents: shown ? "all" : "none",
      }}>
        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.56rem", letterSpacing: "0.45em", color: "rgba(255,255,255,0.4)", marginBottom: "1.5rem" }}>
          MAKO KEY MOBILE DETAILING
        </p>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(3rem,9vw,7.5rem)", fontWeight: 300, lineHeight: 0.95, marginBottom: "1.6rem" }}>
          YOUR DRIVEWAY.<br />OUR STUDIO.
        </h1>
        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "clamp(0.68rem,1.4vw,0.88rem)", fontWeight: 300, letterSpacing: "0.06em", color: "rgba(255,255,255,0.58)", maxWidth: "400px", lineHeight: 1.9, marginBottom: "3rem" }}>
          Premium mobile detailing brought directly to you — no trips, no waiting, no compromise.
        </p>
        <button style={{
          background: "rgba(255,255,255,0.09)", border: "1px solid rgba(255,255,255,0.44)",
          color: "#fff", padding: "0.9rem 2.6rem",
          fontFamily: "'Montserrat',sans-serif", fontSize: "0.6rem", letterSpacing: "0.28em", fontWeight: 500,
          cursor: "pointer", backdropFilter: "blur(12px)",
        }}>BOOK NOW</button>

        <div style={{ position: "absolute", bottom: "2.2rem", left: "50%", transform: "translateX(-50%)", opacity: 0.35, animation: "bounce 2.2s ease-in-out infinite" }}>
          <ChevronDown size={20} color="#fff" />
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STATEMENT SECTION
═══════════════════════════════════════════════════════════ */
function Statement() {
  const [ref, inView] = useReveal(0.2);
  return (
    <section style={{ background: "#080808", padding: "10rem 2rem", textAlign: "center" }}>
      <div ref={ref} style={{
        maxWidth: "820px", margin: "0 auto",
        opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(50px)",
        transition: "all 1.3s cubic-bezier(0.16,1,0.3,1)",
      }}>
        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.56rem", letterSpacing: "0.45em", color: "rgba(255,255,255,0.3)", marginBottom: "2rem" }}>
          THE MAKO DIFFERENCE
        </p>
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,5.5vw,4.5rem)", fontWeight: 300, color: "#fff", lineHeight: 1.2, marginBottom: "2.2rem" }}>
          Detailing as it should be — on your terms, at your location, done right.
        </h2>
        <div style={{ width: "40px", height: "1px", background: "#C9A84C", margin: "0 auto 2.2rem" }} />
        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.82rem", fontWeight: 300, color: "rgba(255,255,255,0.48)", lineHeight: 1.95, maxWidth: "540px", margin: "0 auto" }}>
          We built Mako Key around a simple idea: great detailing shouldn't require a trip across town. We come fully equipped to your home, office, or anywhere your car sits — so you get back your time, and your car gets the attention it deserves.
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   SERVICE FEATURE BLOCK (Apple-style full-width)
═══════════════════════════════════════════════════════════ */
function ServiceBlock({ svc, idx }) {
  const [ref, inView] = useReveal(0.08);
  const flip = svc.flip;

  return (
    <section ref={ref} style={{ borderTop: "1px solid rgba(255,255,255,0.05)", background: "#080808" }}>
      <div style={{
        display: "flex", flexDirection: flip ? "row-reverse" : "row",
        minHeight: "88vh", alignItems: "stretch",
      }}>
        {/* Photo */}
        <div style={{ flex: "0 0 56%", position: "relative", overflow: "hidden", minHeight: "500px" }}>
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: `url('${svc.img}')`,
            backgroundSize: "cover", backgroundPosition: "center",
            transform: inView ? "scale(1.0)" : "scale(1.08)",
            transition: "transform 1.6s cubic-bezier(0.16,1,0.3,1)",
            filter: "brightness(0.88)",
          }} />
        </div>

        {/* Copy */}
        <div style={{
          flex: 1, display: "flex", flexDirection: "column", justifyContent: "center",
          padding: "4rem clamp(2.5rem,5vw,5rem)",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateX(0)" : `translateX(${flip ? "-36px" : "36px"})`,
          transition: "opacity 1.1s ease 0.2s, transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s",
        }}>
          <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.52rem", letterSpacing: "0.45em", color: "rgba(255,255,255,0.28)", marginBottom: "1.2rem" }}>{svc.label}</p>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,4vw,3.8rem)", fontWeight: 300, color: "#fff", lineHeight: 1.05, marginBottom: "1.4rem" }}>
            {svc.name}
          </h3>
          <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.8rem", fontWeight: 300, color: "rgba(255,255,255,0.52)", lineHeight: 1.85, maxWidth: "360px", marginBottom: "2.2rem" }}>
            {svc.desc}
          </p>

          <ul style={{ listStyle: "none", marginBottom: "2.8rem" }}>
            {svc.includes.map((item, i) => (
              <li key={item} style={{
                display: "flex", alignItems: "center", gap: "0.8rem",
                fontFamily: "'Montserrat',sans-serif", fontSize: "0.7rem", fontWeight: 300,
                color: "rgba(255,255,255,0.56)", marginBottom: "0.65rem", letterSpacing: "0.04em",
                opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(12px)",
                transition: `opacity 0.7s ease ${0.35 + i * 0.07}s, transform 0.7s ease ${0.35 + i * 0.07}s`,
              }}>
                <Check size={11} color="#C9A84C" strokeWidth={2.5} style={{ flexShrink: 0 }} />
                {item}
              </li>
            ))}
          </ul>

          <div style={{ display: "flex", alignItems: "baseline", gap: "0.7rem", marginBottom: "2.2rem" }}>
            <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "3.2rem", fontWeight: 300, color: "#fff" }}>{svc.price}</span>
            <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.52rem", letterSpacing: "0.18em", color: "rgba(255,255,255,0.3)" }}>STARTING FROM</span>
          </div>

          <button style={{
            alignSelf: "flex-start",
            background: "transparent", border: "1px solid rgba(255,255,255,0.25)",
            color: "#fff", padding: "0.8rem 2rem",
            fontFamily: "'Montserrat',sans-serif", fontSize: "0.56rem", letterSpacing: "0.25em", fontWeight: 500,
            cursor: "pointer", transition: "all 0.3s",
          }}>BOOK THIS SERVICE</button>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   HOW IT WORKS
═══════════════════════════════════════════════════════════ */
function Process() {
  const [ref, inView] = useReveal(0.15);
  return (
    <section style={{ background: "#060606", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "8rem 2rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.56rem", letterSpacing: "0.45em", color: "rgba(255,255,255,0.28)", marginBottom: "1.2rem" }}>HOW IT WORKS</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,5vw,4.2rem)", fontWeight: 300, color: "#fff" }}>Simple from start to shine.</h2>
        </div>

        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem" }}>
          {STEPS.map((step, i) => (
            <div key={step.n} style={{
              padding: "2.8rem 2.4rem",
              border: "1px solid rgba(255,255,255,0.06)",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(40px)",
              transition: `all 0.9s ease ${i * 140}ms`,
            }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "4rem", fontWeight: 300, color: "rgba(255,255,255,0.06)", lineHeight: 1, marginBottom: "1.6rem" }}>{step.n}</div>
              <div style={{ width: "28px", height: "1px", background: "#C9A84C", marginBottom: "1.4rem" }} />
              <h4 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.7rem", fontWeight: 400, color: "#fff", marginBottom: "0.8rem" }}>{step.title}</h4>
              <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.76rem", fontWeight: 300, color: "rgba(255,255,255,0.46)", lineHeight: 1.85 }}>{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   PRICING
═══════════════════════════════════════════════════════════ */
function Pricing() {
  const [ref, inView] = useReveal(0.1);
  return (
    <section style={{ background: "#080808", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "8rem 2rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.56rem", letterSpacing: "0.45em", color: "rgba(255,255,255,0.28)", marginBottom: "1.2rem" }}>PRICING</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,5vw,4.2rem)", fontWeight: 300, color: "#fff" }}>No surprises. Just results.</h2>
        </div>

        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem", alignItems: "start" }}>
          {PLANS.map((plan, i) => (
            <div key={plan.tier} style={{
              position: "relative", padding: plan.hot ? "3rem 2.4rem" : "2.5rem 2.4rem",
              border: plan.hot ? "1px solid rgba(201,168,76,0.4)" : "1px solid rgba(255,255,255,0.07)",
              background: plan.hot ? "rgba(201,168,76,0.03)" : "transparent",
              marginTop: plan.hot ? "-12px" : "0",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(40px)",
              transition: `all 1s ease ${i * 130}ms`,
            }}>
              {plan.hot && (
                <div style={{
                  position: "absolute", top: "-1px", left: "50%", transform: "translateX(-50%)",
                  background: "#C9A84C", padding: "0.28rem 1.2rem",
                  fontFamily: "'Montserrat',sans-serif", fontSize: "0.45rem", letterSpacing: "0.28em", fontWeight: 700, color: "#000",
                }}>MOST POPULAR</div>
              )}
              <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.52rem", letterSpacing: "0.3em", color: plan.hot ? "#C9A84C" : "rgba(255,255,255,0.32)", marginBottom: "0.5rem" }}>
                {plan.note.toUpperCase()}
              </p>
              <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.9rem", fontWeight: 400, color: "#fff", marginBottom: "0.3rem" }}>{plan.tier}</h3>
              <div style={{ display: "flex", alignItems: "baseline", gap: "0.3rem", marginBottom: "2rem" }}>
                <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "3.2rem", fontWeight: 300, color: "#fff" }}>{plan.price}</span>
              </div>
              <div style={{ height: "1px", background: "rgba(255,255,255,0.07)", marginBottom: "1.8rem" }} />
              <ul style={{ listStyle: "none", marginBottom: "2.4rem" }}>
                {plan.items.map(f => (
                  <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: "0.7rem", fontFamily: "'Montserrat',sans-serif", fontSize: "0.7rem", fontWeight: 300, color: "rgba(255,255,255,0.56)", marginBottom: "0.7rem", lineHeight: 1.5 }}>
                    <Check size={10} color={plan.hot ? "#C9A84C" : "rgba(255,255,255,0.35)"} strokeWidth={2.5} style={{ flexShrink: 0, marginTop: "3px" }} />
                    {f}
                  </li>
                ))}
              </ul>
              <button style={{
                width: "100%", padding: "0.9rem",
                background: plan.hot ? "#C9A84C" : "transparent",
                border: plan.hot ? "none" : "1px solid rgba(255,255,255,0.2)",
                color: plan.hot ? "#000" : "#fff",
                fontFamily: "'Montserrat',sans-serif", fontSize: "0.56rem", letterSpacing: "0.24em", fontWeight: 600,
                cursor: "pointer", transition: "all 0.3s",
              }}>BOOK THIS</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   TRUST STRIP
═══════════════════════════════════════════════════════════ */
function Trust() {
  const [ref, inView] = useReveal(0.2);
  const items = [
    { icon: Shield, label: "Satisfaction Guaranteed" },
    { icon: Clock,  label: "7 Days a Week" },
    { icon: MapPin, label: "We Come to You" },
    { icon: Phone,  label: "Same-Day Booking" },
  ];
  return (
    <section style={{ background: "#060606", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "4rem 2rem" }}>
      <div ref={ref} style={{
        maxWidth: "1100px", margin: "0 auto",
        display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "2rem",
        opacity: inView ? 1 : 0, transition: "opacity 1.2s ease",
      }}>
        {items.map(({ icon: Icon, label }, i) => (
          <div key={label} style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: "0.8rem", textAlign: "center",
            opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(20px)",
            transition: `all 0.8s ease ${i * 100}ms`,
          }}>
            <Icon size={18} color="rgba(201,168,76,0.7)" strokeWidth={1.5} />
            <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.6rem", letterSpacing: "0.18em", color: "rgba(255,255,255,0.4)", fontWeight: 400 }}>
              {label.toUpperCase()}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   BOOKING CTA
═══════════════════════════════════════════════════════════ */
function BookingCTA() {
  const [ref, inView] = useReveal(0.2);
  return (
    <section style={{ background: "#080808", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "10rem 2rem", textAlign: "center" }}>
      <div ref={ref} style={{
        maxWidth: "680px", margin: "0 auto",
        opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: "all 1.2s cubic-bezier(0.16,1,0.3,1)",
      }}>
        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.56rem", letterSpacing: "0.45em", color: "rgba(255,255,255,0.28)", marginBottom: "1.5rem" }}>READY?</p>
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2.5rem,6.5vw,5.5rem)", fontWeight: 300, color: "#fff", lineHeight: 1.05, marginBottom: "1.5rem" }}>
          Book your detail today.
        </h2>
        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.8rem", fontWeight: 300, color: "rgba(255,255,255,0.42)", lineHeight: 1.9, marginBottom: "3.2rem" }}>
          Available 7 days a week. We work around your schedule — whether that's your driveway, your office lot, or anywhere in between.
        </p>
        <button style={{
          background: "#fff", border: "none", color: "#000",
          padding: "1.1rem 3.2rem",
          fontFamily: "'Montserrat',sans-serif", fontSize: "0.62rem", letterSpacing: "0.28em", fontWeight: 700,
          cursor: "pointer", transition: "all 0.3s",
        }}>BOOK YOUR APPOINTMENT</button>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════════════════ */
function Footer() {
  const cols = [
    ["Services", "Exterior Detail", "Interior Detail", "Signature Detail"],
    ["Company", "About", "Contact", "FAQ"],
    ["Book", "Schedule Now", "Pricing", "Gift Cards"],
  ];
  return (
    <footer style={{ background: "#040404", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "5rem 2.5rem 3rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "3rem", marginBottom: "4rem" }}>
          <div>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.78rem", letterSpacing: "0.32em", color: "#fff", fontWeight: 600, marginBottom: "0.4rem" }}>{BRAND}</div>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.56rem", letterSpacing: "0.18em", color: "rgba(255,255,255,0.28)" }}>{SUB.toUpperCase()}</div>
            <div style={{ width: "28px", height: "1px", background: "#C9A84C", marginTop: "1.5rem" }} />
          </div>
          <div style={{ display: "flex", gap: "4rem", flexWrap: "wrap" }}>
            {cols.map(col => (
              <div key={col[0]}>
                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.5rem", letterSpacing: "0.35em", color: "rgba(255,255,255,0.25)", marginBottom: "1.2rem", fontWeight: 500 }}>{col[0].toUpperCase()}</p>
                {col.slice(1).map(l => (
                  <p key={l} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.7rem", fontWeight: 300, color: "rgba(255,255,255,0.46)", marginBottom: "0.65rem", cursor: "pointer" }}>{l}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "2rem", borderTop: "1px solid rgba(255,255,255,0.04)", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.56rem", color: "rgba(255,255,255,0.18)", letterSpacing: "0.08em" }}>© 2025 Mako Key Mobile Detailing. All rights reserved.</p>
          <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "0.56rem", color: "rgba(255,255,255,0.18)", letterSpacing: "0.08em" }}>makokeymobiledetail.com</p>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════
   ROOT APP
═══════════════════════════════════════════════════════════ */
export default function Page() {
  const [navVisible, setNavVisible] = useState(false);
  return (
    <>
      <Nav visible={navVisible} />
      <ZoomHero onReveal={() => setNavVisible(true)} />
      <main>
        <Statement />
        {SERVICES.map((svc, i) => <ServiceBlock key={svc.id} svc={svc} idx={i} />)}
        <Process />
        <Trust />
        <Pricing />
        <BookingCTA />
        <Footer />
      </main>
    </>
  );
}
