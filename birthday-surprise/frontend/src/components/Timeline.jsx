import { motion } from 'framer-motion';

const TIMELINE_ITEMS = [
  {
    emoji: '🚂',
    title: 'Train Mein Pehli Mulaqaat',
    desc: 'Ek random train journey, ek random seat — aur ek aise insaan se milna jisne poori zindagi badal di. Sochta hoon aaj bhi, agar woh train miss ho jaati toh? Shayad yeh sab nahi hota. Khuda ka shukar hai train waqt pe thi! 😄',
    color: '#ff6b9d',
    side: 'left',
  },
  {
    emoji: '🥟',
    title: 'Woh Pehla Momo Wala Din',
    desc: 'Yaad hai? Pehli baar bahar mile the toh momos khaane gaye the. Tu boli "main bahut kam khaati hoon" — aur phir tune sabse zyada khaye 😂 Maine tujhe tease kiya, tune mujhe bura bhala kaha, aur tab se yahi hamara routine ban gaya!',
    color: '#a855f7',
    side: 'right',
  },
  {
    emoji: '😂',
    title: 'Ladte Hain, Pyaar Karte Hain',
    desc: 'Humne ek doosre ko itna tease kiya hai ki count karna mushkil hai. Tu mujhe "annoying bhai" bolti hai, main tujhe "pagal behen" bolta hoon — aur phir bhi dono roz baat karte hain. Yahi toh asli friendship hai na? 🤣',
    color: '#60a5fa',
    side: 'left',
  },
  {
    emoji: '📱',
    title: 'Video Calls Ka Silsila',
    desc: 'Kabhi kabhi sirf tujhe dekhne ke liye call karta hoon aur tu shuru se hi lecture dena shuru kar deti hai 😂. Phir bhi woh calls din ki sabse achi cheez hoti hain. Teri awaaz sunke dil khush ho jaata hai, seriously.',
    color: '#22d3ee',
    side: 'right',
  },
  {
    emoji: '🫂',
    title: 'Bhai-Behen Ka Rishta',
    desc: 'Tu meri best friend hai, par feel karti hai jaise ek behen ho. Jo baat kisi ko nahi bolta woh tujhe bolta hoon. Aur tu bhi aisa hi karti hai. Yeh rishta words mein describe karna mushkil hai — bus dil jaanta hai. 💕',
    color: '#fbbf24',
    side: 'left',
  },
  {
    emoji: '🌟',
    title: 'Aaj Bhi, Hamesha Bhi',
    desc: 'Train se shuru hua safar aaj bhi jaari hai. Aur jab bhi tujhe koi pareshan kare, bata dena — bhai hoon na. Apni problem solve karna aata hai — bhai ka guarantee hai! 😤❤️',
    color: '#f472b6',
    side: 'right',
  },
];

function TimelineCard({ item, index }) {
  const isLeft = item.side === 'left';

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.65, delay: 0.1 }}
      viewport={{ once: true, amount: 0.3 }}
      className="timeline-row"
      style={{
        display: 'flex',
        justifyContent: isLeft ? 'flex-start' : 'flex-end',
        paddingBottom: '40px',
        position: 'relative',
      }}
    >
      {/* Card */}
      <motion.div
        whileHover={{ scale: 1.03, translateY: -4 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="timeline-card"
        style={{
          width: 'min(420px, 90%)',
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(20px)',
          border: `1px solid ${item.color}33`,
          borderRadius: '24px',
          padding: '28px',
          boxShadow: `0 0 40px ${item.color}18, 0 8px 32px rgba(0,0,0,0.3)`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Color accent top */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
          background: `linear-gradient(90deg, ${item.color}, transparent)`,
        }} />

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
          <motion.span
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
            style={{ fontSize: '2rem', flexShrink: 0 }}
          >
            {item.emoji}
          </motion.span>
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.15rem',
              fontWeight: 700,
              color: item.color,
              marginBottom: '8px',
              textShadow: `0 0 20px ${item.color}55`,
            }}>
              {item.title}
            </h3>
            <p style={{
              fontFamily: 'var(--font-body)',
              color: 'rgba(255,255,255,0.65)',
              fontSize: '0.95rem',
              lineHeight: 1.65,
            }}>
              {item.desc}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
        viewport={{ once: true }}
        className="timeline-dot"
        style={{
          position: 'absolute',
          left: '50%',
          top: '28px',
          transform: 'translateX(-50%)',
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          background: item.color,
          boxShadow: `0 0 20px ${item.color}, 0 0 40px ${item.color}55`,
          zIndex: 2,
        }}
      />
    </motion.div>
  );
}

export default function Timeline() {
  return (
    <section style={{ padding: '60px 20px 80px', position: 'relative' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: '60px' }}
      >
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.8rem, 5vw, 3rem)',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #fbbf24, #f472b6, #a855f7)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '12px',
        }}>
          Our Story So Far 📖
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-body)', fontSize: '1rem' }}>
          Train se shuru hua tha safar — aur ab yeh dosti hamesha chalti rahegi 🚂💕
        </p>
      </motion.div>

      {/* Timeline container */}
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        position: 'relative',
      }}>
        {/* Vertical line */}
        <div
          className="timeline-line"
          style={{
            position: 'absolute',
            left: '50%',
            top: 0, bottom: 0,
            width: '2px',
            background: 'linear-gradient(180deg, #ff6b9d, #a855f7, #60a5fa, #22d3ee)',
            transform: 'translateX(-50%)',
            opacity: 0.4,
          }}
        />

        {TIMELINE_ITEMS.map((item, i) => (
          <TimelineCard key={i} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
