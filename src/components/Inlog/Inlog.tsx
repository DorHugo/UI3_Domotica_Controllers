import "./Inlog.scss";
import {useState} from "react";
import {AccountType} from "../../model/User/Account.ts";

export function LoginPage() {
    const [role, setRole] = useState<AccountType | null>(null);

    const handleLogin = (role:AccountType) => {
        setRole(role);
        console.log(role.toString());
    };

    if (role) {
        return (
            <div className="login-page-container">
                <div className="domotica-login-card welcome-message-container">
                    <h1>Welkom {role === AccountType.Admin ? "Admin" : "Gebruiker"}!</h1>
                    <p>Je bent succesvol ingelogd als {role.toString()}.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="login-page-container">
            <div className="domotica-login-card">
                <h1>Domotica Management</h1>
                <p>Kies je rol om in te loggen:</p>
                <div className="role-selection-buttons">
                    <button className="modern-login-button" onClick={() => handleLogin(AccountType.Admin)}>
                        Admin
                    </button>
                    <button className="modern-login-button" onClick={() => handleLogin(AccountType.User)}>
                        Gebruiker
                    </button>
                </div>
            </div>
        </div>
    );
}