import express from "express";
import cors from "cors";
import { deployToken } from "./index.mjs";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/create-token", async (req, res) => {
  try {
    const assetId = await deployToken(req.body);

    res.json({
      success: true,
      assetId: assetId.toString() // ✅ BigInt-safe
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000");
});
