// Configuration publique de Tunnel. Vide = mode démo (aucune donnée réelle).
// Ces valeurs sont publiques par nature : ne mets JAMAIS ici la clé « service_role » / « sb_secret_ »,
// les clés Twilio ou UFCalendar.
window.TUNNEL_CONFIG = {
  supabaseUrl: 'https://cslxyxscldkuxmqjbogv.supabase.co',
  supabaseKey: 'sb_publishable_pETdX4Og7VlI7MSzucjhZg_dT_A1pA7',   // clé « publishable » (protégée par les règles RLS)
  vapidPublic: 'BKq2g7GFr_5SmaIDXgwlqBoMzu7M3zX16r5sjjYyaCi-lm2gO66o1e4sMxJvVpbqq7Ylx_2i5VaXE89QFtq2zh8',
  functionsUrl: 'https://cslxyxscldkuxmqjbogv.supabase.co/functions/v1',
  callerId: '+1 435 538 1191',   // numéro provisoire (TWILIO_FROM) ; à remplacer par le +33 1 62 04 52 36 une fois acheté
};
