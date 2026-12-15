const isProduction =
   process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);

const cookieOptions = {
   httpOnly: true,
   maxAge: 7 * 24 * 60 * 60 * 1000,
   secure: isProduction,
   sameSite: isProduction ? "none" : "lax",
};

const clearCookieOptions = {
   httpOnly: cookieOptions.httpOnly,
   secure: cookieOptions.secure,
   sameSite: cookieOptions.sameSite,
};

module.exports = { cookieOptions, clearCookieOptions };
