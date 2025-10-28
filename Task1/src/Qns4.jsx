import cat from './Cat.avif'
import video from './Video.mp4'
import audio from './Audio.mp3'
export function Qns4(){
    return(
        <>
          <img id='img' src={cat} />
           <video controls id='vid'>
             <source src={video} />
           </video>
           
           <audio controls id='aud'>
             <source src={audio} /> 
           </audio>

        </>
    )
}