const router = require("express").Router();
const Post = require("../models/Post");
const upload = require("../config/multer");
const auth = require("../middleware/auth");
const cloudinary = require("../config/cloudinary");


/* ================= CREATE PAGE ================= */
router.get("/create", auth, (req,res)=>{
  res.render("create");
});


/* ================= CREATE POST ================= */
router.post("/create", auth, upload.single("image"), async(req,res)=>{
  await Post.create({
    caption:req.body.caption,
    image:req.file.path,
    user:req.session.userId
  });
  res.redirect("/feed");
});


/* ================= FEED ================= */
router.get("/feed", auth, async(req,res)=>{
  let page = parseInt(req.query.page) || 1;
  let limit = 4;

  const posts = await Post.find()
  .populate("user","username")
  .populate("comments.user","username")
  .skip((page-1)*limit)
  .limit(limit)
  .sort({createdAt:-1});

posts.forEach(p=>{
  if(!p.comments) p.comments=[];
});

  res.render("feed",{posts,page,session:req.session});
});


/* ================= EDIT PAGE (IMPORTANT GET) ================= */
router.get("/edit/:id", auth, async(req,res)=>{
  const post = await Post.findById(req.params.id);

  if(!post) return res.send("Post not found");

  if(post.user.toString() !== req.session.userId)
    return res.send("Unauthorized");

  res.render("edit",{post});
});


/* ================= UPDATE POST ================= */
router.put("/edit/:id", auth, upload.single("image"), async(req,res)=>{
  const post = await Post.findById(req.params.id);
  if(!post) return res.send("Post not found");

  if(post.user.toString() !== req.session.userId)
    return res.send("Unauthorized");

  post.caption = req.body.caption;

  if(req.file){
    const parts = post.image.split("/");
    const publicId = "mini-instagram/" + parts[parts.length-1].split(".")[0];
    await cloudinary.uploader.destroy(publicId);
    post.image = req.file.path;
  }

  await post.save();
  res.redirect("/feed");
});

/* ================= LIKE TOGGLE ================= */
router.post("/like/:id", auth, async (req,res)=>{
  const post = await Post.findById(req.params.id);
  const userId = req.session.userId;

  if(!post) return res.json({error:"Post not found"});

  const alreadyLiked = post.likes.includes(userId);

  if(alreadyLiked){
    post.likes.pull(userId);  
  } else {
    post.likes.push(userId);  
  }

  await post.save();

  res.json({
    liked: !alreadyLiked,
    count: post.likes.length
  });
});

/* ADD COMMENT */
router.post("/comment/:id", auth, async (req,res)=>{
  const post = await Post.findById(req.params.id);

  post.comments.push({
    user:req.session.userId,
    text:req.body.text
  });
  await post.save();
  const populated = await Post.findById(post._id)
    .populate("comments.user","username");

  const newComment = populated.comments[populated.comments.length-1];

  const io = req.app.get("io");
  io.emit("new-comment",{
    postId:post._id,
    username:newComment.user.username,
    text:newComment.text
  });

  res.json({ok:true});
});

/* ================= DELETE POST ================= */
router.delete("/delete/:id", auth, async(req,res)=>{
  const post = await Post.findById(req.params.id);
  if(!post) return res.send("Post not found");

  if(post.user.toString() !== req.session.userId)
    return res.send("Unauthorized");

  const parts = post.image.split("/");
  const publicId = "mini-instagram/" + parts[parts.length-1].split(".")[0];
  await cloudinary.uploader.destroy(publicId);

  await post.deleteOne();
  res.redirect("/feed");
});

module.exports = router;