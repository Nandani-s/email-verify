import express from 'express';
import { getUsers } from '../controller/usercontroller.js';

const router = express.Router();

router.get('/email', getUsers);

export default router;