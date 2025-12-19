/**
 * @fileoverview Automação de Notificação de Agenda via Google Apps Script.
 * Este script monitora um calendário específico e envia notificações formatadas 
 * em HTML sempre que um evento é criado, alterado ou removido.
 * * @author Leonardo Azevedo <dispositivoleo@gmail.com>
 * @version 1.0.0
 * @license MIT
 */

/** * CONFIGURAÇÕES INICIAIS
 * Substitua os valores abaixo pelos seus dados antes de executar.
 */
const CALENDAR_ID = 'SEU_ID_DA_AGENDA@group.calendar.google.com'; 
const RECIPIENTS_LIST = 'exemplo@dominio.com, exemplo2@dominio.com';

/**
 * Monitora mudanças na agenda e gerencia o estado dos eventos
 */
function monitorCalendarChanges() {
  const cal = CalendarApp.getCalendarById(CALENDAR_ID);
  
  if (!cal) {
    console.error("Erro: Agenda não encontrada. Verifique o CALENDAR_ID nas configurações.");
    return;
  }

  const now = new Date();
  const future = new Date(now.getTime() + (365 * 24 * 60 * 60 * 1000)); // Monitoramento para 1 ano à frente
  
  const events = cal.getEvents(now, future);
  const properties = PropertiesService.getScriptProperties();
  
  // Recupera o estado anterior para comparação
  const lastState = JSON.parse(properties.getProperty('calendar_state') || '{}');
  const currentState = {};
  
  events.forEach(event => {
    const id = event.getId();
    const details = {
      title: event.getTitle() || "Sem título",
      description: event.getDescription() || "Sem descrição",
      start: event.getStartTime().toLocaleString('pt-BR'),
      end: event.getEndTime().toLocaleString('pt-BR'),
      lastUpdated: event.getLastUpdated().getTime()
    };
    currentState[id] = details;
    
    // Lógica de comparação para novos eventos ou alterações
    if (!lastState[id]) {
      sendEmailNotification("Novo Evento Criado", details);
    } else if (lastState[id].lastUpdated !== details.lastUpdated) {
      sendEmailNotification("Evento Alterado", details);
    }
  });

  // Identifica eventos cancelados
  for (let id in lastState) {
    if (!currentState[id]) {
      sendEmailNotification("Evento Cancelado/Removido", lastState[id]);
    }
  }

  // Persiste o estado atual para a próxima execução
  properties.setProperty('calendar_state', JSON.stringify(currentState));
}

/**
 * Constrói o template HTML e envia a notificação por e-mail.
 * * @param {string} type O tipo de atualização (Novo, Alterado, Cancelado).
 * @param {Object} eventData Objeto contendo os detalhes do evento.
 */
function sendEmailNotification(type, eventData) {
  const data = eventData || {};
  const safeType = type || "Notificação";
  const safeTitle = data.title || "Sem título";
  const safeDescription = data.description || "Sem descrição";
  const safeStart = data.start || "Data não informada";

  const subject = `[AGENDA] ${safeType.toUpperCase()}: ${safeTitle}`;
  
  // Cores dinâmicas para o cabeçalho baseadas na ação
  let headerColor = '#1a73e8'; // Azul padrão (Novo)
  if (safeType.includes('Alterado')) headerColor = '#f29900'; // Laranja (Alerta)
  if (safeType.includes('Cancelado')) headerColor = '#d93025'; // Vermelho (Perigo)

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
      <div style="background-color: ${headerColor}; padding: 20px; text-align: center;">
        <h2 style="color: white; margin: 0; font-size: 18px;">Atualização de Agenda Institucional</h2>
      </div>
      
      <div style="padding: 20px; color: #3c4043;">
        <p style="font-size: 16px;">Olá,</p>
        <p>Informamos que houve uma <strong>${safeType.toLowerCase()}</strong> no cronograma oficial:</p>
        
        <div style="background-color: #f8f9fa; border-radius: 5px; padding: 15px; margin: 20px 0;">
          <p style="margin: 5px 0;"><strong>📅 Evento:</strong> ${safeTitle}</p>
          <p style="margin: 5px 0;"><strong>⏰ Data/Hora:</strong> ${safeStart}</p>
          <p style="margin: 5px 0;"><strong>📝 Descrição:</strong> ${safeDescription}</p>
        </div>
        
        <div style="text-align: center; margin-top: 30px;">
          <a href="https://calendar.google.com" style="background-color: ${headerColor}; color: white; padding: 12px 25px; text-decoration: none; border-radius: 4px; font-weight: bold;">Ver na Agenda</a>
        </div>
        
        <p style="font-size: 12px; color: #70757a; margin-top: 30px; border-top: 1px solid #e0e0e0; padding-top: 10px;">
          Esta é uma notificação automática. Por favor, não responda a este e-mail.
        </p>
      </div>
    </div>
  `;

  try {
    MailApp.sendEmail({
      to: RECIPIENTS_LIST,
      subject: subject,
      htmlBody: htmlBody
    });
    console.log(`E-mail de ${safeType} enviado com sucesso.`);
  } catch (e) {
    console.error(`Erro ao enviar e-mail: ${e.message}`);
  }
}
