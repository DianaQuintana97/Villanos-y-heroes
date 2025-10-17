import { Request, Response, Router } from 'express';
import { HeroDTO } from '../interface/hero.dto';
import { HeroService } from '../services/hero.service';
import { autoInjectable } from 'tsyringe';
//decorador que permite inyectar dependencias automaticamente
@autoInjectable()
export class HeroController {
    public router = Router();//rutas del controlador

    constructor(private heroService: HeroService) {
        this.setRoutes();
    }
    //definicion de las rutas y metodos HTTP
    public setRoutes() {
        this.router.route('/').get(this.#findAll);
        this.router.route('/:id').get(this.#findOne);
        this.router.route('/').post(this.#add);
        this.router.route('/:id').patch(this.#update);
        this.router.route('/:id').delete(this.#delete)
        this.router.route('/:id').put(this.#update);
    }
    //logica de los endpoints
    //obtiene todos los heroes con paginacion
    #findAll = async (req: Request, res: Response) => {
        try {
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 600;
            const result = this.heroService.findAll(page, limit);//llama al servicio de heroes con paginacion
            res.send(result);//envia el resultado
        } catch (error) {
            res.status(500).send({ error: 'Failed to fetch heroes' });
        }
    };

    #findOne = (req: Request, res: Response) => {
        const hero = this.heroService.find(req.params.id);
        res.send(hero);//envia el resultado
    };

    #add = async (req: Request, res: Response) => {
        const hero = new HeroDTO().fromJSON(req.body).toJSON();//valida y transforma el cuerpo de la solicitud
        const addHeroResult = this.heroService.add(hero);
        res.send(addHeroResult);//envia el resultado
    };

    #delete = async(req: Request, res: Response) => {
        try{
            const deleteHeroResult = this.heroService.delete(parseInt(req.params.id));
            res.send(deleteHeroResult);
        }catch(error){
            res.status(500).send({ error: 'Failed to delete hero' });
        }
    };

    #update = async(req: Request, res: Response) => {
        const hero = new HeroDTO().fromJSON(req.body).toJSON();
        const updateHeroResult = this.heroService.update(parseInt(req.params.id), hero);
        if (updateHeroResult) {
            res.send(updateHeroResult);
        } else {
            res.status(404).send({ error: 'Hero not found' });
        }
    };
}