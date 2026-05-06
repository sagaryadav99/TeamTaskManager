import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

export function ProjectCard({
  id,
  title,
  description,
  members,
}: {
  id: string;
  title: string;
  description: string;
  members: { userId: string; role: string }[];
}) {
  const navigate = useNavigate();
  function onclickhandler() {
    navigate(`/project/${id}`);
  }
  return (
    <Card size="sm" className="min-w-xs">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {members.length} member{members.length > 1 ? "s" : null}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>{description}</p>
      </CardContent>
      <CardFooter>
        <Button
          variant="outline"
          size="sm"
          className="w-full cursor-pointer"
          onClick={onclickhandler}
        >
          Enter
        </Button>
      </CardFooter>
    </Card>
  );
}
