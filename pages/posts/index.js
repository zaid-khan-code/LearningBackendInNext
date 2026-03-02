import PostCard from '@/components/PostCard'
import React from 'react'

function Posts({ posts }) {
    console.log(posts);

    if (!posts) {
        return <h1>Loading</h1>
    }
    console.log(posts);
    return (
        <>
            {posts.map((post, index) => {
                return <PostCard falsee={true} key={post.id + "" + index + "" + post.userId} user={post.userId} id={post.id} title={post.title} body={post.body} />
            })}

        </>
    )
}



export async function getStaticProps() {
    const data = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await data.json();
    console.log(posts);

    return {
        props:
        {
            posts: posts
        }

    }
}




export default Posts