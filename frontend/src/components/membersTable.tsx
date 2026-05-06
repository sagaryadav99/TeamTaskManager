import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Memberrow } from "./memberrow";
export function MembersTable({
  members,
  load,
}: {
  members: { userId: { username: string; _id: string }; role: string }[];
  load: () => void;
}) {
  return (
    <Table className="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead>Project Members</TableHead>
          <TableHead>Role</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((x) => {
          return <Memberrow member={x} load={load} />;
        })}
      </TableBody>
    </Table>
  );
}
