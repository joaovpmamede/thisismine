import type { NextApiRequest, NextApiResponse } from 'next';
import aws, { S3 } from 'aws-sdk';

type Data = S3.PresignedPost;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  aws.config.update({
    accessKeyId: process.env.ACCESS_KEY,
    secretAccessKey: process.env.SECRET_KEY,
    region: process.env.REGION,
    signatureVersion: 'v4',
  });
  try {
    const s3 = new aws.S3();
    const post = await s3.createPresignedPost({
      Bucket: process.env.BUCKET_NAME,
      Fields: {
        key: req.query.file,
        acl: 'public-read',
      },
      Expires: 60, // seconds
      Conditions: [
        ['content-length-range', 0, 1048576 * 10], // up to 10 MB
      ],
    });
    res.status(200).json(post);
  } catch (err) {
    res.status(500);
  }
}
