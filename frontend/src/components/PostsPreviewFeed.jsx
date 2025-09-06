import React from 'react';
import PostCard from './PostCard';
import './PostsPreviewFeed.css';

const PostsPreviewFeed = ({ posts }) => {
    const postsArray = Array.isArray(posts) ? posts : [posts];

    return (
        <div className="Posts-Preview-Feed">
            {postsArray.map(post => (
                <PostCard key={post.id} post={post} />

            ))}
        </div>
    )
};

export default PostsPreviewFeed;