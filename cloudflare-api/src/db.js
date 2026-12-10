export function normalizeParams(params = []) {
  return params.map((v) => (v === undefined ? null : v));
}

export async function query(db, sql, params = []) {
  const res = await db.prepare(sql).bind(...normalizeParams(params)).all();
  return res.results || [];
}

export async function get(db, sql, params = []) {
  return db.prepare(sql).bind(...normalizeParams(params)).first();
}

export async function run(db, sql, params = []) {
  return db.prepare(sql).bind(...normalizeParams(params)).run();
}
