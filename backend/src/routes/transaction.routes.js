// api/transaction
import { Router } from "express";

import verify from "../middlewares/verify.middleware.js";
import validateTransaction from "../middlewares/transaction.middlware.js";
import { createTransaction, getAllTransactions, getTransactionById, updateTransactionById, deleteTransactionById } from "../controllers/transaction.controllers.js";


// api/transaction
const router = Router();

router.use(verify);

router.post('/', validateTransaction, createTransaction);

router.get('/', getAllTransactions);

router.get('/:id', getTransactionById);

router.put('/:id', updateTransactionById);

router.delete('/:id', deleteTransactionById);


export default router;