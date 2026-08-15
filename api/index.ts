import app from '../src/app';
import { connectDatabase } from '../src/config/database';

export default async function handler(req: any, res: any) {
  // connectDatabase() already handles connection caching internally
  await connectDatabase();
  return app(req, res);
}
