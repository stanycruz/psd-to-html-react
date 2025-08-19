import React from 'react'
import { PsdUploader } from './components/PsdUploader'

export default function App() {
  return (
    <div style={{fontFamily: 'system-ui, Arial', padding: 16}}>
      <h1>PSD → HTML (MVP)</h1>
      <p>
        Este é um MVP em React + TypeScript. Ele tenta ler o PSD, listar camadas e extrair textos.
        Em seguida, gera um HTML + CSS simples com posicionamento absoluto, priorizando camadas de texto.
        Observação: renderização fiel de camadas gráficas complexas requer etapas adicionais.
      </p>
      <PsdUploader />
    </div>
  )
}
