import fs from 'fs'
let s = fs.readFileSync('index.html', 'utf8')
if (s.includes('/* FOND FIXE NOEL */')) { console.log('✅ déjà en place'); process.exit(0) }
s = s.replace('</style>', `  /* FOND FIXE NOEL */
  body {
    background-image: linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,.55)), url('noel/noel.jpg');
    background-size: cover;
    background-position: center 20%;
    background-repeat: no-repeat;
    background-attachment: fixed;
  }
  @media (max-width: 600px) {
    body { background-position: 62% 15%; }
  }
</style>`)
fs.writeFileSync('index.html', s)
console.log('✅ fond fixé')
