import { Language } from '@/contexts/LanguageContext';

export interface EmergencyNumber {
  type: 'police' | 'ambulance' | 'psychological';
  number: string;
  name: string;
}

export const emergencyNumbers: Record<Language, EmergencyNumber[]> = {
  pl: [
    { type: 'police', number: '112', name: 'Numer alarmowy' },
    { type: 'police', number: '997', name: 'Policja' },
    { type: 'ambulance', number: '999', name: 'Pogotowie ratunkowe' },
    { type: 'psychological', number: '116 123', name: 'Telefon Zaufania dla Dorosłych' },
    { type: 'psychological', number: '116 111', name: 'Telefon Zaufania dla Dzieci i Młodzieży' },
  ],
  en: [
    { type: 'police', number: '999', name: 'Emergency Services (UK)' },
    { type: 'police', number: '911', name: 'Emergency Services (US)' },
    { type: 'ambulance', number: '999', name: 'Ambulance (UK)' },
    { type: 'ambulance', number: '911', name: 'Ambulance (US)' },
    { type: 'psychological', number: '116 123', name: 'Samaritans (UK)' },
    { type: 'psychological', number: '988', name: 'Suicide & Crisis Lifeline (US)' },
  ],
  de: [
    { type: 'police', number: '110', name: 'Polizei' },
    { type: 'ambulance', number: '112', name: 'Rettungsdienst' },
    { type: 'psychological', number: '0800 111 0 111', name: 'Telefonseelsorge' },
    { type: 'psychological', number: '0800 111 0 222', name: 'Telefonseelsorge (Alternative)' },
  ],
  nl: [
    { type: 'police', number: '112', name: 'Alarmnummer' },
    { type: 'police', number: '0900-8844', name: 'Politie (niet spoed)' },
    { type: 'ambulance', number: '112', name: 'Ambulance' },
    { type: 'psychological', number: '113', name: 'Zelfmoordpreventie' },
    { type: 'psychological', number: '0800-0113', name: '113 Zelfmoordpreventie (gratis)' },
  ],
  ru: [
    { type: 'police', number: '112', name: 'Единый номер экстренных служб' },
    { type: 'police', number: '102', name: 'Полиция' },
    { type: 'ambulance', number: '103', name: 'Скорая помощь' },
    { type: 'psychological', number: '8-800-2000-122', name: 'Телефон доверия' },
  ],
  uk: [
    { type: 'police', number: '102', name: 'Поліція' },
    { type: 'ambulance', number: '103', name: 'Швидка допомога' },
    { type: 'ambulance', number: '112', name: 'Єдиний номер екстрених служб' },
    { type: 'psychological', number: '7333', name: 'Лайфлайн Україна' },
    { type: 'psychological', number: '0 800 500 335', name: 'Гаряча лінія з питань психічного здоров\'я' },
  ],
  pt: [
    { type: 'police', number: '112', name: 'Número Europeu de Emergência' },
    { type: 'police', number: '190', name: 'Polícia (Brasil)' },
    { type: 'ambulance', number: '112', name: 'Emergência Médica' },
    { type: 'ambulance', number: '192', name: 'SAMU (Brasil)' },
    { type: 'psychological', number: '188', name: 'CVV - Centro de Valorização da Vida' },
  ],
  it: [
    { type: 'police', number: '112', name: 'Numero Unico Emergenze' },
    { type: 'police', number: '113', name: 'Polizia' },
    { type: 'ambulance', number: '118', name: 'Emergenza Sanitaria' },
    { type: 'psychological', number: '800 274 274', name: 'Telefono Amico' },
  ],
  es: [
    { type: 'police', number: '112', name: 'Emergencias' },
    { type: 'police', number: '091', name: 'Policía Nacional' },
    { type: 'ambulance', number: '061', name: 'Emergencias Sanitarias' },
    { type: 'psychological', number: '024', name: 'Línea de Atención a la Conducta Suicida' },
    { type: 'psychological', number: '717 003 717', name: 'Teléfono de la Esperanza' },
  ],
  fr: [
    { type: 'police', number: '17', name: 'Police' },
    { type: 'ambulance', number: '15', name: 'SAMU' },
    { type: 'ambulance', number: '112', name: 'Numéro d\'urgence européen' },
    { type: 'psychological', number: '3114', name: 'Numéro national de prévention du suicide' },
    { type: 'psychological', number: '01 45 39 40 00', name: 'SOS Amitié' },
  ],
  sv: [
    { type: 'police', number: '112', name: 'Nödnummer' },
    { type: 'police', number: '114 14', name: 'Polisen (icke akut)' },
    { type: 'ambulance', number: '112', name: 'Ambulans' },
    { type: 'psychological', number: '90101', name: 'Mind Självmordslinjen' },
  ],
  no: [
    { type: 'police', number: '112', name: 'Nødnummer' },
    { type: 'police', number: '02800', name: 'Politiet' },
    { type: 'ambulance', number: '113', name: 'Medisinsk nødhjelp' },
    { type: 'psychological', number: '116 123', name: 'Mental Helse' },
  ],
};

export function getEmergencyNumbers(language: Language): EmergencyNumber[] {
  return emergencyNumbers[language] || emergencyNumbers['en'];
}
