# ПЗ 7. Налаштування та базові операції MongoDB

Практична робота з дисципліни «Прикладне програмування» (КН 3/2).
Підключення до MongoDB через офіційний драйвер `mongodb` для Node.js, створення
бази даних, колекцій, вставка даних та базові CRUD-операції.

## Склад проєкту

| Файл | Призначення |
|------|-------------|
| `mongo_setup.js` | Підключення, створення колекцій `groups`/`students`, вставка (`insertOne`, `insertMany`) |
| `crud_tasks.js` | Самостійна робота: Read (`find`), Update (`updateOne`, `updateMany`), Delete (`deleteOne`, `drop`) |

## Запуск

```bash
# 1. Переконайтеся, що mongod працює на порту 27017
npm install
node mongo_setup.js   # створення БД та вставка даних
node crud_tasks.js    # читання / оновлення / видалення
```

## Використані методи драйвера

`connect`, `db`, `createCollection`, `insertOne`, `insertMany`, `find().toArray()`,
`updateOne` / `updateMany` (`$set`), `deleteOne`, `collection.drop()`, `close`.
