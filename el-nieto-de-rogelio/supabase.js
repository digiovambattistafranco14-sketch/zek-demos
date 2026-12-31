/* Conexión con Supabase: de ahí salen los precios y el stock que se cambian en /admin.
   Mientras esté vacío, la web usa los precios de datos.js y el panel funciona en modo de prueba.

   clave: SOLO la publicable (empieza con sb_publishable_). La secreta (sb_secret_) no va nunca acá:
   este archivo lo puede ver cualquiera. */
window.NIETO_BASE = {
  url: 'https://hhvtyzgaldfpctvrjxwh.supabase.co',
  clave: 'sb_publishable_mUmdS8QjODZ4K2ZW9dSFpg_ZCyzgnbg'
};
