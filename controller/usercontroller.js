import sendMail from "../middleware/mailservice.js";

let users = [];

// GET all users


export const getUsers = async (req, res) => {
    const to = process.env.tomail;
    const subject = "From your friend";
    const html = "<h1>Hello from Node.js</h1>";

    await sendMail(
      {  to,
        subject,
        html}
    );
    
    res.json("Users retrieved successfully", users);
};


