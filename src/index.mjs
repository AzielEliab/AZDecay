// SPDX-License-Identifier: Apache-2.0
const fields = {
  "assetId": {
    "type": "string",
    "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]*(?![\\s\\S])",
    "maxLength": 96
  },
  "now": {
    "type": "integer",
    "minimum": 0,
    "maximum": 9007199254740991
  },
  "lastChecked": {
    "type": "integer",
    "minimum": 0,
    "maximum": 9007199254740991
  },
  "maxAge": {
    "type": "integer",
    "minimum": 0,
    "maximum": 9007199254740991
  },
  "copies": {
    "type": "integer",
    "minimum": 0,
    "maximum": 9007199254740991
  },
  "minCopies": {
    "type": "integer",
    "minimum": 0,
    "maximum": 9007199254740991
  }
};
function valid(x) {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return false;
  const keys = Reflect.ownKeys(x);
  if (keys.length !== Object.keys(fields).length) return false;
  return Object.entries(fields).every(([k, rule]) => {
    const d = Object.getOwnPropertyDescriptor(x, k);
    if (!d || !Object.hasOwn(d, 'value')) return false;
    const v = d.value;
    if (rule.enum) return rule.enum.includes(v);
    if (rule.type === 'integer') return Number.isInteger(v) && v >= rule.minimum && v <= rule.maximum;
    if (rule.type === 'boolean') return typeof v === 'boolean';
    return typeof v === 'string' && v.length <= rule.maxLength && new RegExp(rule.pattern).test(v);
  });
}
const deny = (reason) => ({ok:false,reason,mode:'preview'});
const ok = (result) => ({ok:true,result,mode:'preview'});
export function preview(x) {
  if (!valid(x)) return deny('invalid_input');
  if (x.lastChecked > x.now || x.minCopies === 0 || x.maxAge === 0) return deny('invalid_policy');
  const reasons = [];
  if (x.now - x.lastChecked >= x.maxAge) reasons.push('verification_due');
  if (x.copies < x.minCopies) reasons.push('too_few_copies');
  return ok({assetId:x.assetId,reasons});
}
