const EmailAdapter = require('./EmailAdapter');
const SMSAdapter = require('./SMSAdapter');
const WebPushAdapter = require('./WebPushAdapter');
const WhatsAppAdapter = require('./WhatsAppAdapter');

const createAdapters = (config) => {
  return {
    email: new EmailAdapter({
      host: config.SMTP_HOST,
      port: config.SMTP_PORT,
      secure: config.SMTP_SECURE === 'true',
      user: config.SMTP_USER,
      pass: config.SMTP_PASS,
      from: config.SMTP_FROM,
      baseUrl: config.BASE_URL || (config.PORT ? `http://localhost:${config.PORT}` : 'http://localhost:5000'),
    }),
    sms: new SMSAdapter({
      accountSid: config.TWILIO_ACCOUNT_SID,
      authToken: config.TWILIO_AUTH_TOKEN,
      phoneNumber: config.TWILIO_PHONE_NUMBER,
    }),
    webpush: new WebPushAdapter({
      publicKey: config.VAPID_PUBLIC_KEY,
      privateKey: config.VAPID_PRIVATE_KEY,
      subject: config.VAPID_SUBJECT,
    }),
    whatsapp: new WhatsAppAdapter({
      accountSid: config.TWILIO_ACCOUNT_SID,
      authToken: config.TWILIO_AUTH_TOKEN,
      whatsappNumber: config.TWILIO_WHATSAPP_NUMBER,
      baseUrl: config.BASE_URL || (config.PORT ? `http://localhost:${config.PORT}` : 'http://localhost:5000'),
    }),
  };
};

module.exports = {
  EmailAdapter,
  SMSAdapter,
  WebPushAdapter,
  WhatsAppAdapter,
  createAdapters,
};







