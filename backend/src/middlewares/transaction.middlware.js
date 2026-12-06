import Transaction from "../models/transaction.model.js";

const validateTransaction = async (req, res, next)=>{
    try{
        const {amount, transactionType} = req.body;

        if(transactionType === 'INCOME'){
            return next();
        }

        // expense
        // balance >= amount
        let balance = 0;
        let userId = req.user?.id;

        const transactions = await Transaction.find({userId});

        for(let transaction of transactions){
            if(transaction.transactionType === "INCOME") balance += transaction.amount;
            else balance -= transaction.amount;
        }

        if(amount > balance){
            return res.status(400).json({
                message : "Insufficient balance"
            })
        }

        return next();

    }
    catch(err){
        return res.status(500).json({
            message : "Server Error"
        })
    }
}

export default validateTransaction;




// function add(){
//     return 5;
// }

// function fn(){
//     return add();
//     console.log("Hello");
// }

// fn();