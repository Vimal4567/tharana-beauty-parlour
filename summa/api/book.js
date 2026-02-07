const connectDB = require("./_db");
const Booking = require("./_model");

module.exports = async (req, res) => {
  await connectDB();

  if (req.method === "POST") {
    const booking = await Booking.create(req.body);
    return res.json({ success: true, data: booking });
  }

  if (req.method === "DELETE") {
    const { id } = req.query;
    await Booking.findByIdAndDelete(id);
    return res.json({ success: true });
  }

  res.status(405).end();
};
