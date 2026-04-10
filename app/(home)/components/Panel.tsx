import Task from './Task'

const Panel = ()=>{

  return (
  <div className="border h-full w-[250px] border border-dashed rounded">
     <div className="font-bold rounded p-2">
         Todo
      </div> 
       <div className="p-2">
          <Task/>
       </div>
  </div>
  )
}

export default Panel
