// Enquiry form API settings. Fill in from the amowogbaje.com project-brief API.
window.ATELIER_FORM = {
  url: '',            // e.g. 'https://your-api.com/api/project-brief'
  format: 'form',     // 'form' = multipart (supports photos) | 'json' (photos not sent)
  headers: {},        // e.g. { 'Authorization': 'Bearer YOUR_KEY' } (do not put secret keys in public sites; use a server-side proxy)
  map: {}             // rename fields if the API expects other names, e.g. { name:'full_name', brief:'message' }
};
