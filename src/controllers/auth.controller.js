import { AuthService } from "../services/auth.service.js";
export class AuthController {
authService = new AuthService();

handleError(res, error) {
const status = error.status || 500;
const message = error.status ? error.message : "Internal server error";
res.status(status).json({ message });
}
register = async (req, res) => {
try {
const token = await this.authService.register(req.body);
res.status(201).json({ message: "Ro'yxatdan muvaffaqiyatli o'tdingiz", token });
}catch (error) {
this.handleError(res, error);
}
};

login = async (req, res) => {
try {
    const token = await this.authService.login(req.body);
    res.status(200).json({ message: "Tizimga muvaffaqiyatli kirdingiz", token });
    }catch (error) {
    this.handleError(res, error);
}
};
me = async (req, res) => {
try {
const profile = await this.authService.getProfile(req.userId);
res.status(200).json(profile);
}catch (error) {
this.handleError(res, error);
}
};
}