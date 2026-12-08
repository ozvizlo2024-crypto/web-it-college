const todos = [
  {
    id: "1",
    userId: 9,
    title: "Побудувати REST API на Express.js",
    description: "Підключити express.json() та налаштувати обробники GET, POST, PUT, DELETE",
    tag: "Навчання",
    deadline: "2026-12-11",
    createdAt: 1796220000,
    isDone: false
  },
  {
    id: "2",
    userId: 9,
    title: "Описати специфікацію OpenAPI 3.0",
    description: "Підключити swagger-jsdoc і swagger-ui-express за маршрутом /api-docs",
    tag: "Практика",
    deadline: "2026-12-17",
    createdAt: 1796220600,
    isDone: false
  }
];

module.exports = { todos };
