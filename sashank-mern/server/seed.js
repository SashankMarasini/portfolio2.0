require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');
const G = 'https://github.com/SashankMarasini';   // TODO: replace with each repo URL
const projects = [
 { title:'Corexa – Online Gaming Store', description:'A Java web application built with JSP, Servlets and Maven on a MySQL database. It has a responsive storefront, secure database integration and tools for managing the business.', tools:['Java','JSP','Servlets','Maven','MySQL','HTML','CSS','JavaScript'], art:'corexa', github:G },
 { title:'CharBird – Online Meal Ordering', description:'A full-stack MERN app where customers browse a menu, build an order and place it online, with a back end that stores and tracks every order.', tools:['MongoDB','Express','React','Node.js'], art:'charbird', github:G },
 { title:'Smart Parking System', description:'An IoT concept that detects whether each parking slot is free and shows live availability, so drivers spend less time circling.', tools:['IoT','Sensors','Microcontroller'], art:'iot', github:G },
 { title:'Intemporelle – Watch Showcase', description:'A watch showcase website with a clean layout, product sections and light interactivity for smooth browsing.', tools:['HTML','CSS','JavaScript'], img:'assets/intemporelle.png', github:G },
 { title:'We Care – Beauty Billing System', description:'A Python billing tool for a cosmetics store that records items, calculates totals and generates invoices.', tools:['Python'], img:'assets/wecare.png', dark:true, github:G },
 { title:'Gym Management System', description:'A Java system for managing member records, tracking fees, running basic reports and maintaining gym plans and policies.', tools:['Java'], img:'assets/gym.png', github:G }
].map((p, i) => ({ ...p, order: i }));
(async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sashank_portfolio');
  await Project.deleteMany({}); await Project.insertMany(projects);
  console.log('Seeded ' + projects.length + ' projects'); process.exit(0);
})();
