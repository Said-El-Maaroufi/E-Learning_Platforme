const Courses = ({Course, course}) => {
    return ( 
    <div className="contianer p-1 bg-light">
            {course.map((c) => (
                <Course course={c}/>
            ))}
    </div> );
}
 
export default Courses;