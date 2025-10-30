import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Exchange rate API endpoint
const EXCHANGE_RATE_API = 'https://api.exchangerate-api.com/v4/latest';

app.post('/api/convert', async (req, res) => {
  try {
    const { amount, from, to } = req.body;

    // Fetch exchange rates
    const response = await axios.get(`${EXCHANGE_RATE_API}/${from}`);
    const rates = response.data.rates;

    // Calculate conversion
    const convertedAmount = amount * rates[to];

    res.json({ result: convertedAmount });
  } catch (error) {
    console.error('Conversion error:', error);
    res.status(500).json({ error: 'Failed to convert currency' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
}); 