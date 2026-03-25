import logo from './logo.svg';
import './App.css';
import navbar from './Navbar';
import Counter from './counter';
import ToDo from './ToDo';
import { useEffect, useState } from 'react';
import AddPost from './AppPost'


function App() {

  let [num, setNum] = useState(0);
  let [topic, setTopic] = useState("box");
  let url="http://localhost:4200/arr"

function handlesubmit(e){
e.preventDefault();
setTopic("");

}
  function increment() {
    setNum(num += 1);
  }
  let decrement = () => {

    setNum(num -= 1);

  }

  let [data, setData] = useState([
    { id: 1, topic: "html", status: true },
    { id: 2, topic: "css", status: false },
    { id: 3, topic: "react", status: false },
    { id: 4, topic: "node", status: true },
  ])
  function handleChange(id) {
    let list = data.map(
      (obj1) => obj1.id === id ? { ...obj1, status: !obj1.status } : obj1)
    setData(list);
  }

  function handleDelete(id) {
    let list = data.filter((obj1) => obj1.id !== id)
    setData(list);
  }


  let heading = "react";


  function add() {
    console.log("react");
  }

  function sub(a, b) {
    console.log(a - b);
  }
  async function apiRequest(url,option){
    let response=await fetch(url,option)
    {
      if(response.status==200)
      {
        console.log("data added");
      }
    }
  }
   
  function addNewPost(topic)
  {
    let id=data.length? data[data.length-1].id+1:1;
    let obj={id,topic,status:false};
    let list=[...data,obj];
    setData(list);
    let option={
    method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(obj)
    }
    apiRequest(url,option)
  }
 async function dataFetching()
{
  let responce=await fetch("http://localhost:4200/arr")
  let values=await responce.json();
  setData(values);
}
useEffect(()=>{
   dataFetching()
   },[])

  return (
    <div className="App">
      <h1>{heading}</h1>
      <button onClick={add}>click here</button>
      <button onClick={() => sub(8, 9)}>sub</button>

      <navbar />
      <Counter
        num={num}
        increment={increment}
        decrement={decrement}
      />
      <AddPost
      topic={topic} 
      handlesubmit={handlesubmit}
       setTopic={setTopic}
        />
      <ToDo
        data={data}
        handleChange={handleChange}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default App;