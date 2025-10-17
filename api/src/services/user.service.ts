import { User } from '../interface/user.interface';
import { autoInjectable } from 'tsyringe';
import { sign } from 'jsonwebtoken';

@autoInjectable()
export class UserService {
    #users: User[] = [];
    //login y register
    login(user: User) {
        const userDB = this.#find(user);
        if (!userDB) {
            throw Error('ERROR: Error authenticating the user');
        }
        if (userDB.password !== user.password) {
            throw Error('ERROR: Error authenticating the user');
        }
        return {
            //genera un token JWT con el nombre de usuario y una clave secreta
            msg: "Successfully logged in",
            token: sign({ user: user.username }, "SECRET")
        }

    }
    register(user: User) {
        if (this.#find(user)) {
            throw Error('Usuario ya registrado');
        }
        this.#users.push(user);

    }

    #find(user: any): User | undefined {
        return this.#users.find(({ username }) => username === user.username);
    }
}
