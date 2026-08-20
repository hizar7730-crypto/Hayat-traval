const { dbQuery } = require('../config/db');

async function getDestinations(req, res, next) {
  try {
    const destinations = await dbQuery.all('SELECT * FROM destinations ORDER BY featured DESC, name ASC');
    const formatted = destinations.map(d => ({
      ...d,
      country: d.country || d.name,
      startPrice: d.start_price,
      desc: d.description
    }));
    res.json({ success: true, count: formatted.length, destinations: formatted });
  } catch (err) {
    next(err);
  }
}

async function createDestination(req, res, next) {
  try {
    const { name, country, description, image, start_price, rating, featured } = req.body;
    if (!name || !image) {
      return res.status(400).json({ success: false, message: 'Name and image URL are required.' });
    }

    const result = await dbQuery.run(
      'INSERT INTO destinations (name, country, description, image, start_price, rating, featured) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, country || name, description || '', image, start_price || 0, rating || 4.8, featured ? 1 : 0]
    );

    res.status(201).json({ success: true, message: 'Destination created.', destinationId: result.id });
  } catch (err) {
    next(err);
  }
}

module.exports = { getDestinations, createDestination };
