import app from './app'; import { connectDatabase } from './config/database'; import { env } from './config/env';
connectDatabase().then(() => app.listen(env.PORT, () => console.log(`API running on http://localhost:${env.PORT}`))).catch(e => { console.error(e); process.exit(1) });
