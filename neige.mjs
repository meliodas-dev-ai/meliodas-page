import fs from 'fs'
let s = fs.readFileSync('index.html', 'utf8')
if (s.includes('/* NEIGE */')) { console.log('✅ déjà en place'); process.exit(0) }
s = s.replace('</style>', `  /* NEIGE */
  body { background: #07070c !important; background-image: none !important; }
  .carte { background: rgba(16,12,24,.82) !important; backdrop-filter: blur(8px) !important; -webkit-backdrop-filter: blur(8px) !important; }
  .stat, .srv, .liens a { background: rgba(0,0,0,.35) !important; }
  .marque, h2, .sous, .noel { text-shadow: 0 0 6px rgba(255,255,255,.7), 0 0 14px rgba(180,220,255,.35); }
  .neige { position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
  .neige::before, .neige::after {
    content: ''; position: absolute; left: 0; right: 0; top: -200px; bottom: 0;
    background-image:
      radial-gradient(2px 2px at 20px 30px, #fff, transparent),
      radial-gradient(2px 2px at 90px 120px, #fff, transparent),
      radial-gradient(1.5px 1.5px at 150px 60px, #fff, transparent),
      radial-gradient(2.5px 2.5px at 210px 170px, #fff, transparent),
      radial-gradient(1.5px 1.5px at 280px 40px, #fff, transparent);
    background-size: 320px 320px;
    animation: tombe 14s linear infinite;
    opacity: .85;
  }
  .neige::after { background-size: 260px 260px; animation-duration: 22s; animation-delay: -7s; opacity: .55; }
  @keyframes tombe { from { transform: translateY(0); } to { transform: translateY(320px); } }
  main { position: relative; z-index: 1; }
  @media (prefers-reduced-motion: reduce) { .neige::before, .neige::after { animation: none; } }
</style>`)
s = s.replace('<body>', '<body>\n<div class="neige"></div>')
fs.writeFileSync('index.html', s)
console.log('✅ fond uni et neige ajoutés')
