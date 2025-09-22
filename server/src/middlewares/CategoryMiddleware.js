const Category =require("../models/CategoryModel");
const getCategoryByIdMiddleware = async(req,res,next)=>{
   try{
    const categoryId = req.params.id;
    if(!categoryId){
        return res.status(400).json({message:"Category id is required"});
    }
    next();
   }catch(error){
    return res.status(500).json({message:"Error fetching category"});
   }

}
const createCategoryMiddleware = (req,res,next)=>{
    const {name} = req.body;
    try{
        if(!name){
            return res.status(404).json({message:"Category name is required"});
        }
        next();
    }catch(err){
        return res.json(501).json({message:"Internal Server Error"})
    }
}

const updateCategoryMiddleware = (req,res,next)=>{
    const {id,name} = req.body;
    try{
        if(!name || !id){
            return res.status(404).json({message:"Category name and id are required"});
        }
        next();
    }catch(err){
        return res.json(501).json({message:"Internal Server Error"})
    }
}
const deleteCategoryMiddleware = (req,res,next)=>{
    const {id} = req.body;
    try{
        if(!id){
            return res.status(404).json({message:"Category id is required"});
        }
        next();
    }catch(err){
        return res.json(501).json({message:"Internal Server Error"})
    }
}
module.exports = {
    getCategoryByIdMiddleware,
    createCategoryMiddleware,
    updateCategoryMiddleware,
    deleteCategoryMiddleware
};