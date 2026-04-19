const {nanoid} = require('nanoid');
// import database model
const Url = require('../models/url');
async function createUrl(req, res) {
    const body = req.body;
    if (!body.originalUrl) {
        return res.status(400).json({ error: 'Original URL is required' });
    }
    const shortId = nanoid(8);
    await Url.create({
        shortId: shortId,
        originalUrl: req.body.originalUrl,
        visitHistory: [],
    });
   
    return res.status(201).json({ id: shortId });
}
module.exports = {
    createUrl,
};