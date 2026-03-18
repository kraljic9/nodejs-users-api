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
  } else if (req.url.match(/\/api\/users\/([0-9]+)/) && req.method === "GET") {
    const id = req.url.split("/")[3];
    const user = users.find((user) => user.id === Number(id));

    if (user) {
      res.setHeader("content-type", "application/json");
      res.statusCode = 200;
      res.write(JSON.stringify(user));
      res.end();
    } else {
      res.setHeader("content-type", "application/json");
      res.statusCode = 404;
      res.write(JSON.stringify({ message: "Error user not found" }));
      res.end();
    }
  } else if (req.url === "/api/users" && req.method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += String(chunk);
    });

    req.on("end", () => {
      const newUser = JSON.parse(body);
      users.push(newUser);
      res.statusCode = 201;
      res.write(JSON.stringify(newUser));
      res.end();
    });
  } else if (
    req.url.match(/\/api\/users\/([0-9]+)/) &&
    req.method === "DELETE"
  ) {
    const id = req.url.split("/")[3];
    users = users.filter((user) => user.id !== Number(id));

    res.setHeader("content-type", "application/json");
    res.statusCode = 204;
    res.write(JSON.stringify(users));
    res.end();
  } else if (req.url.match(/\/api\/users\/([0-9]+)/) && req.method === "PUT") {
    let body = "";
    const id = req.url.split("/")[3];
    const user = users.find((user) => user.id === Number(id));
    res.setHeader("content-type", "application/json");

    if (!user) {
      res.write(JSON.stringify({ message: "Error user not found" }));
      res.statusCode = 404;
      res.end();
    }

    req.on("data", (chunk) => {
      body += String(chunk);
    });

    req.on("end", () => {
      const bodyParsed = JSON.parse(body);
      user.name = bodyParsed.name;
      res.statusCode = 200;
      res.write(JSON.stringify(user));
      res.end();
    });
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
