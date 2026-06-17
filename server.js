const Koa = require('koa');
const serve = require('koa-static');
const bodyParser = require('koa-bodyparser');
const Router = require('@koa/router');
const nodemailer = require('nodemailer');
const path = require('path');

const app = new Koa();
const router = new Router();

const transporter = nodemailer.createTransport({
    host: 'in-v3.mailjet.com',
    port: 587,
    auth: {
        user: '9d65e7fb0813cb147bceab79214127ec',
        pass: '94008c61eecd6eae13876b73525b9600'
    }
});

app.use(serve(path.join(__dirname, 'public')));
app.use(bodyParser());

router.post('/api/contact', async (ctx) => {
    const { name, email, message } = ctx.request.body;

    if (!name || !email || !message) {
        ctx.status = 400;
        ctx.body = { error: 'Name, Email and Message are required!' };
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        ctx.status = 400;
        ctx.body = { error: 'Invalid email format' };
        return;
    }

    try {
        await transporter.sendMail({
            from: 'yaryna.vdovyn@gmail.com', 
            to: 'yaryna.vdovyn@gmail.com',
            subject: `New Portfolio Message from: ${name}`,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        });

        ctx.status = 200;
        ctx.body = { success: true, message: 'Message sent!' };
    } catch (error) {
        console.error(error);
        ctx.status = 500;
        ctx.body = { error: 'Server error while sending email' };
    }
});

app.use(router.routes()).use(router.allowedMethods());

if (process.env.NODE_ENV !== 'production') {
    app.listen(3000, () => {
        console.log('Backend server is running on http://localhost:3000');
    });
}

module.exports = app.callback();