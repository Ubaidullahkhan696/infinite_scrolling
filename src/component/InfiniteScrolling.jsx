import React, { useEffect, useState } from 'react'
import "../style/InfiniteScrolling.css"

export default function InfiniteScrolling() {

    // 1 we take useState in which we put empty array
    const [data,setData] = useState([])

    useEffect(()=>{
        // 2 in the empty array we put 100 item space (just indexes)
        const array = new Array(100);
        // 3 we set the array data in the useState
        setData([...array])
        

    },[])


    // 5 here we take the useEffect it will run every time when change in the data
    useEffect(()=>{

        //6 these all we copy from the internet "intersection observer in js"
        const options = {
            // 7 we set the list here for observering
            root: document.querySelector("list"),
            rootMargin: "0px",
            threshold: 1,
        };
                                                // callback function we created below & option is above which got from internet
        const observer = new IntersectionObserver(callback, options);

        // 9 it means when there is data length we have
        if(data.length){
            // 10 here we access the last element in the list
            const list = document.getElementsByClassName("list")[0];
            const lastElement = list.childNodes[list.childNodes.length-1];
            
            // 11 here we assign the duty to the observer for observing the last element
            observer.observe(lastElement)
        }

    },[data]);

    // 8 copy from internet  && in the callback function we pass an aurgument which means all entries of the list
function callback(entries){
        entries.forEach((entry) => {
            // 12 when the last element show on screen load more elements
            if(entry.isIntersecting){
                const array = new Array(100);
                setData([...data,...array])
            }
        });

}



  return (
    // 4 here we put all the indexes in the h1 tag & do some css 
    <div className='list' style={{height:"575px",overflow:"auto",position:"fixed",top:"50%",left:"50%",transform:"translate(-50%,-50%)"}}>
      {data.map((_,i)=>{
        return <h1 key={i}>{i}</h1>
      })}
    </div>
  )
}
