const Category = require("../models/CategoryModel");

const getAllCategories = async( req,res)=>{
    try{
       const categories = await Category.getAllCategories();
       res.status(200).json(categories);
        }
        catch(err){
            res.status(500).json({message:err.message});
        }
}
const getCategoryById = async(req,res)=>{
    try{
        const id = req.params.id;
        const category = await Category.getCategoryById(id);
        if(!category){
            return res.status(404).json({message:"Category not found"});
            }
            res.status(200).json(category);
            }
            catch(err){
                res.status(500).json({message:err.message});
            }
}
const createCategory = async (req,res)=>{
    const {name} = req.body;
    try{
        await Category.createCategory(name);
        res.status(201).json({message:"Category added"});
    }catch(err){
        res.status(501).json({message:"internal server error "+err});
    }
}
const updateCategory = async (req,res)=>{
    const {id,name} = req.body;
    try{
        const result = await Category.updateCategory(id,name);
        res.status(201).json({result});
    }catch(err){
        res.status(501).json({message:"internal server error"});
    }
}
const deleteCategory = async (req,res)=>{
    const {id} = req.body;
    try{
        const result = await Category.deleteCategoryById(id);
        res.status(201).json({result});
    }catch(err){
        res.status(501).json({message:"internal server error"});
    }
}
module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};