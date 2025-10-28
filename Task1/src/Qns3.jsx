import cat from './Cat.avif'
import dog from './assets/Dog.jpg'
export function Qns3(){
    var names=[{name:"cat",image:cat},{name:"dog",image:dog}] 
    return(
       <>
        {
          names.map((name)=>(
            <div>
            <p id='para4'>image name is {name.name}</p>
            <img id='image' src={name.image} />
            </div>
            
          ))
        }
            
       </>
    )
}