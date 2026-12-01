import { app } from './app.js';

const port = Number(process.env.PORT ?? 5000);

app.listen(port, (error) => {
  if (error) throw error;
  console.log(`API : http://localhost:${port}/api/excursions`);
  console.log(`Swagger : http://localhost:${port}/swagger`);
});
