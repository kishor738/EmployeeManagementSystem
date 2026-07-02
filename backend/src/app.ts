import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRoutes from './routes/auth.routes';
import leaveRoutes from './routes/leave.routes';
import managerRoutes from './routes/manager.routes';
import employeeRoutes from './routes/employee.routes';
import errorMiddleware from './middleware/error.middleware';

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/leaves', leaveRoutes);
app.use('/api/manager', managerRoutes);
app.use('/api/employee', employeeRoutes);

app.use(errorMiddleware);

export default app;
