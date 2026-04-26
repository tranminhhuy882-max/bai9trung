let students = require("../data/students");

let idCounter = 1;

// validate
const validate = (data) => {
    if (!data.name || data.name.length < 2) return "Name >= 2 chars";

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(data.email)) return "Invalid email";

    if (students.find(s => s.email === data.email && !s.isDeleted))
        return "Email exists";

    if (data.age < 16 || data.age > 60) return "Age 16-60";

    return null;
};

// GET ALL
exports.getAll = (req, res) => {
    let { name, class: cls, sort, page = 1, limit = 10 } = req.query;

    let result = students.filter(s => !s.isDeleted);

    if (name) result = result.filter(s => s.name.includes(name));
    if (cls) result = result.filter(s => s.class === cls);

    if (sort === "age_desc") result.sort((a, b) => b.age - a.age);
    if (sort === "age_asc") result.sort((a, b) => a.age - b.age);

    const total = result.length;

    page = parseInt(page);
    limit = parseInt(limit);

    const start = (page - 1) * limit;
    const data = result.slice(start, start + limit);

    res.json({ page, limit, total, data });
};

// GET ONE
exports.getById = (req, res) => {
    const student = students.find(s => s.id == req.params.id && !s.isDeleted);
    if (!student) return res.status(404).json({ message: "Not found" });
    res.json(student);
};

// CREATE
exports.create = (req, res) => {
    const error = validate(req.body);
    if (error) return res.status(400).json({ error });

    const student = {
        id: idCounter++,
        ...req.body,
        isDeleted: false
    };

    students.push(student);
    res.json(student);
};

// UPDATE
exports.update = (req, res) => {
    const student = students.find(s => s.id == req.params.id && !s.isDeleted);
    if (!student) return res.status(404).json({ message: "Not found" });

    Object.assign(student, req.body);
    res.json(student);
};

// DELETE (soft)
exports.remove = (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (!student) return res.status(404).json({ message: "Not found" });

    student.isDeleted = true;
     console.log(students);
    res.json({ message: "Deleted" });
};

// STATS
exports.stats = (req, res) => {
    const total = students.length;
    const deleted = students.filter(s => s.isDeleted).length;
    const active = total - deleted;

    const activeStudents = students.filter(s => !s.isDeleted);
    const avgAge =
        activeStudents.reduce((sum, s) => sum + s.age, 0) /
        (activeStudents.length || 1);

    res.json({
        total,
        active,
        deleted,
        averageAge: Number(avgAge.toFixed(2))
    });
};

// STATS CLASS
exports.statsByClass = (req, res) => {
    const result = {};

    students.filter(s => !s.isDeleted).forEach(s => {
        result[s.class] = (result[s.class] || 0) + 1;
    });

    const output = Object.keys(result).map(k => ({
        class: k,
        count: result[k]
    }));

    res.json(output);
};
console.log(students);