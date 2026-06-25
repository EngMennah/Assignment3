const http = require("http");
const fs = require("fs");
const path = require("path");
 
const FILE_PATH = path.join(__dirname, "users.json");
 
function readUsers() {
  const data = fs.readFileSync(FILE_PATH, "utf-8");
  return JSON.parse(data);
}
 
function writeUsers(users) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(users, null, 2));
}
 
function getBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(JSON.parse(body));
      } catch {
        resolve({});
      }
    });
    req.on("error", reject);
  });
}
 
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}
 
const server = http.createServer(async (req, res) => {
  const urlParts = req.url.split("/").filter(Boolean); // ['user'] or ['user','1']
  const resource = urlParts[0]; // 'user'
  const id = urlParts[1] ? parseInt(urlParts[1]) : null;
 
  if (resource !== "user") {
    return sendJSON(res, 404, { message: "Route not found." });
  }
 
  if (req.method === "GET" && id === null) {
    const users = readUsers();
    return sendJSON(res, 200, users);
  }
 
  if (req.method === "GET" && id !== null) {
    const users = readUsers();
    const user = users.find((u) => u.id === id);
    if (!user) return sendJSON(res, 404, { message: "User not found." });
    return sendJSON(res, 200, user);
  }
 
  if (req.method === "POST" && id === null) {
    const { name, age, email } = await getBody(req);
 
    if (!name || !age || !email) {
      return sendJSON(res, 400, { message: "name, age, and email are required." });
    }
 
    const users = readUsers();
 
    const emailExists = users.find((u) => u.email === email);
    if (emailExists) {
      return sendJSON(res, 400, { message: "Email already exists." });
    }
 
    const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;
    const newUser = { id: newId, name, age, email };
    users.push(newUser);
    writeUsers(users);
 
    return sendJSON(res, 201, { message: "User added successfully." });
  }
 
  if (req.method === "PATCH" && id !== null) {
    const updates = await getBody(req);
    const users = readUsers();
    const index = users.findIndex((u) => u.id === id);
 
    if (index === -1) {
      return sendJSON(res, 404, { message: "User ID not found." });
    }
 
    const { name, age, email } = updates;
    if (name !== undefined) users[index].name = name;
    if (age !== undefined) users[index].age = age;
    if (email !== undefined) users[index].email = email;
 
    writeUsers(users);
 
    const updatedFields = Object.keys(updates).join(", ");
    return sendJSON(res, 200, {
      message: `User ${updatedFields} updated successfully.`,
    });
  }
 
  if (req.method === "DELETE" && id !== null) {
    const users = readUsers();
    const index = users.findIndex((u) => u.id === id);
 
    if (index === -1) {
      return sendJSON(res, 404, { message: "User ID not found." });
    }
 
    users.splice(index, 1);
    writeUsers(users);
 
    return sendJSON(res, 200, { message: "User deleted successfully." });
  }
 
  return sendJSON(res, 405, { message: "Method not allowed." });
});
 
server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
 