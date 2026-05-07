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
    <div className="border rounded-lg">
      <Table className="table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead className="w-[250px]">Task</TableHead>
            <TableHead>Task assigned by</TableHead>
            <TableHead>Task assigned to</TableHead>
            <TableHead className="w-[100px]">status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((x) => {
            return <Taskrow task={x} load={load} />;
          })}
        </TableBody>
      </Table>
      {tasks.length === 0 ? (
        <div className="text-xs font-medium text-muted-foreground text-center mt-2">
          No tasks assigned
        </div>
      ) : null}
    </div>
  );
}
