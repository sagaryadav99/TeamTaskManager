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

export function Memberrow({
  member,
  load,
}: {
  member: { userId: { _id: string; username: string }; role: string };
  load: () => void;
}) {
  const { id } = useParams();
  async function onclickdeletehandler() {
    try {
      const token = localStorage.getItem("token");
      const result = await axios.delete(
        `http://localhost:3000/api/project/deletemember/${id}/${member.userId._id}`,
        { headers: { Authorization: token } },
      );
      console.log(result.data.message);
      load();
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <TableRow key={member.userId._id}>
      <TableCell className="font-medium">{member.userId.username}</TableCell>
      <TableCell>{member.role}</TableCell>
      <TableCell className="text-right">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="size-8">
              <MoreHorizontalIcon />
              <span className="sr-only">Open menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>assign task</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={onclickdeletehandler}
            >
              Remove Member
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}
