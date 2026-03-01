const fs = require('fs');
const http = require('https');

http.get('https://www.flowsly.io/assets/images/logo.svg', (res) => {
    let rawData = '';
    res.on('data', (chunk) => { rawData += chunk; });
    res.on('end', () => {
        const base64String = rawData.split('href="data:image/png;base64,')[1].split('"')[0];
        const buffer = Buffer.from(base64String, 'base64');
        fs.writeFileSync('logo.png', buffer);
        console.log("Saved logo.png");
    });
});
