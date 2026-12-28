// La connexion à Supabase : crée « base », utilisé par les autres fichiers.
// Cette étape ne lit et n'écrit aucune donnée.
// (La bibliothèque est chargée avant par la balise script du CDN jsdelivr,
//  et config.js doit être chargé avant ce fichier.)

const base = supabase.createClient(SUPABASE_URL, SUPABASE_CLE);
