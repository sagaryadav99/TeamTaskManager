import { Button } from "@/components/ui/button";
import {
  Card,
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
}: {
  id: string;
  title: string;
  description: string;
}) {
  const navigate = useNavigate();
  function onclickhandler() {
    navigate(`/project/${id}`);
  }
  return (
    <Card size="sm" className="min-w-xs">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardFooter>
        <Button
          variant="outline"
          size="sm"
          className="w-full"
          onClick={onclickhandler}
        >
          Enter
        </Button>
      </CardFooter>
    </Card>
  );
}
