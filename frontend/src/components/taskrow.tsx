import { MoreHorizontalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TableCell, TableRow } from "@/components/ui/table";

import type { Status, Tasks } from "@/interfaces/projectinterface";
import { useState } from "react";
import axios from "axios";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const statusStyles: Record<Status, string> = {
  todo: "bg-gray-100 text-gray-600",
  "in progress": "bg-amber-100 text-amber-800",
  done: "bg-emerald-200 text-emerald-950",
};
export function Taskrow({
  task,
  load,
  taskview,
}: {
  task: Tasks;
  load: () => void;
  taskview?: boolean;
}) {
  const [position, setPosition] = useState<Status>(task.status);
  const token = localStorage.getItem("token");
  async function onStatusChange(value: Status) {
    try {
      await axios.patch(
        `${BACKEND_URL}/api/task/updatetask/${task._id}`,
        {
          status: value,
        },
        { headers: { Authorization: token } },
      );
      setPosition(value);
      load();
    } catch (e) {
      console.log(e);
    }
  }
  async function removetaskhandler() {
    try {
      await axios.delete(`${BACKEND_URL}/api/task/deletetask/${task._id}`, {
        headers: { Authorization: token },
      });
      load();
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <>
      <TableRow
        key={task._id}
        className="hover:bg-emerald-950 hover:text-white transition cursor-pointer"
      >
        <TableCell className="font-medium w-lg">{task.title}</TableCell>
        {taskview ? <TableCell>{task.projectid.projectTitle}</TableCell> : null}
        <TableCell>{task.assignedBy.username}</TableCell>
        {taskview ? null : <TableCell>{task.assignedTo.username}</TableCell>}
        <TableCell className="font-medium w-[100px]">
          <span
            className={`text-xs px-2 py-1 rounded-full font-bold ${statusStyles[task.status]}`}
          >
            {task.status}
          </span>
        </TableCell>
        <TableCell className="text-right">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-8 cursor-pointer"
              >
                <MoreHorizontalIcon />
                <span className="sr-only">Open menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuLabel>
                  {taskview ? "Change Task Status" : "Set Task Status"}
                </DropdownMenuLabel>
                <DropdownMenuRadioGroup
                  value={position}
                  onValueChange={(value) => onStatusChange(value as Status)}
                >
                  <DropdownMenuRadioItem
                    value="todo"
                    className="cursor-pointer"
                  >
                    todo
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem
                    value="in progress"
                    className="cursor-pointer"
                  >
                    in progress
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem
                    value="done"
                    className="cursor-pointer"
                  >
                    Done
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuGroup>
              {taskview ? null : <DropdownMenuSeparator />}
              {taskview ? null : (
                <DropdownMenuItem
                  variant="destructive"
                  onClick={removetaskhandler}
                  className="cursor-pointer"
                >
                  Remove Task
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </TableCell>
      </TableRow>
    </>
  );
}
