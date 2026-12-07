import { Router } from 'express';
import mongoose from 'mongoose';
import Transaction from '../models/Transaction.js';
import auth from '../middleware/auth.js';
const router=Router();router.use(auth);
router.get('/summary',async(req,res,next)=>{try{const month=req.query.month||new Date().toISOString().slice(0,7);const [y,m]=month.split('-').map(Number);const start=new Date(y,m-1,1),end=new Date(y,m,1);const rows=await Transaction.aggregate([{$match:{user:new mongoose.Types.ObjectId(req.userId),date:{$gte:start,$lt:end}}},{$group:{_id:'$type',total:{$sum:'$amount'},count:{$sum:1}}}]);const income=rows.find(x=>x._id==='income')?.total||0,expenses=rows.find(x=>x._id==='expense')?.total||0;const categories=await Transaction.aggregate([{$match:{user:new mongoose.Types.ObjectId(req.userId),type:'expense',date:{$gte:start,$lt:end}}},{$group:{_id:'$category',total:{$sum:'$amount'}}},{$sort:{total:-1}},{$limit:6}]);res.json({month,income,expenses,balance:income-expenses,transactionCount:rows.reduce((n,x)=>n+x.count,0),categories});}catch(e){next(e);}});
export default router;
