import { useParams } from "react-router-dom";

const ShowVideo = () => {
    const {video} = useParams()
    return ( <div className="container bg-light">
        <div className="row">
        <video controls autoPlay >
            <source src={`/videos/${video}.mp4`} type="video/mp4" />
            your website doesn't support this type of videos
        </video>
        </div>
    </div> );
}
 
export default ShowVideo;