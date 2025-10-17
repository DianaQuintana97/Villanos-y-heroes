import "reflect-metadata";//permite uso de decorators

import { ExpressApplicationService } from './services/express-application.service';
import { container } from 'tsyringe';

const PORT = 9000;
const { app } = container.resolve(ExpressApplicationService);//resuelve la instancia de ExpressApplicationService

app.listen(PORT, () => console.log('Listening on port ' + PORT));//escucha en el puerto 9000