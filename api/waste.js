// api/waste.js
export default function handler(req, res) {
  const { postcode } = req.query;

  if (!postcode) {
    return res.status(400).json({ error: 'Postcode is required' });
  }

  const demoCollections = [
    { date: '2025-09-23', bin: 'Grey', type: 'General Waste' },
    { date: '2025-09-30', bin: 'Blue', type: 'Paper & Card Recycling' },
    { date: '2025-10-07', bin: 'Green', type: 'Garden Waste' },
  ];

  res.status(200).json({ postcode, collections: demoCollections });
}
