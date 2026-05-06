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

import type { Tasks } from "@/interfaces/projectinterface";
import { useState } from "react";
import axios from "axios";

export function Taskrow({
  task,
  load,
  taskview,
}: {
  task: Tasks;
  load: () => void;
  taskview?: boolean;
}) {
  const [position, setPosition] = useState(task.status);
  const token = localStorage.getItem("token");
  async function onStatusChange(value: string) {
    try {
      const result = await axios.patch(
        `http://localhost:3000/api/task/updatetask/${task._id}`,
        {
          status: value,
        },
        { headers: { Authorization: token } },
      );
      console.log(result.data);
      setPosition(value);
      load();
    } catch (e) {
      console.log(e);
    }
  }
  async function removetaskhandler() {
    try {
      const result = await axios.delete(
        `http://localhost:3000/api/task/deletetask/${task._id}`,
        { headers: { Authorization: token } },
      );
      load();
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <>
      <TableRow key={task._id}>
        <TableCell className="font-medium">
          {task.assignedBy.username}
        </TableCell>
        {taskview ? null : (
          <TableCell className="font-medium">
            {task.assignedTo.username}
          </TableCell>
        )}
        {taskview ? (
          <TableCell className="font-medium">{task.title}</TableCell>
        ) : null}
        {taskview ? (
          <TableCell className="font-medium">{task.description}</TableCell>
        ) : null}
        <TableCell className="font-medium">{task.status}</TableCell>
        <TableCell className="text-right">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="size-8">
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
                  onValueChange={onStatusChange}
                >
                  <DropdownMenuRadioItem value="todo">
                    todo
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="in progress">
                    in progress
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="done">
                    Done
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuGroup>
              {taskview ? null : <DropdownMenuSeparator />}
              {taskview ? null : (
                <DropdownMenuItem
                  variant="destructive"
                  onClick={removetaskhandler}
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
