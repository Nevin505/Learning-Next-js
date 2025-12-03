import { useEffect } from "react";
import classes from "./comment-list.module.css";

function CommentList({ comments }) {
  console.log("comments", comments);

  return (
    <ul className={classes.comments}>
      {comments?.map((singleComment) => {
        return (
          <>
            {" "}
            <li>{singleComment?.text}</li>
            <li>
              {" "}
              <div>
                By <address>{singleComment?.email}</address>
              </div>
            </li>
          </>
        );
      })}
    </ul>
  );
}

export default CommentList;
