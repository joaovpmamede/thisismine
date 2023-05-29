import type { NextApiRequest, NextApiResponse } from 'next';
import { saveDataToSpreadsheet } from '../../lib/gsheets';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const data = req.body;
    await saveDataToSpreadsheet(data);
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false });
  }
}
