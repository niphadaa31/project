module.exports = app => {
    const user = require ("../controllers/user.controller");
    app.post("/users", user.create);
    app.post("/user/login", user.login);
}