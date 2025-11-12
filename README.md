# Lista de Ramais

Arquivos:

- `index.html` - interface principal com filtros e upload de logo.
- `styles.css` - estilos leves personalizados.
- `script.js` - dados, filtros e renderização.

Como usar:

1. Abra o `index.html` no seu navegador (duplo clique ou arraste para o navegador).
2. Use o campo "Logo da empresa" para fazer upload de uma imagem; ela aparecerá no cabeçalho.
3. Filtre por nome ou por ramal no campo correspondente. Clique em "Limpar filtros" para resetar.

Observações:

- A lista é estática embutida em `script.js`. Para atualizar/adicionar ramais, edite o array `ramais`.
- O filtro por ramal faz correspondência parcial (por exemplo, buscar "31" mostrará ramais com "31" em seus números).
