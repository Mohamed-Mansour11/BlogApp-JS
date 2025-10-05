import DBconnection from '../../DB/connection.js';

export const signup = (req, res, next) => {
    const { firstName, lastName, email, password } = req.body;

    DBconnection.execute(`SELECT u_email from users where u_email=?`, [email], (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Query Error", err });
        }
        if (data.length) {
            return res.status(409).json({ message: "Email already exists" });
        }
        DBconnection.execute(`insert into users(u_firstName, u_lastName, u_email, u_password) values(?,?,?,?)`,
            [firstName, lastName, email, password], (err, data) => {
                if (err) {
                    return res.status(500).json({ message: "Query Error", err });
                }
                if (data.affectedRows) {
                    return res.status(201).json({ message: "Signup successful" });
                }
                return res.status(400).json({ message: "Signup failed" });
            });
    });
};

export const login = (req, res, next) => {
    const { email, password } = req.body;
    DBconnection.execute(`SELECT u_id from users where u_email=? and u_password=?`, [email, password], (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Query Error", err });
        }
        if (data.length) {
            return res.status(200).json({ message: "Login successful", user: data[0] });
        }
        return res.status(404).json({ message: "Invalid email or password" });
    });
};