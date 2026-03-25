import React,{useState}from 'react'

function ToDo() {
    let [data,setData]=useState([
        {id:1,topic:"html",status:true},
        {id:2,topic:"css",status:false},
        {id:3,topic:"react",status:false},
        {id:2,topic:"node",status:true},
        {id:1,topic:"js",status:false},
    ])
    function handleChange(id)
    {
        let list=data.map((obj1)=>obj1.id===id?{...obj1,status:!obj1.status}:obj1)
        setData(list)
    }
  return (
    <div>
        <h1>todo</h1>
        {
            data.map((obj)=>
            <li>
                <h1>{obj.topic}</h1>
                <input type='checkbox' checked={obj.status}
                onChange={()=>{handleChange(obj.id)}} />
                <button>delete</button>
            </li>
            )
        }
  </div>
  )
}

export default ToDo