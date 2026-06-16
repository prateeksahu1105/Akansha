import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const MESSAGE = `Akansha... Pata nahi kya bolunga — par yeh sab dil se hai, isliye padh lena 🙏

Sabse pehle toh — Happy Birthday didi/yaar/behen jo bhi rola rehna hai tu 🎂 Seriously yaar, ek saal aur guzar gaya. Lagta hai kal ki baat hai jab us train mein mile the.

Kisne socha tha? Ek random train seat pe baithna, thodi baat karna — aur pata hi nahi chala kab tu meri best friend, best sister ban gayi. Woh train toh ek cheez thi — par jo dosti mili woh life ki sabse badi gift nikli.

Aur phir woh momo wala din 🥟 — aaj bhi yaad karke hassi aati hai. Tu boli thi "main zyada nahi khaati" aur phir sabse zyada tune hi khaye. Maine tujhe tease kiya, tune mujhe bura bhala kaha — aur tab se yahi hamari language hai. Jhagda karo, fir bhi sath raho.

Tu mujhe jitna bhi "annoying" bole, I know tu secretly jaanti hai ki tujhe meri aadat pad gayi hai 😂

Aur main bhi tujhe yeh baat kabhii directly nahi bolunga — isliye yahan likh diya ki tu read kare aur serious ho jaaye:

Tu bahut khaas hai Akansha. Seriously. Teri smile dekh ke lagta hai sab theek ho jaayega. Teri hansi sunke dil mein chain aata hai. Aur teri "lecture wali baat" bhi actually helpful hoti hai — par yeh tu never sunegi mujhse 😂

Ek baat aur — tu meri sagi behen nahi hai, yeh sach hai. Par sagi behen se badke hai tu mere liye. Sagi behen toh khoon ka rishta hota hai — aur yeh rishta? Yeh dil ka rishta hai. Aur dil ke rishte kabhi toote nahi karte. 💙

Tujhse koi ummeed nahi, koi expectation nahi — bas yeh chahta hoon ki tu hamesha khush rahe. Teri zindagi mein itni hassi ho ki room bhar jaaye. Itni sehat ho ki kabhi kisi ki zarurat na pade. Aur jab bhi zindagi mushkil lage — yaad rakh, tera yeh bhai hamesha khada hai tere peeche. 🫂

Hamesha sath rahe hum. Hamesha. Train ne mila diya tha — ab koi nahi tod sakta yeh dosti. ❤️

Teraa yeh bhai hamesha tere saath hai. Ladega bhi, tease bhi karega — par jab bhi koi mushkil aaye, ek call karna. Bas.

Happy Birthday once again 🎉
Tera pagal, annoying, aur sabse best bhai 💙`;

export default function SpecialMessage() {
  const [displayedText, setDisplayedText] = useState('');
  const [started, setStarted] = useState(false);
  const [inView, setInView] = useState(false);
  const [ref, setRef] = useState(null);

  useEffect(() => {
    if (!ref) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref]);

  useEffect(() => {
    if (!inView || started) return;
    setStarted(true);

    let i = 0;
    const interval = setInterval(() => {
      if (i < MESSAGE.length) {
        setDisplayedText(MESSAGE.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 18);

    return () => clearInterval(interval);
  }, [inView, started]);

  return (
    <section style={{ padding: '60px 20px 80px', position: 'relative' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: '48px' }}
      >
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.8rem, 5vw, 3rem)',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #60a5fa, #a855f7, #ff6b9d)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Dil Ki Baat — Tere Bhai Ki Taraf Se 💙❤️
        </h2>
      </motion.div>

      {/* Glass card */}
      <motion.div
        ref={el => setRef(el)}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.2 }}
        style={{
          maxWidth: '780px',
          margin: '0 auto',
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '32px',
          padding: 'clamp(28px, 5vw, 56px)',
          boxShadow: '0 0 80px rgba(168,85,247,0.15), 0 20px 60px rgba(0,0,0,0.4)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative orbs */}
        <div style={{
          position: 'absolute', top: '-40px', right: '-40px',
          width: '200px', height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '-40px', left: '-40px',
          width: '200px', height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,157,0.2), transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* Quote open */}
        <div style={{
          fontFamily: 'var(--font-script)',
          fontSize: '6rem',
          color: 'rgba(168,85,247,0.3)',
          lineHeight: 1,
          marginBottom: '-20px',
          marginTop: '-10px',
        }}>"</div>

        <pre style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(0.9rem, 2vw, 1.05rem)',
          lineHeight: 1.9,
          color: 'rgba(255,255,255,0.85)',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          position: 'relative',
          zIndex: 1,
        }}>
          {displayedText}
          {started && displayedText.length < MESSAGE.length && (
            <span style={{
              display: 'inline-block',
              width: '2px',
              height: '1.1em',
              background: 'var(--pink)',
              marginLeft: '2px',
              verticalAlign: 'middle',
              animation: 'blink 0.8s step-end infinite',
            }} />
          )}
        </pre>

        <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>

        {/* Quote close */}
        <div style={{
          fontFamily: 'var(--font-script)',
          fontSize: '6rem',
          color: 'rgba(255,107,157,0.3)',
          lineHeight: 1,
          textAlign: 'right',
          marginTop: '-20px',
          marginBottom: '-20px',
        }}>"</div>
      </motion.div>
    </section>
  );
}
