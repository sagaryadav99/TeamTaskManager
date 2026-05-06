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
    <div className="border rounded-lg">
      <Table>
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
      {users.length === 0 ? (
        <div className="text-xs font-medium text-muted-foreground text-center mt-2">
          No members to add
        </div>
      ) : null}
    </div>
  );
}
