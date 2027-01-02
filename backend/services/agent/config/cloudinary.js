import crypto from "crypto";
import fs from "fs";
import path from "path";

const uploadOnCloudinary = async (file) => {
  let absolutePath;

  try {
    absolutePath = path.resolve(file);

    if (!fs.existsSync(absolutePath)) {
      console.log("File not found for Cloudinary upload:", absolutePath);
      return null;
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const signature = crypto
      .createHash("sha1")
      .update(`timestamp=${timestamp}${process.env.CLOUDINARY_API_SECRET}`)
      .digest("hex");
    const fileBuffer = await fs.promises.readFile(absolutePath);
    const form = new FormData();

    form.append("file", new Blob([fileBuffer]), path.basename(absolutePath));
    form.append("api_key", process.env.CLOUDINARY_API_KEY);
    form.append("timestamp", String(timestamp));
    form.append("signature", signature);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        body: form,
      },
    );
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error?.message || "Cloudinary upload failed");
    }

    if (fs.existsSync(absolutePath)) {
      fs.unlinkSync(absolutePath); // deleting the temp file
    }

    return result.secure_url;
  } catch (error) {
    if (absolutePath && fs.existsSync(absolutePath)) {
      fs.unlinkSync(absolutePath); // deleting the temp file
    }
    console.log("Cloudinary upload error:", error);
    throw error;
  }
};

export default uploadOnCloudinary;
