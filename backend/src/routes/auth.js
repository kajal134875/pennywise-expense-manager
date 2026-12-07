import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import auth from '../middleware/auth.js';
const router = Router();
const validate = (req, res, next) => { const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg }); next(); };
router.post('/register', [body('name').trim().notEmpty().withMessage('Name is required'), body('email').isEmail().withMessage('Enter a valid email'), body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters')], validate, async (req, res, next) => {
  try { const { name, email, password } = req.body; if (await User.findOne({ email })) return res.status(409).json({ message: 'An account with this email already exists' }); const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) }); const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' }); res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } }); } catch (e) { next(e); }
});
router.post('/login', [body('email').isEmail().withMessage('Enter a valid email'), body('password').notEmpty().withMessage('Password is required')], validate, async (req, res, next) => {
  try { const user = await User.findOne({ email: req.body.email }).select('+password'); if (!user || !(await bcrypt.compare(req.body.password, user.password))) return res.status(401).json({ message: 'Incorrect email or password' }); const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' }); res.json({ token, user: { id: user._id, name: user.name, email: user.email } }); } catch (e) { next(e); }
});
router.get('/me', auth, async (req, res, next) => { try { const user = await User.findById(req.userId).select('name email'); if (!user) return res.status(404).json({ message: 'Account not found' }); res.json({ user: { id: user._id, name: user.name, email: user.email } }); } catch (e) { next(e); } });
export default router;
