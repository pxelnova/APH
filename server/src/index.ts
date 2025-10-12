import 'dotenv/config';
import app from './app';

const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`APH backend listening on port ${port}`);
});
