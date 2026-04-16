import { useState, useEffect } from 'react';
import styles from './Exercicio1.module.css';

export function Exercicio1() {
  const [contador, setContador] = useState(0);

  // Faça aqui o useEffect que roda apenas quando o componente "nasce"
  useEffect(() => {
    console.log("Componente montado");
  }, []); // O array vazio [] indica que o efeito deve rodar apenas uma vez, quando o componente é montado



  // Faça aqui o useEffect que roda toda vez que o 'contador' muda
  useEffect(() => {
    console.log(`O contador mudou para: ${contador}`);
  }, [contador]); // O array [contador] indica que o efeito deve rodar toda vez que o valor de 'contador' mudar

  

  return (
    <div className={styles.container}>
      <h2>Contador de Cliques</h2>
      <p className={styles.valor}>{contador}</p>
      <button onClick={() => setContador(contador + 1)}>Incrementar</button>
    </div>
  );
}