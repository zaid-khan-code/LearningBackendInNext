import PostCard from '@/components/PostCard'
import React from 'react'

export default function PostPage({posts}) {
    return (
        <>
            <PostCard falsee={false} user={posts.userId} id={posts.id} title={posts.title} body={posts.body} />

        </>
    )
}



export async function getStaticProps({ params }) {
    const {postId} = params;
    console.log(postId);

    const data = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
    const posts = await data.json();
    console.log(posts);

    return {
        props:
        {
            posts: posts
        }

    }
}

export async function getStaticPaths() {
    return {
        paths: [
            {
                params: {
                    postId: "1",
                    
                },
            },
        ],
        fallback: true,
    }
};