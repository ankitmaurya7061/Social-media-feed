import React from 'react'
import './CreatePost.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const CreatePost = () => {

  const navigate = useNavigate();

  const handeSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    axios.post('http://localhost:3000/create-posts', formData)
    .then((res) => {

      navigate('/feed');
      console.log(res.data);
      alert('Post created successfully');

    })
    .catch((err) => {
      console.error(err);
      alert('Error creating post');
    }); 

  }
  return (
    
    <section className='create-post-section'>
        <h1>Create Post</h1>
        <form onSubmit={handeSubmit}>
            <input type="file" name="image"  accept="image/*"/>
            <input type="text" name='caption' placeholder="Caption" required />
            <button type="submit">Submit</button>
        </form>
    </section>

  )
}


export default CreatePost
