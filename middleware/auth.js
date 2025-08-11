const isAuthenticated = (req, res, next) => {
    if (req.session.userId) {
        return next();
    }
    res.redirect('/');
}

const isAdmin = (req, res, next) => {
    if (req.session.role === "Admin") {
        return next();
    }
   res.send('Access Denied: Admins Only');
}

const isUser = (req, res, next) => {
    if (req.session.role === "User") {
        return next();
    }
    res.send('Access Denied: Users Only');
}

module.exports = {
    isAuthenticated,isAdmin,isUser
}