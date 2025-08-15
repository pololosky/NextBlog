import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content text-center flex-col">
        <h1 className="text-3xl mt-3 mb-3 font-bold">Inscrivez-vous !</h1>
        <SignUp />
      </div>
    </div>
  );
}
