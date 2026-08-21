import { useEffect, useState } from "react";

let getLocalData = ()=>{
    let list = localStorage.getItem("new1todo")
    if(list){
        return JSON.parse(list)
    }
    else{
        return []
    }
}

let Todo = ({userId})=>{
    let [inputValue, setInputValue] = useState({task:"",priority:""})
    let [storeData, setStoreData] = useState(getLocalData())
    let handleInput = (e)=>{
        setInputValue({...inputValue, [e.target.name] : e.target.value})
    }

    let userTodos = storeData.filter((elem)=>{
        return elem.userId === Number(userId)
    })

    let handleSubmit = (e)=>{
        e.preventDefault();
        let newData = {
            id: Date.now(),
            userId:Number(userId),
            task: inputValue.task,
            priority: inputValue.priority
        }
        setStoreData([...storeData, newData])
        setInputValue({task:"",priority:""})
    }
    useEffect(()=>{
        localStorage.setItem("new1todo", JSON.stringify(storeData))
    },[storeData])
    return <>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter Task" name='task' value={inputValue.task} onChange={handleInput} />
            <input type="text" placeholder="Set Task Priority" name='priority' value={inputValue.priority} onChange={handleInput}/>
            <button> Add</button>
        </form>
        <ul>
            {
                userTodos.map((elem, index)=>{
                    return <div key={index}>
                        <li>{elem.task} - {elem.priority} </li>
                        
                    </div>
                })
            }
        </ul>
    </>
}
export default Todo;