import { Router } from 'express';

import auth from './auth';
import users from './users';
import workers from './workers';
import workTypes from './workTypes';

const router = Router();

router.use('/auth', auth);
router.use('/users', users);
router.use('/work-types', workTypes);
router.use('/workers', workers);

export default router;
