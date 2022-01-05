import type { NextApiRequest, NextApiResponse } from 'next';
const Pusher = require('pusher');

const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID,
  key: process.env.NEXT_PUBLIC_PUSHER_KEY,
  secret: process.env.PUSHER_SECRET,
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER,
  useTLS: true,
});

type Data = {
  message: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  try {
    const { socket_id: socketId, channel_name: channel } = req.body;
    const presenceData = {
      user_id: 'unique_user_id' + socketId,
      user_info: { name: 'Mr Channels' },
    };
    const auth = pusher.authenticate(socketId, channel, presenceData);
    res.status(200).json(auth);
  } catch (err) {
    res.status(500);
  }
}
