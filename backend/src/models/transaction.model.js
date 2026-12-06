import mongoose, { mongo } from "mongoose";

// 1. Schema creation
const TransactionSchema = new mongoose.Schema({
    title : {
        type : String, 
        required : true
    },
    amount : {
        type : Number,
        required : true
    },
    transactionType : {
        type : String,
        enum : ['INCOME', 'EXPENSE'],
        required : true,
    },
    category : {
        type : String,
        enum : ['Food','Rent','Travel','Shopping','Bills','Salary', 'Freelance', 'Others'],
        required : true
    },
    description : {
        type : String,
    },
    date : {
        type : Date,
        required : true,
        default : Date.now
    },
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    }
}, {timestamps : true});

// 2. Model creation using schema
const Transaction = mongoose.model('Transaction', TransactionSchema);
export default Transaction;