import React, { useState, useEffect} from 'react'
import axios from "axios"
import {useNavigate} from 'react-router-dom'

const Feed = () => {
    const navigate = useNavigate()
    const [posts, setposts] = useState([
        {
            _id : 1,
            image: "https://plus.unsplash.com/premium_photo-1676550476887-f240b8a1ca02?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            caption : "American Flag"
        }
    ]);
     const handleDelete = async (id) => {
  try {
    const res = await axios.delete(`http://localhost:3000/posts/${id}`);

    console.log(res.data);

    // Remove the deleted post from the UI
    setposts((prevPosts) =>
      prevPosts.filter((post) => post._id !== id)
    );
  } catch (error) {
    console.error("Delete failed:", error);
  }
};
   
    useEffect(() => {
        
      axios.get("http://localhost:3000/posts")
      
        .then((res)=>{
       setposts(res.data.posts)
      })
    
      
      
    }, [])
    
  return (
    <section className='flex flex-col justify-center items-center md:px-1 px-2 py-3 gap-5'>
    
     
        {
            posts.length>0? (
                posts.map((post)=>{
                    return(
                        <div className='flex flex-col justify-center items-center  w-full md:w-1/3 h-[80vh] bg-gray-600 shadow-xl   shadow-black'>
                    <div className='flex flex-col gap-5 justify-center  items-center ' key={post._id}>
                        <img className='h-[60vh] w-full object-cover'src={post.image} alt={post.caption}/>
                        <p className='font-mono text-xl font-bold tracking-tight text-white '>{post.caption}</p>
                        <button onClick={() => handleDelete(post._id)} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">delete</button>
                    </div>
                     </div>
                )})
            ):(
                <h1>No images posted</h1>
            )
        }
        
        <button  onClick={() => {
    navigate('/create-post');
  }} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition" >Back</button>
   
    </section>
  )
}

export default Feed
