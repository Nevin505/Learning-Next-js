import { createContext, useState } from "react";

export const NotificationContext = createContext({
  notification: {
    title: null,
    status: null,
    message: null,
  },
  showNotification: function (data) {},
  hideNotification: function () {},
});

export const NotificationContextProvider = ({ children }) => {
  const [notification, setNotifcation] = useState(null);
  const hideNotificationHandler = function () {
    setNotifcation(null);
  };
  const showNotificationHanlder = function (data) {
    setNotifcation({
      title: data.title,
      status: data.status,
      message: data.status,
    });
  };
  const context = {
    notification,
    hideNotification: hideNotificationHandler,
    showNotification: showNotificationHanlder,
  };
  return (
    <NotificationContext.Provider value={context}>
      {children}
    </NotificationContext.Provider>
  );
};
