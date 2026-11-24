import { Router } from 'express';

import { list, show, create, edit, destroy } from 'controllers/workType';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validatorCreate } from 'middleware/validation/workType';

const router = Router();

router.get('/', [checkJwt], list);
router.get('/:id([0-9]+)', [checkJwt], show);
router.post('/', [checkJwt, checkRole(['ADMINISTRATOR']), validatorCreate], create);
router.patch('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], edit);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroy);

export default router;
