import { getModel } from "../config/llmModels.js";
import axios from "axios";
import fs from "fs/promises";
import os from "os";
import path from "path";
import uploadOnCloudinary from "../config/cloudinary.js";

// This Vision agent is used for generating images and videos.
export const visionAgent = async (state) => {
  try {
    const llm = await getModel("image");

    const res = await llm.invoke(`
              You are an elite AI image prompt engineer.
      
      Convert the user request into a highly detailed image generation prompt.
      
      Requirements:
      
      - Cinematic lighting
      - Professional composition
      - Ultra realistic
      - High detail
      - Beautiful color palette
      - Sharp focus
      - 8K quality
      - Photorealistic
      - Depth of field
      - Professional photography
      - Stunning visuals
      
      Return only the image prompt.
      
      User Request:
      ${state.prompt} 
              `);

    const prompt = res.content.trim();

    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;

    const imageRes = await axios.get(imageUrl, { responseType: "arraybuffer" });

    const buffer = Buffer.from(imageRes.data);
    const filename = `image-${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`;
    const tempFilePath = path.join(os.tmpdir(), filename);

    await fs.writeFile(tempFilePath, buffer);

    const downloadUrl = await uploadOnCloudinary(tempFilePath);

    if (!downloadUrl) {
      throw new Error("Failed to upload generated image to Cloudinary");
    }

    return {
      ...state,
      aiResponse: `
      ![Generated Image](${downloadUrl})
      
      📥 [Download Image](${downloadUrl})
      
      ⏳ Link expires in 10 minutes.`,
      images: [downloadUrl],
    };
  } catch (error) {
    console.log(error);
    return {
      ...state,
      aiResponse: error?.data?.message || "failed to generate image",
    };
  }
};
