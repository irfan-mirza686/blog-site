import express from "express"
import { getUserSavedPosts, savePost } from "../controllers/user.controller.js"

const router = express.Router()

router.get("/saved", getUserSavedPosts)
router.patch("/save", savePost)

router.get("/test", (req, res) => { 
    res.send("User route working")
})   

export default router 