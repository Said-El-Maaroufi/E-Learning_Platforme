import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const CourseDetail = ({course}) => {

    const {id} = useParams()
    let res = course.filter((c) => c.id == id)
    return ( 
        

            res.map((c) => (

                
                <div className="container">
                    <h1>{c.titre}</h1>
            <div className="row ">
            <img src={c.image} alt="not-found" srcset="" />
            </div>
            <div className="row">
                {c.videos.map((v) => (
                    <p >
                    <Link to={`/videos/${v}`}>{v}</Link>
                    </p>
                ))}
            </div>
            
            </div>
            ))
         
)
    

     
}
 
export default CourseDetail;