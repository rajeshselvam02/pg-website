import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Heading, Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/Layout';

// GSAP and Lenis Imports
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Register ScrollTrigger once outside the component
gsap.registerPlugin(ScrollTrigger);

// ---------------------------------------------------------------------------
// MERIDIAN SYSTEM TOKENS — adapted for Shree PG
// ---------------------------------------------------------------------------
const FONT_DISPLAY = "'Fraunces', serif";
const FONT_BODY = "'Inter', system-ui, -apple-system, sans-serif";
const FONT_MONO = "'IBM Plex Mono', monospace";

export default function App() {
  const [formStatus, setFormStatus] = useState("idle");
  const [selectedRooms, setSelectedRooms] = useState([]);
  const [scrollY, setScrollY] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Create a ref to hold our Lenis instance so we can use it for button clicks
  const lenisRef = useRef(null);

  // Meridian theme tokens
  const theme = {
    bg: isDarkMode ? '#10182B' : '#F6F4EE',
    bgAlt: isDarkMode ? '#182238' : '#EFEBE0',
    cardBg: isDarkMode ? '#182238' : '#FFFFFF',
    textMain: isDarkMode ? '#F6F4EE' : '#10182B',
    textSub: isDarkMode ? 'rgba(246,244,238,0.72)' : '#5B6472',
    textMuted: isDarkMode ? 'rgba(246,244,238,0.5)' : '#8B93A0',
    border: isDarkMode ? 'rgba(246,244,238,0.16)' : '#DAD5C9',
    inputBg: isDarkMode ? '#141C31' : '#FFFFFF',
    gold: '#B8902F',
    goldBright: '#D4AF5A',
    tagBgSelected: isDarkMode ? 'rgba(184,144,47,0.22)' : 'rgba(184,144,47,0.14)',
    tagBgIdle: isDarkMode ? '#141C31' : '#FAFAF8',
    tagBorderSelected: isDarkMode ? '#D4AF5A' : '#B8902F',
    tagBorderIdle: isDarkMode ? 'rgba(246,244,238,0.2)' : '#DAD5C9',
    tagTextSelected: isDarkMode ? '#D4AF5A' : '#8A6A22',
    iconColor: isDarkMode ? 'rgba(246,244,238,0.85)' : '#F6F4EE',
  };

  useEffect(() => {
    // 1. Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });
    
    // Store it in the ref to use in click handlers
    lenisRef.current = lenis;

    // 2. Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // 3. Update React state for Hero Parallax (Replaces standard window event listener)
    lenis.on('scroll', (e) => {
      setScrollY(e.scroll);
    });

    // 4. Create ticker and sync with GSAP
    const tickerFunction = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFunction);
    gsap.ticker.lagSmoothing(0);

    // 5. Cleanup on unmount
    return () => {
      gsap.ticker.remove(tickerFunction);
      lenis.destroy();
    };
  }, []);

  const heroOpacity = Math.max(1 - scrollY / 300, 0);
  const heroTransform = `translateY(${scrollY * 0.4}px)`;

  const handleInquireClick = (roomType) => {
    if (!selectedRooms.includes(roomType)) {
      setSelectedRooms((prev) => [...prev, roomType]);
    }
    // Using Lenis for buttery smooth anchoring
    lenisRef.current?.scrollTo('#contact-section', { offset: -50 });
  };

  const toggleRoomSelection = (roomType) => {
    if (selectedRooms.includes(roomType)) {
      setSelectedRooms((prev) => prev.filter((r) => r !== roomType));
    } else {
      setSelectedRooms((prev) => [...prev, roomType]);
    }
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    setFormStatus("submitting");

    const formData = new FormData(event.target);
    formData.append("access_key", "98118c13-8986-4c23-a0e4-e021e68c0402");
    formData.append("subject", "New Lead for Shree PG");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        setFormStatus("success");
        event.target.reset();
        setSelectedRooms([]);
      } else {
        setFormStatus("error");
      }
    } catch (error) {
      setFormStatus("error");
    }
  };

  const eyebrowStyle = {
    fontFamily: FONT_MONO, fontSize: '0.72rem', letterSpacing: '0.14em',
    textTransform: 'uppercase', color: theme.gold, marginBottom: '0.9rem', display: 'block',
  };

  const cardStyle = {
    flex: 1, minWidth: '250px', backgroundColor: theme.cardBg,
    borderTop: `1px solid ${theme.gold}`, borderRadius: '2px',
    padding: '2rem 1.75rem', display: 'flex', flexDirection: 'column',
    transition: 'background-color 0.3s, border-color 0.3s',
  };
  
  const priceStyle = {
    fontFamily: FONT_MONO, color: theme.textMain, fontSize: '1.9rem',
    fontWeight: '500', marginBottom: '2px',
  };
  
  const checkListStyle = {
    margin: '18px 0 24px 0', paddingLeft: '0', listStyle: 'none',
    lineHeight: '2.1', color: theme.textSub, fontSize: '0.92rem',
  };
  
  const cardButtonStyle = {
    backgroundColor: 'transparent', color: theme.textMain, padding: '11px',
    borderRadius: '0', border: `1px solid ${theme.border}`, fontFamily: FONT_BODY,
    fontWeight: '600', fontSize: '0.9rem', cursor: 'pointer', marginTop: 'auto',
    width: '100%', transition: 'border-color 0.2s, color 0.2s',
  };

  const roomOptions = ['Private', 'Double', 'Three Sharing', 'Four Sharing'];

  const roomData = [
    { name: 'Private Room', price: '18,000', tags: ['Attached Washroom', 'Dedicated Workspace', 'Premium Mattress'], key: 'Private' },
    { name: 'Double Sharing', price: '12,500', tags: ['Spacious Wardrobes', 'Individual Study Tables', 'Daily Housekeeping'], key: 'Double' },
    { name: 'Three Sharing', price: '9,500', tags: ['Very Comfortable', 'Personal Lockers', '3-Times Meals'], key: 'Three Sharing' },
    { name: 'Four Sharing', price: '8,000', tags: ['Highly Economical', 'Great for Friends', '3-Times Meals'], key: 'Four Sharing' },
  ];

  return (
    <VStack style={{ minHeight: '100vh', backgroundColor: theme.bg, fontFamily: FONT_BODY, transition: 'background-color 0.3s' }}>

      {/* NAV */}
      <header style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.1rem 5%',
        backgroundColor: 'rgba(16,24,43,0.94)', backdropFilter: 'blur(8px)',
        position: 'sticky', top: 0, zIndex: 100, width: '100%', boxSizing: 'border-box',
      }}>
        <Heading level={4} style={{ margin: 0, color: '#F6F4EE', fontFamily: FONT_DISPLAY, fontWeight: '600', letterSpacing: '0.03em' }}>
          SHREE PG
        </Heading>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: '0.4rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: theme.iconColor
            }}
            title="Toggle Dark Mode"
          >
            {isDarkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M6 .278a.768.768 0 0 1 .08.858 7.208 7.208 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277.527 0 1.04-.055 1.533-.16a.787.787 0 0 1 .81.316.733.733 0 0 1-.031.893A8.349 8.349 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.752.752 0 0 1 6 .278z"/></svg>
            )}
          </button>

          <Button
            variant="primary"
            onClick={() => lenisRef.current?.scrollTo('#contact-section', { offset: -50 })}
            style={{ fontFamily: FONT_BODY, borderRadius: '0', backgroundColor: 'transparent', border: `1px solid ${theme.gold}`, color: '#F6F4EE', fontWeight: '600', fontSize: '0.85rem' }}
          >
            Contact Us
          </Button>
        </div>
      </header>

      {/* HERO */}
      <div style={{
        width: '100%', minHeight: '68vh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'flex-start',
        backgroundImage: 'linear-gradient(180deg, rgba(11,17,32,0.55) 0%, rgba(16,24,43,0.88) 75%), url("/hero-bg.jpg")',
        backgroundSize: 'cover', backgroundPosition: 'center 30%', backgroundAttachment: 'fixed',
        padding: '4rem 5% 3.5rem', boxSizing: 'border-box', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ opacity: heroOpacity, transform: heroTransform, maxWidth: '820px', willChange: 'opacity, transform' }}>
          <span style={{ ...eyebrowStyle, color: '#D4AF5A' }}>JAYANAGAR 9TH BLOCK, BENGALURU</span>
          <Heading level={1} style={{ color: '#F6F4EE', fontFamily: FONT_DISPLAY, fontWeight: '500', fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', lineHeight: '1.1', marginBottom: '1.4rem' }}>
            Premium Gents PG<br />in the Heart of Jayanagar
          </Heading>
          <div style={{ borderTop: '1px solid rgba(246,244,238,0.25)', maxWidth: '480px', paddingTop: '1.3rem' }}>
            <Text type="supporting" style={{ color: 'rgba(246,244,238,0.8)', maxWidth: '520px', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '1.8rem', display: 'block' }}>
              Fully-furnished rooms, every basic amenity covered, and a secure environment —
              built for people who take their stay seriously.
            </Text>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Button
              variant="primary" size="large"
              onClick={() => lenisRef.current?.scrollTo('#contact-section', { offset: -50 })}
              style={{ padding: '0.95rem 1.8rem', fontSize: '1rem', fontFamily: FONT_BODY, borderRadius: '0', backgroundColor: '#B8902F', color: '#10182B', fontWeight: '700', border: 'none' }}
            >
              Schedule a Visit
            </Button>
            <Button
              variant="secondary" size="large"
              onClick={() => window.open('tel:+918095487004')}
              style={{ padding: '0.95rem 1.8rem', fontSize: '1rem', fontFamily: FONT_BODY, borderRadius: '0', backgroundColor: 'transparent', color: '#F6F4EE', border: '1px solid rgba(246,244,238,0.4)', fontWeight: '600' }}
            >
              Call +91 80954 87004
            </Button>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <VStack gap="xl" style={{ position: 'relative', zIndex: 10, backgroundColor: theme.bg, padding: '5.5rem 5%', width: '100%', boxSizing: 'border-box', transition: 'background-color 0.3s' }}>

        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>

          {/* ROOM CONFIGURATIONS */}
          <VStack gap="lg" hAlign="center">
            <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
              <span style={eyebrowStyle}>ROOM CONFIGURATIONS</span>
              <Heading level={2} style={{ color: theme.textMain, fontFamily: FONT_DISPLAY, fontWeight: '500', fontSize: 'clamp(1.9rem, 3.4vw, 2.6rem)', marginBottom: '0.6rem' }}>
                Choose Your Space
              </Heading>
              <Text type="body" style={{ color: theme.textSub, fontSize: '1.02rem' }}>
                Every configuration, priced plainly, with an advance you can plan around.
              </Text>
            </div>

            <div style={{ display: 'flex', gap: '1px', backgroundColor: theme.border, width: '100%', flexWrap: 'wrap', marginTop: '2rem' }}>
              {roomData.map((room) => (
                <div key={room.key} style={cardStyle}>
                  <Heading level={3} style={{ color: theme.textMain, fontFamily: FONT_DISPLAY, fontWeight: '500', fontSize: '1.3rem', marginBottom: '0.9rem' }}>
                    {room.name}
                  </Heading>
                  <div>
                    <div style={priceStyle}>₹{room.price}<span style={{ fontSize: '0.95rem', color: theme.textMuted, fontFamily: FONT_BODY, fontWeight: 'normal' }}> /mo</span></div>
                    <Text type="body" style={{ color: theme.textMuted, fontSize: '0.85rem', fontFamily: FONT_MONO }}>Advance: ₹5,000</Text>
                  </div>
                  <ul style={checkListStyle}>
                    {room.tags.map((tag) => (
                      <li key={tag}><strong style={{ color: theme.gold }}>—</strong> {tag}</li>
                    ))}
                  </ul>
                  <button
                    style={cardButtonStyle}
                    onClick={() => handleInquireClick(room.key)}
                    onMouseOver={(e) => { e.currentTarget.style.borderColor = theme.gold; e.currentTarget.style.color = theme.gold; }}
                    onMouseOut={(e) => { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.color = theme.textMain; }}
                  >
                    Inquire Now
                  </button>
                </div>
              ))}
            </div>
          </VStack>

          {/* CONTACT + MAP */}
          <div
            id="contact-section"
            style={{
              backgroundColor: theme.bgAlt, borderRadius: '2px', padding: '2.5rem',
              marginTop: '4rem', border: `1px solid ${theme.border}`, transition: 'background-color 0.3s',
            }}
          >
            <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>

              {/* FORM */}
              <div style={{ flex: 1, minWidth: '300px' }}>
                <span style={eyebrowStyle}>BOOK A VISIT</span>
                <Heading level={2} style={{ color: theme.textMain, fontFamily: FONT_DISPLAY, fontWeight: '500', fontSize: '1.8rem', marginBottom: '0.5rem' }}>
                  Schedule a Visit
                </Heading>
                <Text type="body" style={{ color: theme.textSub }}>
                  Leave your details and choose a date. We'll call to confirm the exact time.
                </Text>

                <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.6rem' }}>

                  <div>
                    <Text type="body" style={{ color: theme.textMain, fontWeight: '600', marginBottom: '0.5rem', display: 'block', fontSize: '0.9rem' }}>
                      Interested In:
                    </Text>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {roomOptions.map((room) => {
                        const isSelected = selectedRooms.includes(room);
                        return (
                          <label key={room} style={{
                            padding: '0.5rem 1rem', borderRadius: '999px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '500', transition: 'all 0.2s',
                            border: `1px solid ${isSelected ? theme.tagBorderSelected : theme.tagBorderIdle}`,
                            backgroundColor: isSelected ? theme.tagBgSelected : theme.tagBgIdle,
                            color: isSelected ? theme.tagTextSelected : theme.textSub,
                          }}>
                            <input type="checkbox" name="Room_Preference" value={room} checked={isSelected} onChange={() => toggleRoomSelection(room)} style={{ display: 'none' }} />
                            {isSelected ? '✓ ' : ''}{room}
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <input type="text" name="name" placeholder="Full Name" style={{ padding: '0.9rem', borderRadius: '2px', border: `1px solid ${theme.border}`, backgroundColor: theme.inputBg, color: theme.textMain, fontSize: '1rem', fontFamily: FONT_BODY }} required />
                  <input type="tel" name="phone" placeholder="Phone Number" style={{ padding: '0.9rem', borderRadius: '2px', border: `1px solid ${theme.border}`, backgroundColor: theme.inputBg, color: theme.textMain, fontSize: '1rem', fontFamily: FONT_BODY }} required />

                  <input
                    type="text"
                    name="visit_date"
                    placeholder="Select Visit Date"
                    onFocus={(e) => { e.target.type = 'date'; e.target.showPicker && e.target.showPicker(); }}
                    onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                    min={new Date().toISOString().split('T')[0]}
                    style={{ padding: '0.9rem', borderRadius: '2px', border: `1px solid ${theme.border}`, backgroundColor: theme.inputBg, color: theme.textMain, fontSize: '1rem', fontFamily: 'inherit', cursor: 'pointer', width: '100%', boxSizing: 'border-box' }}
                    required
                  />

                  <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    style={{ padding: '0.95rem', fontSize: '1rem', marginTop: '0.4rem', backgroundColor: theme.gold, color: '#10182B', border: 'none', borderRadius: '0', fontWeight: '700', fontFamily: FONT_BODY, cursor: 'pointer' }}
                  >
                    {formStatus === 'submitting' ? 'Sending...' : 'Confirm Visit Request'}
                  </button>

                  {formStatus === 'success' && (
                    <div style={{ backgroundColor: theme.tagBgSelected, color: theme.tagTextSelected, padding: '1rem', borderRadius: '2px', marginTop: '0.4rem', fontWeight: '500', border: `1px solid ${theme.tagBorderSelected}`, fontSize: '0.9rem' }}>
                      ✓ Request sent successfully! We will call you soon.
                    </div>
                  )}
                  {formStatus === 'error' && (
                    <div style={{ backgroundColor: 'rgba(220,38,38,0.12)', color: '#dc2626', padding: '1rem', borderRadius: '2px', marginTop: '0.4rem', fontWeight: '500', fontSize: '0.9rem' }}>
                      ⚠ Something went wrong. Please try calling us directly.
                    </div>
                  )}
                </form>
              </div>

              {/* MAP */}
              <div style={{ flex: 1, minWidth: '300px' }}>
                <span style={eyebrowStyle}>LOCATION</span>
                <Heading level={2} style={{ color: theme.textMain, fontFamily: FONT_DISPLAY, fontWeight: '500', fontSize: '1.8rem', marginBottom: '0.5rem' }}>
                  Find Us
                </Heading>
                <Text type="body" style={{ color: theme.textSub, marginBottom: '1.5rem' }}>
                  2nd floor 233/A 26th Main road, 9th block circle, Putlanpalya, Jayanagara
                </Text>
                <div style={{ width: '100%', height: '360px', borderRadius: '2px', overflow: 'hidden', border: `1px solid ${theme.border}` }}>
                  <iframe
                    title="Shree PG Location"
                    width="100%" height="100%" frameBorder="0" style={{ border: 0, filter: isDarkMode ? 'invert(0.92) hue-rotate(180deg)' : 'none' }}
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://maps.google.com/maps?q=SHREE+PAYING+GUEST+GENTS+PG+Jayanagar&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </VStack>

      {/* FOOTER */}
      <footer style={{ position: 'relative', zIndex: 10, backgroundColor: '#10182B', color: '#F6F4EE', padding: '3.5rem 5% 2rem', marginTop: 'auto', textAlign: 'center' }}>
        <Heading level={4} style={{ color: '#F6F4EE', fontFamily: FONT_DISPLAY, fontWeight: '600', marginBottom: '0.5rem', letterSpacing: '0.03em' }}>
          SHREE PG JAYANAGAR
        </Heading>
        <Text type="body" style={{ color: 'rgba(246,244,238,0.6)', fontSize: '0.85rem' }}>
          © 2026 Shree Paying Guest. All rights reserved.
        </Text>
      </footer>

      {/* WHATSAPP FLOAT */}
      <a href="https://wa.me/918095487004?text=Hi!%20I%20would%20like%20to%20know%20more%20about%20the%20rooms%20at%20Shree%20PG."
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: 'fixed', bottom: '30px', right: '30px', backgroundColor: '#25D366', color: 'white', width: '60px', height: '60px',
          borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 10px 25px rgba(37, 211, 102, 0.4)',
          zIndex: 1000, transition: 'transform 0.2s',
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
          <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
        </svg>
      </a>
    </VStack>
  );
}