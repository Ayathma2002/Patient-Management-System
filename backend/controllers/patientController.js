const db = require('../db');

const createPatient = async (req, res) => {
  try {
    const { full_name, email, telephone, gender, address, nic_passport } = req.body;
    const sql = `INSERT INTO patients (full_name, email, telephone, gender, address, nic_passport)
                 VALUES (?, ?, ?, ?, ?, ?)`;
    const [result] = await db.query(sql, [full_name, email, telephone, gender, address, nic_passport]);
    res.status(201).json({ id: result.insertId, message: 'Patient added successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'DB Error' });
  }
};

const getPatients = async (req, res) => {
  try {
    const search = req.query.q || '';
    const sql = `
      SELECT * FROM patients
      WHERE full_name LIKE ? OR email LIKE ?
      ORDER BY created_at DESC
    `;
    const [rows] = await db.query(sql, [`%${search}%`, `%${search}%`]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'DB Error' });
  }
};

const getPatientById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM patients WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Patient not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'DB Error' });
  }
};

const updatePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, email, telephone, gender, address, nic_passport } = req.body;
    const sql = `
      UPDATE patients
      SET full_name = ?, email = ?, telephone = ?, gender = ?, address = ?, nic_passport = ?, updated_at = NOW()
      WHERE id = ?
    `;
    const [result] = await db.query(sql, [full_name, email, telephone, gender, address, nic_passport, id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Patient not found' });
    res.json({ message: 'Patient updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'DB Error' });
  }
};

const deletePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM patients WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Patient not found' });
    res.json({ message: 'Patient deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'DB Error' });
  }
};

module.exports = {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient
};
