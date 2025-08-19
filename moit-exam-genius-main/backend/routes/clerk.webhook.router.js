
const express = require('express');
const router = express.Router();
const bodyParser = require('body-parser');
const { Webhook } = require('svix');
const { handleClerkWebhook } = require('../controllers/user.controller');

router.post('/clerk', bodyParser.raw({ type: 'application/json' }), async (req, res) => {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    console.error('CLERK_WEBHOOK_SECRET is not set in .env');
    return res.status(500).json({ success: false, message: 'Server configuration error: CLERK_WEBHOOK_SECRET missing.' });
  }

  const headers = req.headers;
  const svix_id = headers['svix-id'];
  const svix_timestamp = headers['svix-timestamp'];
  const svix_signature = headers['svix-signature'];

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return res.status(400).json({ success: false, message: 'Error occured -- no svix headers' });
  }

  const payload = req.body;
  const body = payload.toString();

  const wh = new Webhook(WEBHOOK_SECRET);

  let evt;
  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    });
  } catch (err) {
    console.error('Error verifying webhook:', err.message);
    return res.status(400).json({ success: false, message: err.message });
  }

  req.body = evt; // Replace the request body with the verified event
  handleClerkWebhook(req, res);
});

module.exports = router;
