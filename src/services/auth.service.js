import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { readFile, writeFile } from "../utils/file-system.js";

const createError = (status, message) => {
const error = new Error(message);
error.status = status;
return error;
};
const isEmpty = (value) => typeof value !== "string" || !value.trim();
export class AuthService {
generateToken(userId) {
return jwt.sign({ id: userId }, process.env.JWT_SECRET_KEY, {
expiresIn: process.env.JWT_EXPIRES_IN,
});
}
async register(body) {
const { firstname, lastname, username, password } = body ?? {};
if ([firstname, lastname, username, password].some(isEmpty)) {
throw createError(400, "firstname. lastname. username va password majburiy");
}
if (password.length < 6) {
 throw createError(400, "Parol kamida 6ta bolish kerak");
}
const users = await readFile("users.json");

 if (users.some((user) => user.username === username)) {
    throw createError(409, "Bunday username allaqachon mavjud");
}

const hashedPassword = await bcrypt.hash(password, 10);
const newUser = {
      id: Date.now(),
      firstname,
      lastname,
      username,
      password: hashedPassword,
};

 users.push(newUser);
 await writeFile("users.json", users);
return this.generateToken(newUser.id);
  }
async login(body) {
const { username, password } = body ?? {};

    if ([username, password].some(isEmpty)) {
    throw createError(400, "usernme va password majburiy");
    }

    const users = await readFile("users.json");
    const user = users.find((item) => item.username === username);

if (!user) {
    throw createError(401, "Username yoki parol noto'g'ri");
}
const isPasswordCorrect = await bcrypt.compare(password, user.password);
if (!isPasswordCorrect) {
    throw createError(401, "Username yoki parol noto'g'ri");
}
return this.generateToken(user.id);
  }

async getProfile(userId) {
    const users = await readFile("users.json");
    const user = users.find((item) => item.id === userId);

    if (!user) {
        throw createError(404, "Foydalanuvchi topilmadi");
    }

    const { id, firstname, lastname, username } = user;
    return { id, firstname, lastname, username };
}
}