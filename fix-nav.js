const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'app', 'tours');
const files = [];
function walk(d) {
    fs.readdirSync(d).forEach(f => {
        const p = path.join(d, f);
        if (fs.statSync(p).isDirectory()) walk(p);
        else if (p.endsWith('.tsx')) files.push(p);
    });
}
walk(dir);
const missingCode = `
const navLinks = [
  { href: '#resumen', label: 'Resumen' },
  { href: '#ruta', label: 'Ruta' },
  { href: '#itinerario', label: 'Itinerario' },
  { href: '#experiencias', label: 'Experiencias' },
  { href: '#galeria', label: 'Galería' },
  { href: '#incluido', label: 'Incluido' },
  { href: '#info', label: 'Info' },
  { href: '#opiniones', label: 'Opiniones' },
  { href: '#faq', label: 'FAQ' },
];
const whatsappUrl = "https://wa.me/34600000000";
`;
files.forEach(f => {
    let c = fs.readFileSync(f, 'utf8');
    if (c.includes('navLinks.map') && !c.includes('const navLinks =')) {
        const idx = c.indexOf('export default function');
        if (idx !== -1) {
            c = c.slice(0, idx) + missingCode + '\n' + c.slice(idx);
            fs.writeFileSync(f, c);
            console.log('✅ Fixed: ' + path.basename(path.dirname(f)));
        }
    }
});
console.log('Done!');
