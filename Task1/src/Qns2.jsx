export function Qns2(){
    var names=["shashi","lovvie","shan","chinnu"]
    return(
       <ul>
        {
            names.map((name)=>(
                <li key={name}>{name}</li>
            ))
        }

       </ul>
    )
}
