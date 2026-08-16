const pool = require("../config/db");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");
exports.registerUser = async (req, res) => {

    const {
        full_name,
        email,
        password,
        age,
        date_of_birth
    } = req.body;

    if(!full_name || !email || !password || !age || !date_of_birth)
    {
        return res.status(400).json({
        success: false,
        message: "All fields are required."
    });
    }

    const existingUser = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
);

if (existingUser.rows.length > 0) {
    return res.status(409).json({
        success: false,
        message: "Email already exists."
    });
}
const hashedPassword = await bcrypt.hash(password, 10);
await pool.query(
    `INSERT INTO users
    (full_name, email, password, age, date_of_birth)
    VALUES ($1, $2, $3, $4, $5)`,
    [
        full_name,
        email,
        hashedPassword,
        age,
        date_of_birth
    ]
);

     return res.status(200).json({
        success: true,
        message: "account craeted"
    });
};


exports.loginUser = async (req, res) => {

    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and Password are required."
        });
    }

    // Find user by email
    const user = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    // Check if user exists
    if (user.rows.length === 0) {
        return res.status(404).json({
            success: false,
            message: "Email not registered."
        });
    }
    const isPasswordCorrect = await bcrypt.compare(
    password,
    user.rows[0].password
);

if (!isPasswordCorrect) {
    return res.status(401).json({
        success: false,
        message: "Invalid Password"
    });
}
const token = generateToken(user.rows[0].id);

   return res.status(200).json({
    success: true,
    message: "Login Successful",
    token: token,
    user: {
        id: user.rows[0].id,
        full_name: user.rows[0].full_name,
        email: user.rows[0].email,
        age: user.rows[0].age,
        is_email_verified: user.rows[0].is_email_verified
    }
});

};

exports.forgotPassword = async (req, res) => {

    const { email } = req.body;

    // Check if email is entered
    if (!email) {
        return res.status(400).json({
            success: false,
            message: "Email is required"
        });
    }

    const user = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    if (user.rows.length === 0) {
        return res.status(404).json({
            success: false,
            message: "Email not registered"
        });
    }
    
const otp = Math.floor(100000 + Math.random() * 900000);
console.log("Generated OTP:", otp);
const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
await pool.query(
    `UPDATE users
     SET reset_otp = $1,
         reset_otp_expiry = $2
     WHERE email = $3`,
    [otp, otpExpiry, email]
);

return res.status(200).json({
    success: true,
    message: "OTP Generated Successfully",
    otp: otp
});

    return res.status(200).json({
        success: true,
        message: "Email Found"
    });

};

exports.resetPassword = async (req, res) => {

    const { email, otp, newPassword } = req.body;

    // Validation
    if (!email || !otp || !newPassword) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    // Check Email
    const user = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    if (user.rows.length === 0) {
        return res.status(404).json({
            success: false,
            message: "Email not found"
        });
    }

    // Check OTP
    if (user.rows[0].reset_otp != otp) {
        return res.status(400).json({
            success: false,
            message: "Invalid OTP"
        });
    }

    // Check OTP Expiry
    if (
        !user.rows[0].reset_otp_expiry ||
        new Date() > user.rows[0].reset_otp_expiry
    ) {
        return res.status(400).json({
            success: false,
            message: "OTP Expired"
        });
    }

   const hashedPassword = await bcrypt.hash(newPassword, 10);
   await pool.query(
    `UPDATE users
     SET password = $1,
         reset_otp = NULL,
         reset_otp_expiry = NULL
     WHERE email = $2`,
    [hashedPassword, email]
);

return res.status(200).json(
    {
        success:true,
        message:"Password Reset Successfully"
    }
)
};

exports.sendVerificationOTP = async (req, res) => {

    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            success: false,
            message: "Email is required"
        });
    }

    const user = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    if (user.rows.length === 0) {
        return res.status(404).json({
            success: false,
            message: "Email not registered"
        });
    }

    if (user.rows[0].is_email_verified) {
        return res.status(400).json({
            success: false,
            message: "Email is already verified"
        });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

    console.log("Verification OTP:", otp);

    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    await pool.query(
        `UPDATE users
         SET email_verification_otp = $1,
             email_verification_expiry = $2
         WHERE email = $3`,
        [otp, otpExpiry, email]
    );

    return res.status(200).json({
        success: true,
        message: "Verification OTP Generated Successfully",
        otp: otp
    });

};

exports.verifyEmail = async (req, res) => {

    const { email, otp } = req.body;

    if (!email || !otp) {
        return res.status(400).json({
            success: false,
            message: "Email and OTP are required"
        });
    }

   const user = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
);

if (user.rows.length === 0) {
    return res.status(404).json({
        success: false,
        message: "Email not found"
    });
}
// Check Verification OTP
if (user.rows[0].email_verification_otp != otp) {
    return res.status(400).json({
        success: false,
        message: "Invalid OTP"
    });
}

// Check OTP Expiry
if (
    !user.rows[0].email_verification_expiry ||
    new Date() > user.rows[0].email_verification_expiry
) {
    return res.status(400).json({
        success: false,
        message: "OTP Expired"
    });
}
await pool.query(
    `UPDATE users
     SET is_email_verified = TRUE,
         email_verification_otp = NULL,
         email_verification_expiry = NULL
     WHERE email = $1`,
    [email]
);
return res.status(200).json({
    success: true,
    message: "Email Verified Successfully"
});

};



