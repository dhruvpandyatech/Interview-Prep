import React, { useState } from 'react'

const UploadResume = () => {
    const [file,setFile]=useState(null);
    function handlefile(event){
         setFile = event.target.files[0];
    }
   function handleupload (){
    if (!file){
   alert("you have to upload a pdf file");
   return
    }else{
        alert(`pdf file ${file.name}`)
    }
}

  return (
    <div className="min-h-screen bg-gray-900 text-white ">
        <nav className='flex justify-between items-center px-10 py-5 border-b border-gary-700   '>
            <h1 className='text-2xl font bold'>LOG0</h1>
<ul className=' flex gap-8'>
    <li className='cursor-poinetr hover:text-blue-400'>Home</li>
    <li className='cursor-poinetr hover:text-blue-400'>about</li>
    <li className='cursor-poinetr hover:text-blue-400'>contact</li>
</ul>


        </nav>
      

        <div className='flex justify-center items-center mt-24'    >
            <div className="w-500 h-full bg-gray-800 px-60 py-20 rounded-xl shadow-lg">
                <h2 className="text-3xl font-bold text-center mb-8" > Upload Resume</h2>
                <label htmlFor="resume" className='border-2 border-dashed border-gray-500 h-56 rounded-xl flex flex-col justify-center items-center  cursor-pointer hover:border-blue-500'>
                      <p className="text-6xl">📄</p>
                    <p className='text-lg mt-4'>Click Upload</p>
                    <p className= "text-gray-400 text-sm">PDF Only</p>
                </label>
  <input type="file" id='resume'
        accept=".pdf" 
        onChange={handlefile}
        className='hidden'/>

    {file &&(
        <p className='mt-6n text-green-400 '>selected file:{file.name}</p>
    )}

        <button onClick={handleupload} className='w-full mt-8 bg-blue-600 hover:bg-blue-700 text rounded-lg text-lg font-semibold' >Upload Resume</button>
        <div className="min-h-screen bg-gray-900 text-white">

        </div>
            </div>
        </div>
   </div>
  )

}
export default UploadResume