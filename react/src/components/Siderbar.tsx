import type { ReactNode } from "react";

interface Props{
    name:string;
    icon:ReactNode;
}
const Sidebar = ({name,icon}:Props) => {
  return (
    <nav >
      <div className="correct">
      <span className="icon">{icon}</span> 
      <span className="name">{name}</span>
      </div>
    </nav>
  )
}

export default Sidebar
