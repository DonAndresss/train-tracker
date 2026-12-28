export class ApiError extends Error {
  constructor(kind, detail = '') {
    super(detail || kind);
    this.kind = kind;
  }
}

export function errorText(err) {
  switch (err && err.kind) {
    case 'network': return 'Pas de connexion au réseau.';
    case 'auth': return 'Clé API PRIM refusée ou absente du relais.';
    case 'format': return 'Réponse inattendue de l’API PRIM (format modifié ?).';
    case 'http': return 'Service PRIM indisponible (' + err.message + ').';
    default: return 'Erreur inattendue.';
  }
}
