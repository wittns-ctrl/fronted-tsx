interface Props{
    Username:string;
    role:string;
}
const Header = ({Username,role}:Props) => {
  return (
    <div>
        <div className="Heading">
         <h1>MarketPlace Overview</h1>
        </div>
        <div className="input">
            <input type="text" placeholder="Search"/>
        </div>
        <div>
       <div className="Avatar">{Username.slice(0,2)}</div>
       <div className="profile">
        <h2>{Username}</h2>
        <span>{role}</span>
       </div>
        </div>
    </div>
  )
}

export default Header
