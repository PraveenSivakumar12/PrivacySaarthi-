import app from './app';
import { config } from './config/env';

app.listen(config.port, () => {
  const mode = config.aiApiKey && config.aiProvider !== 'demo'
    ? `AI (${config.aiProvider}:${config.aiModel})`
    : 'Demo Fallback Mode (no AI_API_KEY configured)';

  console.log(`PrivacySaarthi AI backend running on http://localhost:${config.port}`);
  console.log(`Active analysis mode: ${mode}`);
});
