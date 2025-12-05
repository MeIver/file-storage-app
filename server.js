const express = require('express');
const multer = require('multer');
const _ = require('lodash');
const jwt = require('jsonwebtoken');
const morgan = require('morgan');

const app = express();
const PORT = 3000;

app.use(morgan('combined'));
app.use(express.static('public'));

// 简单的文件存储
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${file.originalname}`;
        cb(null, uniqueName);
    }
});

const upload = multer({ storage });

let files = [];

app.get('/api/files', (req, res) => {
    res.json(files);
});

app.post('/api/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: '没有上传文件' });
    }

    const fileInfo = {
        id: _.uniqueId('file_'),
        filename: req.file.filename,
        originalname: req.file.originalname,
        size: req.file.size,
        uploadedAt: new Date()
    };

    files.push(fileInfo);
    res.json(fileInfo);
});

app.listen(PORT, () => {
    console.log(`文件存储应用运行在 http://localhost:${PORT}`);
});