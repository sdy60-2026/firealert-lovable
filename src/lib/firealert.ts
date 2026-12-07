export type ScenarioId = 'normal' | 'possible' | 'official';
export const scenarios = {
  normal: { temperature: 28, humidity: 48, smoke: false, title: 'Κανονικές συνθήκες', status: 'Χαμηλός κίνδυνος', short: 'Όλα είναι καλά', message: 'Δεν ανιχνεύτηκε καπνός. Οι συνθήκες στην περιοχή σας είναι κανονικές.', label: 'Κανονική λειτουργία', tone: 'safe', alertTitle: 'Κανονικές συνθήκες', area: 'Καμία ένδειξη καπνού στην περιοχή Χανίων', level: 'Επίπεδο κινδύνου: Χαμηλό (βάσει αισθητήρων)', confirmation: 'Κανένα ενεργό συμβάν' },
  possible: { temperature: 39, humidity: 19, smoke: true, title: 'Πιθανή πυρκαγιά', status: 'Αυξημένος κίνδυνος', short: 'Ανίχνευση καπνού', message: 'Οι αισθητήρες ανίχνευσαν καπνό. Η ένδειξη δεν έχει επιβεβαιωθεί από τις αρχές.', label: 'Μη επιβεβαιωμένη ένδειξη αισθητήρων', tone: 'warning', alertTitle: 'Πιθανός κίνδυνος πυρκαγιάς', area: 'Ένδειξη καπνού στα Περιβόλια', level: 'Επίπεδο κινδύνου: Αυξημένο (βάσει αισθητήρων)', confirmation: 'Μη επιβεβαιωμένο συμβάν' },
  official: { temperature: 39, humidity: 19, smoke: true, title: 'Επίσημη προειδοποίηση', status: 'Υψηλός κίνδυνος', short: 'Προειδοποίηση έκτακτης ανάγκης', message: 'Φανταστική επίσημη προειδοποίηση: πυρκαγιά στην περιοχή. Ακολουθήστε τις οδηγίες προστασίας.', label: 'Φανταστική επίσημη προειδοποίηση · Προσομοίωση', tone: 'danger', alertTitle: 'Επίσημη προειδοποίηση πυρκαγιάς', area: 'Πυρκαγιά στην περιοχή Περιβολίων (φανταστικό σενάριο)', level: 'Επίπεδο κινδύνου: Υψηλό', confirmation: 'Επιβεβαιωμένο συμβάν · Προσομοίωση' },
} as const;
export const stations = [
  { id: 1, name: 'Περβόλια', description: 'Δασική ζώνη Περβολίων', lat: 35.474, lng: 23.982, code: 'FA–01' },
  { id: 2, name: 'Μουρνιές', description: 'Νότια Μουρνιών', lat: 35.477, lng: 24.020, code: 'FA–02' },
  { id: 3, name: 'Νεροκούρου', description: 'Πλαγιά Νεροκούρου', lat: 35.468, lng: 24.045, code: 'FA–03' },
] as const;
export function getMeasurements(scenario: ScenarioId) {
  const { temperature, humidity, smoke } = scenarios[scenario];
  return { temperature, humidity, smoke };
}
export type PhoneScreen = 'home' | 'map' | 'safety' | 'warnings';
export const phoneSafety = ['Παραμείνετε σε εγρήγορση.', 'Ακολουθήστε τις επίσημες οδηγίες του 112.', 'Αποφύγετε περιοχές με καπνό.', 'Προετοιμαστείτε για πιθανή απομάκρυνση.', 'Αν κινδυνεύετε άμεσα, καλέστε το 112.'];
export function incidentArea(scenario: ScenarioId) { return scenario === 'normal' ? 'Χανιά · Καμία ενεργή προειδοποίηση' : 'Περιβόλια, Χανιά'; }
