const { randomUUID: uuidv4 } = require('crypto');
const { query, get, run } = require('../config/db');

const getCategories = async (req, res) => {
  try {
    const categories = await query(`
      SELECT c.*, COUNT(p.id) AS product_count 
      FROM categories c
      LEFT JOIN products p ON p.category_id = c.id AND p.status = 'approved'
      GROUP BY c.id
      ORDER BY c.featured DESC, c.name ASC
    `);
    res.json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to retrieve categories.', error: error.message });
  }
};

const createCategory = async (req, res) => {
  try {
    const { name, icon, image, description, featured = 0 } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required.' });
    }

    const baseSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const slug = baseSlug || `cat-${Date.now().toString(36)}`;
    const id = uuidv4();

    await run(
      `INSERT INTO categories (id, name, slug, icon, image, description, featured)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, name, slug, icon || 'Layers', image || '', description || '', featured ? 1 : 0]
    );

    const category = await get('SELECT * FROM categories WHERE id = ?', [id]);
    res.status(201).json({ success: true, message: 'Category created successfully!', category });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create category.', error: error.message });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, icon, image, description, featured } = req.body;

    await run(
      `UPDATE categories 
       SET name = COALESCE(?, name),
           icon = COALESCE(?, icon),
           image = COALESCE(?, image),
           description = COALESCE(?, description),
           featured = COALESCE(?, featured)
       WHERE id = ?`,
      [name, icon, image, description, featured, id]
    );

    const updated = await get('SELECT * FROM categories WHERE id = ?', [id]);
    res.json({ success: true, message: 'Category updated successfully!', category: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update category.' });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await run('DELETE FROM categories WHERE id = ?', [id]);
    res.json({ success: true, message: 'Category deleted successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete category.' });
  }
};

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
};
