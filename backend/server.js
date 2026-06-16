require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Connect Database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const bookRoutes = require('./routes/bookRoutes');
app.use('/api/books', bookRoutes);


const studentRoutes = require('./routes/studentRoutes');
app.use('/api/student', studentRoutes);

const codingRoutes = require('./routes/codingRoutes');
app.use('/api/coding', codingRoutes);

const erpRoutes = require('./routes/erpRoutes');
app.use('/api/erp', erpRoutes);

const communityRoutes = require('./routes/communityRoutes');
app.use('/api/community', communityRoutes);

const resumeRoutes = require('./routes/resumeRoutes');
app.use('/api/resume', resumeRoutes);

const serviceRoutes = require('./routes/serviceRoutes');
app.use('/api/services', serviceRoutes);

const doubtRoutes = require('./routes/doubtRoutes');
app.use('/api/doubt', doubtRoutes);

const careerRoutes = require('./routes/careerRoutes');
app.use('/api/career', careerRoutes);

const facultyRoutes = require('./routes/facultyRoutes');
app.use('/api/faculty', facultyRoutes);

const interviewRoutes = require('./routes/interviewRoutes');
app.use('/api/interview', interviewRoutes);

const notesRoutes = require('./routes/notesRoutes');
app.use('/api/notes', notesRoutes);

const parentRoutes = require('./routes/parentRoutes');
app.use('/api/parents', parentRoutes);

const govRoutes = require('./routes/govRoutes');
app.use('/api/gov', govRoutes);

const classRoutes = require('./routes/classRoutes');
app.use('/api/classes', classRoutes);

const searchRoutes = require('./routes/searchRoutes');
app.use('/api/search', searchRoutes);

const hodRoutes = require('./routes/hodRoutes');
app.use('/api/hod', hodRoutes);

const paymentRoutes = require('./routes/paymentRoutes');
app.use('/api/payment', paymentRoutes);

const auditRoutes = require('./routes/auditRoutes');
app.use('/api/audit', auditRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
