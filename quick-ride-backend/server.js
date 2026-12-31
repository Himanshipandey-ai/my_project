import 'dotenv/config'; // reads the .env file
import cors from 'cors';
import express from 'express';
import connectDB from './config/db.js';
import adminRoutes from './routes/adminRoutes.js';
import driverRoutes from './routes/driverRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import subscriptionRoutes from './routes/subscriptionRoutes.js';
import userRoutes from './routes/userRoutes.js';
import plans from './utils/plans.js';

const app = express();

app.use(cors({
  origin: [
    // "https://vercel.com/himanshipandey-ai/my-project/Ar2xk4bhFirPmzVbrAFTm39mUM2n"
    "https://my-project-nu-sand-96.vercel.app/"
  ],
  credentials:true
})); // lets the React site call this server
app.use(express.json()); // reads JSON from the request into req.body

app.get('/api/plans', (req, res) => res.json(plans));
app.use('/api', userRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/drivers', driverRoutes);
app.use('/api/admin', adminRoutes);

app.get("/",(req,res)=>{
  res.status(200).json({message:"Quick ride backend is running !!!"})
});

app.use((req, res) => {
  res.status(404).json({ message: 'This address does not exist.' });
});

// Express sends every error from the controllers here, so they don't need try/catch
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const firstError = Object.values(err.errors)[0];
    return res.status(400).json({ message: firstError.message });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid id or value.' });
  }
  if (err.code === 11000) { // MongoDB's code for a repeated unique value
    return res.status(400).json({ message: 'This email or vehicle number is already used.' });
  }
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server.' });
});

const port = process.env.PORT || 5000;



await connectDB();

 


app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
