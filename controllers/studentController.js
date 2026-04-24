let students = require('../models/studentModel');

// Email Regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

exports.getAllStudents = (req, res) => {
    let { name, class: className, sort, page = 1, limit = 2 } = req.query;
    
    // Lọc sinh viên chưa bị xóa
    let result = students.filter(s => !s.isDeleted);

    // Filter
    if (name) result = result.filter(s => s.name.toLowerCase().includes(name.toLowerCase()));
    if (className) result = result.filter(s => s.class === className);

    // Sort
    if (sort === 'age_desc') {
        result.sort((a, b) => b.age - a.age);
    } else if (sort === 'age_asc') {
        result.sort((a, b) => a.age - b.age);
    }

    // Pagination
    page = parseInt(page);
    limit = parseInt(limit);
    const total = result.length;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const data = result.slice(startIndex, endIndex);

    res.json({ page, limit, total, data });
};

exports.getStudentById = (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id) && !s.isDeleted);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
};

exports.createStudent = (req, res) => {
    const { name, email, age, class: className } = req.body;

    // Validation
    if (!name || name.length < 2) return res.status(400).json({ message: "Name must be at least 2 characters" });
    if (!email || !emailRegex.test(email)) return res.status(400).json({ message: "Invalid email format" });
    if (students.some(s => s.email === email && !s.isDeleted)) return res.status(400).json({ message: "Email already exists" });
    if (!age || age < 16 || age > 60) return res.status(400).json({ message: "Age must be between 16 and 60" });

    const newStudent = {
        id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name, email, age, class: className, isDeleted: false
    };
    students.push(newStudent);
    res.status(201).json(newStudent);
};

exports.updateStudent = (req, res) => {
    const { name, email, age, class: className } = req.body;
    const student = students.find(s => s.id === parseInt(req.params.id) && !s.isDeleted);
    if (!student) return res.status(404).json({ message: "Student not found" });

    if (name && name.length >= 2) student.name = name;
    if (email && emailRegex.test(email) && !students.some(s => s.email === email && s.id !== student.id)) {
        student.email = email;
    }
    if (age && age >= 16 && age <= 60) student.age = age;
    if (className) student.class = className;

    res.json(student);
};

exports.deleteStudent = (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id) && !s.isDeleted);
    if (!student) return res.status(404).json({ message: "Student not found" });

    student.isDeleted = true; // Soft delete
    res.json({ message: "Student deleted successfully" });
};

// --- PHẦN 5: THỐNG KÊ ---
exports.getStatsOverview = (req, res) => {
    const total = students.length;
    const deleted = students.filter(s => s.isDeleted).length;
    const active = total - deleted;
    
    const activeStudents = students.filter(s => !s.isDeleted);
    const averageAge = activeStudents.length > 0 
        ? (activeStudents.reduce((sum, s) => sum + s.age, 0) / activeStudents.length).toFixed(1) 
        : 0;

    res.json({ total, active, deleted, averageAge: parseFloat(averageAge) });
};

exports.getStatsByClass = (req, res) => {
    const activeStudents = students.filter(s => !s.isDeleted);
    const classCount = {};

    activeStudents.forEach(s => {
        classCount[s.class] = (classCount[s.class] || 0) + 1;
    });

    const result = Object.keys(classCount).map(className => ({
        class: className,
        count: classCount[className]
    }));

    res.json(result);
};