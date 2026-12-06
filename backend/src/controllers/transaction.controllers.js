import Transaction from "../models/transaction.model.js";

export const createTransaction = async (req, res)=>{
    try{
        // 1. userId, transaction details
        const transaction = req.body;
        const newTransaction = new Transaction({...transaction, userId : req.user?.id}) // not a DB functioin

        // 2. save in db
        await newTransaction.save();

        // 3. send the response
        return res.status(200).json({
            message : "Transaction successful"
        })
    }
    catch(err){
        return res.status(500).json({
            message : "Server Error"
        })
    }
}


export const getAllTransactions = async (req, res)=>{
    try{
        
    }
    catch(err){

    }
}

export const getTransactionById = async (req, res)=>{
    try{
        
    }
    catch(err){

    }
}

export const updateTransactionById = async (req, res)=>{
    try{
        
    }
    catch(err){

    }
}

export const deleteTransactionById = async (req, res)=>{
    try{
        
    }
    catch(err){

    }
}