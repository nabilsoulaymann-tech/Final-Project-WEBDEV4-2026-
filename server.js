
const express = require('express');
const app = express();
const fs = require('fs');
const multer = require('multer');
const path = require('path');

app.use(express.static(path.join(__dirname, 'frontend')));

const uploadDir = path.join(__dirname, 'upload');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function(req, file, cb) {
        const uniquename = Date.now() + '-' + path.basename(file.originalname);
        cb(null, uniquename);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }
});

app.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('no file');
    }
    res.send('DONE');
});



const apiSchoolName = {
    fetchSchool: function (city) {
        const base = 'https://nominatim.openstreetmap.org/search';
        const siso = new URLSearchParams({
            q: `schools in ${city}`,
            countrycodes: 'lb',
            format: 'json',
            limit: '5'
        });
        const url = `${base}?${siso}`;

        return fetch(url, { headers: { 'User-Agent': 'LebanesePhysicsInstitute/1.0 (nabilsoulaymann@gmail.com)' } })
            .then((response) => {
                if (!response.ok) throw new Error(`Error ${response.status}`);
                return response.json();
            });
    }
};

app.get('/schools', (req, res) => {
    const city = (req.query.city || '').trim();
    if (!city) return res.json([]);

    apiSchoolName.fetchSchool(city)
        .then((data) => res.json(data))

});

const apiLibrary = {
    fetchBook: function (title) {
        const base = 'https://openlibrary.org/search.json';
        const params = new URLSearchParams({
            title: title,
            limit: '1',
            fields: 'title,cover_i'
        });
        const url = `${base}?${params}`;

        return fetch(url, { headers: { 'User-Agent': 'LebanesePhysicsInstitute/1.0 (nabilsoulaymann@gmail.com)' } })
            .then((response) => {
    
                return response.json();
            });
    }
};

app.get('/library', (req, res) => {
    const book = (req.query.q || '').trim();
    if (!book) return res.json({ title: 'Type a book title', imgid: null });

    apiLibrary.fetchBook(book)
        .then((data) => {
             data.docs[0];
            res.json({
                title: data.docs[0].title,
                imgid: data.docs[0].cover_i
            });
        })

});
app.listen(3000, () => {
    console.log('hello');
});