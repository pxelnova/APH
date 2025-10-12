import { Router } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';
import { prisma } from '../services/prisma';

const router = Router();

router.use(authenticate);

router.get('/', async (req: AuthRequest, res) => {
  const events = await prisma.event.findMany({ where: { userId: req.userId }, orderBy: { start: 'asc' } });
  res.json(events);
});

router.post('/', async (req: AuthRequest, res) => {
  const event = await prisma.event.create({
    data: {
      title: req.body.title,
      description: req.body.description,
      start: new Date(req.body.start),
      end: req.body.end ? new Date(req.body.end) : undefined,
      location: req.body.location,
      reminderMin: req.body.reminderMin,
      userId: req.userId!,
      patientId: req.body.patientId
    }
  });
  res.json(event);
});

router.put('/:id', async (req: AuthRequest, res) => {
  const event = await prisma.event.update({
    where: { id: req.params.id },
    data: { ...req.body, updatedAt: new Date() }
  });
  res.json(event);
});

export default router;
