import { Link } from "react-router-dom";

const Register = () => {
    return ( 
        <div className="container">
            <div className="row justify-content-center mt-5">
                <div className="col-5">
                    <form action="" method="post">
                        <div className="mb-3">
                            <label htmlFor="" className="form-label">Nom Complet</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="" className="form-label">Email</label>
                            <input type="email" className="form-control" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="" className="form-label">mot de pass</label>
                            <input type="password" className="form-control" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="" className="form-label">cofirmer le mot de pass</label>
                            <input type="password_confirmation" className="form-control" />
                        </div>
                        <div className="d-grid">
                            <button className="btn btn-outline-primary">Creer un Compte</button>
                        </div>
                        <small className="text-muted">si vous avez un compte <Link to="/Login">connecter</Link> </small>

                    </form>
                </div>
            </div>
        </div>
     );
}
 
export default Register;