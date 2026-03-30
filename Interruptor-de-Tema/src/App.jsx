import TemaDinamico from "./components/TemaDinamico";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.appWrapper}>
      <header className={styles.topBar}>
        <h1>Configurações de Interface</h1>
      </header>

      <main className={styles.conteudoPrincipal}>
        <TemaDinamico />
      </main>

      <footer className={styles.rodape}>
        <p>Prática de React: Hooks e Estilização Condicional</p>
      </footer>
    </div>
  );
}

export default App;
