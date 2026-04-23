import Sidebar from "./components/Siderbar"
import {Users,LayoutDashboard,BadgeInfo,Settings,FolderKanban } from "lucide-react"

const options =[
  {id:1,name:"Dashboard",icon:<LayoutDashboard />},
  {id:2,name:"Vendors",icon:<Users />},
  {id:3,name:"Products",icon:<FolderKanban />},
  {id:4,name:"settings",icon:<Settings />},
  {id:5,name:"Help",icon:<BadgeInfo />},

]

const App = () => {
  return (
   <div className="sidebar">
        <div className="logo">
        <h1>Nexus</h1>
      </div>

    {options.map(item=>(<Sidebar
    key={item.id}
    name={item.name}
    icon={item.icon}
    />))}
    
   </div>
  
  )
}

export default App
