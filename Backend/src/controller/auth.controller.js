import userModel from "../models/auth.models.js";
import { sendEmail } from "../services/mail.service.js";
import jwt from "jsonwebtoken";
export async function register(req, res) {
  const { username, email, password } = req.body;
  const isUserAlreadyExists = await userModel.findOne({
    $or: [
      {
        email,
      },
      {
        username,
      },
    ],
  });

  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: "username or email is already exists",
      success: false,
      error: "User already exists",
    });
  }

  const user = await userModel.create({
    username,
    email,
    password,
  });

  const emailVerificationToken = jwt.sign(
    {
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: "15m" },
  );

  await sendEmail({
    to: email,
    subject: "Welcome to Perplexity!",
    html: `
                <p>Hi ${username},</p>
                <p>Thank you for registering at <strong>Perplexity</strong>. We're excited to have you on board!</p>
                <p>Please verify your email address by clicking the link below:</p>
                    <p>Please verify your email address by clicking the link below:</p>
                    <a href='http://localhost:3000/api/auth/verify-email?token=${emailVerificationToken}'>Verify email</a>
                <p>If you did not create an account, please ignore this email.</p>
                <p>Best regards,<br>The Perplexity Team</p>
        `,
  });

  res.status(201).json({
    message: "User registered successfully",
    success: true,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

export async function resendVerificationEmail(req, res) {
  const { email } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
    return res.status(404).json({
      message: "User not found",
      success: false,
      error: "user not found",
    });
  }

  if (user.verified) {
    return res.status(400).json({
      message: "Email is already verified",
      success: false,
      error: "email already verified",
    });
  }

  const emailVerificationToken = jwt.sign(
    { email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "15m" },
  );

  await sendEmail({
    to: user.email,
    subject: "Verify your email",
    html: `
      <p>Hi ${user.username},</p>
      <p>Please verify your email address by clicking the link below:</p>
      <a href="http://localhost:5173/api/auth/verify-email?token=${emailVerificationToken}">
        Verify Email
      </a>
      <p>If you did not create an account, please ignore this email.</p>
    `,
  });

  return res.status(200).json({
    message: "Verification email sent successfully",
    success: true,
  });
}

export async function login(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });
  if (!user) {
    return res.status(400).json({
      message: "Invalid email or password.",
      success: false,
      error: "user not found.",
    });
  }

  const isPasswordMatch = await user.comparePassword(password);

  if (!isPasswordMatch) {
    return res.status(400).json({
      message: "Invalid email or password",
      success: false,
      err: "Incorrect password",
    });
  }

  if (!user.verified) {
    return res.status(400).json({
      message: "Please verify your email before logged in.",
      success: false,
      error: "email not verified",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );

  res.cookie("token", token);

  res.status(200).json({
    message: "User logged i successfully",
    success: true,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

export async function getme(req, res) {
  const userid = req.user.id;
  const user = await userModel.findById(userid);
  if (!user) {
    return res.status(400).json({
      message: "Please loggin first ",
      success: false,
      error: "user not found",
    });
  }

  res.status(200).json({
    message: "loggged in user details fetched successffuly",
    success: true,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

export async function verifyEmail(req, res) {
  const { token } = req.query;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findOne({ email: decoded.email });
    if (!user) {
      return res.status(400).json({
        message: "user not found",
        success: false,
        error: "user not found",
      });
    }
    user.verified = true;
    await user.save();
    const html = `
        <h1>Email Verified Successfully!</h1>
        <p>Your email has been verified. You can now log in to your account.</p>
        <a href="http://localhost:3000/login">Go to Login</a>


    `;

    return res.send(html);
  } catch (err) {
    return res.status(400).json({
      message: "Invalid or expired token",
      success: false,
      err: err.message,
    });
  }
}
