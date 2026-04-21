function TodoItem2 (){
    const  todoName= "Go to clg";
    const todoDate= "4/10/26"
    return(
        <>
        <div class="row vs-Row">
       <div class="col-4">
            {todoName}
        </div>
        <div class="col-3">
       {todoDate}
            
       </div>
      <div class="col-2">

     <button type="button" class="btn btn-danger vs-btn">Delete</button>

    </div>
  

  </div>



        
        
        </>
    )
}
export default TodoItem2