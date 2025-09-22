const getSalesByDateMiddleware = async(req,res,next)=>{
    const {date} = req.params;
    try{
        if(!date){
            return res.status(404).json({message:"Sales Date is required"});
        }
        next();
    }catch(err){
        console.log(err);
    }
}
const getSalesByUserIdMiddleware = async(req,res,next)=>{
    const {userId} = req.params;
    try{
        if(!userId){
            return res.status(404).json({message:"User ID is required"});
            }
            next();
            }catch(err){
                console.log(err);
            }
}
const getSalesCountByDateMiddleware = async(req,res,next)=>{
    const {date} = req.params;
    try{
        if(!date){
            return res.status(404).json({message:"Sales Date is required"});
        }
        next();
    }catch(err){
        console.log(err);
    }
}
const getSaleByIdMiddleware = async(req,res,next)=>{
    const {id} = req.params;
    try{
        if(!id){
            return res.status(404).json({message:"Sale id is required"});
        }
        next();
    }catch(err){
        console.log(err);
    }
}
const addSaleMiddleware = async (req, res, next) => {
    const { saleItems, totalPrice } = req.body; 

    if (!saleItems || saleItems.length === 0) {
        return res.status(400).json({ message: "No sale items provided" });
    }
    if(!totalPrice){
        return res.status(400).json({message:"No sales item provided"})
    }

    next();
};

const getSaleSummaryByDateMiddleware = async(req,res,next)=>{
    const {date}= req.params;
    if(!date){
        return res.status(404).json({message:"Date is Missing in the params"});
    }
    next();
}
const getAllSaleSummariesByMonthMiddleware = async(req,res,next)=>{
    const {date}= req.params;
    if(!date){
        return res.status(404).json({message:"Date is Missing in the params"});
    }
    next();
}
const addSalesSummaryMiddleware = async(req,res,next)=>{
}   

const getAllPurchasesByDateMiddleware = async (req,res,next)=>{
    const {date}= req.params;
    if(!date){
        return res.status(404).json({message:"Date is Missing in the params"});
    }
    next();
}
const getPurchaseByIdMiddleware = async (req,res,next)=>{
    const {id}= req.params;
    if(!id){
        return res.status(404).json({message:"Id is Missing in the params"});
    }
    next();

}
const getAllPurchasesByMonthMiddleware = async (req,res,next)=>{
    const {date}= req.params;
    if(!date){
        return res.status(404).json({message:"Date is Missing in the params"});
    }
    next();
}
const getPurchaseSummaryByDateMiddleware = async (req,res,next)=>{
    const {date}= req.params;
    if(!date){
        return res.status(404).json({message:"Date is Missing in the params"});
    }
    next();
}
const getAllPurchaseSummaryByMonthMiddleware = async (req,res,next)=>{
    const {date}= req.params;
    if(!date){
        return res.status(404).json({message:"Date is Missing in the params"});
    }
    next();
}
const addPurchaseMiddleware = async (req,res,next)=>{
    const {purchaseItems,totalPrice} = req.body;
    if(!purchaseItems || purchaseItems.length===0){
        console.log("no items")
        return res.json(404).json({message:"No items added"})
    }
    if(!totalPrice){
        console.log("no price")
        return res.json(404).json({message:"No total price is implemented"});
    }
    next()
}
const addPurchaseSummaryMiddleware = async (req,res,next)=>{

}

module.exports = {
    getSaleByIdMiddleware,
    getSalesByDateMiddleware,
    getSalesCountByDateMiddleware,
    addSaleMiddleware,
    getSaleSummaryByDateMiddleware,
    getAllSaleSummariesByMonthMiddleware,
    addSalesSummaryMiddleware,
    getAllPurchaseSummaryByMonthMiddleware,
    getAllPurchasesByDateMiddleware,
    getAllPurchasesByMonthMiddleware,
    getPurchaseByIdMiddleware,
    getPurchaseSummaryByDateMiddleware,
    addPurchaseMiddleware,
    addPurchaseSummaryMiddleware,
    getSalesByUserIdMiddleware
};
