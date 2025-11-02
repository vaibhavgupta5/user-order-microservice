import app from './app.js';
import config from './config.js';

app.listen(config.PORT, () => {
  console.log(`Orders service listening on port ${config.PORT}`);
});
