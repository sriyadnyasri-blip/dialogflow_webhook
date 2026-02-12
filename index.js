const express = require("express");
const app = express();

app.use(express.json());

// Data jadwal
const jadwal = {
  senin: [
    { waktu: "07.00 - 08.00", mapel: "Matematika" },
    { waktu: "08.00 - 09.00", mapel: "Bahasa Indonesia" }
  ],
  selasa: [
    { waktu: "07.00 - 08.00", mapel: "IPA" },
    { waktu: "08.00 - 09.00", mapel: "IPS" }
  ]
};

// Endpoint webhook
app.post("/webhook", (req, res) => {
  const hari = req.body.hari?.toLowerCase();

  if (!jadwal[hari]) {
    return res.json({
      fulfillmentText: "Jadwal tidak ditemukan untuk hari tersebut."
    });
  }

  let responseText = `Jadwal hari ${hari}:\n`;

  jadwal[hari].forEach(item => {
    responseText += `${item.waktu} - ${item.mapel}\n`;
  });

  res.json({
    fulfillmentText: responseText
  });
});

// Port untuk Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
