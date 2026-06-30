import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

dotenv.config();

const server = express();
const port = 5000;

server.use(express.json());
server.use(cors());

const JWT_SECRET = process.env.JWT_SECRET;
const mongo_uri = process.env.MONGO_URI;

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt: { type: Date, default: Date.now },
  lastLogin: { type: Date },
  // Gamification
  points: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  badges: [{ type: String }],
  streak: { type: Number, default: 0 },
  lastActiveDate: { type: Date },
  // Profile customization
  avatar: { type: String },
  theme: { type: String, default: 'light' },
  bio: { type: String },
  // Study preferences
  studyGoals: { type: Number, default: 60 }, // minutes per day
  preferredStudyTime: { type: String }, // 'morning', 'afternoon', 'evening'
});

const User = mongoose.model('User', userSchema);

console.log('Attempting to connect to MongoDB...');
console.log('Connection string:', mongo_uri);

mongoose.connect(mongo_uri, {
    serverSelectionTimeoutMS: 30000,
    socketTimeoutMS: 45000,
    connectTimeoutMS: 30000,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.log('Failed to connect to MongoDB', err));

const examSchema = new mongoose.Schema({
    subject: { type: String, required: true },
    date: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    session: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['scheduled', 'completed', 'cancelled'], default: 'scheduled' },
    // Study notes
    notes: [{
        content: { type: String },
        createdAt: { type: Date, default: Date.now },
        tags: [{ type: String }]
    }],
    // Priority
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    // Reminders
    reminders: [{
        date: { type: Date },
        sent: { type: Boolean, default: false }
    }],
    // Study time tracking
    studyTimeSpent: { type: Number, default: 0 }, // in minutes
    lastStudied: { type: Date },
}, { timestamps: true });

const Exam = mongoose.model("Exam", examSchema);

const activityLogSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    action: { type: String, required: true },
    details: { type: Object },
    timestamp: { type: Date, default: Date.now },
});

const studySessionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    examId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam' },
    subject: { type: String },
    duration: { type: Number, required: true }, // in minutes
    startTime: { type: Date, required: true },
    endTime: { type: Date },
    completed: { type: Boolean, default: false },
    notes: { type: String },
    focusScore: { type: Number }, // 1-10
}, { timestamps: true });

const StudySession = mongoose.model('StudySession', studySessionSchema);

const reminderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    examId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam' },
    reminderDate: { type: Date, required: true },
    message: { type: String },
    sent: { type: Boolean, default: false },
}, { timestamps: true });

const Reminder = mongoose.model('Reminder', reminderSchema);

const ActivityLog = mongoose.model('ActivityLog', activityLogSchema);

const authenticate = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ error: "No token provided, authorization denied" });
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ error: "Token is not valid" });
        }

        req.user = decoded;
        next();
    });
};

const requireAdmin = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.userId);
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ error: "Admin access required" });
        }
        req.userRole = user.role;
        next();
    } catch (error) {
        res.status(500).json({ error: "Failed to verify admin status" });
    }
};

const logActivity = async (userId, action, details) => {
    try {
        await ActivityLog.create({ userId, action, details });
    } catch (error) {
        console.error("Failed to log activity:", error);
    }
};

const awardPoints = async (userId, points, reason) => {
    try {
        const user = await User.findById(userId);
        if (user) {
            user.points += points;
            
            // Level up every 100 points
            const newLevel = Math.floor(user.points / 100) + 1;
            if (newLevel > user.level) {
                user.level = newLevel;
                await logActivity(userId, 'LEVEL_UP', { newLevel, points });
            }
            
            // Award badges based on achievements
            if (user.points >= 100 && !user.badges.includes('first_century')) {
                user.badges.push('first_century');
                await logActivity(userId, 'BADGE_EARNED', { badge: 'first_century' });
            }
            if (user.points >= 500 && !user.badges.includes('half_millennium')) {
                user.badges.push('half_millennium');
                await logActivity(userId, 'BADGE_EARNED', { badge: 'half_millennium' });
            }
            if (user.streak >= 7 && !user.badges.includes('week_warrior')) {
                user.badges.push('week_warrior');
                await logActivity(userId, 'BADGE_EARNED', { badge: 'week_warrior' });
            }
            
            await user.save();
            await logActivity(userId, 'POINTS_EARNED', { points, reason, totalPoints: user.points });
        }
    } catch (error) {
        console.error("Failed to award points:", error);
    }
};

const updateStreak = async (userId) => {
    try {
        const user = await User.findById(userId);
        if (!user) return;
        
        const today = new Date().toDateString();
        const lastActive = user.lastActiveDate ? new Date(user.lastActiveDate).toDateString() : null;
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        
        if (lastActive === today) {
            // Already active today, no change
            return;
        } else if (lastActive === yesterday) {
            // Consecutive day, increment streak
            user.streak += 1;
        } else {
            // Streak broken or first time
            user.streak = 1;
        }
        
        user.lastActiveDate = new Date();
        await user.save();
        await logActivity(userId, 'STREAK_UPDATED', { streak: user.streak });
    } catch (error) {
        console.error("Failed to update streak:", error);
    }
};

const detectConflicts = async (newExam) => {
    try {
        const conflicts = await Exam.find({
            date: newExam.date,
            status: 'scheduled',
            $or: [
                { 
                    $and: [
                        { startTime: { $lte: newExam.startTime } },
                        { endTime: { $gt: newExam.startTime } }
                    ]
                },
                {
                    $and: [
                        { startTime: { $lt: newExam.endTime } },
                        { endTime: { $gte: newExam.endTime } }
                    ]
                },
                {
                    $and: [
                        { startTime: { $gte: newExam.startTime } },
                        { endTime: { $lte: newExam.endTime } }
                    ]
                }
            ]
        });
        return conflicts;
    } catch (error) {
        console.error("Failed to detect conflicts:", error);
        return [];
    }
};

server.post("/signup", async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ error: "Email, password and username are required" });
        }

        console.log("Received SignUp Request:", email);

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Make first user admin
        const userCount = await User.countDocuments();
        const role = userCount === 0 ? 'admin' : 'user';
        
        const newUser = new User({ username, email, password: hashedPassword, role });

        await newUser.save();
        await logActivity(newUser._id, 'USER_REGISTERED', { email, role });
        console.log("User Registered:", newUser);
        res.status(201).json({ message: "User registered successfully", role });
    } catch (error) {
        console.error("Signup Error:", error);
        res.status(500).json({ error: "Failed to register user" });
    }
});

server.post("/signin", async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("SignIn Request:", email);

        const user = await User.findOne({ email });
        if (!user) {
            console.log("User not found:", email);
            return res.status(400).json({ error: "Invalid email" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log("Incorrect Password:", email);
            return res.status(400).json({ error: "Invalid password" });
        }

        user.lastLogin = new Date();
        await user.save();
        
        // Update streak and award points for daily login
        await updateStreak(user._id);
        await awardPoints(user._id, 5, 'daily_login');
        
        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "100h" });
        await logActivity(user._id, 'USER_LOGIN', { email });
        console.log("SignIn Successful for:", email);
        res.json({ 
            message: "Sign in successful", 
            token, 
            user: { 
                id: user._id, 
                username: user.username, 
                email: user.email, 
                role: user.role,
                points: user.points,
                level: user.level,
                badges: user.badges,
                streak: user.streak,
                avatar: user.avatar,
                theme: user.theme,
                bio: user.bio,
                studyGoals: user.studyGoals,
                preferredStudyTime: user.preferredStudyTime
            } 
        });
    } catch (error) {
        console.error("Signin Error:", error);
        res.status(500).json({ error: "Failed to sign in" });
    }
});

server.get("/exams", authenticate, async (req, res) => {
    try {
        const exams = await Exam.find({});
        res.json(exams);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch exams" });
    }
});

server.post("/exams", authenticate, async (req, res) => {
    try {
        const { subject, date, startTime, endTime, session, priority } = req.body;
        if (!subject || !date || !startTime || !endTime || !session) {
            return res.status(400).json({ error: "All fields are required" });
        }

        // Detect conflicts
        const conflicts = await detectConflicts({ date, startTime, endTime });
        if (conflicts.length > 0) {
            return res.status(409).json({ 
                error: "Schedule conflict detected", 
                conflicts: conflicts.map(c => ({ subject: c.subject, startTime: c.startTime, endTime: c.endTime }))
            });
        }

        const newExam = new Exam({ subject, date, startTime, endTime, session, createdBy: req.user.userId, priority });
        await newExam.save();
        await logActivity(req.user.userId, 'EXAM_CREATED', { examId: newExam._id, subject });
        await awardPoints(req.user.userId, 10, 'exam_created');
        res.status(201).json(newExam);
    } catch (error) {
        res.status(500).json({ error: "Failed to add exam" });
    }
});

server.put("/exams/:id", authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        const { subject, date, startTime, endTime, session, status } = req.body;

        if (!subject || !date || !startTime || !endTime || !session) {
            return res.status(400).json({ error: "All fields are required" });
        }

        const updatedExam = await Exam.findByIdAndUpdate(id, { subject, date, startTime, endTime, session, status }, { new: true });
        if (!updatedExam) {
            return res.status(404).json({ error: "Exam not found" });
        }

        await logActivity(req.user.userId, 'EXAM_UPDATED', { examId: id, subject });
        res.json(updatedExam);
    } catch (error) {
        console.error("Update exam error:", error);
        res.status(500).json({ error: "Failed to update exam" });
    }
});

server.delete("/exams/:id", authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        const deletedExam = await Exam.findByIdAndDelete(id);

        if (!deletedExam) {
            return res.status(404).json({ error: "Exam not found" });
        }

        await logActivity(req.user.userId, 'EXAM_DELETED', { examId: id, subject: deletedExam.subject });
        res.json({ message: "Exam deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete exam" });
    }
});

// Admin Endpoints
server.get("/admin/users", authenticate, requireAdmin, async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch users" });
    }
});

server.put("/admin/users/:id/role", authenticate, requireAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;
        
        if (!['user', 'admin'].includes(role)) {
            return res.status(400).json({ error: "Invalid role" });
        }

        const updatedUser = await User.findByIdAndUpdate(id, { role }, { new: true }).select('-password');
        if (!updatedUser) {
            return res.status(404).json({ error: "User not found" });
        }

        await logActivity(req.user.userId, 'USER_ROLE_UPDATED', { targetUserId: id, newRole: role });
        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: "Failed to update user role" });
    }
});

server.delete("/admin/users/:id", authenticate, requireAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({ error: "User not found" });
        }

        await logActivity(req.user.userId, 'USER_DELETED', { targetUserId: id, email: deletedUser.email });
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete user" });
    }
});

server.get("/admin/analytics", authenticate, requireAdmin, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalExams = await Exam.countDocuments();
        const scheduledExams = await Exam.countDocuments({ status: 'scheduled' });
        const completedExams = await Exam.countDocuments({ status: 'completed' });
        const cancelledExams = await Exam.countDocuments({ status: 'cancelled' });
        
        const examsBySession = await Exam.aggregate([
            { $group: { _id: '$session', count: { $sum: 1 } } }
        ]);

        const recentActivity = await ActivityLog.find()
            .populate('userId', 'username email')
            .sort({ timestamp: -1 })
            .limit(20);

        res.json({
            totalUsers,
            totalExams,
            scheduledExams,
            completedExams,
            cancelledExams,
            examsBySession,
            recentActivity
        });
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch analytics" });
    }
});

server.get("/admin/activity-logs", authenticate, requireAdmin, async (req, res) => {
    try {
        const { limit = 50, userId } = req.query;
        const query = userId ? { userId } : {};
        
        const logs = await ActivityLog.find(query)
            .populate('userId', 'username email')
            .sort({ timestamp: -1 })
            .limit(parseInt(limit));

        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch activity logs" });
    }
});

server.post("/admin/exams/bulk", authenticate, requireAdmin, async (req, res) => {
    try {
        const { exams } = req.body;
        if (!Array.isArray(exams) || exams.length === 0) {
            return res.status(400).json({ error: "Exams array is required" });
        }

        const createdExams = await Exam.insertMany(
            exams.map(exam => ({ ...exam, createdBy: req.user.userId }))
        );

        await logActivity(req.user.userId, 'BULK_EXAM_CREATED', { count: createdExams.length });
        res.status(201).json({ message: `${createdExams.length} exams created successfully`, exams: createdExams });
    } catch (error) {
        res.status(500).json({ error: "Failed to create bulk exams" });
    }
});

server.delete("/admin/exams/bulk", authenticate, requireAdmin, async (req, res) => {
    try {
        const { ids } = req.body;
        if (!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({ error: "IDs array is required" });
        }

        const result = await Exam.deleteMany({ _id: { $in: ids } });
        await logActivity(req.user.userId, 'BULK_EXAM_DELETED', { count: result.deletedCount });
        res.json({ message: `${result.deletedCount} exams deleted successfully` });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete bulk exams" });
    }
});

// Study Sessions Endpoints
server.post("/study-sessions", authenticate, async (req, res) => {
    try {
        const { examId, subject, duration, notes, focusScore } = req.body;
        const session = new StudySession({
            userId: req.user.userId,
            examId,
            subject,
            duration,
            startTime: new Date(),
            endTime: new Date(Date.now() + duration * 60000),
            notes,
            focusScore,
            completed: true
        });
        await session.save();
        
        // Update exam study time
        if (examId) {
            await Exam.findByIdAndUpdate(examId, { 
                $inc: { studyTimeSpent: duration },
                lastStudied: new Date()
            });
        }
        
        await awardPoints(req.user.userId, Math.floor(duration / 5), 'study_session');
        await updateStreak(req.user.userId);
        
        res.status(201).json(session);
    } catch (error) {
        res.status(500).json({ error: "Failed to create study session" });
    }
});

server.get("/study-sessions", authenticate, async (req, res) => {
    try {
        const sessions = await StudySession.find({ userId: req.user.userId })
            .populate('examId', 'subject date')
            .sort({ createdAt: -1 })
            .limit(50);
        res.json(sessions);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch study sessions" });
    }
});

server.get("/study-sessions/stats", authenticate, async (req, res) => {
    try {
        const stats = await StudySession.aggregate([
            { $match: { userId: req.user.userId } },
            {
                $group: {
                    _id: null,
                    totalSessions: { $sum: 1 },
                    totalMinutes: { $sum: "$duration" },
                    avgFocusScore: { $avg: "$focusScore" },
                    totalSubjects: { $addToSet: "$subject" }
                }
            }
        ]);
        
        const weeklyStats = await StudySession.aggregate([
            { 
                $match: { 
                    userId: req.user.userId,
                    createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
                }
            },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    minutes: { $sum: "$duration" }
                }
            },
            { $sort: { _id: 1 } }
        ]);
        
        res.json({ 
            overall: stats[0] || { totalSessions: 0, totalMinutes: 0, avgFocusScore: 0, totalSubjects: [] },
            weekly: weeklyStats
        });
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch study stats" });
    }
});

// Exam Notes Endpoints
server.post("/exams/:id/notes", authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        const { content, tags } = req.body;
        
        const exam = await Exam.findById(id);
        if (!exam) {
            return res.status(404).json({ error: "Exam not found" });
        }
        
        exam.notes.push({ content, tags });
        await exam.save();
        await awardPoints(req.user.userId, 2, 'note_added');
        
        res.json(exam);
    } catch (error) {
        res.status(500).json({ error: "Failed to add note" });
    }
});

server.delete("/exams/:id/notes/:noteId", authenticate, async (req, res) => {
    try {
        const { id, noteId } = req.params;
        
        const exam = await Exam.findById(id);
        if (!exam) {
            return res.status(404).json({ error: "Exam not found" });
        }
        
        exam.notes.id(noteId).remove();
        await exam.save();
        
        res.json(exam);
    } catch (error) {
        res.status(500).json({ error: "Failed to delete note" });
    }
});

// Reminders Endpoints
server.post("/reminders", authenticate, async (req, res) => {
    try {
        const { examId, reminderDate, message } = req.body;
        const reminder = new Reminder({
            userId: req.user.userId,
            examId,
            reminderDate,
            message: message || `Reminder for exam`
        });
        await reminder.save();
        res.status(201).json(reminder);
    } catch (error) {
        res.status(500).json({ error: "Failed to create reminder" });
    }
});

server.get("/reminders", authenticate, async (req, res) => {
    try {
        const reminders = await Reminder.find({ userId: req.user.userId })
            .populate('examId', 'subject date')
            .sort({ reminderDate: 1 });
        res.json(reminders);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch reminders" });
    }
});

server.delete("/reminders/:id", authenticate, async (req, res) => {
    try {
        await Reminder.findByIdAndDelete(req.params.id);
        res.json({ message: "Reminder deleted" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete reminder" });
    }
});

// User Profile Endpoints
server.get("/user/profile", authenticate, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch profile" });
    }
});

server.put("/user/profile", authenticate, async (req, res) => {
    try {
        const { avatar, theme, bio, studyGoals, preferredStudyTime } = req.body;
        const updatedUser = await User.findByIdAndUpdate(
            req.user.userId,
            { avatar, theme, bio, studyGoals, preferredStudyTime },
            { new: true }
        ).select('-password');
        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: "Failed to update profile" });
    }
});

// Leaderboard Endpoints
server.get("/leaderboard", authenticate, async (req, res) => {
    try {
        const leaderboard = await User.find({})
            .select('username points level badges streak avatar')
            .sort({ points: -1 })
            .limit(20);
        res.json(leaderboard);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch leaderboard" });
    }
});

// Performance Insights
server.get("/user/insights", authenticate, async (req, res) => {
    try {
        const userId = req.user.userId;
        
        const examStats = await Exam.aggregate([
            { $match: { createdBy: userId } },
            {
                $group: {
                    _id: null,
                    totalExams: { $sum: 1 },
                    completedExams: { $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] } },
                    totalStudyTime: { $sum: "$studyTimeSpent" }
                }
            }
        ]);
        
        const studyTrend = await StudySession.aggregate([
            { $match: { userId } },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    totalMinutes: { $sum: "$duration" },
                    avgFocus: { $avg: "$focusScore" }
                }
            },
            { $sort: { _id: 1 } },
            { $limit: 30 }
        ]);
        
        const subjectBreakdown = await StudySession.aggregate([
            { $match: { userId } },
            {
                $group: {
                    _id: "$subject",
                    totalMinutes: { $sum: "$duration" },
                    sessionCount: { $sum: 1 }
                }
            },
            { $sort: { totalMinutes: -1 } }
        ]);
        
        res.json({
            examStats: examStats[0] || { totalExams: 0, completedExams: 0, totalStudyTime: 0 },
            studyTrend,
            subjectBreakdown
        });
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch insights" });
    }
});

server.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
