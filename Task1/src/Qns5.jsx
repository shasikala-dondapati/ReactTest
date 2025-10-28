import Datas from './Data.json'
export function Qns5(){
    return(
        <div>
            {
                
           Datas.products.map((item)=>(
            <div>
            <p id="para1">this is product name {item.name}</p>
            <p id='para2'>this is product price {item.price}</p>
            <p id='para3'>this is product description {item.description}</p>
            </div>
           ))

           }
               
        </div>
    )
}