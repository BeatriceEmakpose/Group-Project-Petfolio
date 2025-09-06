import React from 'react';
import './Comment.css';

const Comment = ({ comment }) => {
    return (
        <div className='comment'>
            <strong>{comment.author}:</strong>

        </div>
    );
};

export default Comment;