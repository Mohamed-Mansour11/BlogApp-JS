import DBconnection from '../../DB/connection.js';

export const getUserProfile = (req, res, next) => {
    const { id } = req.params;
    DBconnection.execute(
        `SELECT u_id as id, concat(u_firstName, ' ', u_lastName) as username, u_email as email, convert(DATEDIFF(NOW(), u_DOB) / 365.5, int) as age FROM users where u_id=?`,
        [id], (err, data) => {
            if (err) {
                return res.status(500).json({ message: "Query Error", err });
            }
            if (!data.length) {
                return res.status(404).json({ message: "User not found" });
            }
            return res.status(200).json({ message: "Done", user: data[0] });
        });
};

export const updateUser = (req, res, next) => {
    const { id } = req.params;
    const { DOB, gender } = req.body;
    DBconnection.execute(`UPDATE users SET u_DOB=?, u_gender=? where u_id=?`, [DOB, gender, id], (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Query Error", err });
        }
        if (data.affectedRows) {
            return res.status(200).json({ message: "User updated successfully" });
        }
        return res.status(404).json({ message: "User not found" });
    });
};

export const deleteUser = (req, res, next) => {
    const { id } = req.params;
    DBconnection.execute(`DELETE FROM users where u_id=?`, [id], (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Query Error", err });
        }
        if (data.affectedRows) {
            return res.status(200).json({ message: "User deleted successfully" });
        }
        return res.status(404).json({ message: "User not found" });
    });
};

export const searchUsers = (req, res, next) => {
    const { searchKey } = req.query;
    DBconnection.execute(`select * from users where u_lastName like "${searchKey}%"`, (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Query Error", err });
        }
        return res.status(200).json({ message: "Done", users: data });
    });
};