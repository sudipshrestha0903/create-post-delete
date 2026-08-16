import React from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const CreatePost = () => {
  const navigate = useNavigate()
       const handleSubmit = async (e) => {
  e.preventDefault()

  const formData = new FormData(e.target)

  axios.post("http://localhost:3000/create-post", formData)
    .then((res) => {
      navigate("/feed")
    })
    .catch((err) => {
      console.log(err)
      alert("error while posting")
    });
};
  return (
    <section className='flex flex-col items-center justify-center gap-10'>
      <h1 className='text-3xl tracking-wider font-bold py-5'>Create your Post</h1>
      <form  onSubmit={handleSubmit}
       className='flex flex-col shadow-lg justify-center items-center p-4 shadow-gray-500 bg-yellow-200 px-5 gap-10'>
        <input 
        className='h-8  bg-gray text-center px-5 border-2 w-full rounded-lg' 
        name='images'  accept='images/*' type='file' />
        <input  
        className='h-8  bg-gray border-2 w-full text-center rounded-lg' type="text" name='caption' placeholder='Enter Caption' required />
        <button 
         className='h-8 active:scale-90 border-2 w-1/4 bg-blue-500 text-white rounded-lg'>Submit</button>
      </form>
    </section>
  )
}

export default CreatePost
