const cors = require("cors");

const WHITELIST = ["http://localhost:5173", "http://127.0.0.1:5173"];

const corsPolicy = cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (WHITELIST.includes(origin)) return cb(null, true);
    return cb(new Error("Not allowed by CORS"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  optionsSuccessStatus: 204,
});

module.exports = { corsPolicy };
