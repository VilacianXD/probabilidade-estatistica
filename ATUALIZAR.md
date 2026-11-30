# Como republicar o site Probabilidade e Estatística

Site: https://vilacianxd.github.io/probabilidade-estatistica/
Repositório (público): https://github.com/VilacianXD/probabilidade-estatistica
Fonte: `H:\Meu Drive\2º semestre\Probabilidade e Estatística\site\` (a letra do drive pode mudar).

## Passo a passo (PowerShell)

1. No Drive, gere as páginas e confira (`python _tools/build.py`, verificar, testar). Depois copie só o que é publicável (nunca `_antigo`, `_fonte`, `_tools`, `DESIGN.md`):

```powershell
$src="H:\Meu Drive\2º semestre\Probabilidade e Estatística\site"; $dst="C:\Users\bruno\Site-Probabilidade-Estatistica"
Copy-Item "$src\index.html","$src\a*.html" $dst -Force
foreach($d in 'css','js','data','assets'){ Copy-Item "$src\$d" $dst -Recurse -Force }
```

2. Commit e push:

```powershell
cd C:\Users\bruno\Site-Probabilidade-Estatistica
git add -A
git commit -m "Atualiza o site"
git push
```

3. Espere cerca de 1 minuto e abra o link. Se não mudar, use Ctrl+F5.

## Observações
- Arquivo apagado no Drive: apague também aqui antes do `git add -A`.
- O GitHub Pages diferencia maiúsculas de minúsculas nos nomes de arquivo.
- O progresso dos exercícios fica no navegador de cada pessoa (localStorage); não vai para o GitHub.
