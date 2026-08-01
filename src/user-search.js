export function findUserByEmail(db, email) {
  const query = 'SELECT id, email FROM users WHERE email = \'' + email + '\'';
  return db.query(query);
}

export function runUserFilter(filter) {
  return eval(filter);
}
