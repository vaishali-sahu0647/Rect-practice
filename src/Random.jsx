function healtyFood(){
    const item=['daal',"rise","vegitable"]
    return(<>
    <ul>

        {
            item.map((items)=>(
                <li>{items}</li>
            ))
        }
    </ul>
    
    </>)
}