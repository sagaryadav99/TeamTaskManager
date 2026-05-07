import { MoreHorizontalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TableCell, TableRow } from "@/components/ui/table";
import { Switch } from "./ui/switch";
import axios from "axios";
import { useState } from "react";
import { useParams } from "react-router-dom";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
export function Userrow({
  user,
  load,
}: {
  user: { username: string; _id: string };
  load: () => void;
}) {
  const [isAdmin, setisAdmin] = useState(false);
  const { id } = useParams();
  async function onclickhandler() {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `${BACKEND_URL}/api/project/addmember`,
        {
          member: { userId: user._id, role: isAdmin ? "admin" : "member" },
          projectid: id,
        },
        { headers: { Authorization: token } },
      );
      load();
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <TableRow
      key={user._id}
      className="hover:bg-emerald-950 hover:text-white transition cursor-pointer"
    >
      <TableCell className="font-medium">{user.username}</TableCell>
      <TableCell>
        <Switch
          id={user._id}
          checked={isAdmin}
          onCheckedChange={(checked) => {
            setisAdmin(checked);
          }}
          className="cursor-pointer"
        />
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
            <DropdownMenuItem
              onClick={onclickhandler}
              className="cursor-pointer"
            >
              Add member to project
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}
