import type { Tasks } from "@/interfaces/projectinterface";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "./ui/table";
import { Taskrow } from "./taskrow";

export function TasksList({
  tasks,
  fethcprojects,
  taskview,
}: {
  tasks: Tasks[];
  fethcprojects: () => void;
  taskview: boolean;
}) {
  console.log(tasks);
  return (
    <Table className="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead>Task assigned by</TableHead>
          {taskview ? null : <TableHead>Task assigned to</TableHead>}
          {taskview ? <TableHead>Title</TableHead> : null}
          {taskview ? <TableHead>Description</TableHead> : null}
          <TableHead>status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.map((x) => {
          return <Taskrow task={x} load={fethcprojects} taskview={true} />;
        })}
      </TableBody>
    </Table>
  );
}
