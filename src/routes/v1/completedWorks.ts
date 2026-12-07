import { Router } from 'express';

import { list, show, create, edit, destroy } from 'controllers/completedWorks';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validatorCreate, validatorEdit } from 'middleware/validation/completedWorks';
import { asyncHandler } from 'utils/asyncHandler';

const router = Router();

router.get('/', [checkJwt], asyncHandler(list));
router.get('/:id([0-9]+)', [checkJwt], asyncHandler(show));
router.post('/', [checkJwt, checkRole(['ADMINISTRATOR']), asyncHandler(validatorCreate)], asyncHandler(create));
router.patch('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR']), asyncHandler(validatorEdit)], asyncHandler(edit));
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], asyncHandler(destroy));

export default router;
