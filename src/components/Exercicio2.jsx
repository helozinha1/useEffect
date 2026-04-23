import { useState, useEffect } from 'react';
import styles from './Exercicio2.module.css';

export function Exercicio2() {
  const [cupom, setCupom] = useState("");

  // Faça aqui o useEffect que roda apenas quando o usuário digitar PROMO10
  useEffect(() => {
    if (cupom === "PROMO67") {
      alert("Parabéns! Você ganhou um 67% de desconto!");
    }
  }, [cupom]);

  

  return (
    <div className={styles.container}>
      <h2>Cupom de Desconto</h2>
      <input 
        type="text" 
        placeholder="Digite seu cupom"
        value={cupom}
        onChange={(e) => setCupom(e.target.value)}
        className={styles.input}
      />
      <p>Dica: Tente 'PROMO67'</p>
    </div>
  );
}