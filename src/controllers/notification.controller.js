const {
  createNotification,
  findAll,
  findByUserId,
  deleteOne,
  deleteAll,
} = require("../services/notification.service");

const createNotificationController = async (req, res) => {
  try {
    const { title, type, userId, message } = req.body;

    const notification = await createNotification({
      title,
      type,
      userId,
      message,
    });

    res.status(200).json({
      success: true,
      data: notification,
    });
  } catch (e) {
    res.status(500).json({
      success: false,
      message: e.message,
    });
  }
};

const findAllNotification = async (req, res) => {
  try {
    const notifications = await findAll();
    res.status(200).json({
      success: true,
      data: notifications,
    });
  } catch (e) {
    res.status(500).json({
      success: false,
      message: e.message,
    });
  }
};
const findByUserIdController = async (req, res) => {
  try {
    const { userId } = req.params;
    const notifications = await findByUserId(userId);
    res.status(200).json({
      success: true,
      data: notifications,
    });
  } catch (e) {
    res.status(500).json({
      success: false,
      message: e.message,
    });
  }
};

const deleteNotificationController = async (req, res) => {
  try {
    const { id } = req.params;
    const notifications = await deleteOne(id);
    res.status(200).json({
      success: true,
      data: notifications,
    });
  } catch (e) {
    res.status(500).json({
      success: false,
      message: e.message,
    });
  }
};
const deleteAllController = async (_, res) => {
  try {
    const notifications = await deleteAll();
    res.status(200).json({
      success: true,
      data: notifications,
    });
  } catch (e) {
    res.status(500).json({
      success: false,
      message: e.message,
    });
  }
};

module.exports = {
  createNotificationController,
  findAllNotification,
  findByUserIdController,
  deleteNotificationController,
  deleteAllController,
};
