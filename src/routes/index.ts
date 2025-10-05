import { Router} from 'express';
import { newsService} from '../services';


const router = Router();

router.get('/', newsService.getNewsSummary);


export default router;
