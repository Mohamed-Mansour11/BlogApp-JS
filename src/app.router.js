import authRouter from './modules/auth/auth.router.js';
import userRouter from './modules/user/user.router.js';
import blogRouter from './modules/blog/blog.router.js';

const bootstrap = (app, express) => {
    app.use(express.json());

    app.use("/auth", authRouter);
    app.use("/user", userRouter);
    app.use("/blog", blogRouter);

    app.use('*', (req, res, next) => {
        return res.status(404).json({ message: "In-valid Routing" });
    });
};

export default bootstrap;