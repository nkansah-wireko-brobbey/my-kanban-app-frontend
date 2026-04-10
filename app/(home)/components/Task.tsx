import { Badge } from "@/components/ui/badge"

const Task = ()=>{
  return (
  <div className="w-full border rounded rounded-md">
      <div className="p-2">
        <Badge variant="destructive">Medium</Badge>
      </div>
    <div className="font-bold p-2 h-[40px]">
      Remove Trash Items
    </div>
    <div className="text-current px-2">
    This is a description of an item.
  </div>
  </div>
  )
}

export default Task
