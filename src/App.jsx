import TodoHead from "./TodoHead"
import AddTodo from "./AddTod"
import TodoItem1 from "./TodoItem1"
import TodoItem2 from "./TodoItem2"
import "./App.css"
function App(){
  return(<>
   {/* <center className="todo-container"> */}
    <TodoHead/>
    <AddTodo/>
    <div className="item-container">
     <TodoItem1/>
    <TodoItem2/>


    </div>   

 </>)
}
export default App