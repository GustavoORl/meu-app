import React from "react";
import "../styles/FeatureSection.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb } from '@fortawesome/free-regular-svg-icons';
import { faLayerGroup, faComments, faLock, faSliders, faPanorama, faCode } from '@fortawesome/free-solid-svg-icons';



function FeatureSection() {

    return (
        <div className="section-wrapper">
            <div className="separation"></div>

            <div className="section-container">
                <div className="section">
                    <div className="intro-section">
                        <div className="badge">
                            <FontAwesomeIcon icon={faLightbulb} style={{ color: "#4528dc", }} />
                            <p>Caracteristicas Premium</p>
                        </div>
                        <div className="section-title">
                            <h1>Funcionalidades Inclusas</h1>
                        </div>
                        <div className="section-description">
                            Descubra as funcionalidades exclusivas do App que o 
                            diferenciam da concorrência, projetadas para oferecer 
                            desempenho incomparável e experiências de usuário perfeitas.
                        </div>
                    </div>
                    <div className="section-cards">
                        <div className="card">
                            <FontAwesomeIcon icon={faLayerGroup} size="3x" style={{color: "#74C0FC",}}  />
                            <h3>Totalmente funcional</h3>
                            <p>Desfrute de um conjunto completo de funcionalidades concebidas para proporcionar experiências de utilizador perfeitas.</p>
                        </div>
                        <div className="card">
                            <FontAwesomeIcon icon={faComments} size="3x" style={{color: "#ff470a",}} />
                            <h3>Chat ao vivo</h3>
                            <p>Conecte-se com seu público em tempo real para obter suporte e engajamento instantâneos.</p>
                        </div>
                        <div className="card">
                            <FontAwesomeIcon icon={faLock} size="3x" style={{color: "#781df0ff",}} />
                            <h3>Dados seguros</h3>
                            <p>Proteja suas informações com medidas de segurança e criptografia líderes do setor.</p>
                        </div>
                        <div className="card">
                            <FontAwesomeIcon icon={faSliders} size="3x" style={{color: "#ff772eff",}} />
                            <h3>Fácil de personalizar</h3>
                            <p>Personalize suas landing pages sem esforço com opções de customização fáceis de usar.</p>
                        </div>
                        <div className="card">
                            <FontAwesomeIcon icon={faPanorama} size="3x" style={{color: "#63E6BE",}} />
                            <h3>Design responsivo</h3>
                            <p>Garanta que suas páginas tenham uma aparência incrível em qualquer dispositivo com layouts totalmente responsivos.</p>
                        </div>
                        <div className="card">
                            <FontAwesomeIcon icon={faCode} size="3x" />
                            <h3>Documentação de ajuda</h3>
                            <p>Acesse guias e recursos completos para aproveitar ao máximo os recursos do sApp.</p>

                        </div>
                    </div>



                </div>

            </div>
        </div>
    )

}
export default FeatureSection;