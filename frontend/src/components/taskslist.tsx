import type { Tasks } from "@/interfaces/projectinterface";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "./ui/table";
import { Taskrow } from "./taskrow";

export function TasksList({
  tasks,
  fethcprojects,
}: {
  tasks: Tasks[];
  fethcprojects: () => void;
  taskview: boolean;
}) {
  return (
    <>
      <p className="text-lg font-bold uppercase tracking-widest text-white mb-3">
        My tasks
      </p>
      <div className="border rounded-lg">
        <Table className="max-w-full">
          <TableHeader>
            <TableRow>
              <TableHead>Task</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Assigned By</TableHead>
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
        {tasks.length === 0 ? (
          <div className="text-xs font-medium text-muted-foreground text-center mt-2">
            you don't have any tasks
          </div>
        ) : null}
      </div>
    </>
  );
}
