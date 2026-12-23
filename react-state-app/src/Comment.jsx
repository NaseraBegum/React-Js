
import { useState } from "react";
import CommentForm from "./CommentsForm.jsx";

export default function Comment() {

    // State to store all comments
    let [comments, setComments] = useState([
        {
            userName: "@nas",
            remark: "great job!",
            rating: 5
        }
    ]);

    // Function to add new comment
    let addNewComment = (comment) => {
        setComments((currComments) => {
            return [...currComments, comment];
        });
    };

    return (
        <div>
            <h3>All Comments</h3>

            {/* Display all comments */}
            {comments.map((comment, idx) => (
                <div className="comment" key={idx}>
                    <span>{comment.remark}</span>
                    &nbsp;
                    <span>Rating = {comment.rating}</span>
                    <p>- {comment.userName}</p>
                </div>
            ))}

            <hr />

            {/* Passing function to child component */}
            <CommentForm addNewComment={addNewComment} />
        </div>
    );
}
