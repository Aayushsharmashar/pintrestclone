
// // // module.exports = router;
// // const express = require("express");
// // const router = express.Router();
// // const bcrypt = require("bcryptjs");
// // const passport = require("passport");
// // const User = require("../models/User");
// // const Post = require("../models/Post"); // ✅ Import Post model

// // // ==================== Register ====================
// // router.get("/register", (req, res) => {
// //   res.render("register", { errors: [] });
// // });

// // router.post("/register", async (req, res) => {
// //   try {
// //     const { name, email, password, password2 } = req.body;
// //     let errors = [];

// //     if (!name || !email || !password || !password2) {
// //       errors.push({ msg: "Please fill in all fields" });
// //     }

// //     if (password !== password2) {
// //       errors.push({ msg: "Passwords do not match" });
// //     }

// //     if (password.length < 6) {
// //       errors.push({ msg: "Password should be at least 6 characters" });
// //     }

// //     if (errors.length > 0) {
// //       return res.render("register", { errors });
// //     }

// //     const existingUser = await User.findOne({ email });
// //     if (existingUser) {
// //       errors.push({ msg: "Email already registered" });
// //       return res.render("register", { errors });
// //     }

// //     // Hash password
// //     const salt = await bcrypt.genSalt(10);
// //     const hashedPassword = await bcrypt.hash(password, salt);

// //     const newUser = new User({
// //       name,
// //       email,
// //       password: hashedPassword,
// //     });

// //     await newUser.save();

// //     req.flash("success_msg", "You are now registered and can log in");
// //     res.redirect("/users/login");

// //   } catch (err) {
// //     console.error("Register Error:", err.message);
// //     res.status(500).send("Server Error: " + err.message);
// //   }
// // });

// // // ==================== Login ====================
// // router.get("/login", (req, res) => {
// //   res.render("login");
// // });

// // router.post("/login", (req, res, next) => {
// //   passport.authenticate("local", {
// //     successRedirect: "/users/feed", // redirect to feed after login
// //     failureRedirect: "/users/login",
// //     failureFlash: true,
// //   })(req, res, next);
// // });

// // // ==================== Profile (Protected) ====================
// // router.get("/profile", ensureAuthenticated, async (req, res) => {
// //   try {
// //     // Get posts created by logged-in user
// //     const posts = await Post.find({ user: req.user._id }).lean();
// //     res.render("profile", { user: req.user, posts });
// //   } catch (err) {
// //     console.error("Profile Error:", err.message);
// //     res.render("profile", { user: req.user, posts: [] });
// //   }
// // });

// // // ==================== Feed (Protected) ====================
// // router.get("/feed", ensureAuthenticated, async (req, res) => {
// //   try {
// //     // Fetch all posts for the feed
// //     const posts = await Post.find().sort({ createdAt: -1 }).lean();
// //     res.render("feed", { user: req.user, posts });
// //   } catch (err) {
// //     console.error("Feed Error:", err.message);
// //     res.render("feed", { user: req.user, posts: [] });
// //   }
// // });

// // // ==================== Logout ====================
// // router.get("/logout", (req, res, next) => {
// //   req.logout(err => {
// //     if (err) return next(err);
// //     req.flash("success_msg", "You are logged out");
// //     res.redirect("/users/login");
// //   });
// // });

// // // ==================== Middleware ====================
// // function ensureAuthenticated(req, res, next) {
// //   if (req.isAuthenticated()) {
// //     return next();
// //   }
// //   req.flash("error_msg", "Please log in first");
// //   res.redirect("/users/login");
// // }

// // module.exports = router;
// const express = require("express");
// const router = express.Router();
// const bcrypt = require("bcryptjs");
// const passport = require("passport");
// const User = require("../models/User");
// const Post = require("../models/Post");

// // ==================== Register ====================
// router.get("/register", (req, res) => {
//   res.render("register", { errors: [] });
// });

// router.post("/register", async (req, res) => {
//   try {
//     const { name, email, password, password2 } = req.body;
//     let errors = [];

//     if (!name || !email || !password || !password2) {
//       errors.push({ msg: "Please fill in all fields" });
//     }

//     if (password !== password2) {
//       errors.push({ msg: "Passwords do not match" });
//     }

//     if (password.length < 6) {
//       errors.push({ msg: "Password should be at least 6 characters" });
//     }

//     if (errors.length > 0) {
//       return res.render("register", { errors });
//     }

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       errors.push({ msg: "Email already registered" });
//       return res.render("register", { errors });
//     }

//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, salt);

//     const newUser = new User({
//       name,
//       email,
//       password: hashedPassword,
//     });

//     await newUser.save();

//     req.flash("success_msg", "You are now registered and can log in");
//     res.redirect("/users/login");

//   } catch (err) {
//     console.error("Register Error:", err.message);
//     res.status(500).send("Server Error: " + err.message);
//   }
// });

// // ==================== Login ====================
// router.get("/login", (req, res) => {
//   res.render("login");
// });

// router.post("/login", (req, res, next) => {
//   passport.authenticate("local", {
//     successRedirect: "/users/feed",
//     failureRedirect: "/users/login",
//     failureFlash: true,
//   })(req, res, next);
// });

// // ==================== Profile ====================
// router.get("/profile", ensureAuthenticated, async (req, res) => {
//   try {
//     const posts = await Post.find({ user: req.user._id }).lean();
//     res.render("profile", { user: req.user, posts });
//   } catch (err) {
//     console.error("Profile Error:", err.message);
//     res.render("profile", { user: req.user, posts: [] });
//   }
// });

// // ==================== Feed ====================
// router.get("/feed", ensureAuthenticated, async (req, res) => {
//   try {
//     const posts = await Post.find().populate("user").sort({ createdAt: -1 }).lean();
//     res.render("feed", { user: req.user, posts });
//   } catch (err) {
//     console.error("Feed Error:", err.message);
//     res.render("feed", { user: req.user, posts: [] });
//   }
// });

// // ==================== Add Post ====================
// router.get("/add-post", ensureAuthenticated, (req, res) => {
//   res.render("addPost", { user: req.user, errors: [] });
// });

// router.post("/add-post", ensureAuthenticated, async (req, res) => {
//   try {
//     const { title, imageUrl } = req.body;
//     let errors = [];

//     if (!imageUrl) {
//       errors.push({ msg: "Image URL is required" });
//     }

//     if (errors.length > 0) {
//       return res.render("addPost", { user: req.user, errors });
//     }

//     const newPost = new Post({
//       user: req.user._id,
//       title,
//       imageUrl
//     });

//     await newPost.save();

//     req.flash("success_msg", "Post added successfully!");
//     res.redirect("/users/feed");
//   } catch (err) {
//     console.error("Add Post Error:", err.message);
//     res.status(500).send("Server Error: " + err.message);
//   }
// });

// // ==================== Logout ====================
// router.get("/logout", (req, res, next) => {
//   req.logout(err => {
//     if (err) return next(err);
//     req.flash("success_msg", "You are logged out");
//     res.redirect("/users/login");
//   });
// });

// // ==================== Middleware ====================
// function ensureAuthenticated(req, res, next) {
//   if (req.isAuthenticated()) {
//     return next();
//   }
//   req.flash("error_msg", "Please log in first");
//   res.redirect("/users/login");
// }

// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const bcrypt = require("bcryptjs");
// const passport = require("passport");
// const multer = require("multer");
// const path = require("path");
// const { ensureAuthenticated } = require("../utils/auth");

// const User = require("../models/User");
// const Post = require("../models/Post");

// // ==================== Multer Setup for Image Upload ====================
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "public/uploads/"); // Make sure this folder exists
//   },
//   filename: (req, file, cb) => {
//     cb(
//       null,
//       file.fieldname + "-" + Date.now() + path.extname(file.originalname)
//     );
//   },
// });

// const upload = multer({ storage: storage });

// // ==================== Register ====================
// router.get("/register", (req, res) => {
//   res.render("register", { errors: [] });
// });

// router.post("/register", async (req, res) => {
//   const { name, email, password, password2 } = req.body;
//   let errors = [];

//   if (!name || !email || !password || !password2) {
//     errors.push({ msg: "Please enter all fields" });
//   }

//   if (password !== password2) {
//     errors.push({ msg: "Passwords do not match" });
//   }

//   if (password.length < 6) {
//     errors.push({ msg: "Password must be at least 6 characters" });
//   }

//   if (errors.length > 0) {
//     return res.render("register", { errors });
//   }

//   try {
//     let user = await User.findOne({ email });
//     if (user) {
//       errors.push({ msg: "Email already exists" });
//       return res.render("register", { errors });
//     }

//     const newUser = new User({ name, email, password });

//     const salt = await bcrypt.genSalt(10);
//     newUser.password = await bcrypt.hash(password, salt);

//     await newUser.save();
//     req.flash("success_msg", "You are now registered and can log in");
//     res.redirect("/users/login");
//   } catch (err) {
//     console.error(err);
//     res.render("register", { errors: [{ msg: "Server Error" }] });
//   }
// });

// // ==================== Login ====================
// router.get("/login", (req, res) => {
//   res.render("login");
// });

// router.post("/login", (req, res, next) => {
//   passport.authenticate("local", {
//     successRedirect: "/users/feed",
//     failureRedirect: "/users/login",
//     failureFlash: true,
//   })(req, res, next);
// });

// // ==================== Logout ====================
// router.get("/logout", (req, res) => {
//   req.logout(() => {
//     req.flash("success_msg", "You are logged out");
//     res.redirect("/users/login");
//   });
// });

// // ==================== User Feed ====================
// router.get("/feed", ensureAuthenticated, async (req, res) => {
//   try {
//     const posts = await Post.find().populate("user").sort({ date: -1 });
//     res.render("feed", { user: req.user, posts });
//   } catch (err) {
//     console.error(err);
//     res.render("feed", { user: req.user, posts: [] });
//   }
// });

// // ==================== Add Post ====================
// router.get("/addPost", ensureAuthenticated, (req, res) => {
//   res.render("addPost", { user: req.user, errors: [] });
// });

// router.post(
//   "/addPost",
//   ensureAuthenticated,
//   upload.single("image"),
//   async (req, res) => {
//     const { title, description } = req.body;
//     let errors = [];

//     if (!title || !description || !req.file) {
//       errors.push({ msg: "Please fill all fields and upload an image" });
//       return res.render("addPost", { errors, user: req.user });
//     }

//     try {
//       const newPost = new Post({
//         title,
//         description,
//         image: `/uploads/${req.file.filename}`, // path for public folder
//         user: req.user._id,
//       });

//       await newPost.save();
//       req.flash("success_msg", "Post added successfully");
//       res.redirect("/users/feed");
//     } catch (err) {
//       console.error(err);
//       errors.push({ msg: "Server Error" });
//       res.render("addPost", { errors, user: req.user });
//     }
//   }
// );

// // ==================== User Profile ====================
// router.get("/profile", ensureAuthenticated, async (req, res) => {
//   try {
//     const posts = await Post.find({ user: req.user._id }).sort({ date: -1 });
//     res.render("profile", { user: req.user, posts });
//   } catch (err) {
//     console.error(err);
//     res.render("profile", { user: req.user, posts: [] });
//   }
// });

// module.exports = router;

// const express = require("express");
// const router = express.Router();
// const bcrypt = require("bcryptjs");
// const passport = require("passport");
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");
// const { ensureAuthenticated } = require("../utils/auth");

// const User = require("../models/User");
// const Post = require("../models/Post");

// // ==================== Multer Setup ====================
// // Ensure uploads folder exists
// const uploadDir = "public/uploads/";
// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir, { recursive: true });
// }

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, uploadDir),
//   filename: (req, file, cb) => {
//     cb(
//       null,
//       file.fieldname + "-" + Date.now() + path.extname(file.originalname)
//     );
//   },
// });

// const upload = multer({ storage });

// // ==================== Register ====================
// router.get("/register", (req, res) => res.render("register", { errors: [] }));

// router.post("/register", async (req, res) => {
//   const { name, email, password, password2 } = req.body;
//   let errors = [];

//   if (!name || !email || !password || !password2)
//     errors.push({ msg: "Please enter all fields" });
//   if (password !== password2) errors.push({ msg: "Passwords do not match" });
//   if (password.length < 6)
//     errors.push({ msg: "Password must be at least 6 characters" });

//   if (errors.length > 0) return res.render("register", { errors });

//   try {
//     let user = await User.findOne({ email });
//     if (user)
//       return res.render("register", {
//         errors: [{ msg: "Email already exists" }],
//       });

//     const newUser = new User({ name, email, password });
//     const salt = await bcrypt.genSalt(10);
//     newUser.password = await bcrypt.hash(password, salt);

//     await newUser.save();
//     req.flash("success_msg", "You are now registered and can log in");
//     res.redirect("/users/login");
//   } catch (err) {
//     console.error(err);
//     res.render("register", { errors: [{ msg: "Server Error" }] });
//   }
// });

// // ==================== Login ====================
// router.get("/login", (req, res) => res.render("login"));

// router.post("/login", (req, res, next) => {
//   passport.authenticate("local", {
//     successRedirect: "/users/feed",
//     failureRedirect: "/users/login",
//     failureFlash: true,
//   })(req, res, next);
// });

// // ==================== Logout ====================
// router.get("/logout", (req, res) => {
//   req.logout(() => {
//     req.flash("success_msg", "You are logged out");
//     res.redirect("/users/login");
//   });
// });

// // ==================== Feed ====================
// router.get("/feed", ensureAuthenticated, async (req, res) => {
//   try {
//     const posts = await Post.find().populate("user").sort({ createdAt: -1 });
//     res.render("feed", { user: req.user, posts });
//   } catch (err) {
//     console.error(err);
//     res.render("feed", { user: req.user, posts: [] });
//   }
// });

// // ==================== Add Post ====================
// router.get("/addPost", ensureAuthenticated, (req, res) => {
//   res.render("addPost", { user: req.user, errors: [] });
// });

// router.post(
//   "/addPost",
//   ensureAuthenticated,
//   upload.single("image"),
//   async (req, res) => {
//     const { title, description } = req.body;
//     let errors = [];

//     if (!req.file) {
//       errors.push({ msg: "Please upload an image" });
//       return res.render("addPost", { errors, user: req.user });
//     }

//     try {
//       const newPost = new Post({
//         title,
//         description,
//         image: `/uploads/${req.file.filename}`, // ✅ store image path
//         user: req.user._id,
//       });

//       await newPost.save();
//       req.flash("success_msg", "Post added successfully");
//       res.redirect("/users/feed");
//     } catch (err) {
//       console.error(err);
//       errors.push({ msg: "Server Error" });
//       res.render("addPost", { errors, user: req.user });
//     }
//   }
// );

// // ==================== Delete Post ====================
// router.post("/deletePost/:id", ensureAuthenticated, async (req, res) => {
//   try {
//     const post = await Post.findById(req.params.id);

//     if (!post) {
//       req.flash("error_msg", "Post not found");
//       return res.redirect("/users/feed");
//     }

//     // ✅ Only allow owner to delete
//     if (post.user.toString() !== req.user._id.toString()) {
//       req.flash("error_msg", "Not authorized to delete this post");
//       return res.redirect("/users/feed");
//     }

//     // ✅ Remove file from uploads folder
//     const filePath = path.join(__dirname, "../public", post.image);
//     if (fs.existsSync(filePath)) {
//       fs.unlinkSync(filePath);
//     }

//     await post.deleteOne();
//     req.flash("success_msg", "Post deleted successfully");
//     res.redirect("/users/feed");
//   } catch (err) {
//     console.error(err);
//     req.flash("error_msg", "Server error");
//     res.redirect("/users/feed");
//   }
// });

// // ==================== Profile ====================
// router.get("/profile", ensureAuthenticated, async (req, res) => {
//   try {
//     const posts = await Post.find({ user: req.user._id }).sort({ createdAt: -1 });
//     res.render("profile", { user: req.user, posts });
//   } catch (err) {
//     console.error(err);
//     res.render("profile", { user: req.user, posts: [] });
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const passport = require("passport");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { ensureAuthenticated } = require("../utils/auth");

const User = require("../models/User");
const Post = require("../models/Post");

// ==================== Multer Setup ====================
const uploadDir = "public/uploads/";
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    cb(null, file.fieldname + "-" + Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// ==================== Register ====================
router.get("/register", (req, res) => res.render("register", { errors: [] }));

router.post("/register", async (req, res) => {
  const { name, email, password, password2 } = req.body;
  let errors = [];

  if (!name || !email || !password || !password2)
    errors.push({ msg: "Please enter all fields" });
  if (password !== password2) errors.push({ msg: "Passwords do not match" });
  if (password.length < 6) errors.push({ msg: "Password must be at least 6 characters" });

  if (errors.length > 0) return res.render("register", { errors });

  try {
    let user = await User.findOne({ email });
    if (user) return res.render("register", { errors: [{ msg: "Email already exists" }] });

    const newUser = new User({ name, email, password });
    const salt = await bcrypt.genSalt(10);
    newUser.password = await bcrypt.hash(password, salt);

    await newUser.save();
    req.flash("success_msg", "You are now registered and can log in");
    res.redirect("/users/login");
  } catch (err) {
    console.error(err);
    res.render("register", { errors: [{ msg: "Server Error" }] });
  }
});

// ==================== Login ====================
router.get("/login", (req, res) => res.render("login"));

router.post("/login", (req, res, next) => {
  passport.authenticate("local", {
    successRedirect: "/users/feed",
    failureRedirect: "/users/login",
    failureFlash: true,
  })(req, res, next);
});

// ==================== Logout ====================
router.get("/logout", (req, res) => {
  req.logout(() => {
    req.flash("success_msg", "You are logged out");
    res.redirect("/users/login");
  });
});

// ==================== Feed ====================
router.get("/feed", ensureAuthenticated, async (req, res) => {
  try {
    const posts = await Post.find().populate("user").sort({ createdAt: -1 });
    res.render("feed", { user: req.user, posts });
  } catch (err) {
    console.error(err);
    res.render("feed", { user: req.user, posts: [] });
  }
});

// ==================== Add Post ====================
router.get("/addPost", ensureAuthenticated, (req, res) => {
  res.render("addPost", { user: req.user, errors: [] });
});

router.post("/addPost", ensureAuthenticated, upload.single("image"), async (req, res) => {
  const { title, description } = req.body;
  let errors = [];

  if (!req.file) {
    errors.push({ msg: "Please upload an image" });
    return res.render("addPost", { errors, user: req.user });
  }

  try {
    const newPost = new Post({
      title,
      description,
      image: `/uploads/${req.file.filename}`,
      user: req.user._id,
    });

    await newPost.save();
    req.flash("success_msg", "Post added successfully");
    res.redirect("/users/feed");
  } catch (err) {
    console.error(err);
    errors.push({ msg: "Server Error" });
    res.render("addPost", { errors, user: req.user });
  }
});

// ==================== Delete Post (POST version) ====================
router.post("/deletePost/:id", ensureAuthenticated, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      req.flash("error_msg", "Post not found");
      return res.redirect("/users/feed");
    }

    if (post.user.toString() !== req.user._id.toString()) {
      req.flash("error_msg", "Not authorized to delete this post");
      return res.redirect("/users/feed");
    }

    const filePath = path.join(__dirname, "../public", post.image);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await post.deleteOne();
    req.flash("success_msg", "Post deleted successfully");
    res.redirect("/users/feed");
  } catch (err) {
    console.error(err);
    req.flash("error_msg", "Server error");
    res.redirect("/users/feed");
  }
});

// ==================== Profile ====================
router.get("/profile", ensureAuthenticated, async (req, res) => {
  try {
    const posts = await Post.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.render("profile", { user: req.user, posts });
  } catch (err) {
    console.error(err);
    res.render("profile", { user: req.user, posts: [] });
  }
});

module.exports = router;

