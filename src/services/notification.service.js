const Notification = require("../models/notification.model");

const createNotification = async ({ title, type, userId, message }) => {
  const notification = await Notification.create({
    title,
    type,
    userId,
    message,
  });
  return notification;
};

const findAll = async () => {
  const notifications = await Notification.find({});
  return notifications;
};

const findByUserId = async (userId) => {
  const notifications = await Notification.find({ userId });
  return notifications;
};

const deleteOne = async (id) => {
  const notifications = await Notification.findByIdAndDelete(id);
  return notifications;
};

const deleteAll = async () => {
  return await Notification.deleteMany({});
};

module.exports = {
  createNotification,
  findAll,
  findByUserId,
  deleteOne,
  deleteAll,
};
