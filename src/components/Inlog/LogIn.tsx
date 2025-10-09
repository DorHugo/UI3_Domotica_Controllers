import "./LogIn.scss";
import { Link } from "react-router-dom";

export function LoginPage() {
    return (
        <div className="login-page-container">
            <div className="domotica-login-card">
                <h1>Domotica Management</h1>
                <p>Kies je rol om in te loggen:</p>
                <div className="role-selection-buttons">
                    <Link to="/admin/floors" className="modern-login-button">
                        Admin
                    </Link>
                    <Link to="/admin/floors" className="modern-login-button">
                        Gebruiker
                    </Link>
                </div>
            </div>
        </div>
    );
}