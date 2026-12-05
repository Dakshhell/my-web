const fs = require('fs');
const j = JSON.parse(fs.readFileSync('jd-photos.json', 'utf8'));
const g = j.props.pageProps.gallery;
console.log(JSON.stringify(g, null, 2).slice(0, 20000));
