import React, { useState } from 'react'
import './Feed.css';
import axios from 'axios';
import { useEffect } from 'react';
const Feed = () => {

    const [posts, setPosts] = useState([
        {
            _id: 1,
            caption: "This is my first post",
            image: "https://www.google.com/imgres?q=img&imgurl=https%3A%2F%2Fimg.magnific.com%2Ffree-photo%2Fcloseup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg%3Fsemt%3Dais_hybrid%26w%3D740%26q%3D80&imgrefurl=https%3A%2F%2Fwww.magnific.com%2Ffree-photos-vectors%2Fimg&docid=LdvFGtfvYutcxM&tbnid=SeMV_qAWkGBtaM&vet=12ahUKEwjP7Z3tnuGYAxWtb2wGHcsMEjwQnPAOegQIKBAA..i&w=740&h=491&hcb=2&ved=2ahUKEwjP7Z3tnuGYAxWtb2wGHcsMEjwQnPAOegQIKBAA",
        }
    ]);


useEffect(() => {
    axios.get('http://localhost:3000/posts')
    .then((res)=>{
        setPosts(res.data.posts)
    })
}, []);
    
    return (
        <section className='feed-section'>
            {
                posts.length > 0 ? (
                    posts.map((post) => (
                        <div key={post._id} className='post'>
                            <img src={post.image} alt={post.caption} />
                            <p>{post.caption}</p>
                        </div>
                    ))
                ) : (
                    <p>No posts available.</p>
                )
            }
            <h1>Feed</h1>
            <p>This is the feed page.</p>
        </section>
    )
}

export default Feed
