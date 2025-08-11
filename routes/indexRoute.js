const express = require('express');

const routes = express.Router();

const multer = require('multer');

const { indexPage,LoginPage, RegisterPage,registerUser, loginuser ,adminDashboard, userDashboard,addBlog, viewBlog, addBlogRecord,logout ,usersBlogLike,usersBlogDislike,userBlogSingleDetails,usersAddComment} = require('../controllers/CommonController');
const { isAuthenticated,isAdmin, isUser } = require('../middleware/auth');


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix)
  }
})

const upload = multer({ storage: storage }).single('image')

routes.get('/',indexPage)
routes.get('/login', LoginPage)
routes.get('/register', RegisterPage)
routes.post('/registeruser', upload,registerUser);
routes.post('/loginuser', loginuser);
routes.get('/logout',logout)

routes.get('/admin/dashboard', isAuthenticated, isAdmin, adminDashboard);
routes.get('/users/dashboard', isAuthenticated, isUser, userDashboard);


//users
routes.get('/users/addblog', isAuthenticated, isUser, addBlog);
routes.get('/users/viewblog', isAuthenticated, isUser, viewBlog);
routes.post('/users/addblogrecord', upload,addBlogRecord);
routes.post('/users/blogs/likes', isUser, usersBlogLike);
routes.post('/users/blogs/dislike', isUser, usersBlogDislike)
routes.get('/users/blogs/details', userBlogSingleDetails);
//comment
routes.post('/users/addcomment/', isUser, usersAddComment);





module.exports = routes;