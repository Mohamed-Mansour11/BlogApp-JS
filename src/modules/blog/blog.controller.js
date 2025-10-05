import DBconnection from '../../DB/connection.js';

export const getAllBlogs = (req, res, next) => {
    DBconnection.execute(`
        SELECT b.b_id, b.b_title, b.b_content, u.u_firstName as authorName 
        from blogs b INNER JOIN users u on b.author_id = u.u_id
    `, (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Query Error", err });
        }
        return res.status(200).json({ message: "Done", blogs: data });
    });
};

export const addBlog = (req, res, next) => {
    const { title, content, author_id } = req.body;
    DBconnection.execute(`select u_id from users where u_id=?`, [author_id], (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Query Error", err });
        }
        if (!data.length) {
            return res.status(404).json({ message: "Author not found" });
        }
        DBconnection.execute(`INSERT into blogs(b_title, b_content, author_id) values(?,?,?)`,
            [title, content, author_id], (err, data) => {
                if (err) {
                    return res.status(500).json({ message: "Query Error", err });
                }
                if (data.affectedRows) {
                    return res.status(201).json({ message: "Blog added successfully" });
                }
                return res.status(400).json({ message: "Failed to add blog" });
            });
    });
};

export const getUserBlogs = (req, res, next) => {
    const { userId } = req.body;
    DBconnection.execute(`select * from blogs where author_id =?`, [userId], (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Query Error", err });
        }
        return res.status(200).json({ message: "Done", blogs: data });
    });
};