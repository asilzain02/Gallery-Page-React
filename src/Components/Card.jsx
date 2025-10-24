
import React, { useEffect,useState } from 'react'

const Card = (props) => {
    const {elem,idx} = props;

    const [mouse, setmouse] = useState(false)

    const mousein = () => {
      setmouse(true)
      console.log("mouse Entered")
    }
    const mouseout = () => {
      setmouse(false)
      console.log("mouse Left")
    }
  
    const op = mouse ? 0.5 : 1

  return (
    <div key={idx} className='h-50 w-40 m-4  rounded-lg'   >
            <a href={elem.url} target='_blank' >
           <img  className='object-cover h-full w-full rounded-lg '  src={elem.download_url} onMouseEnter={mousein} onMouseLeave={mouseout} style={{opacity: op}}  />
           </a>
           <h1 className='font-semibold'>
            {elem.author}
           </h1>
        </div>
  )
}

export default Card



