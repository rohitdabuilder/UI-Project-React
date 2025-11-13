import NavBar from "./navbar"
import Page1Content from "./Page1Content"

function Section1 (props){
  console.log(props.users);
  
  return(
    <div className="h-screen w-full">
      <NavBar />
      <Page1Content users={props.users} />
    </div>
    
  )
}

export default Section1