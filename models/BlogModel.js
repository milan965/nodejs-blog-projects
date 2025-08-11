const mongoose = require('mongoose');

const blogSchema = mongoose.Schema({
    title: {
        type: String,
        required : true,
    },
    content: {
        type: String,
        required : true,
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref : 'user'
    },
    image: {
        type: String,
        required : true,
    },
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref:'user'
    }],
    dislikes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref:'user'
    }],
    createdAt: {
        type: Date,
        default:Date.now
    }
})

const blog = mongoose.model('blog', blogSchema);
module.exports = blog