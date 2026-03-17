import http, { createServer } from "http";

const PORT = process.env.PORT;
let users = [
  { id: 1, name: "Jhon Doe" },
  { id: 2, name: "Jhonny Don" },
  { id: 3, name: "Jhonaton Donanth" },
];

const server = createServer((req, res) => {});

server.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});
