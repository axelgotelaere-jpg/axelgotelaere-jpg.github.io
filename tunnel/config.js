// Configuration publique de Tunnel. Vide = mode démo (aucune donnée réelle).
// Quand le moteur Supabase est en ligne, remplis ces valeurs (elles sont publiques par nature :
// ne mets JAMAIS ici la clé « service_role », les clés Twilio ou UFCalendar).
window.TUNNEL_CONFIG = {
  supabaseUrl: '',      // ex. https://abcd1234.supabase.co
  supabaseKey: '',      // clé « publishable » (ou « anon ») du projet Supabase
  vapidPublic: '',      // clé publique VAPID pour les notifications
  functionsUrl: '',     // ex. https://abcd1234.supabase.co/functions/v1 (page ops)
};
