import axios from 'axios'
import React, { useEffect,useState } from 'react'
import Card from './Card'

const Body = () => {

  const [imgdata, setimgdata] = useState([])
  const [page, setpage] = useState(1)

  const getdata = async () =>  {
    const respone = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=20`)
    setimgdata(respone.data)
    console.log(respone.data)

  }

  useEffect(() => { 
    return () => {
      getdata()
    }
  }, [page])

  function load() {
    return <h1 className='top-0.5 right-0.5 left-0.5 bottom-0.5 font-extrabold bg-black'>Loading....</h1>
  }

  useEffect(()=>{
    return ()=>{
    // <h1 className='top-0.5 right-0.5 left-0.5 bottom-0.5 font-extrabold'>Loading....</h1>
    load()
    console.log('Loading')
    }
  },[page])



  // const prevbtn = () =>{
  //   <button  className='border-2 w-16 py-1 flex justify-center items-center rounded-xl bg-green-400 cursor-pointer active:scale-95' onClick={()=>{
  //     if(page>1){

  //       setpage(page - 1)
  //     }
  //   }} >
  //     Prev
  //   </button>
  // }

 


  return (
    <div>
    <div className=' h-140 my-2 p-4  ' >
      
      <div key='right' className=' h-full flex justify-center flex-wrap overflow-auto' >
        
        
        {imgdata.map(function(elem,idx){
          return <Card key={idx} elem={elem} idx={idx} />
            
        })}
        
      
      </div>
    </div>
    <div className=' h-15  flex justify-center p-4 gap-10'>
      {page > 1 ? 
      
        <button  className=' w-16 py-1 flex justify-center  items-center rounded-xl  bg-gray-400 cursor-pointer active:scale-95' onClick={()=>{
          

            setpage(page - 1)
          
        }} >
          Prev
        </button> : null
      }
        {/* {prevbtn()} */}
        
        <h1 className='font-semibold  '>
          PAGE : {page}
        </h1>
        {page < 10 ? 
        
        <button className=' w-16 py-1 flex justify-center items-center rounded-xl bg-gray-400 cursor-pointer active:scale-95' onClick={()=>{
          setpage(page + 1)
        }}>
          Next
        </button> : null
      }
      </div>
    </div>
  )
}

export default Body
