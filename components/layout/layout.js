import { Fragment, useContext } from "react";

import MainHeader from "./main-header";
import { NotificationContext } from "../../store/notification-content";
import Notification from "../notification/notification";

function Layout(props) {
  const notification = useContext(NotificationContext);
  const activeNotification = notification.notification;
  return (
    <Fragment>
      <MainHeader />
      <main>{props.children}</main>
      {activeNotification && (
        <Notification
          title={activeNotification.title}
          message={activeNotification.message}
          status={activeNotification.status}
        />
      )}
    </Fragment>
  );
}

export default Layout;
