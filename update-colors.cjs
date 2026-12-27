const fs = require('fs');
const path = require('path');

const replacements = [
  // index.css variables
  { file: 'src/index.css', from: /--bg: #ffffff;/g, to: '--bg: #fff8f0;' },
  { file: 'src/index.css', from: /--text: #0a0a0a;/g, to: '--text: #1e1e24;' },
  { file: 'src/index.css', from: /--off-white: #f7f6f1;/g, to: '--off-white: #f5ece2;' },
  { file: 'src/index.css', from: /--border: #e8e8e8;/g, to: '--border: #e8dfd5;' },
  { file: 'src/index.css', from: /--accent: #c8f135;/g, to: '--accent: #92140c;' },
  
  // Navbar.module.css
  { file: 'src/components/Navbar.module.css', from: /rgba\(255, 255, 255, 0.88\)/g, to: 'rgba(255, 248, 240, 0.88)' },
  { file: 'src/components/Navbar.module.css', from: /#ffffff/g, to: '#fff8f0' },

  // Hero.module.css (Dark mode section)
  { file: 'src/components/Hero/Hero.module.css', from: /#0f0e0c/g, to: '#1e1e24' },
  { file: 'src/components/Hero/Hero.module.css', from: /rgba\(15, 14, 12, 0.9\)/g, to: 'rgba(30, 30, 36, 0.9)' },
  { file: 'src/components/Hero/Hero.module.css', from: /#ffffff/g, to: '#fff8f0' },
  { file: 'src/components/Hero/Hero.module.css', from: /rgba\(255,255,255/g, to: 'rgba(255, 248, 240' },
  { file: 'src/components/Hero/Hero.module.css', from: /rgba\(10,10,10,0.85\)/g, to: 'rgba(30, 30, 36, 0.85)' },

  // HeroScene.jsx
  { file: 'src/components/Hero/HeroScene.jsx', from: /#0a0f1e/g, to: '#1e1e24' }, // Monitor screen
  { file: 'src/components/Hero/HeroScene.jsx', from: /#1a2a5e/g, to: '#92140c' }, // Monitor glow
  { file: 'src/components/Hero/HeroScene.jsx', from: /#0a0a0a/g, to: '#1e1e24' }, // Hover labels bg
  { file: 'src/components/Hero/HeroScene.jsx', from: /#c8f135/g, to: '#92140c' }, // Keyboard key
  { file: 'src/components/Hero/HeroScene.jsx', from: /#f2ede4/g, to: '#fff8f0' }, // Desk surface
  { file: 'src/components/Hero/HeroScene.jsx', from: /#ffffff/g, to: '#fff8f0' }, // Hover labels text

  // Cursor.module.css
  { file: 'src/components/Cursor.module.css', from: /#0a0a0a/g, to: 'var(--text)' },

  // Marquee.module.css
  { file: 'src/components/Marquee.module.css', from: /#ffffff/g, to: '#fff8f0' },

  // Portrait.module.css
  { file: 'src/components/Portrait.module.css', from: /#0a0a0a/g, to: '#1e1e24' },
  { file: 'src/components/Portrait.module.css', from: /#ffffff/g, to: '#fff8f0' },
  { file: 'src/components/Portrait.module.css', from: /rgba\(255,255,255/g, to: 'rgba(255, 248, 240' },

  // ProjectRow.module.css
  { file: 'src/components/Work/ProjectRow.module.css', from: /#ffffff/g, to: '#fff8f0' },
  { file: 'src/components/Work/ProjectRow.module.css', from: /rgba\(255,255,255/g, to: 'rgba(255, 248, 240' },

  // Process.module.css
  { file: 'src/components/Process.module.css', from: /#ffffff/g, to: '#fff8f0' },
  { file: 'src/components/Process.module.css', from: /rgba\(255,255,255/g, to: 'rgba(255, 248, 240' },

  // Visuals.module.css
  { file: 'src/components/Visuals.module.css', from: /rgba\(10, 10, 10, 0.5\)/g, to: 'rgba(30, 30, 36, 0.5)' },
  { file: 'src/components/Visuals.module.css', from: /#ffffff/g, to: '#fff8f0' },

  // Contact.module.css
  { file: 'src/components/Contact.module.css', from: /#ffffff/g, to: '#fff8f0' },

  // Footer.module.css
  { file: 'src/components/Footer.module.css', from: /#ffffff/g, to: '#fff8f0' },
  { file: 'src/components/Footer.module.css', from: /rgba\(255,255,255/g, to: 'rgba(255, 248, 240' },
];

replacements.forEach(({ file, from, to }) => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(from, to);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
  }
});
