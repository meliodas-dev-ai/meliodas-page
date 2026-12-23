import fs from 'fs'
let s = fs.readFileSync('index.html', 'utf8')
if (s.includes('/* TRANSPARENCE NOEL */')) { console.log('✅ déjà en place'); process.exit(0) }
s = s.replace('</style>', `  /* TRANSPARENCE NOEL */
  body { background: linear-gradient(180deg, rgba(0,0,0,.15), rgba(0,0,0,.35)), url('noel/noel.jpg') center top / cover no-repeat fixed; }
  .carte { background: rgba(0,0,0,.18); backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px); }
  .stat { background: rgba(0,0,0,.15); }
  .srv { background: rgba(0,0,0,.15); }
  .liens a { background: rgba(0,0,0,.15); backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px); }
</style>`)
fs.writeFileSync('index.html', s)
console.log('✅ transparence ajustée')
