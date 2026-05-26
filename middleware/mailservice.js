import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.Email,
    pass: process.env.Password
  }
});
const sendMail = async (
  {
    to,
    subject,
    html
  }
) => {


  console.log(process.env.to);


  const mailOptions = {
    from: "yourmail@gmail.com",
    to,
    subject,
    html
  };

  transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
      console.log(err);
    } else {
      console.log("Email sent: " + info.response);
    }
  });
};

export default sendMail;