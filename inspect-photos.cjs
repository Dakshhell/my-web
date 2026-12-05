const fs = require('fs');
const j = JSON.parse(fs.readFileSync('jd-photos.json', 'utf8'));
const pp = j.props.pageProps;
console.log(Object.keys(pp));
const text = JSON.stringify(pp);
const matches = [...text.matchAll(/https:\/\/content\.jdmagicbox[^"']+\.jpg/g)].map((m) => m[0]);
console.log([...new Set(matches)].slice(0, 40));
