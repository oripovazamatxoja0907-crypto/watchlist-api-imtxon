
 <!-- 7.1 -->
```js
server.put("/users/:id", async (req, res) => {
const users = await readFile("users.json");
const index = users.findIndex((user) => user.id === +req.params.id);
if (index === -1) {
return res.status(404).json({ message: "User topilmadi" });
}
const updatedUser = { ...users[index], ...req.body };
users.splice(index, 1, updatedUser);
await writeFile("users.json", users);
res.json({ message: "User updated" });
});
```


<!-- 7.2 -->
```js
class AuthController {
authService = new AuthService();
register = async (req, res) => {
try {
const token = await this.authService.registerService(req.body);
 res.status(201).json({ token });
 } catch (error) {
 const status = error.status || 500;
const message = error.status ? error.message : "Internal server error";
 res.status(status).json({ message });
}
 };
}

