function ensureAuthenticated(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }

    res.redirect('/assignments');
}

module.exports = ensureAuthenticated;
