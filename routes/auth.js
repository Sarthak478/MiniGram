const router = require("express").Router();
const User = require("../models/user");
const bcrypt = require("bcrypt");

router.get("/signup",(req,res)=>res.render("signup"));

router.post("/signup", async (req,res)=>{
  const hash = await bcrypt.hash(req.body.password,10);
  await User.create({...req.body, password:hash});
  res.redirect("/login");
});

router.get("/login",(req,res)=>res.render("login"));

router.post("/login", async (req,res)=>{
  const user = await User.findOne({username:req.body.username});
  if(!user) return res.send("User not found");

  const match = await bcrypt.compare(req.body.password,user.password);
  if(!match) return res.send("Wrong password");

  req.session.userId = user._id;
  res.redirect("/feed");
});

router.get("/logout",(req,res)=>{
  req.session.destroy(()=>res.redirect("/login"));
});

module.exports = router;