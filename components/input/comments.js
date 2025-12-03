import { useContext, useEffect, useState } from "react";

import CommentList from "./comment-list";
import NewComment from "./new-comment";
import classes from "./comments.module.css";
import { NotificationContext } from "../../store/notification-content";

function Comments(props) {
  const { eventId } = props;
  const notificationContext = useContext(NotificationContext);
  const [showComments, setShowComments] = useState(false);
  const [Loading, setLoading] = useState(false);
  const [comments, setComments] = useState([]);
  const getData = async () => {
    const response = await fetch(`/api/comment/${eventId}`);
    const result = await response.json();
    console.log("the result inside get", result);
    setComments(result?.data || []);
    setLoading(true);
  };
  useEffect(() => {
    if (showComments) {
      console.log("ghwreeer");
      setLoading(false);
      getData();
    }
  }, [showComments]);

  function toggleCommentsHandler() {
    setShowComments((prevStatus) => !prevStatus);
  }

  async function addCommentHandler(commentData) {
    // send data to API
    const notifcation = {
      title: "Adding",
      message: "Loading.......",
      status: "pending",
    };
    notificationContext.showNotification(notifcation);
    const response = await fetch(`/api/comment/${eventId}`, {
      method: "POST",
      body: JSON.stringify({
        commentData,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const result = await response.json();
    notificationContext.showNotification({
      title: "Added",
      message: "Added SUcessfully.......",
      status: "pending",
    });
    setTimeout(() => {
       notificationContext.hideNotification()
    },2000)
    console.log("the result inside add", result);
    await getData();
  }

  return (
    <section className={classes.comments}>
      <button onClick={toggleCommentsHandler}>
        {showComments ? "Hide" : "Show"} Comments
      </button>
      {showComments && <NewComment onAddComment={addCommentHandler} />}
      {showComments &&
        (!Loading ? (
          <p>Loading.....</p>
        ) : (
          <CommentList comments={comments || []} />
        ))}
    </section>
  );
}

export default Comments;
