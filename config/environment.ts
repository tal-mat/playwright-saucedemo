import 'dotenv/config';

class Environment {
    public userName: string;
    public userPassword: string;
    public baseUrl: string;

    constructor() {
        this.userName = process.env.USER_NAME ?? "default_user";
        this.userPassword = process.env.USER_PASSWORD ?? "default_password";
        this.baseUrl = process.env.BASE_URL ?? "https://www.saucedemo.com";
    }
}

const environment = new Environment();
export { environment };