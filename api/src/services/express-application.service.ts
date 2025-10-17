import { autoInjectable, container } from "tsyringe";

import { HeroController } from '../controllers/hero.controller';
import { UserController } from '../controllers/user.controller';
import cors from 'cors';
import express from 'express';
import { handleErrors } from '../middleware/error-handler.middleware';

@autoInjectable()//permite inyectar dependencias automaticamente
export class ExpressApplicationService {
    #app: express.Application = express();

    get app() {
        return this.#app;//se toma de server.ts
    }
    //inyecta los controladores de heroes y usuarios
    constructor(private heroController: HeroController, private userController: UserController) {
        this.#setConfig();
        this.#setControllers();
        this.#setErrorHandlingMiddleware();
    }
    //configura el middleware de express y cors para manejar json y permitir solicitudes de otros dominios
    #setConfig() {
        this.#app.use(express.json({ limit: '50mb' }));
        this.#app.use(cors());
    }
    //configura las rutas para los controladores de heroes y usuarios
    #setControllers() {
        this.#app.use('/heroes', this.heroController.router);
        this.#app.use('/user', this.userController.router);
    }
    //configura el middleware para manejar errores
    #setErrorHandlingMiddleware() {
        this.#app.use(handleErrors);
    }
}