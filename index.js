
import express from "express";
import cors from "cors";
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());

const s3 = new S3Client({
    endpoint: "http://localhost:4566",
    region: "ap-south-1",
    forcePathStyle: true,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
});

app.get("/presigned-url", async (req, res) => {
    try {
        const command = new GetObjectCommand({
            Bucket: "my-test-bucket",
            // Key: "image/image1.png"
            Key: "pdf/pdf1.pdf"
        });

        const presignedUrl = await getSignedUrl(
            s3,
            command,
            { expiresIn: 3600 }
        );

        res.json({ url: presignedUrl });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to generate URL" });
    }
});

app.listen(8080, () => {
    console.log("Backend running on http://localhost:8080");
});
