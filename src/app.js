import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
//import contactRoutes from './routes/contact.routes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

//app.use('/api/contact', contactRoutes);

export default app;
