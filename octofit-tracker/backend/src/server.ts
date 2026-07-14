import app from './app';
import './config/database';

const port = 8000;

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
