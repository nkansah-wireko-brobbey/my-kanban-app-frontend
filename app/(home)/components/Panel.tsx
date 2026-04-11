"use client"
import Task from './Task'
import {Button} from '@/components/ui/button'
import {Ellipsis} from 'lucide-react'
import PanelDropdownMenu from './PanelDropdownMenu'
type PanelProps = {
  title: string;

}


const Panel = ({title}:PanelProps)=>{

  return (
  <div className="border h-full w-[250px] border border-dashed rounded">
     <div className="font-bold rounded p-2 flex justify-between items-center">
         <span>Todo</span>
      
        <PanelDropdownMenu>

               <Button variant="outline" size="icon" className="rounded rounded-full"><Ellipsis/></Button>
 </PanelDropdownMenu>

      </div> 
       <div className="p-2">
          <Task/>
       </div>
  </div>
  )
}

export default Panel
