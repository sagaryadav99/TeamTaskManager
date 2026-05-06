import { Button } from "./button";
import { useNavigate } from "react-router-dom";
export function Header() {
  const navigate = useNavigate();
  return (
    <div className="flex justify-between items-center px-8 py-2 bg-mist-900">
      <div
        className="font-bold text-white cursor-pointer"
        onClick={() => {
          navigate("/");
        }}
      >
        Team Task Manager
      </div>
      <div className="flex gap-2">
        <Button
          className="cursor-pointer bg-emerald-600 text-white px-6 py-2.5 rounded-md font-medium hover:bg-emerald-700 transition"
          onClick={() => {
            navigate("/signup");
          }}
        >
          signup
        </Button>
        <Button
          className="cursor-pointer bg-background border text-white px-6 py-2.5 rounded-md font-medium hover:bg-muted transition"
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
