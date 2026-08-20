const { dbQuery } = require('../config/db');

async function getPackages(req, res, next) {
  try {
    const { category, search } = req.query;
    let sql = 'SELECT * FROM packages WHERE available = 1';
    let params = [];

    if (category && category !== 'all') {
      sql += ' AND LOWER(category) = LOWER(?)';
      params.push(category);
    }

    if (search && search.trim() !== '') {
      sql += ' AND (LOWER(title) LIKE LOWER(?) OR LOWER(destination) LIKE LOWER(?))';
      const q = `%${search.trim()}%`;
      params.push(q, q);
    }

    sql += ' ORDER BY featured DESC, created_at DESC';

    const rawPackages = await dbQuery.all(sql, params);

    // Parse JSON string fields
    const packages = rawPackages.map(p => ({
      ...p,
      pricePkr: p.price,
      inclusions: typeof p.inclusions === 'string' ? JSON.parse(p.inclusions || '[]') : p.inclusions,
      exclusions: typeof p.exclusions === 'string' ? JSON.parse(p.exclusions || '[]') : p.exclusions,
      itinerary: typeof p.itinerary === 'string' ? JSON.parse(p.itinerary || '[]') : p.itinerary
    }));

    res.json({ success: true, count: packages.length, packages });
  } catch (err) {
    next(err);
  }
}

async function getPackageById(req, res, next) {
  try {
    const { id } = req.params;
    const pkg = await dbQuery.get('SELECT * FROM packages WHERE id = ?', [id]);

    if (!pkg) {
      return res.status(404).json({ success: false, message: 'Package not found.' });
    }

    pkg.pricePkr = pkg.price;
    pkg.inclusions = typeof pkg.inclusions === 'string' ? JSON.parse(pkg.inclusions || '[]') : pkg.inclusions;
    pkg.exclusions = typeof pkg.exclusions === 'string' ? JSON.parse(pkg.exclusions || '[]') : pkg.exclusions;
    pkg.itinerary = typeof pkg.itinerary === 'string' ? JSON.parse(pkg.itinerary || '[]') : pkg.itinerary;

    res.json({ success: true, package: pkg });
  } catch (err) {
    next(err);
  }
}

async function createPackage(req, res, next) {
  try {
    const {
      title, destination, category, duration, price, hotel, flight, transport, meals, description, image, featured, haram_distance
    } = req.body;

    if (!title || !destination || !category || !price || !image) {
      return res.status(400).json({ success: false, message: 'Title, destination, category, price, and image URL are required.' });
    }

    const id = `pkg-${Date.now()}`;
    const inclusions = JSON.stringify(req.body.inclusions || ["Hotel Stay", "Flight Ticket", "Breakfast"]);
    const exclusions = JSON.stringify(req.body.exclusions || ["Personal Shopping"]);
    const itinerary = JSON.stringify(req.body.itinerary || ["Day 1: Arrival", "Day 2: City Tour", "Day 3: Departure"]);

    await dbQuery.run(
      `INSERT INTO packages 
      (id, title, destination, category, duration, price, hotel, flight, transport, meals, description, inclusions, exclusions, itinerary, image, featured, haram_distance)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, title, destination, category, duration || '5 Days / 4 Nights', price, hotel || '4 Star Hotel',
        flight || 'Direct Flight', transport || 'Luxury Transport', meals || 'Daily Breakfast', description || '',
        inclusions, exclusions, itinerary, image, featured ? 1 : 0, haram_distance || null
      ]
    );

    res.status(201).json({ success: true, message: 'Package created successfully!', packageId: id });
  } catch (err) {
    next(err);
  }
}

async function updatePackage(req, res, next) {
  try {
    const { id } = req.params;
    const { title, price, hotel, available, featured } = req.body;

    await dbQuery.run(
      `UPDATE packages SET 
      title = COALESCE(?, title),
      price = COALESCE(?, price),
      hotel = COALESCE(?, hotel),
      available = COALESCE(?, available),
      featured = COALESCE(?, featured),
      updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`,
      [title, price, hotel, available, featured, id]
    );

    res.json({ success: true, message: 'Package updated successfully.' });
  } catch (err) {
    next(err);
  }
}

async function deletePackage(req, res, next) {
  try {
    const { id } = req.params;
    await dbQuery.run('DELETE FROM packages WHERE id = ?', [id]);
    res.json({ success: true, message: 'Package deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { getPackages, getPackageById, createPackage, updatePackage, deletePackage };
