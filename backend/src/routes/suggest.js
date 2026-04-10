const express = require("express");
const router = express.Router();
const { HfInference } = require("@huggingface/inference");
const axios = require("axios"); // <-- IMPORTANT for fetching image as buffer

const hf = new HfInference(process.env.HF_TOKEN);

// Craft idea generator
function generateCraftIdeas(materials) {
  return materials.map((m) => ({
    title: `Craft idea using ${m}`,
    description: `A simple creative craft you can make using ${m}.`,
    steps: [
      `Clean the ${m}.`,
      `Cut/shape it as needed.`,
      `Decorate it with paint or paper.`,
      `Assemble your final craft.`,
    ],
  }));
}

router.post("/", async (req, res) => {
  const { imageUrl } = req.body;

  try {
    // STEP 1: Download the image as a binary buffer
    const response = await axios.get(imageUrl, {
      responseType: "arraybuffer",
    });

    const imageBuffer = Buffer.from(response.data);

    // STEP 2: Send binary image to HuggingFace DETR model
    const detection = await hf.objectDetection({
      model: "facebook/detr-resnet-50",
      inputs: imageBuffer, // <-- must be BUFFER, not URL!
    });

    // STEP 3: Extract object names
    const detectedObjects = detection.map((o) => o.label);

    // STEP 4: Generate ideas
    const ideas = generateCraftIdeas(detectedObjects);

    res.json({ detectedObjects, ideas });

  } catch (error) {
    console.error("HuggingFace Error:", error);
    res.status(500).json({ msg: "AI suggestion failed", error });
  }
});
console.log("HF TOKEN:", process.env.HF_TOKEN);

module.exports = router;
