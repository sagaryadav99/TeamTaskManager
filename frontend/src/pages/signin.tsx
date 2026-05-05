import { Button } from "@/components/ui/button";
import axios from "axios";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
export function Signin() {
  const navigate = useNavigate();
  const usernameref = useRef<HTMLInputElement>(null);
  const passwordref = useRef<HTMLInputElement>(null);
  const [invalid, setInvalid] = useState(false);
  const [errmessage, setErrormessage] = useState<string | null>(null);
  async function onclickhandler() {
    const username = usernameref.current?.value;
    const password = passwordref.current?.value;
    try {
      const result = await axios.post("http://localhost:3000/api/user/signin", {
        username,
        password,
      });
      localStorage.setItem("token", result.data.token);
      navigate("/dashboard");
    } catch (e: any) {
      setInvalid(true);
      if (axios.isAxiosError(e)) {
        setErrormessage(e.response?.data.message ?? "login failed");
      } else {
        setErrormessage("something went wrong");
      }
    }
  }
  return (
    <div className="flex justify-center items-center my-20">
      <Card className="w-full max-w-sm bg-neutral-400">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter username, password below to login to your account
          </CardDescription>
          <CardAction>
            <Button variant="link">Sign Up</Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  ref={usernameref}
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input
                  id="password"
                  type="password"
                  ref={passwordref}
                  required
                />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col bg-neutral-400">
          <Button
            type="button"
            className="w-full cursor-pointer"
            onClick={onclickhandler}
          >
            Login
          </Button>
          {invalid ? <div>{errmessage}</div> : null}
        </CardFooter>
      </Card>
    </div>
  );
}
