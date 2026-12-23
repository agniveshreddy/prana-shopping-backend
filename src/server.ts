import app from "./app";

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`My ecommerce server is listening on port ${port}`);
});