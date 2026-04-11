"use client"
import { Badge } from "@/components/ui/badge"
import {Ellipsis} from 'lucide-react'
import {Button} from "@/components/ui/button"
import TaskDropdownMenu from './TaskDropdownMenu'


type TaskProps = {
  title : string;
  description : string;
  status : string;
}

const Task = ({title, description, status}: TaskProps)=>{
  return (
  <div className="w-full border rounded rounded-md">
      <div className="p-2 flex justify-between items-center">
        {<Badge variant="destructive">{status ?? "Unassigned"}</Badge>}
        <TaskDropdownMenu>

               <Button variant="outline" size="icon" className="rounded rounded-full">
          <Ellipsis />
        </Button>
 </TaskDropdownMenu>

      </div>
      {<div className="font-bold p-2 h-[40px]">
      {title ?? "title"}
    </div>}
    {<div className="text-current px-2">
    {description ?? "description"}
  </div>}
  </div>
  )
}

export default Task
