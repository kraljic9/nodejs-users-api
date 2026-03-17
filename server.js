import http, { createServer } from "http";

const PORT = process.env.PORT;
let users = [
  { id: 1, name: "Jhon Doe" },
  { id: 2, name: "Jhonny Don" },
  { id: 3, name: "Jhonaton Donanth" },
];

const server = createServer((req, res) => {
  if (req.url === "/api/users" && req.method === "GET") {
    res.setHeader("content-type", "application/json");
    res.statusCode = 200;
    res.write(JSON.stringify(users));
    res.end();
  } else {
    res.setHeader("content-type", "application/json");
    res.statusCode = 404;
    res.write(JSON.stringify({ message: "Error URL not found" }));
    res.end();
  }
});

server.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});
