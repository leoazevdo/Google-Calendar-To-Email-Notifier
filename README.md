![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=google-apps-script&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)

# 📅 Google Calendar Auto-Notifier

Este projeto é uma solução de automação robusta desenvolvida com **Google Apps Script** para otimizar a comunicação de calendários institucionais ou corporativos.

## 🚀 Proposta do Projeto
Muitas instituições sofrem com a falta de sincronia ao atualizar calendários compartilhados. Este script elimina o "ruído" na comunicação, enviando e-mails formatados automaticamente toda vez que um evento é criado, editado ou removido, garantindo que toda a equipe esteja na mesma página.

## ✨ Funcionalidades
- **Monitoramento Inteligente:** Detecta alterações em tempo real ou em intervalos programados.
- **Identidade Visual Dinâmica:** E-mails em HTML com cores que indicam o tipo de ação:
  - 🔵 **Azul**: Novo Evento.
  - 🟠 **Laranja**: Alteração de Horário/Descrição.
  - 🔴 **Vermelho**: Evento Cancelado/Removido.
- **Persistência de Dados:** Utiliza `PropertiesService` para comparar o estado atual da agenda com o estado anterior, evitando envios duplicados.
- **Suporte a Timezones e Localização:** Configurado para o formato de data brasileiro (`pt-BR`).

## 🛠️ Tecnologias Utilizadas
- [Google Apps Script](https://developers.google.com/apps-script)
- [Google Calendar API](https://developers.google.com/calendar)
- [JavaScript (ES6+)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)

## 📖 Como Implementar
1. Acesse o [Google Apps Script](https://script.google.com/).
2. Crie um novo projeto e cole o código contido no arquivo `Codigo.gs` deste repositório.
3. Substitua a constante `CALENDAR_ID` pelo ID da sua agenda (encontrado nas configurações da agenda no Google).
4. Substitua a constante `RECIPIENTS_LIST` pelos e-mails que devem receber os alertas.
5. Autorize as permissões de acesso ao Calendário e ao Gmail.
6. Configure um **Acionador (Trigger)** no ícone de relógio lateral para executar a função `monitorCalendarChanges` a cada 15 minutos (ou o tempo de sua preferência).

---
Desenvolvido por Leonardo Azevedo - Conecte-se comigo no [LinkedIn](https://www.linkedin.com/in/leoazevdo/)
