const bcrypt = require('bcrypt');
const { User } = require('../models');

exports.signup = async (req, res) => {
  try {
    const { name, email, password, mobile_number } = req.body;
    if (!name || !email || !password || !mobile_number) {
      return res.status(400).json({ error: 'Missing fields' });
    }
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ error: 'Email already registered' });

    const password_hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password_hash, mobile_number });

    req.session.userId = user.id;   // ← fixed
    res.status(201).json({ id: user.id, name: user.name, email: user.email });  // ← fixed
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    req.session.userId = user.id;   // ← fixed
    res.json({ id: user.id, name: user.name, email: user.email });  // ← fixed
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out' });
  });
};

exports.me = async (req, res) => {
  const user = await User.findByPk(req.session.userId, {
    attributes: ['id', 'name', 'email']   // ← fixed
  });
  res.json(user);
};