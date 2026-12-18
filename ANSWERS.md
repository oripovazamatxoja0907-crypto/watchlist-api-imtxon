
 <!-- 7.1 -->
 <!-- Nima bo'ladi: Server "User updated" deb javob beradi, lekin users.json dagi oxirgi user o'chib, o'rniga { "firstname": "Hacker" } yoziladi. -->

 <!-- Nega: findIndex user topa olmasa -1 qaytaradi. users[-1] undefined bo'lgani uchun updatedUser faqat reqbody dan iborat bo'ladi. splice -1, 1, updatedUser esa manfiy indeks tufayli oxirgi elementni almashtiradi. -->
3. Tuzatilgan kod:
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
 <!-- Nima bo'ladi: Postman'da doim { "token": {} } keladi, service xato tashlasa server yiqilishi mumkin. -->
 <!-- Nega: registerService async, shuning uchun token emas, Promise qaytaradi. await yo'q, shu sababli res.json Promise'ni {} deb chiqaradi. Rad etilgan Promise try/catch'siz ushlanmaydi. -->
Tog'rlangan kod:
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
```
