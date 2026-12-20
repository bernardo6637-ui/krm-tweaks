# KRM TWEAKS — Fase 1

Aplicativo Windows (Electron) + servidor de licenças (Node). Esta é a **Fase 1**; leia "O que existe hoje".

## O que existe hoje
| Pronto e testado | Pronto, **ainda não testado em Windows real** | Não existe ainda |
|---|---|---|
| Servidor: login, cadastro com key, keys (validade, uso único/múltiplo, revogação), bloqueio, vínculo ao PC, histórico (16 testes automáticos) | Scanner de hardware (PowerShell/CIM), uso de GPU, `nvidia-smi` | Fase 2: backup/restauração, Windows Tweaks, Debloat, Diagnóstico, Otimizações |
| Interface: abertura, login/cadastro, dashboard, painel admin, conta, configurações | Instalador .exe (gerado pelo GitHub Actions) | Fase 3: jogos, AMD/NVIDIA/CPU/BIOS/RAM/SSD/Rede, PC Upgrade, FPS Monitor |
| Normalização dos dados de hardware (5 testes) | Armazenamento da sessão (DPAPI via `safeStorage`) | Temperatura da CPU (exige leitor de sensores) |

Os módulos da Fase 2 e 3 aparecem no menu, mas a página diz claramente que ainda não existem. Nenhum botão finge funcionar.

## 1. Subir o servidor de licenças
Requer Node 22.5+ (usa o SQLite embutido, sem dependências nativas).
```bash
cd server && npm install
KRM_ADMIN_PASSWORD='sua-senha-forte' npm start     # cria a conta admin "krm" no primeiro start
```
- A senha **nunca** fica no código: só o hash (scrypt) vai para o banco. Se `KRM_ADMIN_PASSWORD` faltar, uma senha aleatória é gerada e mostrada uma única vez no console.
- Em produção coloque atrás de HTTPS (Caddy/nginx/Cloudflare) e use `KRM_TRUST_PROXY=1`. Sem HTTPS, senhas e keys trafegam em texto puro.
- Faça backup de `server/data/` (banco + `server.secret`). Perder o `server.secret` invalida todas as keys.
- Hospedagem: qualquer VPS com Node (Oracle Free, Hetzner, Railway, Render…).

## 2. Apontar o app para o servidor
Edite `app/config.default.json` (`serverUrl`) **antes** de gerar o instalador. O usuário também pode mudar em Configurações.

## 3. Gerar o .exe
1. Suba esta pasta para um repositório no GitHub.
2. Aba **Actions → Build KRM TWEAKS (Windows) → Run workflow**.
3. Baixe o instalador em *Artifacts* (`KRM-TWEAKS-Setup-<versão>.exe`).

Sem assinatura de código o Windows SmartScreen avisa "editor desconhecido". Para remover o aviso é preciso um certificado de assinatura (compra à parte).

## 4. Desenvolvimento
```bash
npm install && npm test         # scanner + servidor
npm run server                  # servidor local em :3000
npm start                       # app (fora do Windows usa hardware SIMULADO, com aviso na tela)
python3 app/dev/ui_smoke.py     # teste de interface com Chromium (precisa de playwright)
```

## Segurança implementada
Senhas com scrypt · keys guardadas só como HMAC (a key completa aparece uma vez, ao gerar) · validação e consumo de key em transação (sem corrida) · bloqueio após 5 senhas erradas · limite de requisições · sessão derrubada ao bloquear/trocar senha · conta presa a 1 PC (o admin libera) · token de sessão fica no processo principal e criptografado em disco · interface sem `innerHTML` com dados externos, CSP estrita e `contextIsolation`.

## Limitações conhecidas
- Temperatura de CPU e FPS real exigem componentes extras (leitor de sensores, PresentMon): previstos nas próximas fases.
- A VRAM vem do registro do driver; a chipset é **inferida** do nome da placa-mãe e marcada assim na tela.
- Logos oficiais de jogos são marcas registradas: você precisa fornecer os arquivos.
