const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;
const dataPath = './data.json';

app.use(express.static('public'));

app.get('/', (req, res) => {
    const message = "Hello World";
    
    let data = [];
    if (fs.existsSync(dataPath)) {
        const fileContent = fs.readFileSync(dataPath, 'utf8');
        data = fileContent ? JSON.parse(fileContent) : [];
    }
    
    const newData = { log: message };
    data.push(newData);
    
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
    
    res.send(message);
});

app.get('/submit', (req, res) => {
    const message = req.query.text || "Hello World";
    
    let data = [];
    if (fs.existsSync(dataPath)) {
        const fileContent = fs.readFileSync(dataPath, 'utf8');
        data = fileContent ? JSON.parse(fileContent) : [];
    }
    
    const newData = { log: message };
    data.push(newData);
    
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
    
    res.json({ success: true, message: message });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});