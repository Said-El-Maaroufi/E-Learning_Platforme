import { Link } from "react-router-dom";

const Login = () => {
    return ( <div className="container">
            <div className="row justify-content-center mt-5">
                <div className="col-6">
                    <form action="" method="post">
                        
                        <div className="mb-3">
                            <label htmlFor="" className="form-label">Email</label>
                            <input type="email" className="form-control" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="" className="form-label">mot de pass</label>
                            <input type="password" className="form-control" />
                        </div>
                        <small className="mb-3">
                            <input type="checkbox" className="me-2" name="" id="" />
                            <label htmlFor="" className="form-label">Se souvenir de moi</label>
                        </small>

                       
                        <div className="d-grid">
                            <button className="btn btn-outline-primary">Connecter</button>
                        </div>
                        <small className="text-muted">si ne déja pas un compte <Link to="/register">creer un compte</Link> </small>
                    </form>
                </div>
            </div>
        </div> );
}
 
export default Login;<div className="container">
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
                    </form>
                </div>
            </div>
        </div>