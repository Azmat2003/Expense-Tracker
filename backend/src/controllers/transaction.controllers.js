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
        // 1. userId => req.user?.id
        const userId = req.user?.id;

        // search all transaction for this user
        const transactions = await Transaction.find({userId});

        // send
        return res.status(200).json({
            message : "All transactions",
            data : transactions
        })
        
    }
    catch(err){
        return res.status(500).json({
            message : "Server error"
        })
    }
}

export const getTransactionById = async (req, res)=>{
    try{
        // 1. id => transaction id
        const {id} = req.params;

        const transaction = await Transaction.findById(id);

        if(!transaction){
            return res.status(404).status({
                message : "Transaction does not exist"
            })
        }

        return res.status(200).json({
            message : `Transaction id : ${id}`,
            transaction
        })

    }
    catch(err){
        return res.status(500).json({
            message : "Server Error"
        })
    }
}

export const updateTransactionById = async (req, res)=>{
    try{
        // 1. check transaction in db
        const {id} = req.params;    // in the backend api (transaction id)
        const {amount} = req.body;  // amount user will fill in the form

        const existingTransaction = await Transaction.findById(id);
        if(!existingTransaction){
            return res.status(400).json({
                message : "Transaction does not exist"
            })
        }

        // 2. find next balance
        const userId = req.user?.id;
        const transactions = await Transaction.find({userId});
        let possibleBalance = 0;

        for(let transaction of transactions){
            if(transaction.id === id){
                continue;
            }
            if(transaction.transactionType === "INCOME") possibleBalance += transaction.amount;
            else possibleBalance -= transaction.amount;
        }
        const temp = possibleBalance;

        if(existingTransaction.transactionType === "INCOME"){
            possibleBalance += amount;
        }
        else {
            possibleBalance -= amount;
        }

        if(possibleBalance < 0){
            return res.status(400).json({
                message : "This update in invalid"
            })
        }

        // 3. update the transaction
        await Transaction.findByIdAndUpdate(id, {amount});

        return res.status(200).json({
            message : "Transaction amount updated"
        })
    }
    catch(err){
        return res.status(500).json({
            message : "Server Error"
        })
    }
}

export const deleteTransactionById = async (req, res)=>{
    try{
        const {id} = req.params;
        const existingTransaction = await Transaction.findById(id);

        if(!existingTransaction){
            return res.status(400).json({
                message : "Transaction does not exist"
            })
        }
        if(existingTransaction.transactionType === "INCOME"){
            return res.status(401).json({
                message : "Cannot delete INCOME transaction"
            })
        }

        await Transaction.findByIdAndDelete(id);

        return res.status(200).json({
            message : "Transaction deleted"
        })
    }
    catch(err){
        return res.status(500).json({
            message : "Server Error"
        })
    }
}