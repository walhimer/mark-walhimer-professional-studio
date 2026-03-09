const fs = require('fs-extra');
const path = require('path');

const branch = process.argv[2] || 'main';
const style = branch.replace('-art', '');
const out = path.join('builds', branch);

fs.emptyDirSync(out);
fs.copySync('template', out);
fs.copySync(path.join('assets', style), path.join(out, 'assets'));

console.log(`✅ Built ${branch} → ${out}`);
