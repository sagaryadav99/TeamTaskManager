import { MoreHorizontalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TableCell, TableRow } from "@/components/ui/table";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Label } from "./ui/label";
import { useState } from "react";
import { Textarea } from "./ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import { Input } from "./ui/input";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
export function Memberrow({
  member,
  load,
}: {
  member: { userId: { _id: string; username: string }; role: string };
  load: () => void;
}) {
  const { id } = useParams();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  async function onclickdeletehandler() {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        `${BACKEND_URL}/api/project/deletemember/${id}/${member.userId._id}`,
        { headers: { Authorization: token } },
      );
      load();
    } catch (e) {
      console.log(e);
    }
  }
  async function onclicktaskhandler() {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `${BACKEND_URL}/api/task/addtask`,
        {
          tasktitle: taskTitle,
          taskdescription: taskDescription,
          projectid: id,
          memberid: member.userId._id,
          status: "todo",
        },
        { headers: { Authorization: token } },
      );
      setDialogOpen(false);
      load();
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <>
      <TableRow
        key={member.userId._id}
        className="hover:bg-emerald-950 hover:text-white transition cursor-pointer"
      >
        <TableCell className="font-medium">{member.userId.username}</TableCell>
        <TableCell>{member.role}</TableCell>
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
              <DropdownMenuItem
                onClick={() => setDialogOpen(true)}
                className="cursor-pointer"
              >
                assign task
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={onclickdeletehandler}
                className="cursor-pointer"
              >
                Remove Member
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </TableCell>
      </TableRow>
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Task to {member.userId.username}</DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-4 py-2">
            <div className="flex flex-col gap-1">
              <Label htmlFor="title">Task Title</Label>
              <Input
                id="title"
                placeholder="Enter task title"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Enter task description"
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              className="cursor-pointer"
              onClick={() => setDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={onclicktaskhandler} className="cursor-pointer">
              Assign Task
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
