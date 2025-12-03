import { useContext, useRef } from "react";
import classes from "./newsletter-registration.module.css";
import { NotificationContext } from "../../store/notification-content";

function NewsletterRegistration() {
  const emailRef = useRef();
  const notificationContext = useContext(NotificationContext);
  async function registrationHandler(event) {
    event.preventDefault();
    const notifcation = {
      title: "Sending",
      message: "Loading....",
      status: "pending",
    };
    notificationContext.showNotification(notifcation);
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailRef.current.value }),
      });
      const result = await response.json();
      const notifcation = {
        title: "Regsiterd",
        message: "Will get Email....",
        status: "success",
      };
      notificationContext.showNotification(notifcation);
      console.log("the result in sub", result);
    } catch (error) {
      const notifcation = {
        title: "Failed",
        message: "Retry After SOmetimesS",
        status: "error",
      };
      notificationContext.showNotification(notifcation);
    } finally {
      setTimeout(() => {
        notificationContext.hideNotification();
      }, 1000);
    }
  }

  return (
    <section className={classes.newsletter}>
      <h2>Sign up to stay updated!</h2>
      <form onSubmit={registrationHandler}>
        <div className={classes.control}>
          <input
            ref={emailRef}
            type="email"
            id="email"
            placeholder="Your email"
            aria-label="Your email"
          />
          <button>Register</button>
        </div>
      </form>
    </section>
  );
}

export default NewsletterRegistration;
