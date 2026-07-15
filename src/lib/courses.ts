// Static course & chapter content. Adding a new project = add another entry here.
// Each chapter is a series of "blocks" the ChapterView renders in order.

export type Block =
  | { kind: "prose"; text: string }
  | { kind: "heading"; text: string; level?: 2 | 3 }
  | { kind: "list"; items: string[]; ordered?: boolean }
  | { kind: "callout"; tone: "why" | "tip" | "warning" | "note"; title: string; text: string }
  | { kind: "code"; lang: string; filename?: string; code: string }
  | { kind: "file"; path: string; purpose: string; when: string; connects: string; code: string; lang: string; explanation: string }
  | { kind: "command"; shell: string; explain: string }
  | { kind: "summary"; wins: string[]; expect: string[]; errors: { problem: string; fix: string }[] };

export interface Chapter {
  id: string;
  title: string;
  kind: "intro" | "setup" | "structure" | "build" | "wrapup";
  minutes: number;
  summary: string;
  blocks: Block[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  hours: number;
  stack: string[];
  outcomes: string[];
  chapters: Chapter[];
}

// ---------- shared helpers ----------
const nodeVerCheck: Block = {
  kind: "command",
  shell: "node -v && npm -v",
  explain: "Prints your Node.js and npm versions. Node should be v18 or higher.",
};

// ============================================================================
// COURSE 1 — MERN AUTHENTICATION
// ============================================================================
const mernAuth: Course = {
  id: "mern-auth",
  slug: "mern-auth",
  title: "Production-Ready MERN Authentication",
  tagline:
    "Build a real signup / login / protected-route system from scratch with MongoDB, Express, React, Node.js — and style every page the modern way with Tailwind CSS.",
  level: "Beginner",
  hours: 9,
  stack: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS", "JWT", "bcrypt"],
  outcomes: [
    "Set up a full-stack MERN project the way senior devs do",
    "Design a secure user model with hashed passwords",
    "Issue and verify JSON Web Tokens on the server",
    "Protect API routes with middleware",
    "Store the session on the client and gate protected pages in React",
    "Install and use Tailwind CSS to style a real React app with utility classes",
  ],
  chapters: [
    {
      id: "intro",
      title: "1. Introduction",
      kind: "intro",
      minutes: 8,
      summary: "What you're building, why authentication matters, and how the pieces fit together.",
      blocks: [
        { kind: "prose", text: "By the end of this course you will have built a complete authentication system with signup, login, logout, and protected routes — the foundation of every real product. You'll write it in your own VS Code, run it in your own terminal, and store users in your own MongoDB database." },
        { kind: "heading", text: "What you'll build" },
        { kind: "list", items: [
          "A signup page that creates a new user with a hashed password",
          "A login page that returns a JSON Web Token (JWT)",
          "A protected dashboard page only signed-in users can see",
          "Logout that clears the session",
          "A REST API with clean folder structure: routes → controllers → models",
        ]},
        { kind: "heading", text: "The pieces" },
        { kind: "list", items: [
          "MongoDB — where users are stored",
          "Express — the HTTP server exposing the API",
          "React — the UI the user sees in the browser",
          "Node.js — the runtime that runs Express",
          "bcrypt — hashes passwords so we never store them in plain text",
          "JWT — signed tokens that prove who the user is on future requests",
        ]},
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "We split the app into a client (React) and a server (Express) because they solve different problems: React renders UI, Express serves data. This same split is used at almost every real SaaS company. When your app grows, you can deploy them independently — different scaling, different logs, different teams." },
        { kind: "prose", text: "Ready? Head to Chapter 2 and let's install the tools." },
      ],
    },

    {
      id: "requirements",
      title: "2. Requirements — install your tools",
      kind: "setup",
      minutes: 20,
      summary: "Install VS Code, Node.js, Git, MongoDB, Postman, and the VS Code extensions we'll use.",
      blocks: [
        { kind: "prose", text: "Before we write a single line of code, we need a real development environment. Skipping this chapter causes 90% of the errors beginners get later, so please install everything before moving on." },

        { kind: "heading", text: "1. VS Code" },
        { kind: "prose", text: "The code editor. Download from code.visualstudio.com and install with defaults." },
        { kind: "callout", tone: "why", title: "Why VS Code?", text: "It's free, fast, and has by far the best JavaScript/TypeScript support. It's what most professional developers use." },

        { kind: "heading", text: "2. Node.js (v18 or newer)" },
        { kind: "prose", text: "Node is the JavaScript runtime that runs your server. Get the LTS installer from nodejs.org." },
        nodeVerCheck,
        { kind: "callout", tone: "warning", title: "Version matters", text: "If Node prints v16 or lower, upgrade. Many modern libraries require v18+." },

        { kind: "heading", text: "3. Git" },
        { kind: "prose", text: "Git tracks your code changes so you can undo mistakes and share your project. Download from git-scm.com." },
        { kind: "command", shell: "git --version", explain: "Should print git version 2.something." },

        { kind: "heading", text: "4. MongoDB Community Server + MongoDB Compass" },
        { kind: "prose", text: "MongoDB is the database. Compass is the visual GUI so you can see what's inside. Get both from mongodb.com/try/download/community." },
        { kind: "callout", tone: "tip", title: "MongoDB Atlas alternative", text: "If installing locally is painful, create a free cluster at mongodb.com/atlas. You'll get a connection string like mongodb+srv://... and can use it wherever we say MONGO_URI." },

        { kind: "heading", text: "5. Postman" },
        { kind: "prose", text: "Postman lets you call your API without a UI. Perfect for testing signup and login endpoints before we build the React app. Download from postman.com/downloads." },

        { kind: "heading", text: "6. VS Code extensions" },
        { kind: "list", items: [
          "ES7+ React/Redux/React-Native snippets",
          "Prettier — Code formatter",
          "ESLint",
          "MongoDB for VS Code",
          "Thunder Client (a lightweight Postman inside VS Code)",
        ]},

        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Real dev teams standardize on tools so every engineer's environment behaves the same. If your Node version, editor, and formatter match mine, bugs won't magically appear on your machine and disappear on mine." },
      ],
    },

    {
      id: "create-project",
      title: "3. Create the MERN project",
      kind: "setup",
      minutes: 25,
      summary: "Scaffold the client and the server, initialize git, install dependencies.",
      blocks: [
        { kind: "prose", text: "We'll create one root folder that contains two sub-projects: server (Express) and client (React). This is the standard monorepo layout for small MERN apps." },

        { kind: "heading", text: "Step 1 — Create the root folder" },
        { kind: "command", shell: "mkdir mern-auth && cd mern-auth", explain: "Creates the root folder and moves into it." },
        { kind: "command", shell: "git init", explain: "Initializes an empty git repo so we can commit as we go." },

        { kind: "heading", text: "Step 2 — Create the server" },
        { kind: "command", shell: "mkdir server && cd server && npm init -y", explain: "Creates a new Node project. -y accepts all defaults." },
        { kind: "command",
          shell: "npm install express mongoose dotenv cors bcryptjs jsonwebtoken cookie-parser",
          explain: "Installs the server's runtime dependencies. Read what each is for below.",
        },
        { kind: "list", items: [
          "express — the web framework",
          "mongoose — talks to MongoDB from Node",
          "dotenv — loads secrets from a .env file",
          "cors — lets the React client (different origin) call the API",
          "bcryptjs — hashes passwords",
          "jsonwebtoken — creates and verifies JWTs",
          "cookie-parser — reads cookies from incoming requests",
        ]},
        { kind: "command", shell: "npm install --save-dev nodemon", explain: "nodemon restarts the server automatically when files change. Dev-only." },

        { kind: "heading", text: "Step 3 — Add server scripts" },
        { kind: "prose", text: "Open server/package.json and replace the \"scripts\" section:" },
        { kind: "code", lang: "json", filename: "server/package.json (scripts field)", code: `"scripts": {
  "dev": "nodemon server.js",
  "start": "node server.js"
}` },

        { kind: "heading", text: "Step 4 — Create the client" },
        { kind: "command", shell: "cd .. && npm create vite@latest client -- --template react", explain: "Creates a React app called client using Vite. When prompted, pick React → JavaScript." },
        { kind: "command", shell: "cd client && npm install", explain: "Installs React and Vite dependencies." },
        { kind: "command", shell: "npm install axios react-router-dom", explain: "axios talks to our API. react-router-dom handles client-side routing." },

        { kind: "heading", text: "Step 5 — .gitignore" },
        { kind: "prose", text: "In the ROOT mern-auth folder, create a .gitignore file so we never commit secrets or node_modules:" },
        { kind: "code", lang: "gitignore", filename: ".gitignore", code: `node_modules
.env
.DS_Store
dist
build` },

        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Splitting into client and server folders means each can have its own package.json, dependencies, and deploy pipeline. Putting node_modules and .env in .gitignore is non-negotiable — .env holds your database password and JWT secret. If you commit it to GitHub, bots will find it within minutes." },
      ],
    },

    {
      id: "folder-structure",
      title: "4. Folder structure",
      kind: "structure",
      minutes: 15,
      summary: "The exact folders and files we'll create, and why each exists.",
      blocks: [
        { kind: "prose", text: "Before we write code, let's lay out the architecture. Create these empty folders now — you'll fill them as we go." },
        { kind: "code", lang: "text", filename: "Project structure", code: `mern-auth/
├── server/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   └── authController.js   # signup / login / me logic
│   ├── middleware/
│   │   └── authMiddleware.js   # verifies JWT on protected routes
│   ├── models/
│   │   └── User.js             # Mongoose user schema
│   ├── routes/
│   │   └── authRoutes.js       # POST /signup, POST /login, GET /me
│   ├── .env                    # MONGO_URI, JWT_SECRET, PORT
│   └── server.js               # Express app entry point
└── client/
    ├── src/
    │   ├── api/
    │   │   └── axios.js        # pre-configured axios instance
    │   ├── context/
    │   │   └── AuthContext.jsx # user + login/logout across the app
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   └── Dashboard.jsx
    │   ├── components/
    │   │   └── ProtectedRoute.jsx
    │   ├── App.jsx
    │   └── main.jsx
    └── .env                    # VITE_API_URL` },
        { kind: "callout", tone: "why", title: "Why this shape?", text: "Every folder answers one question: 'where does X live?' Business logic lives in controllers. Data shape lives in models. HTTP wiring lives in routes. When your project grows to 50 files, this convention keeps you sane. It's the same layout used in the Express docs and in most production Node APIs." },
      ],
    },

    {
      id: "server-env",
      title: "5. The server — environment & entry point",
      kind: "build",
      minutes: 20,
      summary: "Create .env, db.js, and server.js. Boot the server and confirm it connects to MongoDB.",
      blocks: [
        {
          kind: "file",
          path: "server/.env",
          purpose: "Stores secrets so they never appear in source code.",
          when: "Right now, before touching the database.",
          connects: "Loaded by dotenv in server.js.",
          lang: "dotenv",
          code: `PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern-auth
JWT_SECRET=change_this_to_a_long_random_string
CLIENT_URL=http://localhost:5173`,
          explanation: "PORT is the port Express listens on. MONGO_URI points at your local Mongo (or paste your Atlas URI). JWT_SECRET is the key we'll sign tokens with — treat it like a password. CLIENT_URL tells CORS which origin is allowed to call us.",
        },
        {
          kind: "file",
          path: "server/config/db.js",
          purpose: "Connects to MongoDB using mongoose. One function, called once at boot.",
          when: "Before server.js, because server.js will import it.",
          connects: "Imported by server.js and awaited before app.listen().",
          lang: "javascript",
          code: `import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(\`✅ MongoDB connected: \${conn.connection.host}\`);
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
};`,
          explanation: "We wrap the connect call in try/catch because if the DB is unreachable, we want the server to crash immediately (process.exit(1)) rather than run in a broken state. The green log is a cheap sanity check you'll rely on every day.",
        },
        {
          kind: "file",
          path: "server/server.js",
          purpose: "The Express app entry point. Wires middleware and starts the HTTP listener. We'll add /api/auth routes to it in Chapter 8, once those files actually exist.",
          when: "After db.js exists.",
          connects: "Uses config/db.js. Chapter 8 will extend this file with the auth routes.",
          lang: "javascript",
          code: `import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db.js";

dotenv.config();
await connectDB();

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));

app.get("/", (_req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(\`🚀 Server on http://localhost:\${PORT}\`));`,
          explanation: "dotenv.config() must run before anything reads process.env. express.json() reads JSON bodies. cookieParser() reads cookies. cors() allows the React origin. The root route is a health check. Important: we do NOT import authRoutes yet — routes/authRoutes.js does not exist. Add that import in Chapter 8 after we build the controller, middleware, and route file. Adding it now would crash `npm run dev` with `Cannot find module './routes/authRoutes.js'`.",
        },
        { kind: "callout", tone: "warning", title: "Enable ES modules", text: "Because we use `import`/`export`, add `\"type\": \"module\"` to server/package.json (top level, not inside scripts). Also add a scripts entry: `\"dev\": \"nodemon server.js\"`." },
        { kind: "command", shell: "cd server && npm run dev", explain: "Starts Mongo-connected Express in dev mode. You should see the MongoDB connected log and the '🚀 Server on http://localhost:5000' log. Visit http://localhost:5000 and see {\"status\":\"ok\"}. If you get a 'Cannot find module' error, you added an import for a file we haven't created yet — remove it and re-run." },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "We split db.js out of server.js so the DB connection can be tested and reused independently. server.js is a boring wiring file — no business logic. Boring is good: the file you edit least is the file that breaks least. And by only importing files that already exist, `npm run dev` succeeds at every checkpoint of the course." },
      ],
    },

    {
      id: "user-model",
      title: "6. The User model — schema + password hashing",
      kind: "build",
      minutes: 20,
      summary: "Design the users collection with mongoose and hash passwords before saving.",
      blocks: [
        {
          kind: "file",
          path: "server/models/User.js",
          purpose: "Defines the shape of a user document and hashes the password on save.",
          when: "Before the controller — the controller uses this model.",
          connects: "Imported by controllers/authController.js.",
          lang: "javascript",
          code: `import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true, trim: true },
    email:    { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
  },
  { timestamps: true }
);

// Hash the password every time it changes, before saving.
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Instance method to compare a plaintext attempt against the hash.
userSchema.methods.matchPassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

export default mongoose.model("User", userSchema);`,
          explanation: "The pre('save') hook runs before every save. this.isModified('password') means we skip re-hashing if only, say, the name changed. bcrypt.genSalt(10) creates a random salt with cost factor 10 — a good default balance of security and speed. matchPassword is an instance method so we can call user.matchPassword(attempt) in the login controller.",
        },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "We NEVER store passwords in plain text. If our database leaked tomorrow, an attacker with the raw table still could not log in as any user, because bcrypt hashes are one-way. Adding a salt means two users with the same password have different hashes — this defeats rainbow-table attacks." },
        { kind: "callout", tone: "warning", title: "Common mistake", text: "Don't hash the password inside the controller. Doing it in the pre-save hook means it's impossible to accidentally save a plain-text password from anywhere in the codebase." },
      ],
    },

    {
      id: "auth-controller",
      title: "7. Auth controllers — signup, login, me",
      kind: "build",
      minutes: 30,
      summary: "Write the three business-logic functions and issue a JWT on successful auth.",
      blocks: [
        {
          kind: "file",
          path: "server/controllers/authController.js",
          purpose: "The three functions that power authentication: register a new user, log in an existing one, and return the current user.",
          when: "After the User model exists.",
          connects: "Imported by routes/authRoutes.js.",
          lang: "javascript",
          code: `import jwt from "jsonwebtoken";
import User from "../models/User.js";

const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });

const cookieOpts = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

// POST /api/auth/signup
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields are required" });

    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: "Email already in use" });

    const user = await User.create({ name, email, password });
    const token = signToken(user._id);

    res
      .status(201)
      .cookie("token", token, cookieOpts)
      .json({ user: { id: user._id, name: user.name, email: user.email }, token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/auth/login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: "Invalid credentials" });

    const token = signToken(user._id);
    res
      .cookie("token", token, cookieOpts)
      .json({ user: { id: user._id, name: user.name, email: user.email }, token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/auth/me  (protected)
export const me = async (req, res) => {
  const user = await User.findById(req.userId).select("-password");
  res.json({ user });
};

// POST /api/auth/logout
export const logout = (_req, res) => {
  res.clearCookie("token").json({ message: "Logged out" });
};`,
          explanation: "signToken wraps jwt.sign so we only decide the payload shape and expiry in one place. We return the token BOTH as an httpOnly cookie (great default — invisible to JS, immune to XSS) AND in the JSON body (handy for mobile clients or if you prefer localStorage). Note the identical 'Invalid credentials' error whether the email doesn't exist or the password is wrong — this prevents email enumeration.",
        },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Controllers only contain business logic — no route wiring, no schema. This means the same function can be exposed by REST, GraphQL, or even called in a test with a fake req/res. Small pure-ish functions are the easiest thing to debug at 2am." },
      ],
    },

    {
      id: "auth-middleware-routes",
      title: "8. Middleware & routes — protecting the API",
      kind: "build",
      minutes: 20,
      summary: "Write the JWT verifier middleware and wire the four routes.",
      blocks: [
        {
          kind: "file",
          path: "server/middleware/authMiddleware.js",
          purpose: "Reads the JWT (from cookie or Authorization header), verifies it, and attaches the userId to the request.",
          when: "Before authRoutes.js — the route uses it.",
          connects: "Used by GET /api/auth/me and any other protected route you add later.",
          lang: "javascript",
          code: `import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
  const bearer = req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.split(" ")[1]
    : null;
  const token = req.cookies?.token || bearer;

  if (!token) return res.status(401).json({ message: "Not authenticated" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};`,
          explanation: "We accept the token from either the cookie or the Authorization header. jwt.verify throws if the signature is wrong or the token is expired — either case is a 401. On success we attach req.userId, which the controller reads.",
        },
        {
          kind: "file",
          path: "server/routes/authRoutes.js",
          purpose: "Maps URLs to controller functions.",
          when: "After controller + middleware exist.",
          connects: "Mounted at /api/auth by server.js.",
          lang: "javascript",
          code: `import { Router } from "express";
import { signup, login, logout, me } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protect, me);

export default router;`,
          explanation: "Notice how thin this file is — that's the point. Adding a new endpoint later means one line here. Never put logic in a routes file; keep it in controllers.",
        },
        {
          kind: "file",
          path: "server/server.js (update)",
          purpose: "Now that routes/authRoutes.js exists, wire it into the server so /api/auth/* actually responds.",
          when: "Right after routes/authRoutes.js is saved — this is the step that turns the endpoints on.",
          connects: "Adds two lines to the server.js you wrote in Chapter 5.",
          lang: "javascript",
          code: `import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"; // NEW

dotenv.config();
await connectDB();

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));

app.get("/", (_req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes); // NEW

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(\`🚀 Server on http://localhost:\${PORT}\`));`,
          explanation: "Two new lines: the import at the top, and `app.use('/api/auth', authRoutes)` below the health check. This is the exact order to follow across every Express project — build the leaf files first (model → controller → middleware → routes), then wire them into server.js last. Save the file, nodemon reboots, and now every URL under /api/auth reaches your controller.",
        },
        { kind: "heading", text: "Test with Postman", level: 3 },
        { kind: "list", ordered: true, items: [
          "POST http://localhost:5000/api/auth/signup with JSON body { name, email, password } → expect 201 + user + token.",
          "POST http://localhost:5000/api/auth/login with { email, password } → expect 200 + user + token.",
          "GET http://localhost:5000/api/auth/me with Authorization: Bearer <token> → expect the user.",
          "GET /api/auth/me with no token → expect 401.",
        ]},
        { kind: "callout", tone: "tip", title: "Save the collection", text: "In Postman, save these three requests into a 'MERN Auth' collection. You'll re-run them constantly as you build the frontend." },
      ],
    },

    {
      id: "client-shell",
      title: "9. The React client — routing, axios, AuthContext",
      kind: "build",
      minutes: 25,
      summary: "Set up React Router, a pre-configured axios instance, and a global AuthContext.",
      blocks: [
        {
          kind: "file",
          path: "client/.env",
          purpose: "Points the client at the local API.",
          when: "Now, before starting the dev server.",
          connects: "Read by axios.js.",
          lang: "dotenv",
          code: `VITE_API_URL=http://localhost:5000/api`,
          explanation: "Vite exposes any variable prefixed with VITE_ to your React code via import.meta.env.",
        },
        {
          kind: "file",
          path: "client/src/api/axios.js",
          purpose: "One shared axios instance with the base URL and cookie support enabled.",
          when: "Before AuthContext, which uses it.",
          connects: "Used everywhere we call the API.",
          lang: "javascript",
          code: `import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true, // sends the httpOnly cookie
});

export default api;`,
          explanation: "withCredentials: true is critical — without it, the browser will NOT include the auth cookie on cross-origin requests, so /me would always 401.",
        },
        {
          kind: "file",
          path: "client/src/context/AuthContext.jsx",
          purpose: "Provides `user`, `login`, `signup`, `logout`, and a loading flag to every component.",
          when: "Before App.jsx, which wraps the app in it.",
          connects: "Used by pages/Login, pages/Signup, pages/Dashboard, and ProtectedRoute.",
          lang: "jsx",
          code: `import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/auth/me")
      .then(({ data }) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    setUser(data.user);
  };

  const signup = async (name, email, password) => {
    const { data } = await api.post("/auth/signup", { name, email, password });
    setUser(data.user);
  };

  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}`,
          explanation: "On first mount we call /auth/me to rehydrate the session — the browser has the cookie, so if the user reloaded the page, they stay logged in. The loading flag lets protected routes show a spinner instead of redirecting during that first check.",
        },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Auth is application-wide state, so it belongs in a Context, not in each page. Any component can call useAuth() and get the current user without prop-drilling. When we add more features later (comments, profile edit, etc.), they can all rely on the same source of truth." },
      ],
    },

    {
      id: "tailwind-setup",
      title: "10. Style with Tailwind CSS — install & the mental model",
      kind: "build",
      minutes: 25,
      summary: "Add Tailwind CSS to the Vite React client and learn the utility-class mindset the way real teams use it.",
      blocks: [
        { kind: "prose", text: "Every real product needs styles. We could write plain CSS files, but professional teams almost always reach for Tailwind CSS now — it lets you style directly in your JSX with tiny utility classes, keeps your CSS bundle small, and eliminates the 'what do I name this class?' problem forever." },
        { kind: "heading", text: "Why Tailwind (in one paragraph)" },
        { kind: "prose", text: "Tailwind gives you thousands of small classes like `p-4` (padding), `flex`, `text-lg`, `bg-white`, `rounded-xl`. You compose them on an element instead of writing custom CSS. Because you never leave your component file, you build UI 3-5× faster once your fingers know the classes. And because everyone on the team uses the same tokens, designs stay consistent." },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Plain CSS forces you to invent class names (`.signup-form__submit-button--disabled`), keep them in sync with JSX, and audit unused rules. Tailwind removes all three problems: the class IS the style, so refactoring is safe, and the compiler ships only the utilities you actually used." },

        { kind: "heading", text: "Step 1 — Install Tailwind in the client" },
        { kind: "prose", text: "We use the official Tailwind + Vite plugin. Run these inside the `client` folder." },
        { kind: "command", shell: "cd client && npm install -D tailwindcss @tailwindcss/vite", explain: "Installs Tailwind and its Vite plugin as dev dependencies. -D means dev-only — nothing ships to production runtime." },

        { kind: "heading", text: "Step 2 — Register the Vite plugin" },
        {
          kind: "file",
          path: "client/vite.config.js",
          purpose: "Tell Vite to run the Tailwind compiler.",
          when: "Right after installing Tailwind.",
          connects: "Enables the @import in src/index.css to expand into real utility classes.",
          lang: "javascript",
          code: `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});`,
          explanation: "Vite's config is where we register build-time plugins. Order matters: React first (so JSX is parsed), then Tailwind (so utility classes are collected from your JSX). This is all the Tailwind config you need — no separate tailwind.config.js required.",
        },

        { kind: "heading", text: "Step 3 — Import Tailwind in your CSS entry" },
        {
          kind: "file",
          path: "client/src/index.css",
          purpose: "Load Tailwind's base styles, components, and utilities.",
          when: "Now, replacing any Vite starter CSS.",
          connects: "Imported by main.jsx (already there from the Vite template).",
          lang: "css",
          code: `@import "tailwindcss";`,
          explanation: "One line. That's the whole stylesheet in Tailwind v4 — the plugin scans your JSX, finds every utility class you used, and generates just those rules. Delete `App.css` if the Vite template created one; we won't need it.",
        },
        { kind: "callout", tone: "warning", title: "Keep the import in main.jsx", text: "Open client/src/main.jsx and make sure the line `import \"./index.css\";` is still there. Without it, no styles will apply." },

        { kind: "heading", text: "Step 4 — Confirm it works" },
        { kind: "command", shell: "npm run dev", explain: "Starts Vite. Open http://localhost:5173." },
        {
          kind: "file",
          path: "client/src/App.jsx (temporary test)",
          purpose: "A one-off sanity check that Tailwind is compiling.",
          when: "Just for this step — we replace it in the next chapter.",
          connects: "Rendered by main.jsx.",
          lang: "jsx",
          code: `export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <h1 className="text-4xl font-bold text-indigo-600">
        Tailwind is working 🎉
      </h1>
    </div>
  );
}`,
          explanation: "`min-h-screen` = 100vh, `flex items-center justify-center` centers the child, `text-4xl` sets font size, `font-bold` and `text-indigo-600` do exactly what they say. If you see big indigo text on a light-grey full-screen background, you're done.",
        },

        { kind: "heading", text: "The mental model" },
        { kind: "prose", text: "Almost every utility follows the same pattern: `property-value`. Once you learn the shorthand, you'll read a className like a sentence." },
        { kind: "list", items: [
          "Spacing: `p-4` = padding 1rem, `m-2` = margin 0.5rem, `px-6` = padding-left/right, `mt-8` = margin-top 2rem",
          "Layout: `flex`, `grid`, `block`, `hidden`. Add `gap-4` for spacing between flex/grid children.",
          "Alignment: `items-center` (cross-axis), `justify-between` (main-axis), `text-center`",
          "Sizing: `w-full`, `w-64`, `h-screen`, `max-w-md`, `min-h-screen`",
          "Color: `bg-white`, `text-slate-700`, `border-slate-200`. The number is the shade (50 → 950).",
          "Typography: `text-sm`/`text-base`/`text-lg`/`text-2xl`, `font-medium`/`font-semibold`/`font-bold`",
          "Borders & radius: `border`, `border-slate-300`, `rounded-md`, `rounded-2xl`",
          "State: prefix with `hover:`, `focus:`, `disabled:`. Example: `hover:bg-indigo-700`",
          "Responsive: prefix with `sm:`, `md:`, `lg:`. Mobile-first — a bare class applies at all sizes.",
        ]},

        { kind: "heading", text: "A tiny cheat-sheet component" },
        {
          kind: "file",
          path: "client/src/components/Button.jsx",
          purpose: "One reusable button so we're not copy-pasting class strings.",
          when: "Now — the next chapter imports it.",
          connects: "Used by Login, Signup, Dashboard.",
          lang: "jsx",
          code: `export default function Button({ children, className = "", ...props }) {
  return (
    <button
      className={
        "inline-flex items-center justify-center rounded-lg bg-indigo-600 " +
        "px-4 py-2 text-sm font-semibold text-white shadow-sm " +
        "hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 " +
        "disabled:opacity-50 disabled:cursor-not-allowed transition " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}`,
          explanation: "This is the standard 'extract a component, not a CSS class' Tailwind pattern. If you find yourself repeating the same 10 classes on 4 buttons, wrap them in a component — do NOT invent a `.btn` class in a separate file. The component IS your abstraction.",
        },
        { kind: "callout", tone: "tip", title: "VS Code superpower", text: "Install the 'Tailwind CSS IntelliSense' extension. You'll get autocomplete for every class name plus a color preview inline. It's the single biggest quality-of-life boost for Tailwind." },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "We install Tailwind before we build the real UI so every page you touch from here on uses the same design language. If we bolted styles on at the end, we'd end up rewriting every page. Real teams pick their styling library on day one of a project for the same reason." },
      ],
    },

    {
      id: "client-pages",
      title: "11. Pages — Signup, Login, Dashboard, ProtectedRoute (styled with Tailwind)",
      kind: "build",
      minutes: 35,
      summary: "Build the three pages and the wrapper that gates protected content — using Tailwind classes for every style.",
      blocks: [
        { kind: "prose", text: "Now we combine everything: React Router + AuthContext + our new Tailwind toolkit. Every page below uses only utility classes — no CSS files needed." },
        {
          kind: "file",
          path: "client/src/components/ProtectedRoute.jsx",
          purpose: "Wraps any page that requires authentication. Redirects to /login if there is no user.",
          when: "Before App.jsx.",
          connects: "Used in App.jsx around the Dashboard route.",
          lang: "jsx",
          code: `import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        Loading…
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
}`,
          explanation: "Waiting on `loading` is essential — otherwise on refresh we'd flash the login page for a split second before /me resolves. The loading UI uses `min-h-screen flex items-center justify-center` — the standard Tailwind recipe for full-page centered content.",
        },
        {
          kind: "file",
          path: "client/src/pages/Signup.jsx",
          purpose: "Signup form. Calls context.signup then navigates to /dashboard.",
          when: "Any time.",
          connects: "Uses AuthContext and the Button component.",
          lang: "jsx",
          code: `import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await signup(form.name, form.email, form.password);
      nav("/dashboard");
    } catch (e) {
      setErr(e.response?.data?.message || "Signup failed");
    }
  };

  const input =
    "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm " +
    "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500";

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4"
      >
        <h2 className="text-2xl font-bold text-slate-900">Create an account</h2>
        <input className={input} placeholder="Name" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} />
        <input className={input} placeholder="Email" type="email" value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className={input} placeholder="Password (min 6)" type="password" value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })} />
        {err && <p className="text-sm text-red-600">{err}</p>}
        <Button type="submit" className="w-full">Sign up</Button>
        <p className="text-sm text-slate-600 text-center">
          Have an account?{" "}
          <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-700">Log in</Link>
        </p>
      </form>
    </div>
  );
}`,
          explanation: "We store the repeated input classes in a `const input` string so all three inputs stay in sync — that's the Tailwind way to DRY up markup without leaving your component. Notice `focus:ring-2 focus:ring-indigo-500` — that's the accessible focus ring you get for free.",
        },
        {
          kind: "file",
          path: "client/src/pages/Login.jsx",
          purpose: "Login form.",
          when: "Any time.",
          connects: "Uses AuthContext and the Button component.",
          lang: "jsx",
          code: `import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      nav("/dashboard");
    } catch (e) {
      setErr(e.response?.data?.message || "Login failed");
    }
  };

  const input =
    "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm " +
    "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500";

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4"
      >
        <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
        <input className={input} placeholder="Email" type="email" value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className={input} placeholder="Password" type="password" value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })} />
        {err && <p className="text-sm text-red-600">{err}</p>}
        <Button type="submit" className="w-full">Log in</Button>
        <p className="text-sm text-slate-600 text-center">
          New here?{" "}
          <Link to="/signup" className="font-medium text-indigo-600 hover:text-indigo-700">Create an account</Link>
        </p>
      </form>
    </div>
  );
}`,
          explanation: "Mirror image of Signup — a good sign your API and Context are cleanly designed. Because both pages share the same layout and input class string, they'll always look consistent.",
        },
        {
          kind: "file",
          path: "client/src/pages/Dashboard.jsx",
          purpose: "Protected page that shows the current user and a logout button.",
          when: "Any time.",
          connects: "Uses AuthContext.",
          lang: "jsx",
          code: `import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-slate-900">MERN Auth</h1>
          <Button onClick={logout} className="!bg-slate-900 hover:!bg-slate-800">
            Log out
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12">
        <div className="rounded-2xl bg-white p-8 shadow-sm border border-slate-200">
          <p className="text-sm uppercase tracking-widest text-indigo-600 font-semibold">
            Signed in
          </p>
          <h2 className="mt-1 text-3xl font-bold text-slate-900">
            Welcome, {user.name} 👋
          </h2>
          <p className="mt-2 text-slate-600">{user.email}</p>
        </div>
      </main>
    </div>
  );
}`,
          explanation: "The `mx-auto max-w-4xl px-6` pattern is Tailwind's canonical page-container recipe: centered, capped width, horizontal padding on small screens. The `!bg-slate-900` uses `!` to force override the Button's default indigo — handy for one-off variants without editing the Button component.",
        },
        {
          kind: "file",
          path: "client/src/App.jsx",
          purpose: "Wires the routes together.",
          when: "After all pages exist.",
          connects: "Rendered by main.jsx inside the AuthProvider.",
          lang: "jsx",
          code: `import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/dashboard"
            element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
          />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}`,
          explanation: "AuthProvider wraps BrowserRouter so useAuth() works anywhere in the tree. The wildcard route sends any unknown URL to /dashboard, which ProtectedRoute then bounces to /login if needed — nice UX.",
        },
        { kind: "command", shell: "cd client && npm run dev", explain: "Starts Vite on http://localhost:5173. Open it, sign up, log in, refresh — you should stay logged in, and every page should look clean and consistent." },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Notice we never opened a .css file. Every visual decision — spacing, color, radius, focus ring — lives right next to the JSX that uses it. When you come back in three months to tweak the login page, you don't have to hunt through a stylesheet to find the right rule. This is why Tailwind wins in fast-moving teams." },
      ],
    },


    {
      id: "wrapup",
      title: "12. You did it — recap, common errors, next steps",
      kind: "wrapup",
      minutes: 10,
      summary: "Everything you built, common bugs, and what to add next.",
      blocks: [
        { kind: "summary",
          wins: [
            "Full-stack MERN project with clean folder architecture",
            "Users stored in MongoDB with bcrypt-hashed passwords",
            "JWT issued as an httpOnly cookie (defends against XSS)",
            "Middleware protecting a real API route",
            "React app with AuthContext, protected routes, and session rehydration",
          ],
          expect: [
            "You can sign up on http://localhost:5173/signup",
            "You can log in and land on /dashboard",
            "Refreshing /dashboard keeps you logged in",
            "Logging out clears the cookie and bounces you to /login",
          ],
          errors: [
            { problem: "CORS error in the browser console", fix: "Confirm CLIENT_URL in server/.env matches http://localhost:5173 exactly and that cors is called with credentials: true." },
            { problem: "/me always returns 401 after refresh", fix: "Confirm withCredentials: true on the axios instance AND credentials: true on the server cors config." },
            { problem: "MongoServerError: E11000 duplicate key", fix: "Email is already in use — try another. This is the unique index doing its job." },
            { problem: "'jwt malformed'", fix: "Cookie/localStorage still holds an old token. Clear site data in devtools and log in again." },
          ],
        },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Every choice — httpOnly cookies, bcrypt in a pre-save hook, JWT verification in middleware, AuthContext for global state — is what you'd find in a production codebase. The stack is small enough to hold in your head, but the shape scales to hundreds of routes." },
        { kind: "heading", text: "Where to go next" },
        { kind: "list", items: [
          "Add email verification with a token sent by Nodemailer.",
          "Add password reset (a signed short-lived token in an email link).",
          "Add refresh tokens for longer sessions.",
          "Take the MERN Real-Time Chat course next — you'll reuse this exact auth to gate socket connections.",
        ]},
      ],
    },
  ],
};

// ============================================================================
// COURSE 2 — MERN REAL-TIME CHAT (Socket.IO)
// ============================================================================
const mernChat: Course = {
  id: "mern-chat",
  slug: "mern-chat",
  title: "MERN Real-Time Chat with Socket.IO",
  tagline:
    "Ship a real chat app: multiple rooms, live messages, typing indicators, and a persistent message history stored in MongoDB.",
  level: "Intermediate",
  hours: 10,
  stack: ["MongoDB", "Express", "React", "Node.js", "Socket.IO", "Tailwind CSS", "JWT"],
  outcomes: [
    "Build the full MERN + Tailwind base from scratch — no copying from Course 1",
    "Set up Socket.IO on both server and client",
    "Authenticate socket connections with the same JWT used by the REST API",
    "Design a message model that scales past 10,000 messages per room",
    "Broadcast events to rooms, not to everyone",
    "Show typing indicators and online-user lists without polling",
    "Style the whole chat UI with Tailwind CSS",
  ],
  chapters: [
    {
      id: "intro",
      title: "1. Introduction",
      kind: "intro",
      minutes: 8,
      summary: "What you'll build and why WebSockets beat polling.",
      blocks: [
        { kind: "prose", text: "In this course you'll build a real-time chat with rooms, live message updates, typing indicators, and a scrollable history. We rebuild the entire MERN + Tailwind base from scratch — even if you did Course 1, do it again here. Repetition is how the setup becomes muscle memory." },
        { kind: "heading", text: "What you'll build" },
        { kind: "list", items: [
          "Create and join chat rooms",
          "Send messages that everyone in the room sees instantly",
          "See who's typing right now",
          "See a list of currently-online users per room",
          "Message history persists in MongoDB — reloading the page keeps the conversation",
        ]},
        { kind: "callout", tone: "why", title: "Why WebSockets (Socket.IO) and not just HTTP polling?", text: "Polling means the browser asks 'anything new?' every second. That's wasted bandwidth and CPU, and messages arrive up to a second late. A WebSocket is one long-lived connection the server can push through — instant, cheap, and used by every serious chat product (Slack, Discord, WhatsApp Web)." },
        { kind: "callout", tone: "note", title: "We build from scratch on purpose", text: "You will re-run `npm init`, re-install Express, re-scaffold Vite, re-install Tailwind. Real developers do this dozens of times per year. Doing it fresh trains your fingers and reveals the shape of a project instead of hiding it behind a copy-paste." },
      ],
    },
    {
      id: "requirements",
      title: "2. Requirements — the same tools every real dev uses",
      kind: "setup",
      minutes: 10,
      summary: "Node, MongoDB, VS Code, git — verified from the terminal.",
      blocks: [
        { kind: "prose", text: "Before we write a line of code, make sure the tools are installed. This is exactly what you'd do on day one at a new job." },
        { kind: "list", items: [
          "Node.js 18 or newer — nodejs.org (LTS)",
          "MongoDB Community 6+ locally, or a free MongoDB Atlas cluster",
          "VS Code — code.visualstudio.com",
          "git — git-scm.com",
        ]},
        { kind: "command", shell: "node -v && npm -v && git --version", explain: "Verify all three are on your PATH. If any of them errors, install it before continuing." },
        { kind: "callout", tone: "tip", title: "MongoDB Atlas is easier", text: "If installing MongoDB locally is painful, create a free cluster at mongodb.com/atlas. Your MONGO_URI will look like mongodb+srv://user:pass@cluster.mongodb.net/mern-chat." },
      ],
    },
    {
      id: "create-project",
      title: "3. Create the project from scratch",
      kind: "setup",
      minutes: 12,
      summary: "New folder, git init, client + server workspaces — exactly like a real repo.",
      blocks: [
        { kind: "prose", text: "We create a top-level mern-chat folder, then two children: server (Express API) and client (React app). Each has its own package.json. This mirrors how nearly every production MERN repo is laid out." },
        { kind: "command", shell: "mkdir mern-chat && cd mern-chat && git init", explain: "Create the project folder and initialize a git repo." },
        { kind: "command", shell: "mkdir server client", explain: "Two workspaces: server for the API, client for the React app." },
        { kind: "command", shell: "cd server && npm init -y", explain: "Creates server/package.json with defaults. -y accepts all prompts." },
        { kind: "command", shell: "npm install express mongoose cors dotenv bcryptjs jsonwebtoken", explain: "The base of a MERN API: HTTP framework, DB driver, CORS, env loading, password hashing, JWT." },
        { kind: "command", shell: "npm install -D nodemon", explain: "Restarts the server automatically when files change. Dev-only." },
        { kind: "file", path: "server/package.json (add \"type\" and scripts)", purpose: "Enable ES modules and add a dev command.", when: "Now.", connects: "npm run dev boots the API with hot-reload.", lang: "json",
          code: `{
  "name": "server",
  "type": "module",
  "scripts": {
    "dev": "nodemon server.js",
    "start": "node server.js"
  }
}`,
          explanation: "\"type\": \"module\" lets us use import/export instead of require. Every modern Node backend uses ESM.",
        },
        { kind: "command", shell: "cd .. && npm create vite@latest client -- --template react", explain: "Scaffold a fresh React app inside client/. Choose the React + JavaScript template." },
        { kind: "command", shell: "cd client && npm install", explain: "Install React's default dependencies." },
        { kind: "command", shell: "npm install axios react-router-dom socket.io-client", explain: "axios for HTTP, react-router-dom for pages, socket.io-client for live chat." },
        { kind: "command", shell: "cd ../server && npm install socket.io", explain: "The server-side WebSocket library." },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Two package.jsons means the client and server can be deployed independently later (Vercel + Render, or Netlify + Railway). It's also how monorepo tools like Turborepo expect projects to be shaped." },
      ],
    },
    {
      id: "base-auth",
      title: "4. Rebuild the auth base (server.js + User model + JWT)",
      kind: "build",
      minutes: 20,
      summary: "A minimal Express + Mongo + JWT auth so the chat has real users.",
      blocks: [
        { kind: "prose", text: "Chat needs users, so we rebuild a lean signup/login. Even if you saw this in Course 1, type it again — no copy-paste. This is where speed comes from." },
        { kind: "file", path: "server/.env", purpose: "Local secrets — never committed.", when: "Now.", connects: "Loaded by dotenv in server.js.", lang: "dotenv",
          code: `PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/mern-chat
JWT_SECRET=change-me-to-a-long-random-string
CLIENT_URL=http://localhost:5173`,
          explanation: "The chat course uses its own DB name (mern-chat) so it doesn't clash with any old data.",
        },
        { kind: "file", path: "server/.gitignore", purpose: "Never commit secrets or node_modules.", when: "Now.", connects: "git ignores these paths.", lang: "text",
          code: `node_modules\n.env`,
          explanation: "The single most common security incident on GitHub is a leaked .env. Add it before your first commit.",
        },
        { kind: "file", path: "server/config/db.js", purpose: "Connects Mongoose to MongoDB.", when: "Now.", connects: "Imported by server.js at boot.", lang: "javascript",
          code: `import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");
};`,
          explanation: "Keeping DB wiring in its own file means server.js stays boring, which is exactly what a boot file should be.",
        },
        { kind: "file", path: "server/models/User.js", purpose: "User schema + automatic password hashing.", when: "Now.", connects: "Imported by the auth controller.", lang: "javascript",
          code: `import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6 },
}, { timestamps: true });

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.compare = function (raw) {
  return bcrypt.compare(raw, this.password);
};

export default mongoose.model("User", userSchema);`,
          explanation: "Hashing in a pre-save hook means no code path can ever accidentally save a plain-text password.",
        },
        { kind: "file", path: "server/middleware/auth.js", purpose: "Verifies the JWT on protected routes.", when: "Now.", connects: "Used by chat routes and the socket layer.", lang: "javascript",
          code: `import jwt from "jsonwebtoken";

export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};`,
          explanation: "One tiny middleware. Any route that adds requireAuth is now protected — no per-route boilerplate.",
        },
        { kind: "file", path: "server/controllers/authController.js", purpose: "Signup, login, and 'who am I'.", when: "Now.", connects: "Wired by routes/authRoutes.js.", lang: "javascript",
          code: `import User from "../models/User.js";
import jwt from "jsonwebtoken";

const sign = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const signup = async (req, res) => {
  const { name, email, password } = req.body;
  if (await User.findOne({ email })) return res.status(409).json({ error: "Email in use" });
  const user = await User.create({ name, email, password });
  res.status(201).json({ token: sign(user._id), user: { id: user._id, name: user.name, email: user.email } });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.compare(password))) return res.status(401).json({ error: "Bad credentials" });
  res.json({ token: sign(user._id), user: { id: user._id, name: user.name, email: user.email } });
};

export const me = async (req, res) => {
  const user = await User.findById(req.userId).select("-password");
  res.json({ user });
};`,
          explanation: "Three functions, one export each. Easy to test, easy to read.",
        },
        { kind: "file", path: "server/routes/authRoutes.js", purpose: "Maps HTTP paths to controllers.", when: "Now.", connects: "Mounted at /api/auth in server.js.", lang: "javascript",
          code: `import { Router } from "express";
import { signup, login, me } from "../controllers/authController.js";
import { requireAuth } from "../middleware/auth.js";

const r = Router();
r.post("/signup", signup);
r.post("/login", login);
r.get("/me", requireAuth, me);
export default r;`,
          explanation: "Only /me is protected — you can't ask 'who am I' without a token.",
        },
        { kind: "file", path: "server/server.js", purpose: "The boot file — Express + Mongo. Sockets get attached in Chapter 10.", when: "Now.", connects: "Started by `npm run dev`.", lang: "javascript",
          code: `import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use("/api/auth", authRoutes);

await connectDB();
app.listen(process.env.PORT, () => console.log(\`API on :\${process.env.PORT}\`));`,
          explanation: "Keep this file Express-only for now. We'll rewrap it in an HTTP server and attach Socket.IO in Chapter 10 — importing socket.io here before we're ready would just be dead code.",
        },
        { kind: "command", shell: "npm run dev", explain: "From the server folder. You should see 'MongoDB connected' and 'API on :4000'. If you get 'Cannot find module ./routes/authRoutes.js', it means you created server.js before saving the routes/controllers/middleware — save all the earlier files in this chapter first, then re-run." },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "By rebuilding auth in every project you internalize the shape of a real backend: env → db → model → middleware → controller → route → server. Server.js is always the LAST file you write and the LAST file you extend, because every import in it must already exist on disk." },
      ],
    },
    {
      id: "client-base",
      title: "5. Rebuild the React + Tailwind client base",
      kind: "build",
      minutes: 25,
      summary: "Vite React app, Tailwind installed, router + AuthContext + login/signup pages.",
      blocks: [
        { kind: "prose", text: "Now the frontend. Same drill: install Tailwind fresh, wire router, wire an AuthContext. No copying — type it." },
        { kind: "command", shell: "cd ../client && npm install -D tailwindcss@3 postcss autoprefixer && npx tailwindcss init -p", explain: "Installs Tailwind + PostCSS and generates tailwind.config.js and postcss.config.js." },
        { kind: "file", path: "client/tailwind.config.js", purpose: "Tell Tailwind which files to scan for class names.", when: "Now.", connects: "Read by the Vite build.", lang: "javascript",
          code: `export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {} },
  plugins: [],
};`,
          explanation: "If a class isn't in one of these files, Tailwind removes it. This is why the final CSS is tiny.",
        },
        { kind: "file", path: "client/src/index.css", purpose: "The Tailwind entry point.", when: "Now.", connects: "Imported once in main.jsx.", lang: "css",
          code: `@tailwind base;\n@tailwind components;\n@tailwind utilities;`,
          explanation: "Three lines. That's the whole Tailwind CSS file.",
        },
        { kind: "file", path: "client/src/lib/api.js", purpose: "Axios instance that always attaches the JWT.", when: "Now.", connects: "Used by every page that hits the API.", lang: "javascript",
          code: `import axios from "axios";
export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });
api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("token");
  if (token) cfg.headers.Authorization = \`Bearer \${token}\`;
  return cfg;
});`,
          explanation: "One interceptor means no page ever has to remember to send the token by hand.",
        },
        { kind: "file", path: "client/src/context/AuthContext.jsx", purpose: "App-wide auth state.", when: "Now.", connects: "Wraps <App/> in main.jsx.", lang: "javascript",
          code: `import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../lib/api";

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return setLoading(false);
    api.get("/auth/me").then((r) => setUser(r.data.user)).finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", data.token);
    setUser(data.user);
  };
  const signup = async (name, email, password) => {
    const { data } = await api.post("/auth/signup", { name, email, password });
    localStorage.setItem("token", data.token);
    setUser(data.user);
  };
  const logout = () => { localStorage.removeItem("token"); setUser(null); };

  return <Ctx.Provider value={{ user, loading, login, signup, logout }}>{children}</Ctx.Provider>;
}`,
          explanation: "One provider, one hook. Any component can call useAuth() and get the current user.",
        },
        { kind: "file", path: "client/.env", purpose: "Points the client at the local API and socket server.", when: "Now.", connects: "Read via import.meta.env in lib/api.js and later in socket.js.", lang: "dotenv",
          code: `VITE_API_URL=http://localhost:4000/api`,
          explanation: "Vite exposes any variable prefixed with VITE_. Later chapters reference this from the chat + socket code.",
        },
        { kind: "file", path: "client/src/components/Button.jsx", purpose: "One reusable button so pages don't repeat Tailwind class strings.", when: "Now — Signup/Login/Rooms/ChatRoom all import it.", connects: "Used by every page from here on.", lang: "jsx",
          code: `export default function Button({ children, className = "", ...props }) {
  return (
    <button
      className={
        "inline-flex items-center justify-center rounded-lg bg-indigo-600 " +
        "px-4 py-2 text-sm font-semibold text-white shadow-sm " +
        "hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 " +
        "disabled:opacity-50 disabled:cursor-not-allowed transition " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}`,
          explanation: "Create this before the pages that import it — otherwise `npm run dev` throws 'Failed to resolve import ../components/Button'.",
        },
        { kind: "file", path: "client/src/pages/Signup.jsx", purpose: "Signup form.", when: "Now.", connects: "Uses AuthContext + Button.", lang: "jsx",
          code: `import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await signup(form.name, form.email, form.password);
      nav("/rooms");
    } catch (e) {
      setErr(e.response?.data?.error || "Signup failed");
    }
  };

  const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <form onSubmit={submit} className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Create an account</h2>
        <input className={input} placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input className={input} type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className={input} type="password" placeholder="Password (min 6)" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        {err && <p className="text-sm text-red-600">{err}</p>}
        <Button type="submit" className="w-full">Sign up</Button>
        <p className="text-sm text-slate-600 text-center">Have an account? <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-700">Log in</Link></p>
      </form>
    </div>
  );
}`,
          explanation: "Same shape you built in Course 1, retyped from scratch. Redirects to /rooms — the chat rooms page we build in Chapter 11.",
        },
        { kind: "file", path: "client/src/pages/Login.jsx", purpose: "Login form.", when: "Now.", connects: "Uses AuthContext + Button.", lang: "jsx",
          code: `import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      nav("/rooms");
    } catch (e) {
      setErr(e.response?.data?.error || "Login failed");
    }
  };

  const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <form onSubmit={submit} className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
        <input className={input} type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className={input} type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        {err && <p className="text-sm text-red-600">{err}</p>}
        <Button type="submit" className="w-full">Log in</Button>
        <p className="text-sm text-slate-600 text-center">New here? <Link to="/signup" className="font-medium text-indigo-600 hover:text-indigo-700">Create an account</Link></p>
      </form>
    </div>
  );
}`,
          explanation: "Mirror of Signup — retype it, don't copy. Muscle memory is the goal.",
        },
        { kind: "file", path: "client/src/App.jsx", purpose: "Route table for the chat app.", when: "After Signup.jsx and Login.jsx exist. Rooms.jsx / ChatRoom.jsx come in Chapter 11 — leave the routes commented until then, OR add stub components now.", connects: "Rendered by main.jsx wrapped in AuthProvider.", lang: "jsx",
          code: `import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          {/* /rooms and /rooms/:id are added in Chapter 11 */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}`,
          explanation: "Only wire the routes whose page components exist. When we add Rooms.jsx and ChatRoom.jsx in Chapter 11, we'll extend this file — not before, so `npm run dev` never throws 'Failed to resolve import'.",
        },
        { kind: "callout", tone: "warning", title: "Wrap main.jsx", text: "Open client/src/main.jsx (Vite made it) and confirm the tree is: `<StrictMode><App /></StrictMode>`. Also confirm `import \"./index.css\";` is still there — without it, Tailwind classes will not paint anything." },
        { kind: "command", shell: "npm run dev", explain: "From client/. Open http://localhost:5173/signup, create an account, then log in — you'll be sent to /login (Rooms doesn't exist yet). That's expected until Chapter 11." },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Every real project starts with 'get auth working, then build the interesting stuff.' By doing it fresh in every course, you'll never be blocked by 'how do I even start?' on a new idea." },
      ],
    },
    {
      id: "install",
      title: "6. Socket.IO — where the interesting part begins",
      kind: "setup",
      minutes: 6,
      summary: "The libraries are installed, now we plan the event flow.",
      blocks: [
        { kind: "prose", text: "You already installed socket.io on the server and socket.io-client on the client. From here every chapter is chat-specific — no more setup." },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Socket.IO isn't required — the browser has native WebSockets. But Socket.IO adds automatic reconnection, room support, and fallbacks to long-polling on networks that block WebSockets. For a chat app it saves days of infrastructure work." },
      ],
    },
    {
      id: "structure",
      title: "7. Folder additions",
      kind: "structure",
      minutes: 8,
      summary: "New folders for message model, message routes, and socket handlers.",
      blocks: [
        { kind: "code", lang: "text", filename: "New files (added to the MERN Auth structure)", code: `server/
├── models/
│   ├── User.js       (from Course 1)
│   ├── Room.js       ← new
│   └── Message.js    ← new
├── controllers/
│   ├── authController.js
│   └── chatController.js  ← new
├── routes/
│   ├── authRoutes.js
│   └── chatRoutes.js      ← new
└── sockets/
    └── index.js           ← new (socket event handlers)

client/src/
├── pages/
│   ├── Login.jsx, Signup.jsx, Dashboard.jsx
│   ├── Rooms.jsx      ← new
│   └── ChatRoom.jsx   ← new
└── socket.js          ← new (shared socket connection)` },
        { kind: "callout", tone: "why", title: "Why a sockets folder?", text: "Sockets are neither routes nor controllers — they're event handlers. Giving them their own folder keeps server.js clean and makes it obvious where to look when 'the live update stopped working'." },
      ],
    },
    {
      id: "models",
      title: "8. Room and Message models",
      kind: "build",
      minutes: 15,
      summary: "Design the two new collections that back the chat.",
      blocks: [
        { kind: "file", path: "server/models/Room.js", purpose: "A chat room. Any user can create one.", when: "Now.", connects: "Referenced by Message.roomId.",
          lang: "javascript",
          code: `import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    name:      { type: String, required: true, unique: true, trim: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Room", roomSchema);`,
          explanation: "unique on name prevents two rooms called '#general'. createdBy links back to the User model so we can show 'created by Anna' later.",
        },
        { kind: "file", path: "server/models/Message.js", purpose: "One chat message.", when: "After Room.js.", connects: "Read by chatController for history, written by the socket handler on 'send'.",
          lang: "javascript",
          code: `import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room", required: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    userName: { type: String, required: true },
    text:   { type: String, required: true, trim: true, maxlength: 2000 },
  },
  { timestamps: true }
);

// Compound index: we always query 'latest messages in a room'.
messageSchema.index({ roomId: 1, createdAt: -1 });

export default mongoose.model("Message", messageSchema);`,
          explanation: "We denormalize userName onto the message. Yes, it's duplicated — but chat is read-heavy and this saves a JOIN on every fetch. The compound index makes 'give me the 50 most recent messages in room X' O(log n) instead of a full scan.",
        },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Chat is the classic case for denormalization. Users read messages 1000× more than they update their name. Optimizing for the read path (denormalize, index by roomId+createdAt) is worth the tiny cost that a name change won't retroactively update old messages." },
      ],
    },
    {
      id: "rest-history",
      title: "9. REST route — load message history",
      kind: "build",
      minutes: 15,
      summary: "GET /api/chat/rooms and GET /api/chat/rooms/:id/messages so a new tab can catch up.",
      blocks: [
        { kind: "file", path: "server/controllers/chatController.js", purpose: "List rooms, create rooms, load a room's history.", when: "After the models.", connects: "Used by chatRoutes.js.", lang: "javascript",
          code: `import Room from "../models/Room.js";
import Message from "../models/Message.js";

export const listRooms = async (_req, res) => {
  const rooms = await Room.find().sort({ createdAt: -1 });
  res.json({ rooms });
};

export const createRoom = async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: "Name required" });
  try {
    const room = await Room.create({ name, createdBy: req.userId });
    res.status(201).json({ room });
  } catch (e) {
    if (e.code === 11000) return res.status(409).json({ message: "Room name taken" });
    res.status(500).json({ message: e.message });
  }
};

export const roomHistory = async (req, res) => {
  const msgs = await Message.find({ roomId: req.params.id })
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();
  res.json({ messages: msgs.reverse() });
};`,
          explanation: "History is capped at 50 messages so the initial payload stays small. We sort DESC + limit + reverse so we always ship the most recent 50 in chronological order.",
        },
        { kind: "file", path: "server/routes/chatRoutes.js", purpose: "Wire the chat endpoints.", when: "Now.", connects: "Mounted in server.js by the update block below.", lang: "javascript",
          code: `import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { listRooms, createRoom, roomHistory } from "../controllers/chatController.js";

const router = Router();
router.use(requireAuth); // every chat route requires auth

router.get("/rooms", listRooms);
router.post("/rooms", createRoom);
router.get("/rooms/:id/messages", roomHistory);

export default router;`,
          explanation: "router.use(requireAuth) applies the middleware to every route below it. We use `requireAuth` from `middleware/auth.js` — the exact filename and export we created in Chapter 4. Match names carefully; a typo here is the #1 cause of 'Cannot find module' at boot.",
        },
        { kind: "file", path: "server/server.js (update)", purpose: "Mount the chat routes.", when: "Right after chatRoutes.js is saved.", connects: "One new import + one new app.use line.", lang: "javascript",
          code: `import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js"; // NEW

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes); // NEW

await connectDB();
app.listen(process.env.PORT, () => console.log(\`API on :\${process.env.PORT}\`));`,
          explanation: "Same pattern as Course 1 Chapter 8: build the leaf files first, then extend server.js. Nodemon will restart automatically — visit http://localhost:4000/api/chat/rooms with a Bearer token in Postman to confirm you get an empty rooms array back.",
        },
      ],
    },
    {
      id: "socket-server",
      title: "10. Socket server — authenticated realtime",
      kind: "build",
      minutes: 25,
      summary: "Attach Socket.IO to the HTTP server, verify JWT on connection, handle join/message/typing.",
      blocks: [
        { kind: "file", path: "server/sockets/index.js", purpose: "All Socket.IO event handling.", when: "Now.", connects: "Called from server.js with the HTTP server instance.", lang: "javascript",
          code: `import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import Message from "../models/Message.js";
import User from "../models/User.js";

export const attachSockets = (httpServer) => {
  const io = new Server(httpServer, {
    cors: { origin: process.env.CLIENT_URL, credentials: true },
  });

  // Verify JWT on the initial handshake.
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("No token"));
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select("_id name");
      if (!user) return next(new Error("User missing"));
      socket.data.user = user;
      next();
    } catch {
      next(new Error("Auth failed"));
    }
  });

  io.on("connection", (socket) => {
    const { user } = socket.data;

    socket.on("room:join", (roomId) => {
      socket.join(roomId);
      socket.to(roomId).emit("presence:join", { userId: user._id, name: user.name });
    });

    socket.on("room:leave", (roomId) => {
      socket.leave(roomId);
      socket.to(roomId).emit("presence:leave", { userId: user._id });
    });

    socket.on("message:send", async ({ roomId, text }, ack) => {
      if (!text?.trim()) return ack?.({ error: "Empty" });
      const msg = await Message.create({
        roomId, text: text.trim(), userId: user._id, userName: user.name,
      });
      io.to(roomId).emit("message:new", msg);
      ack?.({ ok: true });
    });

    socket.on("typing", ({ roomId, isTyping }) => {
      socket.to(roomId).emit("typing", { userId: user._id, name: user.name, isTyping });
    });
  });

  return io;
};`,
          explanation: "io.use is middleware that runs once per connection — a perfect place to verify the JWT. We store the decoded user on socket.data so every subsequent handler has it. Note io.to(roomId) vs socket.to(roomId) — the first also sends to the sender (so their own message renders instantly with the DB id), the second doesn't.",
        },
        { kind: "file", path: "server/server.js (update)", purpose: "Wrap Express in a real HTTP server so Socket.IO can attach.", when: "After sockets/index.js is saved.", connects: "Replaces the app.listen() line with an HTTP server + attachSockets.", lang: "javascript",
          code: `import "dotenv/config";
import express from "express";
import cors from "cors";
import { createServer } from "http";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import { attachSockets } from "./sockets/index.js"; // NEW

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);

await connectDB();

const httpServer = createServer(app); // NEW
attachSockets(httpServer);             // NEW
httpServer.listen(process.env.PORT, () => console.log(\`API + sockets on :\${process.env.PORT}\`));`,
          explanation: "Socket.IO attaches to the raw HTTP server, not to the Express app. That's why we swap `app.listen` for `httpServer.listen`. Everything else stays the same — Express keeps serving REST at /api/*, sockets share the same port." },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Same JWT everywhere means one auth story. If a token is invalid, both the REST API AND the socket reject it — no gap for an attacker to slip through. Using rooms (socket.join(roomId)) means we don't broadcast every message to every connection — that would melt the server at 1,000 concurrent users." },
      ],
    },
    {
      id: "client-socket",
      title: "11. Client — shared socket + chat UI",
      kind: "build",
      minutes: 30,
      summary: "One socket connection for the whole app, a room list page, and a chat room page.",
      blocks: [
        { kind: "file", path: "client/src/socket.js", purpose: "One socket.io-client instance we import from anywhere.", when: "Before pages that need it.", connects: "Used by ChatRoom.jsx.", lang: "javascript",
          code: `import { io } from "socket.io-client";

let socket;
export const getSocket = (token) => {
  if (!socket) {
    socket = io(import.meta.env.VITE_API_URL.replace("/api", ""), {
      auth: { token },
      autoConnect: false,
    });
  }
  return socket;
};`,
          explanation: "autoConnect: false lets us delay the connection until we have a token. The lazy singleton means one connection per browser tab, even if multiple components import it.",
        },
        { kind: "callout", tone: "tip", title: "Update App.jsx to add these routes", text: "Before you `npm run dev`, open client/src/App.jsx from Chapter 5 and add two routes: `<Route path=\"/rooms\" element={<Rooms />} />` and `<Route path=\"/rooms/:id\" element={<ChatRoom />} />`, plus the two imports at the top. Otherwise the pages exist but you can't reach them." },
        { kind: "file", path: "client/src/pages/Rooms.jsx", purpose: "List existing rooms and let the user create one.", when: "Now.", connects: "Uses the api client from lib/api.js + the Button component.", lang: "jsx",
          code: `import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import Button from "../components/Button";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [name, setName] = useState("");

  const load = () => api.get("/chat/rooms").then(({ data }) => setRooms(data.rooms));
  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    await api.post("/chat/rooms", { name });
    setName("");
    load();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-2xl px-6 py-10">
        <h2 className="text-3xl font-bold text-slate-900 mb-6">Rooms</h2>
        <form onSubmit={create} className="flex gap-2 mb-8">
          <input
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="new room name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <Button type="submit">Create</Button>
        </form>
        <ul className="divide-y divide-slate-200 rounded-2xl bg-white border border-slate-200 shadow-sm">
          {rooms.map(r => (
            <li key={r._id}>
              <Link
                to={\`/rooms/\${r._id}\`}
                className="block px-5 py-4 text-slate-800 hover:bg-slate-50 transition"
              >
                <span className="text-indigo-600 font-semibold">#</span>{r.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}` , explanation: "Every visual choice — the card list with dividers, the hover state, the rounded pill on the create button — is a Tailwind utility. `divide-y divide-slate-200` is a slick shortcut that adds a bottom border to every child except the last."},
        { kind: "file", path: "client/src/pages/ChatRoom.jsx", purpose: "The real chat UI. Connects the socket, joins the room, renders live messages.", when: "Now.", connects: "Uses socket.js and lib/api.js.", lang: "jsx",
          code: `import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../lib/api";
import { getSocket } from "../socket";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

export default function ChatRoom() {
  const { id } = useParams();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState([]);
  const bottomRef = useRef(null);

  useEffect(() => {
    api.get(\`/chat/rooms/\${id}/messages\`).then(({ data }) => setMessages(data.messages));

    const token = localStorage.getItem("token");
    const socket = getSocket(token);
    if (!socket.connected) socket.connect();

    socket.emit("room:join", id);

    socket.on("message:new", (msg) => setMessages(prev => [...prev, msg]));
    socket.on("typing", ({ userId, name, isTyping }) => {
      setTyping(prev => {
        const others = prev.filter(t => t.userId !== userId);
        return isTyping ? [...others, { userId, name }] : others;
      });
    });

    return () => {
      socket.emit("room:leave", id);
      socket.off("message:new");
      socket.off("typing");
    };
  }, [id]);

  useEffect(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), [messages]);

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    getSocket().emit("message:send", { roomId: id, text });
    setText("");
    getSocket().emit("typing", { roomId: id, isTyping: false });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-6">
        <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          <div className="h-[420px] overflow-auto p-5 space-y-3 bg-slate-50/50">
            {messages.map(m => {
              const mine = m.userId === user?.id;
              return (
                <div key={m._id} className={\`flex \${mine ? "justify-end" : "justify-start"}\`}>
                  <div
                    className={
                      "max-w-[75%] rounded-2xl px-4 py-2 text-sm shadow-sm " +
                      (mine
                        ? "bg-indigo-600 text-white rounded-br-sm"
                        : "bg-white border border-slate-200 text-slate-800 rounded-bl-sm")
                    }
                  >
                    {!mine && (
                      <p className="text-xs font-semibold text-indigo-600 mb-0.5">{m.userName}</p>
                    )}
                    {m.text}
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          {typing.length > 0 && (
            <p className="px-5 py-2 text-xs italic text-slate-500 border-t border-slate-100">
              {typing.map(t => t.name).join(", ")} typing…
            </p>
          )}

          <form onSubmit={send} className="flex gap-2 border-t border-slate-200 p-3 bg-white">
            <input
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Type a message…"
              value={text}
              onChange={e => {
                setText(e.target.value);
                getSocket().emit("typing", { roomId: id, isTyping: e.target.value.length > 0 });
              }}
            />
            <Button type="submit">Send</Button>
          </form>
        </div>
      </div>
    </div>
  );
}`,
          explanation: "Same chat logic, real chat-app polish. `justify-end` / `justify-start` puts your own messages on the right and others on the left — the universal chat UX. Notice the class-string composition with `+` — this is the standard pattern when you need a class to depend on state."},
        { kind: "callout", tone: "tip", title: "Token access", text: "For this course we store the JWT in localStorage after login (adjust your AuthContext to setItem it) so the socket can read it. In production you'd also send the cookie or use a short-lived socket token endpoint." },

      ],
    },
    {
      id: "wrapup",
      title: "12. Wrap-up",
      kind: "wrapup",
      minutes: 8,
      summary: "Test with two browsers, common issues, what to add next.",
      blocks: [
        { kind: "summary",
          wins: [
            "REST for history, WebSocket for realtime — the industry-standard chat architecture",
            "JWT verified on the socket handshake — one auth story across the app",
            "Room-scoped broadcasts, no message leaks between rooms",
            "Typing indicators and message persistence out of the box",
          ],
          expect: [
            "Open two different browsers (Chrome + Firefox), sign in as two users, join the same room, and see messages arrive instantly on both.",
            "Reload — history is still there.",
            "Start typing in one browser, see 'X typing…' in the other.",
          ],
          errors: [
            { problem: "Socket connects but 'Auth failed' immediately", fix: "Confirm the token you pass to getSocket() is the same JWT the API accepts. Check localStorage.getItem('token')." },
            { problem: "Messages appear twice", fix: "Missing cleanup in the useEffect return. socket.off('message:new') on unmount." },
            { problem: "Others don't see my messages", fix: "Confirm socket.join(roomId) fires before the first message:send. The client must emit room:join." },
          ],
        },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Every choice — REST for history, sockets for realtime, JWT for both, denormalized userName, compound index — is optimized for the two things chat does most: 'load the room' and 'push a new message'. Optimize for the hot path and everything else takes care of itself." },
        { kind: "list", items: [
          "Add unread counts per room",
          "Add message editing/deletion (broadcast a 'message:update' event)",
          "Add file/image uploads with S3 or Cloudinary",
          "Take the AI Chatbot course next and give your app a smart assistant",
        ]},
      ],
    },
  ],
};

// ============================================================================
// COURSE 3 — AI CHATBOT (MERN + AI API)
// ============================================================================
const aiChatbot: Course = {
  id: "ai-chatbot",
  slug: "ai-chatbot",
  title: "Production-Ready AI Chatbot (MERN + AI API)",
  tagline:
    "Build a ChatGPT-style app: streaming responses, per-user conversation history, and a clean architecture that swaps AI providers with a single line.",
  level: "Intermediate",
  hours: 9,
  stack: ["MongoDB", "Express", "React", "Node.js", "AI SDK", "Tailwind CSS", "Server-Sent Events"],
  outcomes: [
    "Build the full MERN + Tailwind base from scratch — no reuse from earlier courses",
    "Call an AI provider from a Node backend without leaking API keys",
    "Stream tokens back to the browser as they're generated",
    "Persist multi-turn conversations per user",
    "Design a provider-agnostic AI service you can swap in one line",
    "Ship a ChatGPT-style UI styled fresh with Tailwind CSS",
  ],
  chapters: [
    {
      id: "intro",
      title: "1. Introduction",
      kind: "intro",
      minutes: 8,
      summary: "What an AI chatbot really is under the hood.",
      blocks: [
        { kind: "prose", text: "You'll build a full ChatGPT-style app: sign up, start a conversation, watch the AI's answer stream in token by token, come back tomorrow and pick up where you left off. We rebuild everything from scratch — no copying from any earlier course. Repetition is what turns setup into a superpower." },
        { kind: "heading", text: "What you'll build" },
        { kind: "list", items: [
          "Login / signup built fresh in this project",
          "A sidebar of your past conversations",
          "A chat window with streaming AI responses",
          "Message history saved per user in MongoDB",
          "A backend service that talks to an AI provider (OpenAI-compatible) with your API key kept safe",
        ]},
        { kind: "callout", tone: "why", title: "Why not just call the AI from React?", text: "Because your API key would be visible to anyone opening devtools. The pattern is always: browser → your server (adds the API key) → AI provider. Your server is a thin proxy that also enforces per-user limits, logs usage, and persists history." },
      ],
    },
    {
      id: "requirements",
      title: "2. Requirements — tools + an AI API key",
      kind: "setup",
      minutes: 10,
      summary: "Node, MongoDB, VS Code, git, and one API key from an OpenAI-compatible provider.",
      blocks: [
        { kind: "list", items: [
          "Node.js 18+ (nodejs.org)",
          "MongoDB Community locally, or a free MongoDB Atlas cluster",
          "VS Code, git",
        ]},
        { kind: "command", shell: "node -v && npm -v && git --version", explain: "Verify each tool is installed and on your PATH." },
        { kind: "heading", text: "Get an AI API key" },
        { kind: "list", items: [
          "OpenAI: platform.openai.com → API keys (needs billing, but pennies for this course)",
          "Free alternatives: Groq (console.groq.com), OpenRouter (openrouter.ai). Both are OpenAI-compatible — same SDK, just a different baseURL.",
        ]},
        { kind: "callout", tone: "warning", title: "Never commit your key", text: "The key lives in server/.env, which is in .gitignore. If it ever ends up in a public place, revoke it in the provider dashboard immediately." },
      ],
    },
    {
      id: "create-project",
      title: "3. Create the project from scratch",
      kind: "setup",
      minutes: 12,
      summary: "New folder, client + server workspaces, all dependencies installed.",
      blocks: [
        { kind: "command", shell: "mkdir ai-chatbot && cd ai-chatbot && git init", explain: "Fresh folder, fresh git history." },
        { kind: "command", shell: "mkdir server client", explain: "Two workspaces — same shape as every MERN project." },
        { kind: "command", shell: "cd server && npm init -y", explain: "Creates server/package.json." },
        { kind: "command", shell: "npm install express mongoose cors dotenv bcryptjs jsonwebtoken openai", explain: "Base MERN API deps plus the OpenAI SDK (works with any OpenAI-compatible provider)." },
        { kind: "command", shell: "npm install -D nodemon", explain: "Auto-restarts the API on file changes." },
        { kind: "file", path: "server/package.json (add \"type\" and scripts)", purpose: "Enable ES modules and add a dev command.", when: "Now.", connects: "Used by npm run dev.", lang: "json",
          code: `{
  "name": "server",
  "type": "module",
  "scripts": {
    "dev": "nodemon server.js",
    "start": "node server.js"
  }
}`,
          explanation: "\"type\": \"module\" unlocks import/export syntax.",
        },
        { kind: "command", shell: "cd .. && npm create vite@latest client -- --template react", explain: "Scaffold a fresh React app in client/." },
        { kind: "command", shell: "cd client && npm install", explain: "Install React defaults." },
        { kind: "command", shell: "npm install axios react-router-dom", explain: "HTTP client and router — same base as every React app you build." },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Every course starts by shaping the repo the same way. When this becomes reflex, spinning up a new SaaS idea is a Friday afternoon, not a weekend project." },
      ],
    },
    {
      id: "base-auth",
      title: "4. Rebuild the auth base (Express + Mongo + JWT)",
      kind: "build",
      minutes: 20,
      summary: "A minimal signup/login so conversations can belong to a user.",
      blocks: [
        { kind: "prose", text: "The chatbot saves conversations per user, so we need auth. Rebuild it from scratch — no copying. Type it out; that's how it sticks." },
        { kind: "file", path: "server/.env", purpose: "Local secrets.", when: "Now.", connects: "Loaded by dotenv in server.js.", lang: "dotenv",
          code: `PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/ai-chatbot
JWT_SECRET=change-me-to-a-long-random-string
CLIENT_URL=http://localhost:5173
OPENAI_API_KEY=sk-...your-key...
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4o-mini`,
          explanation: "One env file for both auth and the AI provider. baseURL is here so you can point at Groq or OpenRouter later without touching code.",
        },
        { kind: "file", path: "server/.gitignore", purpose: "Keep secrets out of git.", when: "Now.", connects: "Git ignores these paths.", lang: "text",
          code: `node_modules\n.env`,
          explanation: "First file in every new repo.",
        },
        { kind: "file", path: "server/config/db.js", purpose: "MongoDB connection.", when: "Now.", connects: "Called from server.js.", lang: "javascript",
          code: `import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");
};`,
          explanation: "Same pattern every project — that's the point.",
        },
        { kind: "file", path: "server/models/User.js", purpose: "User schema with hashed passwords.", when: "Now.", connects: "Used by the auth controller.", lang: "javascript",
          code: `import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6 },
}, { timestamps: true });

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.compare = function (raw) {
  return bcrypt.compare(raw, this.password);
};

export default mongoose.model("User", userSchema);`,
          explanation: "Pre-save hashing means no controller can accidentally save a plain-text password.",
        },
        { kind: "file", path: "server/middleware/auth.js", purpose: "JWT check for protected routes.", when: "Now.", connects: "Used by every chat route.", lang: "javascript",
          code: `import jwt from "jsonwebtoken";

export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};`,
          explanation: "Attach to any route that must be logged-in-only.",
        },
        { kind: "file", path: "server/controllers/authController.js", purpose: "Signup, login, me.", when: "Now.", connects: "Wired in authRoutes.js.", lang: "javascript",
          code: `import User from "../models/User.js";
import jwt from "jsonwebtoken";

const sign = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const signup = async (req, res) => {
  const { name, email, password } = req.body;
  if (await User.findOne({ email })) return res.status(409).json({ error: "Email in use" });
  const user = await User.create({ name, email, password });
  res.status(201).json({ token: sign(user._id), user: { id: user._id, name: user.name, email: user.email } });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.compare(password))) return res.status(401).json({ error: "Bad credentials" });
  res.json({ token: sign(user._id), user: { id: user._id, name: user.name, email: user.email } });
};

export const me = async (req, res) => {
  const user = await User.findById(req.userId).select("-password");
  res.json({ user });
};`,
          explanation: "Three tiny functions. Real apps grow from exactly this shape.",
        },
        { kind: "file", path: "server/routes/authRoutes.js", purpose: "Path → controller mapping.", when: "Now.", connects: "Mounted at /api/auth in server.js.", lang: "javascript",
          code: `import { Router } from "express";
import { signup, login, me } from "../controllers/authController.js";
import { requireAuth } from "../middleware/auth.js";

const r = Router();
r.post("/signup", signup);
r.post("/login", login);
r.get("/me", requireAuth, me);
export default r;`,
          explanation: "Only /me is protected.",
        },
        { kind: "file", path: "server/server.js", purpose: "The boot file.", when: "Now.", connects: "Started by `npm run dev`.", lang: "javascript",
          code: `import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use("/api/auth", authRoutes);

await connectDB();
app.listen(process.env.PORT, () => console.log(\`API on :\${process.env.PORT}\`));`,
          explanation: "No Socket.IO here — this course streams over HTTP (Server-Sent Events) instead.",
        },
        { kind: "command", shell: "npm run dev", explain: "From server/. Confirm 'MongoDB connected' and 'API on :4000'." },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Every backend you'll ever write starts with env → db → model → middleware → controller → route → server. When the pattern is muscle memory, you can focus on the interesting part (streaming AI, this time) instead of the plumbing." },
      ],
    },
    {
      id: "client-base",
      title: "5. Rebuild the React + Tailwind client base",
      kind: "build",
      minutes: 20,
      summary: "Fresh Vite React app, Tailwind installed, AuthContext, login/signup.",
      blocks: [
        { kind: "command", shell: "cd ../client && npm install -D tailwindcss@3 postcss autoprefixer && npx tailwindcss init -p", explain: "Installs Tailwind + PostCSS and generates the config files." },
        { kind: "file", path: "client/tailwind.config.js", purpose: "Tell Tailwind which files to scan.", when: "Now.", connects: "Read by the Vite build.", lang: "javascript",
          code: `export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {} },
  plugins: [],
};`,
          explanation: "Any class not in these files is stripped from the final CSS.",
        },
        { kind: "file", path: "client/src/index.css", purpose: "Tailwind entry point.", when: "Now.", connects: "Imported once in main.jsx.", lang: "css",
          code: `@tailwind base;\n@tailwind components;\n@tailwind utilities;`,
          explanation: "Three directives — the entire stylesheet." },
        { kind: "file", path: "client/.env", purpose: "Where the client finds the API.", when: "Now.", connects: "Read as import.meta.env.VITE_API_URL from lib/api.js and Chat.jsx.", lang: "dotenv",
          code: `VITE_API_URL=http://localhost:4000/api`,
          explanation: "Vite exposes any variable prefixed with VITE_. Chapter 10 also reads this to hit the /chat/stream SSE endpoint.",
        },
        { kind: "file", path: "client/src/lib/api.js", purpose: "Axios instance that always attaches the JWT.", when: "Now.", connects: "Used by every page.", lang: "javascript",
          code: `import axios from "axios";
export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });
api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("token");
  if (token) cfg.headers.Authorization = \`Bearer \${token}\`;
  return cfg;
});`,
          explanation: "Reading the baseURL from env means no code change when you deploy — you just set VITE_API_URL in your host's env panel. Interceptor + localStorage = zero-boilerplate auth on the frontend.",
        },
        { kind: "file", path: "client/src/context/AuthContext.jsx", purpose: "App-wide auth state.", when: "Now.", connects: "Wraps <App/> in main.jsx.", lang: "javascript",
          code: `import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../lib/api";

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return setLoading(false);
    api.get("/auth/me").then((r) => setUser(r.data.user)).finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", data.token);
    setUser(data.user);
  };
  const signup = async (name, email, password) => {
    const { data } = await api.post("/auth/signup", { name, email, password });
    localStorage.setItem("token", data.token);
    setUser(data.user);
  };
  const logout = () => { localStorage.removeItem("token"); setUser(null); };

  return <Ctx.Provider value={{ user, loading, login, signup, logout }}>{children}</Ctx.Provider>;
}`,
          explanation: "One provider, one hook — same shape as the other courses on purpose.",
        },
        { kind: "file", path: "client/src/pages/Signup.jsx", purpose: "Signup form.", when: "Now.", connects: "Uses AuthContext.", lang: "jsx",
          code: `import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await signup(form.name, form.email, form.password);
      nav("/chat");
    } catch (e) {
      setErr(e.response?.data?.error || "Signup failed");
    }
  };

  const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="min-h-screen grid place-items-center bg-slate-50 px-4">
      <form onSubmit={submit} className="max-w-sm w-full space-y-4 rounded-2xl bg-white p-8 shadow-lg border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900">Create an account</h2>
        <input className={input} placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input className={input} type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className={input} type="password" placeholder="Password (min 6)" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        {err && <p className="text-sm text-red-600">{err}</p>}
        <button type="submit" className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition">Sign up</button>
        <p className="text-sm text-slate-600 text-center">Have an account? <Link to="/login" className="font-medium text-indigo-600">Log in</Link></p>
      </form>
    </div>
  );
}`,
          explanation: "Third time you've written this form. That's the point — the shape of an auth form should be muscle memory before we get to the interesting streaming code.",
        },
        { kind: "file", path: "client/src/pages/Login.jsx", purpose: "Login form.", when: "Now.", connects: "Uses AuthContext.", lang: "jsx",
          code: `import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      nav("/chat");
    } catch (e) {
      setErr(e.response?.data?.error || "Login failed");
    }
  };

  const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="min-h-screen grid place-items-center bg-slate-50 px-4">
      <form onSubmit={submit} className="max-w-sm w-full space-y-4 rounded-2xl bg-white p-8 shadow-lg border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
        <input className={input} type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className={input} type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        {err && <p className="text-sm text-red-600">{err}</p>}
        <button type="submit" className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition">Log in</button>
        <p className="text-sm text-slate-600 text-center">New here? <Link to="/signup" className="font-medium text-indigo-600">Create an account</Link></p>
      </form>
    </div>
  );
}`,
          explanation: "Mirror of Signup. Type it out — no copy-paste.",
        },
        { kind: "file", path: "client/src/App.jsx", purpose: "Wires the two auth routes. We add /chat in Chapter 10 once Chat.jsx exists.", when: "After Signup.jsx and Login.jsx exist.", connects: "Rendered by main.jsx inside AuthProvider.", lang: "jsx",
          code: `import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          {/* /chat is added in Chapter 10 after Chat.jsx exists */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}`,
          explanation: "Only wire routes whose components exist on disk. Adding a `<Route element={<Chat />}>` before Chat.jsx exists would crash Vite at startup with 'Failed to resolve import'." },
        { kind: "callout", tone: "warning", title: "Wrap main.jsx", text: "Open client/src/main.jsx (from the Vite template) and confirm it renders `<App />` inside `<StrictMode>` and imports `./index.css`. Without the CSS import, Tailwind classes will not paint." },
        { kind: "command", shell: "npm run dev", explain: "From client/. Visit http://localhost:5173/signup, create an account, then log in — you'll be redirected to /login for now (Chat page comes in Chapter 10)." },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "By this point in the course you've built a MERN auth base twice more than most bootcamp grads have built it once. From here on every chapter is about the interesting part: streaming, conversations, and provider-agnostic design." },
      ],
    },
    {
      id: "install",
      title: "6. Ready for AI — the OpenAI SDK is already installed",
      kind: "setup",
      minutes: 3,
      summary: "We installed the openai package during setup — now we plan the request flow.",
      blocks: [
        { kind: "prose", text: "You installed the openai npm package in chapter 3. It works with any OpenAI-compatible endpoint (OpenAI, Groq, Together, OpenRouter) — the only difference is the baseURL you configured in .env." },
        { kind: "callout", tone: "why", title: "Why one SDK for all providers?", text: "Because 'OpenAI-compatible' has become the industry API shape. If we bind our code to it, swapping providers later is a one-line change in .env, not a rewrite." },
      ],
    },
    {
      id: "structure",
      title: "7. Folder additions",
      kind: "structure",
      minutes: 6,
      summary: "New model, controller, service, and page.",
      blocks: [
        { kind: "code", lang: "text", filename: "New files", code: `server/
├── models/
│   └── Conversation.js   ← new (holds a list of messages)
├── services/
│   └── ai.js             ← new (talks to OpenAI-compatible API)
├── controllers/
│   └── chatController.js ← new
└── routes/
    └── chatRoutes.js     ← new

client/src/pages/
├── Chat.jsx              ← new` },
        { kind: "callout", tone: "why", title: "Why a services folder?", text: "The 'services' folder is where you put integrations with the outside world (AI providers, email, payments). Controllers stay small and talk to services. If you ever swap OpenAI for Anthropic, only services/ai.js changes." },
      ],
    },
    {
      id: "env-model",
      title: "8. .env, Conversation model, and the AI service",
      kind: "build",
      minutes: 25,
      summary: "Configure secrets, define how a conversation is stored, wrap the AI call.",
      blocks: [
        { kind: "file", path: "server/.env (add these lines)", purpose: "Store the AI provider settings.", when: "Now.", connects: "Read by services/ai.js.", lang: "dotenv",
          code: `OPENAI_API_KEY=sk-...your-key...
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4o-mini`,
          explanation: "Keeping baseURL and model in env means switching providers is a config change, not a code change. Try Groq's base URL later for wild speed.",
        },
        { kind: "file", path: "server/models/Conversation.js", purpose: "A conversation is a title + an ordered array of messages.", when: "Now.", connects: "Used by chatController.", lang: "javascript",
          code: `import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  role: { type: String, enum: ["user", "assistant", "system"], required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
}, { _id: false });

const convSchema = new mongoose.Schema({
  userId:   { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title:    { type: String, default: "New chat" },
  messages: { type: [messageSchema], default: [] },
}, { timestamps: true });

export default mongoose.model("Conversation", convSchema);`,
          explanation: "Messages are embedded in the conversation document — one read pulls the whole chat. This is fine up to a few hundred messages per conversation; past that, split into a separate Message collection.",
        },
        { kind: "file", path: "server/services/ai.js", purpose: "The one place we talk to the AI provider.", when: "Before the controller.", connects: "Used by chatController.stream.", lang: "javascript",
          code: `import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL,
});

const SYSTEM_PROMPT =
  "You are a friendly, concise assistant. Prefer bullet points for lists.";

export async function* streamCompletion(messages) {
  const stream = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL,
    stream: true,
    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
  });
  for await (const chunk of stream) {
    const delta = chunk.choices[0]?.delta?.content;
    if (delta) yield delta;
  }
}`,
          explanation: "This is an async generator — you can `for await` its output. Each yield is one small string of tokens. The controller will pass each yield straight through to the browser.",
        },
      ],
    },
    {
      id: "streaming-controller",
      title: "9. Controller — SSE streaming endpoint",
      kind: "build",
      minutes: 25,
      summary: "Return AI responses to the browser as they arrive using Server-Sent Events.",
      blocks: [
        { kind: "file", path: "server/controllers/chatController.js", purpose: "List conversations, load one, and stream a new AI response.", when: "After the service.", connects: "Used by chatRoutes.js.", lang: "javascript",
          code: `import Conversation from "../models/Conversation.js";
import { streamCompletion } from "../services/ai.js";

export const listConvos = async (req, res) => {
  const items = await Conversation.find({ userId: req.userId })
    .select("_id title updatedAt")
    .sort({ updatedAt: -1 });
  res.json({ conversations: items });
};

export const getConvo = async (req, res) => {
  const c = await Conversation.findOne({ _id: req.params.id, userId: req.userId });
  if (!c) return res.status(404).json({ message: "Not found" });
  res.json({ conversation: c });
};

export const streamMessage = async (req, res) => {
  const { conversationId, text } = req.body;
  if (!text) return res.status(400).json({ message: "text required" });

  // Load or create conversation.
  let convo = conversationId
    ? await Conversation.findOne({ _id: conversationId, userId: req.userId })
    : await Conversation.create({ userId: req.userId, title: text.slice(0, 40) });

  convo.messages.push({ role: "user", content: text });

  // SSE headers.
  res.set({
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });
  res.flushHeaders();

  // Tell the client the conversation id (in case it was just created).
  res.write(\`event: meta\\ndata: \${JSON.stringify({ conversationId: convo._id })}\\n\\n\`);

  let assistant = "";
  try {
    for await (const chunk of streamCompletion(
      convo.messages.map(({ role, content }) => ({ role, content }))
    )) {
      assistant += chunk;
      res.write(\`data: \${JSON.stringify({ delta: chunk })}\\n\\n\`);
    }
    convo.messages.push({ role: "assistant", content: assistant });
    await convo.save();
    res.write("event: done\\ndata: {}\\n\\n");
  } catch (e) {
    res.write(\`event: error\\ndata: \${JSON.stringify({ message: e.message })}\\n\\n\`);
  } finally {
    res.end();
  }
};`,
          explanation: "Server-Sent Events (SSE) is a one-way HTTP stream. Each 'data: ...\\n\\n' line becomes one message on the browser's EventSource. We emit a 'meta' event first so the client knows the conversation id (in case we just created it), then a 'delta' per token, then a 'done' event.",
        },
        { kind: "file", path: "server/routes/chatRoutes.js", purpose: "Wire the AI routes.", when: "Now.", connects: "Mounted at /api/chat by the server.js update below.", lang: "javascript",
          code: `import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { listConvos, getConvo, streamMessage } from "../controllers/chatController.js";

const router = Router();
router.use(requireAuth);
router.get("/conversations", listConvos);
router.get("/conversations/:id", getConvo);
router.post("/stream", streamMessage);
export default router;`,
          explanation: "Import `requireAuth` from `middleware/auth.js` — that's the file and named export we made in Chapter 4. A mismatched name here is the top cause of 'Cannot find module' at boot.",
        },
        { kind: "file", path: "server/server.js (update)", purpose: "Mount the chat routes so /api/chat/* responds.", when: "Right after chatRoutes.js is saved.", connects: "One import + one app.use line added to the server.js from Chapter 4.", lang: "javascript",
          code: `import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js"; // NEW

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes); // NEW

await connectDB();
app.listen(process.env.PORT, () => console.log(\`API on :\${process.env.PORT}\`));`,
          explanation: "Same discipline as every other course: create the leaf files first, then extend server.js. Nodemon reboots automatically; visit http://localhost:4000/api/chat/conversations with a Bearer token in Postman to confirm you get an empty array back.",
        },
        { kind: "callout", tone: "why", title: "Why SSE and not WebSockets?", text: "SSE is one-way (server → client), which is exactly what AI streaming needs. It runs over normal HTTP, so it works through every proxy and firewall. WebSockets would be overkill here." },
      ],
    },
    {
      id: "client-chat",
      title: "10. Client — streaming chat UI",
      kind: "build",
      minutes: 30,
      summary: "Sidebar of conversations + a chat pane that renders tokens as they arrive.",
      blocks: [
        { kind: "file", path: "client/src/pages/Chat.jsx", purpose: "The whole chat UI.", when: "Now.", connects: "Uses api and the auth token from localStorage.", lang: "jsx",
          code: `import { useEffect, useRef, useState } from "react";
import { api } from "../lib/api";

export default function Chat() {
  const [convos, setConvos] = useState([]);
  const [current, setCurrent] = useState(null); // {id, messages: [...]}
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef(null);

  const loadList = () =>
    api.get("/chat/conversations").then(({ data }) => setConvos(data.conversations));
  useEffect(() => { loadList(); }, []);

  const openConvo = async (id) => {
    const { data } = await api.get(\`/chat/conversations/\${id}\`);
    setCurrent({ id, messages: data.conversation.messages });
  };

  const newChat = () => setCurrent({ id: null, messages: [] });

  const send = async () => {
    if (!input.trim() || busy) return;
    const userMsg = { role: "user", content: input };
    setCurrent(c => ({ ...c, messages: [...(c?.messages || []), userMsg,
                                          { role: "assistant", content: "" }] }));
    setInput("");
    setBusy(true);

    const token = localStorage.getItem("token");
    const res = await fetch(\`\${import.meta.env.VITE_API_URL}/chat/stream\`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: \`Bearer \${token}\` },
      body: JSON.stringify({ conversationId: current?.id, text: userMsg.content }),
    });

    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const parts = buf.split("\\n\\n");
      buf = parts.pop();
      for (const p of parts) {
        const lines = p.split("\\n");
        const event = lines.find(l => l.startsWith("event:"))?.slice(6).trim() || "message";
        const data = lines.find(l => l.startsWith("data:"))?.slice(5).trim();
        if (!data) continue;
        const payload = JSON.parse(data);
        if (event === "meta" && !current?.id) {
          setCurrent(c => ({ ...c, id: payload.conversationId }));
        } else if (event === "message" && payload.delta) {
          setCurrent(c => {
            const msgs = [...c.messages];
            msgs[msgs.length - 1] = {
              ...msgs[msgs.length - 1],
              content: msgs[msgs.length - 1].content + payload.delta,
            };
            return { ...c, messages: msgs };
          });
        }
      }
    }
    setBusy(false);
    loadList();
  };

  useEffect(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }),
    [current?.messages]);

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className="w-64 border-r border-slate-200 bg-white p-4 flex flex-col gap-3">
        <button
          onClick={newChat}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 transition"
        >
          + New chat
        </button>
        <div className="flex-1 overflow-auto -mx-2">
          {convos.map(c => (
            <div
              key={c._id}
              onClick={() => openConvo(c._id)}
              className={
                "px-3 py-2 mx-2 rounded-lg text-sm cursor-pointer truncate transition " +
                (current?.id === c._id
                  ? "bg-indigo-50 text-indigo-700 font-medium"
                  : "text-slate-700 hover:bg-slate-100")
              }
            >
              {c.title}
            </div>
          ))}
        </div>
      </aside>

      <main className="flex-1 flex flex-col">
        <div className="flex-1 overflow-auto px-6 py-6">
          <div className="mx-auto max-w-3xl space-y-5">
            {(current?.messages || []).map((m, i) => (
              <div key={i} className={\`flex \${m.role === "user" ? "justify-end" : "justify-start"}\`}>
                <div
                  className={
                    "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm " +
                    (m.role === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-white border border-slate-200 text-slate-800")
                  }
                >
                  <p className="text-xs font-semibold mb-1 opacity-70">
                    {m.role === "user" ? "You" : "AI"}
                  </p>
                  <div className="whitespace-pre-wrap">{m.content}</div>
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
        </div>
        <div className="border-t border-slate-200 bg-white p-4">
          <div className="mx-auto max-w-3xl flex gap-2">
            <input
              className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Ask anything…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()}
            />
            <button
              onClick={send}
              disabled={busy}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {busy ? "…" : "Send"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}`,
          explanation: "Instead of EventSource (which doesn't support headers), we use fetch + ReadableStream to consume the SSE. We buffer bytes until we hit a full \\n\\n boundary, then parse each event. Each 'delta' appends to the last message, giving that satisfying typewriter feel.",
        },
        { kind: "callout", tone: "warning", title: "Add /chat to App.jsx", text: "Open client/src/App.jsx and add `import Chat from \"./pages/Chat\";` at the top, then a `<Route path=\"/chat\" element={<Chat />} />` inside `<Routes>`. Without this, `nav('/chat')` from Signup/Login lands on the wildcard route." },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Streaming is 90% of what makes ChatGPT feel alive. If you buffered the whole response and rendered it at the end, users would think it was broken. The extra ~40 lines of stream parsing are the single biggest UX win in this course." },
      ],
    },
    {
      id: "wrapup",
      title: "11. Wrap-up",
      kind: "wrapup",
      minutes: 8,
      summary: "Test, common issues, next steps.",
      blocks: [
        { kind: "summary",
          wins: [
            "AI proxy pattern: browser → server → provider (keys stay on the server)",
            "SSE streaming that renders tokens as they arrive",
            "Per-user conversation history",
            "Provider-agnostic service — swap OpenAI for Groq or Together with two env vars",
          ],
          expect: [
            "Start a new chat, ask 'write me a haiku about coffee', see the answer stream in.",
            "Refresh — the conversation is in your sidebar.",
            "Open a second conversation from the sidebar — messages persist per user.",
          ],
          errors: [
            { problem: "401 from /chat/stream", fix: "Confirm the Authorization header is being sent and the JWT is still valid." },
            { problem: "Whole response arrives at once (no streaming)", fix: "Some reverse proxies buffer responses. Add X-Accel-Buffering: no header in Express or disable buffering on your proxy." },
            { problem: "Rate limit / 429 from the AI provider", fix: "Add per-user rate limiting in your controller. Keep a Map of {userId → lastRequestTime}." },
          ],
        },
        { kind: "callout", tone: "why", title: "Why did we do it this way?", text: "Every serious AI product looks like this under the hood: a thin server that streams from a provider and persists per-user history. Once you understand this shape, adding tools (function calling), embeddings (retrieval), or model routing is incremental — the architecture doesn't change." },
        { kind: "list", items: [
          "Add markdown + code-block rendering with react-markdown",
          "Add tool calling — let the AI hit your own API",
          "Add retrieval over user-uploaded PDFs (embeddings + vector DB)",
          "Add rate limiting and usage tracking per user",
        ]},
      ],
    },
  ],
};

// ============================================================================
// EXPORTS
// ============================================================================
export const courses: Course[] = [mernAuth, mernChat, aiChatbot];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
export const getChapter = (courseSlug: string, chapterId: string) => {
  const course = getCourse(courseSlug);
  if (!course) return null;
  const index = course.chapters.findIndex((c) => c.id === chapterId);
  if (index === -1) return null;
  return {
    course,
    chapter: course.chapters[index],
    index,
    prev: index > 0 ? course.chapters[index - 1] : null,
    next: index < course.chapters.length - 1 ? course.chapters[index + 1] : null,
  };
};
