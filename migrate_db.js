import fs from 'fs';

const dbPath = './db.json';
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Add likes field to blogs if missing
db.blogs = db.blogs.map(blog => ({
  ...blog,
  likes: blog.likes || 0
}));

// Initialize comments collection if missing
if (!db.comments) {
  db.comments = [];
}

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Database migrated successfully!');
