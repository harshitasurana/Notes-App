import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()
    console.log('notes added', title, detail)

    const copyTask = [...task]
    copyTask.push({ title, detail })
    setTask(copyTask)
    setTitle('')
    setDetail('')

  }

  const deleteTask=(idx)=>{
    const copyTask=[...task]
    copyTask.splice(idx,1)
    setTask(copyTask)

  }

  return (
    <div className='h-screen bg-black text-white '>
      <form className='flex justify-between items-start   p-10 ' action="" onSubmit={(e) => { submitHandler(e) }} >

        <div className='flex w-1/2 flex-col items-start gap-5 '>
          <h1 className='text-3xl font-bold ' >Add Notes</h1>

          <input
            type="text"
            placeholder='Enter Notes'
            value={title}
            className='px-5 h-20 py-2 w-full border-2 rounded' onChange={(e) => {
              setTitle(e.target.value)
            }} />

          <textarea type="text"
            placeholder='Write Details'
            value={detail}
            className='px-5 h-40 py-2 w-full border-2 rounded'
            onChange={(e) => {
              setDetail(e.target.value)
            }} />

          <button className='bg-white active:bg-black active:text-white text-black rounded border-2 px-5 py-2 cursor-pointer w-full drop-shadow-gray-950'>Add Note</button>
        </div>
        <img className=' rotate-y-180 h-52 mr-50 mt-20' src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png" alt="" />

      </form>
      <div className='lg:w-full h-full p-10 border-t-2 '>
        <h1 className='text-3xl font-bold '>Recent Notes</h1>
        <div className='flex flex-wrap justify-start  gap-5 mt-5 overflow-auto h-[90%]'>
          {task.map(function (elem, idx) {

            return <div key={idx} className='h-52 w-40 rounded-2xl bg-yellow-200 text-black p-4 flex justify-between flex-col items-start'>
              <div>
                <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
              <p className='mt-2 leading-tight font-medium text-gray-600'>{elem.detail}</p>
              </div>
              <button className='w-full bg-red-600 text-white active:bg-red-950 rounded-sm font-bold cursor-pointer' onClick={()=>{
                deleteTask(idx)
              }} >Delete</button>
              
              </div>
          })}

        </div>
      </div>
    </div>
  )
}

export default App
