import RightCard from "./RightCard";



function  RightContent(props) {
  console.log(props);
  
  return ( 
  <div id="right" className="h-full rounded-4xl overflow-x-auto  flex flex-nowrap gap-10 p-6 p w-2/3">
    {props.users.map((elem,idx)=>{
      return <RightCard key={idx} id={idx} color={elem.color} img={elem.img} tag={elem.tag} /> 
    })}
   
  </div> 
  );
}

export default RightContent ;