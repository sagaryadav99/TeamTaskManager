import type { Tasks } from "@/interfaces/projectinterface";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Taskrow } from "./taskrow";
export function TasksAssigned({
  tasks,
  load,
}: {
  tasks: Tasks[];
  load: () => void;
}) {
  return (
    <Table className="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead>Task assigned by</TableHead>
          <TableHead>Task assigned to</TableHead>
          <TableHead>status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.map((x) => {
          return <Taskrow task={x} load={load} />;
        })}
      </TableBody>
    </Table>
  );
}
