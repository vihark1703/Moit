
const User = require('../models/user.model');

const handleClerkWebhook = async (req, res) => {
  const { id, email_addresses, first_name, last_name } = req.body.data;
  const eventType = req.body.type;

  try {
    switch (eventType) {
      case 'user.created':
        await User.create({
          clerkId: id,
          email: email_addresses[0].email_address,
          firstName: first_name,
          lastName: last_name,
        });
        console.log(`User ${id} created in MongoDB.`);
        break;
      case 'user.updated':
        await User.findOneAndUpdate(
          { clerkId: id },
          {
            email: email_addresses[0].email_address,
            firstName: first_name,
            lastName: last_name,
            updatedAt: Date.now(),
          },
          { new: true, upsert: true }
        );
        console.log(`User ${id} updated in MongoDB.`);
        break;
      case 'user.deleted':
        await User.deleteOne({ clerkId: id });
        console.log(`User ${id} deleted from MongoDB.`);
        break;
      default:
        console.log(`Unhandled event type: ${eventType}`);
    }
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error processing webhook event:', error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

module.exports = { handleClerkWebhook };
