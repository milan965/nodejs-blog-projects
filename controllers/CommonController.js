
const User = require('../models/UserModel');
const Blog = require('../models/BlogModel');
const Comment = require('../models/CommentModel');

const indexPage = async(req, res) => {
    try {
        let blogs = await Blog.find({}).populate('author');
     
        return res.render('index', {
            blogs,
        })
        
    } catch (err) {
        console.log(err);
        return false;
   }
}

const LoginPage = (req, res) => {
    return res.render('login');
}
const RegisterPage = (req,res) => {
    return res.render('register');
}

const registerUser = async(req,res) => {
    try {
        
        const user = await new User({
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
            image : req.file.path
        })
        await user.save();
        console.log("user successfully register");
        return res.redirect('/login');
    } catch (err) {
        console.log(err);
        return false;
    }
}

const loginuser = async (req, res) => {
    try {
        const { email, password } = req.body;

        //check user
        const user = await User.findOne({ email });
        if (!user || user.password != password) {
            return res.send("Email and password not valid")
        }

        //set session users data userid and role
        req.session.userId = user._id;
        req.session.name = user.name;
        req.session.email = user.email;
        req.session.password = user.password;
        req.session.image = user.image;
        req.session.role = user.role

        if (req.session.role === "Admin") {
            return res.redirect('/admin/dashboard')
        } else if (req.session.role === "User") {
            return res.redirect('/users/dashboard')
        }
        
    } catch (err) {
        console.log(err);
        return false;
    }
}

const logout = (req, res) => {
   req.session.destroy(err => {
        if (err) {
            console.log(err);
            return res.redirect('/login');
        }
        res.clearCookie('connect.sid'); // Important to clear session cookie
        res.redirect('/login');
    });
}

const adminDashboard = (req, res) => {
    res.render('admin/dashboard', {
        user: req.session
    });
}
const userDashboard = (req, res) => {
    res.render('users/dashboard', {
        user: req.session
    });
}

const addBlog = (req, res) => {
    return res.render('users/addblog')
}

const viewBlog = async (req, res) => {
    try {
        let blogs = await Blog.find({author:req.session.userId}).populate('author');

        return res.render('users/viewblog', {
            blogs
        })
        
    } catch (err) {
        console.log(err);
        return false;
        
    }
}

const addBlogRecord = async(req, res) => {
    try{
        console.log(req.body);
        console.log(req.file);
        const blog = await Blog({
            title: req.body.title,
            content: req.body.content,
            author: req.session.userId,
            image : req.file.path,
        })
        await blog.save();
        console.log(`blog successfully create`);
        return res.redirect('/users/viewblog') 
    } catch (err) {
        console.log(err);
        return false;
    }
}

const usersBlogLike = async(req, res) => {
    try {
        let blogid = req.query.id;
        let userid = req.session.userId;
        
        
        const blog = await Blog.findById(blogid);

        // Remove user from dislikes
        blog.dislikes = blog.dislikes.filter(val => val.toString() != userid)
        
        if (blog.likes.includes(userid)) {
            blog.likes = blog.likes.filter(val => val.toString() != userid)
        } else {
            blog.likes.push(userid)
        }
        await blog.save();
        return res.redirect('/');
        
    } catch (err) {
        console.log(err);
        return false;
    }
}

const usersBlogDislike = async(req, res) => {
    try {
        let blogid = req.query.id;
        let userid = req.session.userId;
        
        const blog = await Blog.findById(blogid);

        //remove from users likes
        blog.likes = blog.likes.filter(val => val.toString() != userid);

        if (blog.dislikes.includes(userid)) {
            blog.dislikes = blog.dislikes.filter(val => val.toString() != userid);
        } else {
            blog.dislikes.push(userid);
        }
        
        await blog.save();

        return res.redirect('/')
        
    } catch (err) {
        console.log(err);
        return false;
    } 
}

const userBlogSingleDetails = async (req, res) => {
    let id = req.query.id; //blogid;
    let singleblog = await Blog.findById(id).populate('author');

    //user wise show comment
    let comments = await Comment.find({ blog: id })
        .populate('user')
        .sort({ createdAt: -1 })   //latest first
    
   
    

    return res.render('users/user-blog-details', {
        singleblog,
        comments,
        user:req.session.user
    })
    
}

const usersAddComment = async(req, res) => {
    try {
        let blogid = req.query.blogid;
        let userid = req.session.userId;
        
        await Comment.create({
            blog: blogid,
            user: userid,
            text:req.body.comment
        })

         res.redirect(`/users/blogs/details?id=${blogid}`);
        
        
        
    } catch (err) {
        console.log(err);
        return false;
    }
}

module.exports = {
    indexPage,LoginPage, RegisterPage, registerUser, loginuser, logout,adminDashboard, userDashboard, addBlog, viewBlog,
    addBlogRecord,usersBlogLike,usersBlogDislike,userBlogSingleDetails,usersAddComment
}