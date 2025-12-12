const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.DB_URL);

const courseSchema = new mongoose.Schema({
  name: String,
  desc: String,
  videos: [{title: String, url: String, time: String}]
});
const Course = mongoose.model('courses', courseSchema);

const docSchema = new mongoose.Schema({
  cid: String,
  title: String,
  text: String,
  sum: String
});
const Doc = mongoose.model('docs', docSchema);

async function add() {
  // Clear existing data
  await Course.deleteMany({});
  await Doc.deleteMany({});
  
  // Add course
  let c = await Course.create({
    name: 'Digital Marketing Masterclass',
    desc: 'Learn digital marketing from basics to advanced level',
    videos: [
      {
        title: 'Introduction to Digital Marketing', 
        url: 'https://www.youtube.com/watch?v=nU-IIXBWlS4', 
        time: '10:30'
      },
      {
        title: 'SEO Fundamentals', 
        url: 'https://www.youtube.com/watch?v=8AJGrTw46DQ', 
        time: '15:45'
      },
      {
        title: 'Social Media Marketing Basics', 
        url: 'https://www.youtube.com/watch?v=2IyXhJYR60M', 
        time: '12:20'
      },
      {
        title: 'Email Marketing Strategy', 
        url: 'https://www.youtube.com/watch?v=YiKE6BJteodE', 
        time: '18:15'
      }
    ]
  });
  
  // Add sample documents
  await Doc.create({
    cid: c._id.toString(),
    title: 'Course Introduction Document',
    text: 'Welcome to the Digital Marketing Masterclass. This course covers all essential aspects of modern digital marketing including SEO, social media marketing, content marketing, email marketing, and analytics. You will learn practical strategies that you can apply immediately to grow your business or career. The course is designed for beginners and intermediate learners who want to master digital marketing skills.'
  });

  await Doc.create({
    cid: c._id.toString(),
    title: 'SEO Best Practices Guide',
    text: 'Search Engine Optimization is crucial for online visibility. Key practices include keyword research, on-page optimization, quality content creation, mobile optimization, page speed improvements, and building high-quality backlinks. Focus on user experience and create content that answers user queries. Use tools like Google Analytics and Search Console to track your performance.'
  });
  
  console.log('Sample data added successfully!');
  console.log('Course ID:', c._id);
  process.exit();
}

add();
