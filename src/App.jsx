import Navbar from "./components/Navbar.jsx";
import "./App.css";
import { useState, useEffect } from "react";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";


function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setshowFinished] = useState(true);
  const [isFocused, setIsFocused] = useState(false);


  useEffect(() => {
    const todoString = localStorage.getItem("todos");
    if (todoString) {
      try {
        const savedTodos = JSON.parse(todoString);
        setTodos(savedTodos);
      } catch (error) {
        console.error("Error parsing todos from localStorage:", error);
      }
    }
  }, [])

  // Save to localStorage whenever todos changes
  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos])


  const handleAdd = () => {
    if (todo.trim()) {
      setTodos([...todos, { id: Date.now(), todo, isCompleted: false }])
      setTodo("");
    }
  }

  const toggleShowFinished = () => {
    setshowFinished(!showFinished);
  }

  const handleChange = (e) => {
    setTodo(e.target.value);
  }

  const handleRemove = (id) => {
    setTodos(todos.filter(item => item.id !== id));
  }

  const handleEdit = (id) => {
    const todoToEdit = todos.find(item => item.id === id);
    if (todoToEdit) {
      setTodo(todoToEdit.todo);
      setTodos(todos.filter(item => item.id !== id));
    }
  }

  const handleTick = (id) => {
    setTodos(todos.map(item => 
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    ));
  }



  return (
    <>
      <Navbar />
  <div className="container mx-auto my-5 rounded-2xl bg-amber-50 p-3 sm:p-4 md:p-5 shadow-lg w-full max-w-xl min-h-[70vh] overflow-x-hidden">
        <h1 className="font-bold text-2xl text-blue-900">To-Do List 📚</h1>
        <div className="newTodo flex justify-center m-5 mx-3 w-[full]">
          <div className="w-full max-w-full">
            <div className={`flex flex-col sm:flex-row items-stretch sm:items-center bg-gray-200 rounded-full px-1 py-1 shadow-sm w-full ${isFocused ? "outline-2 outline-black rounded-full" : ""}`}>
              <input
                onChange={handleChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                value={todo}
                className="w-full sm:flex-1 bg-transparent outline-none px-4 py-3 rounded-l-full text-gray-800 placeholder-gray-500 min-w-0"
                type="text"
                placeholder="add your task here..."
                aria-label="inputtodo"
              />
              <button
                onClick={handleAdd}
                className="mt-2 sm:mt-0 sm:ml-3 bg-[rgb(255,88,69)] text-white px-6 py-3 rounded-full shadow-md hover:brightness-90 w-full sm:w-auto"
              >
                Save
              </button>
            </div>
          </div>
        </div>
        <input 
        className="showbtn"
          type="checkbox" 
          checked={showFinished} 
          onChange={toggleShowFinished}
          id="showFinishedCheckbox" 
        />
        <label htmlFor="showFinishedCheckbox" className="ml-2 font-medium cursor-pointer">Show Finished</label>
{todos.filter(item => showFinished || !item.isCompleted).map(item => (
          <div key={item.id} className="todos rounded-xl ">
            <ul>
              <li className="flex justify-evenly items-center">
                <input
                  type="checkbox"
                  checked={item.isCompleted}
                  onChange={() => handleTick(item.id)}
                  className="appearance-none w-7 h-7 border-2 border-gray-300 rounded-full bg-white checked:bg-[rgb(255,88,69)] cursor-pointer transition-all duration-200 relative
                    after:content-['✓'] after:absolute after:left-1/2 after:top-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:text-white after:text-xl after:opacity-0 checked:after:opacity-100"
                  aria-label="completed"
                />
                <h3 className={`${item.isCompleted ? "line-through text-gray-500" : "text-gray-800"} font-medium `}>{item.todo}</h3>
                <div className="buttons px-5 py-2 flex gap-2">
                  <button onClick={() => handleEdit(item.id)} className="edit bg-blue-500 text-white px-4 py-1 rounded-lg hover:bg-blue-600">
                    <FaEdit />
                  </button>
                  <button onClick={() => handleRemove(item.id)} className=" text-black px-4 py-1 font-extrabold rounded-lg hover:text-red-400">
                    <MdDelete />
                  </button>
                </div>
              </li>
            </ul>
          </div>
        ))}</div>
    </>
  );
}

export default App;
