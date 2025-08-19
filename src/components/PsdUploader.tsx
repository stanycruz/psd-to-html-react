import React, { useState } from 'react'
import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import { readPsd, type Layer } from 'ag-psd'

type LayerInfo = {
  name: string
  left: number
  top: number
  right: number
  bottom: number
  text?: string
  visible: boolean
}

type MyLayer = Layer & { visible?: boolean }

function flattenLayers(node: MyLayer | undefined, acc: LayerInfo[] = []): LayerInfo[] {
  if (!node) return acc

  const children = (node.children || []) as MyLayer[]
  for (const child of children) {
    const { name, left, top, right, bottom, text, visible } = child
    if (
      typeof left === 'number' && typeof top === 'number' &&
      typeof right === 'number' && typeof bottom === 'number'
    ) {
      acc.push({
        name: String(name ?? 'Layer'),
        left, top, right, bottom,
        text: text?.text ?? undefined,
        visible: visible !== false
      })
    }

    if (child?.children?.length) {
      flattenLayers(child, acc)
    }
  }
  return acc
}

export const PsdUploader: React.FC = () => {
  const [layers, setLayers] = useState<LayerInfo[] | null>(null)
  const [docSize, setDocSize] = useState<{width:number;height:number} | null>(null)
  const [fileName, setFileName] = useState<string>('document')

  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setFileName(file.name.replace(/\.psd$/i, '') || 'document')

    const buf = await file.arrayBuffer()
    // ag-psd espera Uint8Array
    const psd = readPsd(new Uint8Array(buf), { skipLayerImageData: true })
    const width = psd.width || 0
    const height = psd.height || 0
    setDocSize({ width, height })

    const flat = flattenLayers(psd)
    setLayers(flat)
  }

  async function exportHtml() {
    if (!layers || !docSize) return

    const css = `/* Gerado automaticamente */
.psd-canvas { position: relative; width: ${docSize.width}px; height: ${docSize.height}px; background: #fff; overflow: hidden; }
.psd-layer { position: absolute; white-space: pre-wrap; box-sizing: border-box; }
.psd-text { font: 16px/1.4 Arial, sans-serif; color: #000; }
`

    // Gera HTML com camadas posicionadas
    const divs = layers
      .filter(l => l.visible)
      .map(l => {
        const w = l.right - l.left
        const h = l.bottom - l.top
        const style = `left:${l.left}px;top:${l.top}px;width:${w}px;height:${h}px;`
        const content = (l.text && l.text.trim().length > 0)
          ? `<div class="psd-layer psd-text" style="${style}">${escapeHtml(l.text)}</div>`
          : `<div class="psd-layer" style="${style};border:1px dashed #ccc;"></div>`
        return content
      })
      .join('\n')

    const html = `<!doctype html>
<html lang="pt-br">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${fileName} – Export PSD</title>
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <div class="psd-canvas">
${indent(divs, 6)}
    </div>
  </body>
</html>`

    const zip = new JSZip()
    zip.file('index.html', html)
    zip.file('styles.css', css)

    const blob = await zip.generateAsync({ type: 'blob' })
    saveAs(blob, `${fileName}-export.zip`)
  }

  return (
    <div style={{marginTop: 16}}>
      <input type="file" accept=".psd" onChange={onChange} />
      {docSize && (
        <p style={{marginTop: 8}}>Documento: {docSize.width} × {docSize.height}px</p>
      )}
      {layers && (
        <>
          <p><strong>Camadas detectadas:</strong> {layers.length}</p>
          <div style={{maxHeight: 240, overflow: 'auto', border: '1px solid #ddd', padding: 8}}>
            <ol>
              {layers.map((l) => (
                <li key={`${l.name}-${l.left}-${l.top}`}>
                  <code>{l.name}</code> — [{l.left},{l.top}] → [{l.right},{l.bottom}] 
                  {l.text ? ' (texto)' : ''} {l.visible ? '' : ' (oculta)'}
                </li>
              ))}
            </ol>
          </div>
          <button style={{marginTop: 12}} onClick={exportHtml}>Exportar HTML + CSS</button>
          <p style={{marginTop: 8, fontSize: 12, opacity: 0.8}}>
            * MVP: camadas não textuais são exportadas como caixas vazias (tracejadas). Para rasterizar imagens de camadas será preciso
            habilitar leitura de dados de imagem e compor em canvas (etapa futura).
          </p>
        </>
      )}
    </div>
  )
}

// helpers

function indent(s: string, spaces = 2) {
  const pad = ' '.repeat(spaces)
  return s.split('\n').map(line => pad + line).join('\n')
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
