import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userdata, setUserData] = useState([])
  const [index, setIndex] = useState(1)
  const [loader, setLoader] = useState(false)

  const getuserdata = async () => {

    setLoader(true)

    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=8`)
    setUserData(response.data)
    setLoader(false)
  }

  useEffect(() => {
    getuserdata()
  }, [index])

  //loader---
  if (loader) {
  return (
    <div className='min-h-screen bg-black flex flex-col justify-center items-center gap-6'>

      <div className='relative h-24 w-24'>

        <div className='absolute inset-0 rounded-full border-4 border-gray-700'></div>

        <div className='absolute inset-0 rounded-full border-4 border-t-amber-400 border-r-orange-500 border-b-yellow-300 border-l-transparent animate-spin'></div>

      </div>

      <h2 className='text-2xl font-bold bg-gradient-to-r from-amber-300 via-orange-400 to-yellow-200 bg-clip-text text-transparent animate-pulse'>
        Loading Images...
      </h2>

    </div>
  )
}

  let printdata = <h3 className='font-bold top-1/2 left-1/2 absolute -translate-x-1/2 -translate-y-1/2 text-gray-400'>Loading...</h3>
  if (userdata.length > 0) {
    printdata = userdata.map((elem, idx) => {
      return <div  className='w-full sm:w-[45%] md:w-[30%] lg:w-[22%]'  key={idx}>
        <a href={elem.url} target='_blank'>
          <div className='aspect-square w-full overflow-hidden bg-white rounded-2xl'>
            <img className=' h-full w-full  object-cover ' src={elem.download_url} alt="" />
          </div>
          <h2 className='flex justify-center text-2xl'>{elem.author}</h2>
        </a>
      </div>
    })
  }
  return (
    <div className='h-screen bg-black overflow-auto p-4 text-white'>

      {/* <button onClick={getuserdata} className='bg-blue-300 px-8 py-5 m-8 rounded font-bold text-4xl text-purple-900'>getData</button> */}
      {/* <h2 className=' fixed bg-blue-700 text-white font-bold px-4 py-2 rounded-4xl'>{index}</h2> */}
      <h2 className='text-amber-500 font-bold flex justify-center  text-4xl'>Image Gallary</h2>
      <div className=' flex flex-wrap justify-center gap-5 py-5 px-4'>
        {printdata}
      </div>

      <div className='flex gap-5 justify-center items-center p-6'>
        <button onClick={() => {
          if(index>1){
            setIndex(index-1)
            setUserData([])
          }
        }} style={{opacity:index==1 ? 0.5 : 1}} className='bg-amber-400 text-black px-6 py-2 font-bold rounded cursor-pointer active:scale-95'>Prev</button>

       <h2 className='font-bold'> {index} </h2>
        <button onClick={() => {
          setUserData([])
          setIndex(index + 1)
        }} className='bg-amber-400 text-black px-6 py-2 font-bold rounded cursor-pointer active:scale-95'>Next</button>
      </div>
    </div>
  )
}

export default App
