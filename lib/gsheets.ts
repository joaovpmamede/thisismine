import { GoogleSpreadsheet } from 'google-spreadsheet';

type SpreadsheetData = {
  id: number | string;
};

export async function saveDataToSpreadsheet(data: SpreadsheetData) {
  const doc = new GoogleSpreadsheet(process.env.GOOGLE_SPREADSHEET_ID);
  await doc.useServiceAccountAuth({
    client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!,
    private_key: process.env.GOOGLE_PRIVATE_KEY!,
  });
  await doc.loadInfo();
  const sheet = doc.sheetsByIndex[+process.env.GOOGLE_SPREADSHEET_INDEX!]; // We might need this coming from the API since there could be multiple sheets based on festivals/locations
  const createdAt = new Date().toISOString();
  await sheet.addRow([data.id, createdAt]);
}
