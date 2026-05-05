import { Button } from "./button";
import { useNavigate } from "react-router-dom";
export function Header() {
  const navigate = useNavigate();
  return (
    <div className="flex justify-between items-center px-8 bg-slate-700">
      <div className="font-bold text-white">Team Task Manager</div>
      <div className="flex">
        <Button
          className="cursor-pointer"
          onClick={() => {
            navigate("/signup");
          }}
        >
          signup
        </Button>
        <Button
          className="cursor-pointer"
          onClick={() => {
            navigate("/signin");
          }}
        >
          signin
        </Button>
      </div>
    </div>
  );
}
