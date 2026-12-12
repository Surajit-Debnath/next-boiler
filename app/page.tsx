import type { ReactNode } from "react";
export default function Home() {
  return (
    <div>
      <Button>signup</Button>
      <Button>signin</Button>
    </div>
  );
}
function Button({children}: { children: ReactNode }){
  return <button className="bg-blue-500">{children}</button>
}
