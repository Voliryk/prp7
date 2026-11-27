// ПЗ 7. Налаштування та базові операції MongoDB
// mongo_setup.js — підключення, створення БД, колекцій та вставка даних
const { MongoClient } = require("mongodb");

// URI підключення до локального сервера та цільової бази даних
const uri = "mongodb://localhost:27017/student_db";

async function runMongoDBSetup() {
    // Створення клієнта MongoDB
    const client = new MongoClient(uri);

    try {
        // 1. Асинхронне підключення до сервера
        await client.connect();
        console.log("✅ 1. Успішне підключення до MongoDB Server.");

        // 2. Вибір або створення бази даних (створиться при першій операції)
        const db = client.db("student_db");
        console.log(`✅ 2. База даних '${db.databaseName}' обрана.`);

        // 3. Перехід до Етапу 3
        await createAndInsertData(db);
    } catch (error) {
        console.error("❌ Виникла помилка підключення/операції:", error.message);
    } finally {
        // 4. Закриття з'єднання
        await client.close();
        console.log("--- З'єднання закрито. Роботу завершено. ---");
    }
}

// Етап 3.1. Створення колекції
async function createAndInsertData(db) {
    console.log("... Перехід до створення колекцій та вставки даних.");

    // 1. Створення колекції 'groups'
    const collectionName = "groups";

    // Використовуємо try/catch, оскільки колекція може вже існувати
    try {
        await db.createCollection(collectionName);
        console.log(`✅ 3. Колекція '${collectionName}' успішно створена.`);
    } catch (e) {
        // Помилка 48 (Collection already exists) — це нормально, ігноруємо
        if (e.code === 48) {
            console.log(`✅ 3. Колекція '${collectionName}' вже існує.`);
        } else {
            throw e;
        }
    }

    // 2. Вставка даних (перехід до наступного підпункту)
    await insertInitialData(db);
}

// Етап 3.2. Вставка одного документа (insertOne)
async function insertInitialData(db) {
    const groupsCollection = db.collection("groups");

    const document = {
        name: "WEB-21",
        curator: "Mr. Smith",
        students_count: 28
    };

    // Вставка одного документа
    const result = await groupsCollection.insertOne(document);
    console.log(`✅ 4. Документ вставлено. ID: ${result.insertedId}`);

    // Перехід до наступного підпункту
    await insertMultipleData(db);
}

// Етап 3.3. Вставка багатьох документів (insertMany)
async function insertMultipleData(db) {
    const studentsCollection = db.collection("students");

    // Масив документів
    const documents = [
        { name: "Олена", specialty: "Frontend", group: "WEB-21" },
        { name: "Микола", specialty: "Backend", group: "WEB-21" },
        { name: "Ірина", specialty: "QA", group: "QA-22" }
    ];

    // Вставка масиву документів
    const result = await studentsCollection.insertMany(documents);
    console.log(`✅ 5. Вставлено ${result.insertedCount} нових студентів.`);
}

// Запуск основної функції
runMongoDBSetup();
