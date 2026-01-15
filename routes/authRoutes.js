const express=require("express")
const {protect} =require("../middleware/authMiddleware")
const {
    registerUser,
    loginUser,
    getUserInfo,
}=require("../controllers/authController")
const upload=require("../middleware/uploadMiddleware")

const router=express.Router();

router.post("/register",registerUser)
router.post("/login",loginUser);
router.get("/getUser",protect,getUserInfo)

router.post("/upload-image",upload.single("image"),(req,res)=>{
    if(!req.file){
        return res.status(400).json({message:"no file uploaded"});
    }
    const imageUrl=`${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    //http://localhost:8000/uploads/1767031806678-messi.png
    res.status(200).json({imageUrl})

    //thsi response or url is stored like response.data.imageUrl
})

module.exports=router