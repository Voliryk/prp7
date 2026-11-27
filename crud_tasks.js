// ПЗ 7. Завдання для самостійної роботи: Read, Update, Delete
// crud_tasks.js — працює з базою student_db (колекції students, groups, courses)
const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017/student_db";

// ================== Завдання 1: Читання даних (Read) ==================

// 1.1. Витяг усіх документів з колекції students
async function findAllStudents(db, title = "Завдання 1.1. Усі студенти") {
    const students = await db.collection("students").find({}).toArray();
    console.log(`\n📋 ${title} (${students.length}):`);
    console.table(students.map(s => ({
        _id: s._id.toString(),
        name: s.name,
        specialty: s.specialty,
        group: s.group,
        age: s.age ?? "-"
    })));
    return students;
}

// 1.2. Вибіркове читання: лише студенти зі specialty = "Frontend"
async function findFrontendStudents(db) {
    const frontend = await db
        .collection("students")
        .find({ specialty: "Frontend" })
        .toArray();
    console.log(`\n🔎 Завдання 1.2. Студенти спеціальності Frontend (${frontend.length}):`);
    frontend.forEach(s => console.log(`   • ${s.name} (${s.group})`));
    return frontend;
}

// ================== Завдання 2: Оновлення даних (Update) ==================

// 2.1. Оновлення одного документа: куратор групи WEB-21 -> "Dr. Black"
async function updateSingleGroup(db) {
    const result = await db.collection("groups").updateOne(
        { name: "WEB-21" },
        { $set: { curator: "Dr. Black" } }
    );
    console.log(`\n✏️  Завдання 2.1. updateOne: знайдено ${result.matchedCount}, змінено документів (modifiedCount): ${result.modifiedCount}`);
    const group = await db.collection("groups").findOne({ name: "WEB-21" });
    console.log(`   Група ${group.name}: куратор тепер — ${group.curator}`);
    return result;
}

// 2.2. Пакетне оновлення: age = 20 для всіх студентів
async function updateStudentsAge(db) {
    const result = await db.collection("students").updateMany(
        {},
        { $set: { age: 20 } }
    );
    console.log(`\n✏️  Завдання 2.2. updateMany: знайдено ${result.matchedCount}, змінено документів (modifiedCount): ${result.modifiedCount}`);
    return result;
}

// ================== Завдання 3: Видалення даних (Delete) ==================

// 3.1. Видалення одного документа: студент з ім'ям "Ірина"
async function deleteOneStudent(db) {
    const result = await db.collection("students").deleteOne({ name: "Ірина" });
    console.log(`\n🗑️  Завдання 3.1. deleteOne: видалено документів (deletedCount): ${result.deletedCount}`);
    return result;
}

// Допоміжна функція: створює колекцію courses, щоб її можна було видалити
async function seedCourses(db) {
    const count = await db.collection("courses").countDocuments();
    if (count === 0) {
        await db.collection("courses").insertMany([
            { title: "Node.js", hours: 60 },
            { title: "MongoDB", hours: 30 }
        ]);
    }
}

// 3.2. Видалення колекції courses
async function dropCoursesCollection(db) {
    const before = (await db.listCollections({}, { nameOnly: true }).toArray()).map(c => c.name);
    console.log(`\n🗑️  Завдання 3.2. Колекції до видалення: ${before.join(", ")}`);
    try {
        const dropped = await db.collection("courses").drop();
        console.log(`   drop() повернув: ${dropped} — колекцію 'courses' видалено.`);
    } catch (e) {
        // 26 — NamespaceNotFound (колекції не існує)
        if (e.code === 26) console.log("   Колекції 'courses' не існує — видаляти нічого.");
        else throw e;
    }
    const after = (await db.listCollections({}, { nameOnly: true }).toArray()).map(c => c.name);
    console.log(`   Колекції після видалення: ${after.join(", ")}`);
}

async function main() {
    const client = new MongoClient(uri);
    try {
        await client.connect();
        const db = client.db("student_db");
        console.log(`✅ Підключено до бази '${db.databaseName}'.`);

        await findAllStudents(db);
        await findFrontendStudents(db);

        await updateSingleGroup(db);
        await updateStudentsAge(db);

        await deleteOneStudent(db);
        await seedCourses(db);
        await dropCoursesCollection(db);

        // Підсумковий стан колекції students
        await findAllStudents(db, "Підсумковий стан колекції students");
    } catch (error) {
        console.error("❌ Помилка:", error.message);
    } finally {
        await client.close();
        console.log("\n--- З'єднання закрито. Роботу завершено. ---");
    }
}

main();
