import { useState } from "react";
import "./Comments.css";

export default function Comment(){
    let [comments, setComments] = useState([{
        username: "@vr",
        remarks: "great job",
        rating: 4,
    }]);

     addNewComment = (comment) => {
        setComments((currComments) => [...currComments, comment]);
    };
    
    return (
        <>
        <div>
            <h3>All comments</h3>
            {comments.map((comment, idx) =>(
                <div className="comment" key={idx}>
                <span>{comment.remarks}</span>
                &nbsp;
                <span>(rating = {comment.rating})</span>
                <p>- {comment.username}</p>
            </div>

            ))}
            
        </div>
        <hr></hr>
        <CommentsForm addNewComment={addNewComment} />

     </>   
    );
}