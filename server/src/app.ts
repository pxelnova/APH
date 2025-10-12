import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import authRoutes from './routes/auth';
import eventRoutes from './routes/events';
import patientRoutes from './routes/patients';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/auth', authRoutes);
app.use('/events', eventRoutes);
app.use('/patients', patientRoutes);

app.get('/health', (_, res) => res.json({ status: 'ok' }));

export default app;
