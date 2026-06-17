import Button from "../components/Button";
import Input from "../components/Input";

function Login() {

  const handleLogin = () => {
    alert("Login clicked");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
      <div className="w-full max-w-md rounded-2xl bg-white/10 p-8 shadow-2xl border border-white/10">
        <h1 className="text-3xl font-bold text-center">SkyWeb AI OS</h1>

        <p className="text-center text-slate-300 mt-2">
          Login to manage your agency
        </p>

        <div className="mt-8 space-y-4">
          <Input type="email" placeholder="Email address" />
          <Input type="password" placeholder="Password" />
          <Button text="Login" onClick={handleLogin} />
        </div>
      </div>
    </div>
  );
}

export default Login;