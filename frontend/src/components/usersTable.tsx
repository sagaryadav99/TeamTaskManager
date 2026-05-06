import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Userrow } from "./userrow";
export function UsersTable({
  users,
  load,
}: {
  users: { username: string; _id: string }[];
  load: () => void;
}) {
  return (
    <Table className="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead>Add Members To This Project</TableHead>
          <TableHead>Make Admin</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((x) => {
          return <Userrow user={x} load={load} />;
        })}
      </TableBody>
    </Table>
  );
}
