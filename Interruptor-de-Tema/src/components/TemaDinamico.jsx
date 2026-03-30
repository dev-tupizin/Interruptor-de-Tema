import { useState } from "react";
import styles from "./TemaDinamico.module.css";

function TemaDinamico() {
  // Estado booleano: false = Light Mode, true = Dark Mode
  const [modoEscuro, setModoEscuro] = useState(false);

  // Função que inverte o booleano a cada clique
  const alternarTema = () => {
    setModoEscuro(!modoEscuro);
  };

  return (
    <div className={`${styles.containerBase} ${modoEscuro ? styles.containerDark : styles.containerLight}`}>
      <div className={styles.card}>
        <h1>{modoEscuro ? "Boa Noite! 🌙" : "Bom Dia! ☀️"}</h1>
        <p>Clique no botão abaixo para alterar o tema da aplicação.</p>

        <button onClick={alternarTema} className={styles.botao}>
          Mudar para o Modo {modoEscuro ? "Claro" : "Escuro"}
        </button>
      </div>
    </div>
  );
}

export default TemaDinamico;
