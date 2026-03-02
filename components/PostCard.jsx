import Link from 'next/link';
import React from 'react';

function PostCard({ title, body, user, id, falsee }) {


    return (
        <div key={id + user} className="max-w-[500px] mx-auto bg-white shadow-md rounded-xl p-5 my-5">

            <div className="flex items-center mb-3">
                <div className="w-10 h-10 rounded-full bg-gray-400 text-white flex items-center justify-center text-xl">
                    👤
                </div>
                <div className="ml-3">
                    <p className="font-semibold text-gray-900">user_number {user}</p>
                </div>
            </div>

            <div className="mb-3">
                <h1 className="text-red-500">Title</h1>
                <p className="text-gray-800">{title}</p>
            </div>


            <div className="mb-3">
                <h1 className="text-red-500">Description</h1>
                <p className="text-gray-800">{body}</p>
            </div>




            <div className="flex justify-between text-sm text-gray-600">
                <button className="hover:text-blue-500">Like</button>
                <button className="hover:text-blue-500">Comment</button>
                {falsee ? <Link href={`/posts/${id}`} className="hover:text-blue-500">Go to The Post Page</Link> : ""}

            </div>
        </div>
    );
};

export default PostCard;