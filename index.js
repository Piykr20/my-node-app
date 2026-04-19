const express = require('express');
const urlRoutes = require('./routes/url');
const {connectDB} = require('./connect');

const app = express();
const port = 3000;

connectDB('mongodb://localhost:27017/url-shortener')
app.use("/urls", urlRoutes);
app.listen(port, () => {  console.log(`Server is running on http://localhost:${port}`);
});