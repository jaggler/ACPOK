require('dotenv').config();
const express = require('express');
const cors = require('cors');

const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Middleware to generate Safaricom OAuth Access Token
const generateToken = async (req, res, next) => {
  const consumerKey = process.env.CONSUMER_KEY;
  const consumerSecret = process.env.CONSUMER_SECRET;

  if (!consumerKey || !consumerSecret) {
    return res.status(500).json({ error: 'Missing Consumer Key or Secret' });
  }

  const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');

  try {
    const response = await axios.get(
      'https://api.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials',
      {
        headers: {
          Authorization: `Basic ${auth}`,
        },
      }
    );
    req.safaricom_access_token = response.data.access_token;
    next();
  } catch (error) {
    console.error('Error generating token:', error?.response?.data || error.message);
    res.status(400).json({ error: 'Failed to generate Safaricom access token' });
  }
};

app.get('/', (req, res) => {
  res.send('M-Pesa Backend is running');
});

// Helper function to format timestamp
const getTimestamp = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${year}${month}${day}${hours}${minutes}${seconds}`;
};

app.post('/payments/stkpush', generateToken, async (req, res) => {
  const { amount, phone } = req.body;

  if (!amount || !phone) {
    return res.status(400).json({ error: 'Amount and phone are required' });
  }

  const shortcode = process.env.MPESA_SHORTCODE;
  const passkey = process.env.MPESA_PASSKEY;
  const callbackUrl = process.env.CALLBACK_URL;

  if (!shortcode || !passkey || !callbackUrl) {
    return res.status(500).json({ error: 'Missing M-Pesa credentials in environment' });
  }

  const timestamp = getTimestamp();
  const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');

  // M-Pesa expects phone number to strictly be numeric starting with 254
  // Strip any non-numeric characters (like +)
  let cleanPhone = phone.replace(/\D/g, '');
  const formattedPhone = cleanPhone.startsWith('0') ? `254${cleanPhone.slice(1)}` : cleanPhone;

  const data = {
    BusinessShortCode: shortcode,
    Password: password,
    Timestamp: timestamp,
    TransactionType: 'CustomerPayBillOnline',
    Amount: amount,
    PartyA: formattedPhone,
    PartyB: shortcode,
    PhoneNumber: formattedPhone,
    CallBackURL: callbackUrl,
    AccountReference: 'ACPOK Donation',
    TransactionDesc: 'Donation to ACPOK',
  };

  try {
    const response = await axios.post(
      'https://api.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
      data,
      {
        headers: {
          Authorization: `Bearer ${req.safaricom_access_token}`,
        },
      }
    );
    res.status(200).json(response.data);
  } catch (error) {
    console.error('STK Push Error:', error?.response?.data || error.message);
    res.status(400).json({ error: 'Failed to initiate STK Push', details: error?.response?.data });
  }
});

app.post('/payments/callback', (req, res) => {
  console.log('--- M-Pesa Callback Received ---');

  if (req.body && req.body.Body && req.body.Body.stkCallback) {
    const callbackData = req.body.Body.stkCallback;
    const resultCode = callbackData.ResultCode;
    const resultDesc = callbackData.ResultDesc;

    console.log(`ResultCode: ${resultCode}`);
    console.log(`ResultDesc: ${resultDesc}`);

    if (resultCode === 0) {
      console.log('Payment Successful');
      // Additional logic to process successful payment could go here
    } else {
      console.log('Payment Failed or Cancelled');
    }
  } else {
    console.log('Invalid callback data format received.');
  }

  // Acknowledge receipt to Safaricom to prevent retries
  res.status(200).json({ ResultCode: 0, ResultDesc: 'Accepted' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;