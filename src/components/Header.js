import React from "react";
import "../styles/Header.css";

function Header(){

    return(
        
            <nav className="header-navbar">
                <div className="header-wrapper">
                <div className="header-logo">
                    <a href="#">LOGO</a>
                </div>
                <div>
                    <ul className="nav-itens">
                        <li><a>Home</a></li>
                        <li><a>Sobre nós</a></li>
                        <li><a>Produtos</a></li>
                        <li><a>Contato</a></li>
                    </ul>
                </div>
                </div>
            </nav>
        
    )

}

export default Header;