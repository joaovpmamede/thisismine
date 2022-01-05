// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next';
const Pusher = require('pusher');

const pusher = new Pusher({
  appId: '1326824',
  key: 'e16ebffe4234704cefd0',
  secret: '02640bc218b7fb0e2117',
  cluster: 'eu',
  useTLS: true,
});

type Data = {
  message: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const { message } = req.body;
  pusher.trigger('my-channel', 'my-event', {
    message,
  });
  res.status(200).json({ message });
}
