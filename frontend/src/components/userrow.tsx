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
import { Switch } from "./ui/switch";
import axios from "axios";
import { useState } from "react";
import { useParams } from "react-router-dom";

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
      const result = await axios.post(
        "http://localhost:3000/api/project/addmember",
        {
          member: { userId: user._id, role: isAdmin ? "admin" : "member" },
          projectid: id,
        },
        { headers: { Authorization: token } },
      );
      console.log(result.data.message);
      load();
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <TableRow>
      <TableCell className="font-medium">{user.username}</TableCell>
      <TableCell>
        <Switch
          id={user._id}
          checked={isAdmin}
          onCheckedChange={(checked) => {
            setisAdmin(checked);
          }}
        />
      </TableCell>
      <TableCell className="text-right">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="size-8">
              <MoreHorizontalIcon />
              <span className="sr-only">Open menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onclickhandler}>
              Add member to project
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}
