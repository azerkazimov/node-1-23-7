const EventEmitter = require("events");

const emitter = new EventEmitter();

// console.log(emitter);

// emitter.on("greeting", (name) => {
//   console.log(`Hello my dear friend, ${name}`);
// });
// emitter.once('greeting', (name)=>{
//   console.log(`Listen one time you, ${name}`);

// })
// emitter.on("greeting", (name) => {
//   console.log(`How are you my friend, ${name}`);
// });



// emitter.emit("greeting", "Firdowsi");
// emitter.emit("greeting", "Fedya");

// emitter.on('data', (data) => {
//   console.log('Получены данные:', data);
// });

// emitter.emit('data', { id: 1, name: 'Test', email: 'test@mail.com' });


// class Logger extends EventEmitter {
//   log(message) {
//     console.log(message);
//     this.emit('logged', { message, timestamp: Date.now() });
//   }
// }

// const logger = new Logger();

// logger.on('logged', (data) => {
//   console.log(`Залогировано в ${new Date(data.timestamp)}: ${data.message}`);
// });

// logger.log('Приложение запущено');

class NotificationService extends EventEmitter {
  sendNotification(user, message) {
    console.log(`Отправка уведомления для ${user}`);
    this.emit('notificationSent', { user, message, time: Date.now() });
  }
}

const notifications = new NotificationService();

// Подписчики
notifications.on('notificationSent', (data) => {
  console.log(`[Email] Отправлено ${data.user}: ${data.message}`);
});

notifications.on('notificationSent', (data) => {
  console.log(`[SMS] Отправлено ${data.user}: ${data.message}`);
});

notifications.sendNotification('Иван', 'У вас новое сообщение');
notifications.sendNotification('Федя', 'У вас новое сообщение');
notifications.sendNotification('Игорь', 'У вас новое сообщение');
