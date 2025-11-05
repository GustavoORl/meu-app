import React from "react";
import "../styles/HeroSection.css";
import Header from "./Header";

function HeroSection() {

    return (
        <div className="hero-wrapper">
            <div className="hero-container">
                <Header></Header>
                <div className="container">
                    <div className="content-left">
                        <div className="title">
                            <h1>Conheça nossos produtos e melhore o seu negócio</h1>
                        </div>

                        <div className="description">
                            <p>
                                Cultive relacionamentos duradouros interagindo facilmente
                                com seus clientes por meio de comunicação em tempo real e
                                interações personalizadas.
                            </p>
                        </div>

                        <div className="btn-home">
                            <a href="#">Saiba Mais</a>
                        </div>
                    </div>

                    <div className="content-right">
                        <div className="form">
                            <div className="form-title">
                                <h1>COMECE GRATUITAMENTE!</h1>
                            </div>
                            <div className="form-description">
                                <p>Preencha todos os campos para que possamos obtermos
                                    algumas informações sobre você. Nunca enviaremos spam.
                                </p>
                            </div>
                            <form
                                className="formulario"
                                action="https://gmail.us1.list-manage.com/subscribe/post?u=90df41e2416746be8c3291a20&amp;id=bb9ffb6c05&amp;f_id=004004e1f0"
                                method="post"
                                target="_self"
                                noValidate
                            >
                                <input
                                    id="name"
                                    name="FNAME"
                                    type="text"
                                    placeholder="Nome"
                                />

                                <input
                                    id="lastname"
                                    name="LNAME"
                                    type="text"
                                    placeholder="Sobrenome"
                                />

                                <input
                                    id="email"
                                    name="EMAIL"
                                    type="email"
                                    placeholder="Endereço de email"
                                    required
                                />

                                {/* Campo invisível necessário pelo Mailchimp (protege contra bots) */}
                                <div style={{ position: 'absolute', left: '-5000px' }} aria-hidden="true">
                                    <input
                                        type="text"
                                        name="b_90df41e2416746be8c3291a20_bb9ffb6c05"
                                        tabIndex="-1"
                                        value=""
                                        readOnly
                                    />
                                </div>

                                <button type="submit">Enviar mensagem</button>
                            </form>

                            <div className="termos">Ao se cadastrar, você aceita nossos <span className="purple">Termos</span> e <span className="purple">Política de Privacidade.</span></div>

                        </div>
                    </div>
                </div>
            </div>
            <div className="shape-bottom">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1000 120"
                    preserveAspectRatio="none"
                    className="wave"
                >
                    <path
                        className="shape-fill"
                        fill="#FFFFFF"
                        d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7
                        c75.8,32.2,133.7,44.5,192.6,49.7c23.6,2.1,48.7,3.5,103.4-2.5
                        c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3
                        c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4
                        c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"
                    ></path>
                </svg>

            </div>
        </div>
    )
}

export default HeroSection;


