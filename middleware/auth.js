module.exports.userAuth = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/login');
    }
    next();
};

module.exports.adminAuth = (req, res, next) => {
    if (!req.session.admin) {
        return res.redirect('/admin/login');
    }
    next();
};

module.exports.auth = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/login');
    }
    req.user = req.session.user;
    next();
}





