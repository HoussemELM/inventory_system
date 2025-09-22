const { pool } = require("../../initdb");
const Sale = require("../models/SaleModel");
const SaleSummary = require("../models/SaleSummaryModel");
const Purchase = require("../models/PurchaseModel");
const PurchaseSummary = require("../models/PurchaseSummaryModel");
const getAllSales =  async (req,res)=>{
    try{
        const sales = await Sale.getAllSales();
        res.json(sales);
    }catch(err){
        console.error(err);
        res.status(501).json({message:"Internal server error"})
    }
}
const getSalesByDate = async (req, res) => {
    const { date } = req.params;
    try {
        const result = await Sale.getAllSalesByDate(date);
        res.json(result);
    } catch (err) {
        console.error('Error fetching sales by date:', err);
        res.status(500).json({ message: "Internal server error" });
    }
};
const getSalesByMonth = async (req,res)=>{
    const {date} = req.params
    try{
     const result = await Sale.getAllSalesByMonth(date);
     return res.status(200).json(result);
    }catch(err){
        console.error(err);
        res.status(501).json({message:"internal Server Error"});
    }
}
const getSalesCountByDate = async (req,res)=>{
    const {date} = req.params;
    try{

    }catch(err){
        console.log(err);
        res.status(501).json({message:"Internal server error"});
    }
}
const getSaleById = async (req,res)=>{
    const {id} = req.params;
    try{
        const result = await Sale.getSaleById(id);
        res.json(result);
    }catch(err){
        console.log(err);
        res.status(501).json({message:"Internal server error"});
    }
}
const getSalesByUserId = async(req,res)=>{
    const {userId} = req.params;
    try{
        const result = await Sale.getSalesByUserId(userId);
        res.json(result);
    }catch(error){
        console.log(error);
        res.status(501).json({message:"Internal server error"});
    }
}
const addSale = async (req,res)=>{
    const {saleItems, totalPrice} = req.body; // saleItems is an array of objects { productId, quantity, unitPrice }
    const {id} = req.user;
    try {
         Sale.createSale({totalPrice,userId:id},saleItems).then((result)=>{
            if(result){
                PurchaseSummary.upsertPurchaseSummary(saleItems.map(e=>e.quantity).reduce((p,c)=>p+c),totalPrice).then((e)=>{
                    res.json(result);
                })
            }
         });
        
    } catch (error) {
        await pool.query('ROLLBACK');
        console.error("Error adding sale:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}
const getSaleSummaryByDate = async(req,res)=>{
    const {date} = req.params;
    try{
        const result = await SaleSummary.getSalesSummaryByDate(date);
        res.json(result);
       }catch(err){
        console.log(err);
        res.status(501).json({message:"Internal server error"});
       }
}
const getAllSaleSummariesByMonth = async(req,res)=>{
    const {date} = req.params;
    try{
        const result = await SaleSummary.getSaleSummariesByMonth(date);
        res.json(result);
       }catch(err){
        console.log(err);
        res.status(501).json({message:"Internal server error"});
       }
}

const getAllPurchases = async (req,res)=>{
    try{
        const result = await Purchase.getAllPurchases();
        res.json(result);
    }catch(err){
        return res.status(501).json({message:"internal server error"});
    }
}
const getAllPurchasesByDate = async (req, res) => {
    const { date } = req.params;
    try {
        const result = await Purchase.getAllPurchasesByDate(date);
        res.json(result);
    } catch (err) {
        console.error('Error fetching purchases by date:', err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
const getPurchaseById = async (req,res)=>{
    const {id} = req.params;
    try{
        const result = await Purchase.getPurchaseById(id);
        res.json(result);
    }catch(err){
        return res.status(501).json({message:"internal server error"});

    }
}
const getAllPurchasesByMonth = async (req,res)=>{
    const {date} = req.params;
    try{
        const result = await Purchase.getAllPurchasesByMonth(date);
        return res.status(200).json(result);
    }catch(err){
        return res.status(501).json({message:"internal server error"});
    }
}
const getPurchaseSummaryByDate = async (req,res)=>{
    const {date}= req.params;
    try{
        const result= await PurchaseSummary.getPurchaseSummaryByDate(date);
        return res.json(result);
    }catch(err){
        return res.status(501).json({message:"internal server error"+err});
    }
}
const getAllPurchaseSummaryByMonth = async (req,res)=>{
    const {date}= req.params;
    try{
        const result= await PurchaseSummary.getPurchaseSummariesByMonth(date);
        return res.json(result);
    }catch(err){
        return res.status(501).json({message:"internal server error"+err});
    }
}
const addPurchase = async (req,res)=>{
    const {purchaseItems,totalPrice} = req.body;
    try{
       Purchase.createPurchase(totalPrice,purchaseItems).then((result=>{
        if(result){
            PurchaseSummary.upsertPurchaseSummary(purchaseItems.map(e=>e.quantity).reduce((p,c)=>p+c),totalPrice).then((resu)=>{
                return res.status(200).json({message:"Purchase Added"});
            });
            }
       }));
        
        }catch(err){
            return res.status(501).json({message:"internal server error"});
            }
            
}

module.exports = {
    getSalesByDate,
    getSaleById,
    getSalesCountByDate,
    addSale,
    getAllPurchaseSummaryByMonth,
    getAllPurchasesByDate,
    getAllPurchasesByMonth,
    getAllSaleSummariesByMonth,
    getPurchaseById,
    getPurchaseSummaryByDate,
    getSaleSummaryByDate,
    addPurchase,
    getSalesByUserId,
    getAllSales,
    getSalesByMonth,
    getAllPurchases
};