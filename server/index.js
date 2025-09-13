const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const pinoHttp = require('pino-http');
const { v4: uuidv4 } = require('uuid');
const { z } = require('zod');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
// Security & perf
app.use(helmet());
app.use(compression());
app.use(cors({ origin: true, credentials: true }));
// Logging
app.use(pinoHttp({
  transport: { target: 'pino-pretty', options: { colorize: true, translateTime: 'SYS:standard' } },
  autoLogging: true
}));
// Body parser
app.use(express.json());
// Basic rate limit
app.use(rateLimit({ windowMs: 60 * 1000, max: 120 }));

// In-memory data (demo)
const state = {
  users: {},
  counselors: [],
  bookings: [],
};

// Seed counselors
state.counselors = [
  { id: 'c1', name: 'Dr. Priya Sharma', specializations: ['Anxiety', 'Academic Stress'], location: 'Campus Counseling Center', languages: ['English', 'Hindi'] },
  { id: 'c2', name: 'Dr. Rajesh Kumar', specializations: ['Trauma', 'Crisis'], location: 'Campus Health Center', languages: ['English', 'Bengali'] },
  { id: 'c3', name: 'Dr. Anita Patel', specializations: ['Relationships', 'Eating Disorders'], location: 'Student Wellness Center', languages: ['English', 'Gujarati'] },
];

// Schemas
const CreateBookingSchema = z.object({
  userId: z.string().min(3),
  counselorId: z.string().min(2),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  slotId: z.string().min(3)
});

// OpenAPI (minimal)
const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: { title: 'Mindful Campus API', version: '1.0.0' }
  },
  apis: []
});
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Anonymous login
app.post('/api/auth/anonymous', (req, res) => {
  const userId = `anon_${uuidv4().slice(0, 8)}`;
  const user = { id: userId, displayName: 'Anonymous User' };
  state.users[userId] = user;
  res.json(user);
});

// Counselors list
app.get('/api/counselors', (req, res) => {
  const { q, page = 1, pageSize = 20 } = req.query;
  let list = state.counselors;
  if (q) {
    const query = String(q).toLowerCase();
    list = list.filter(c =>
      c.name.toLowerCase().includes(query) ||
      c.location.toLowerCase().includes(query) ||
      c.languages.join(',').toLowerCase().includes(query) ||
      c.specializations.join(',').toLowerCase().includes(query)
    );
  }
  const p = Math.max(1, parseInt(page));
  const ps = Math.max(1, Math.min(100, parseInt(pageSize)));
  const start = (p - 1) * ps;
  const items = list.slice(start, start + ps);
  res.json({ items, total: list.length, page: p, pageSize: ps });
});

// Available slots for counselor and date (returns demo slots)
app.get('/api/counselors/:id/slots', (req, res) => {
  const { id } = req.params;
  const { date } = req.query; // YYYY-MM-DD
  if (!state.counselors.find(c => c.id === id)) return res.status(404).json({ error: 'Counselor not found' });
  const base = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
  const slots = base.filter((_, i) => (date?.charCodeAt(0) + i) % 2 === 0).map((start, idx) => ({ id: `${id}_${date}_${idx}`, startTime: start, duration: start === '11:00' ? 30 : 50, type: start === '16:00' ? 'Group Session' : 'Individual Session' }));
  res.json(slots);
});

// Create booking
app.post('/api/bookings', (req, res) => {
  const parsed = CreateBookingSchema.safeParse(req.body || {});
  if (!parsed.success) {
    return res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() });
  }
  const { userId, counselorId, date, slotId } = parsed.data;
  const id = uuidv4();
  const booking = { id, userId, counselorId, date, slotId, createdAt: new Date().toISOString() };
  state.bookings.push(booking);
  res.status(201).json(booking);
});

// List bookings for a user
app.get('/api/users/:userId/bookings', (req, res) => {
  const { userId } = req.params;
  res.json(state.bookings.filter(b => b.userId === userId));
});

// Error handler (last)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  req.log?.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));


