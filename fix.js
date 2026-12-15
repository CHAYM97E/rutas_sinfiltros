const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(filePath));
        } else if (filePath.endsWith('.tsx')) {
            results.push(filePath);
        }
    });
    return results;
}

const targetDir = path.join(__dirname, 'app', 'tours');
const files = walk(targetDir);
let count = 0;

console.log("Jari nssayb tours... ⏳\n");

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // نتحققو واش الملف فيه function RouteMap قديم
    if (!/function\s+RouteMap\s*\(/.test(content)) {
        return; // ما كاينش function قديم فـ هاد الملف
    }
    
    // 1. نمسحو function RouteMap القديم (من "function RouteMap" حتى لـ "}" الأخير ديالو)
    // نبحثو على "function RouteMap(" و نمسحو حتى لـ آخر "}" قبل "export default"
    const funcStart = content.indexOf('function RouteMap(');
    if (funcStart === -1) return;
    
    // نلقاو آخر "}" قبل "export default"
    const exportDefaultPos = content.indexOf('export default', funcStart);
    if (exportDefaultPos === -1) return;
    
    // نمسحو من function RouteMap حتى لـ export default
    const beforeFunc = content.substring(0, funcStart);
    const afterFunc = content.substring(exportDefaultPos);
    
    content = beforeFunc + afterFunc;
    
    // 2. نزيدو الـ import الجديد فـ اللول
    const newImport = `import dynamic from "next/dynamic";
const RouteMap = dynamic(() => import("@/components/RouteMap"), { ssr: false });

`;
    
    // نلقاو فين كاين أول import و نزيدو من بعدو
    const firstImportPos = content.indexOf('import ');
    if (firstImportPos !== -1) {
        const beforeFirstImport = content.substring(0, firstImportPos);
        const afterFirstImport = content.substring(firstImportPos);
        content = beforeFirstImport + newImport + afterFirstImport;
    }
    
    fs.writeFileSync(file, content, 'utf8');
    console.log('✅ Fixed: ' + path.basename(path.dirname(file)));
    count++;
});

console.log('\n🎉 Tmam! Ssaft ' + count + ' dyal tours.');