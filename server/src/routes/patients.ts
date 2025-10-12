import { Router } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';
import { prisma } from '../services/prisma';

const router = Router();

router.use(authenticate);

router.get('/', async (req: AuthRequest, res) => {
  const patients = await prisma.patient.findMany({
    where: { userId: req.userId },
    include: { contacts: true }
  });
  res.json(patients);
});

router.post('/', async (req: AuthRequest, res) => {
  const patient = await prisma.patient.create({
    data: {
      name: req.body.name,
      room: req.body.room,
      notes: req.body.notes,
      userId: req.userId!
    }
  });
  res.json(patient);
});

router.post('/:id/contacts', async (req: AuthRequest, res) => {
  const contact = await prisma.contact.create({
    data: {
      name: req.body.name,
      phone: req.body.phone,
      email: req.body.email,
      relation: req.body.relation,
      patientId: req.params.id
    }
  });
  res.json(contact);
});

export default router;
