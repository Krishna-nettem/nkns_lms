const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const passport = require('passport');
const session = require('express-session');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const axios = require('axios');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const app = express();

// CORS - handle both development and production
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.CLIENT_URL || 'https://nkns-learning-app.onrender.com'
    : 'http://localhost:3000',
  credentials: true
};
app.use(cors(corsOptions));

app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use(session({
  secret: process.env.SESSION_SECRET || 'mysecret', 
  resave: false, 
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));
app.use(passport.initialize());
app.use(passport.session());

// File upload setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({storage: storage});

// connect db
mongoose.connect(process.env.DB_URL)
  .then(() => console.log('db ok'))
  .catch(e => console.log('db fail'));

// schemas
const userSchema = new mongoose.Schema({
  gid: String,
  name: String, 
  email: String,
  role: {type: String, default: 'student'}
});
const User = mongoose.model('users', userSchema);

const courseSchema = new mongoose.Schema({
  name: String,
  desc: String,
  instructor: String,
  thumbnail: String,
  videos: [{
    title: String,
    url: String,
    time: String
  }]
});
const Course = mongoose.model('courses', courseSchema);

const docSchema = new mongoose.Schema({
  cid: String,
  title: String,
  text: String,
  fileUrl: String,
  fileType: String,
  sum: String
});
const Doc = mongoose.model('docs', docSchema);

// google auth setup - handle both dev and production callback URLs
const CALLBACK_URL = process.env.GOOGLE_CALLBACK_URL || '/auth/google/callback';

passport.use(new GoogleStrategy({
    clientID: process.env.G_ID,
    clientSecret: process.env.G_SECRET,
    callbackURL: CALLBACK_URL
  },
  async function(a, b, profile, done) {
    let u = await User.findOne({gid: profile.id});
    if(!u) {
      u = await User.create({
        gid: profile.id, 
        name: profile.displayName, 
        email: profile.emails[0].value,
        role: 'student'
      });
    }
    return done(null, u);
  }
));

passport.serializeUser((u, done) => done(null, u.id));
passport.deserializeUser((id, done) => {
  User.findById(id).then(u => done(null, u));
});

// middleware to check admin
function checkAdmin(req, res, next) {
  if(req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({msg: 'Admin access required'});
  }
}

// Get redirect URL based on environment
const getRedirectUrl = (path = '') => {
  return process.env.NODE_ENV === 'production'
    ? `${process.env.CLIENT_URL || 'https://nkns-learning-app.onrender.com'}${path}`
    : `http://localhost:3000${path}`;
};

// routes
app.get('/', (req, res) => res.send('api works'));

app.get('/auth/google', passport.authenticate('google', {scope: ['profile', 'email']}));

app.get('/auth/google/callback', 
  passport.authenticate('google', {failureRedirect: getRedirectUrl()}),
  (req, res) => res.redirect(getRedirectUrl('/courses'))
);

app.get('/auth/me', (req, res) => {
  if(req.user) res.json(req.user);
  else res.status(401).json({msg: 'not logged in'});
});

app.get('/auth/logout', (req, res) => {
  req.logout(() => res.redirect(getRedirectUrl()));
});

// Course routes
app.get('/courses', async (req, res) => {
  try {
    let c = await Course.find();
    res.json(c);
  } catch(err) {
    res.status(500).json({error: err.message});
  }
});

app.get('/courses/:id', async (req, res) => {
  try {
    let c = await Course.findById(req.params.id);
    res.json(c);
  } catch(err) {
    res.status(500).json({error: err.message});
  }
});

app.post('/courses', checkAdmin, async (req, res) => {
  try {
    let c = await Course.create(req.body);
    res.json(c);
  } catch(err) {
    res.status(500).json({error: err.message});
  }
});

app.put('/courses/:id', checkAdmin, async (req, res) => {
  try {
    let c = await Course.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(c);
  } catch(err) {
    res.status(500).json({error: err.message});
  }
});

app.delete('/courses/:id', checkAdmin, async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({msg: 'deleted'});
  } catch(err) {
    res.status(500).json({error: err.message});
  }
});

// Document routes
app.get('/docs/:cid', async (req, res) => {
  try {
    let d = await Doc.find({cid: req.params.cid});
    res.json(d);
  } catch(err) {
    res.status(500).json({error: err.message});
  }
});

app.post('/docs', checkAdmin, upload.single('file'), async (req, res) => {
  try {
    let data = {
      cid: req.body.cid,
      title: req.body.title,
      text: req.body.text || ''
    };
    
    if(req.file) {
      data.fileUrl = '/uploads/' + req.file.filename;
      data.fileType = req.file.mimetype;
    }
    
    let d = await Doc.create(data);
    res.json(d);
  } catch(err) {
    res.status(500).json({error: err.message});
  }
});

app.delete('/docs/:id', checkAdmin, async (req, res) => {
  try {
    await Doc.findByIdAndDelete(req.params.id);
    res.json({msg: 'deleted'});
  } catch(err) {
    res.status(500).json({error: err.message});
  }
});

app.post('/docs/:id/summarize', async (req, res) => {
  try {
    let d = await Doc.findById(req.params.id);
    if(!d) return res.status(404).json({error: 'Document not found'});
    
    let textToSummarize = d.text || 'No content available';
    
    // Gemini API call with gemini-flash-latest
    const response = await axios({
      method: 'post',
      url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${process.env.GEMINI_KEY}`,
      headers: {
        'Content-Type': 'application/json'
      },
      data: {
        contents: [{
          parts: [{
            text: `Please provide a brief 3-4 sentence summary of this educational content for a student:\n\n${textToSummarize}`
          }]
        }]
      }
    });
    
    let sum = response.data.candidates[0].content.parts[0].text;
    d.sum = sum;
    await d.save();
    res.json({summary: sum});
  } catch(err) {
    console.log('Gemini API Error:', err.response?.data || err.message);
    res.status(500).json({error: 'Failed to generate summary'});
  }
});

// Serve React build in production (IMPORTANT: This goes AFTER all API routes)
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
  });
}

// Use dynamic port for Render
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`server on ${PORT}`));
