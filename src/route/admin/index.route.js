const authRoute = require('./auth.route.js');
const dashbordRoute = require('./dashbord.route.js');

module.exports = (app) => {
    app.use('/admin/dashbord', dashbordRoute);
    app.use('/admin/auth', authRoute);
    return app;
}