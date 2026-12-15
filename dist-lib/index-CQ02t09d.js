import "./index-DEq3oXQF.js";
var H;
(function(e) {
  e.assertEqual = (s) => {
  };
  function t(s) {
  }
  e.assertIs = t;
  function r(s) {
    throw new Error();
  }
  e.assertNever = r, e.arrayToEnum = (s) => {
    const o = {};
    for (const i of s)
      o[i] = i;
    return o;
  }, e.getValidEnumValues = (s) => {
    const o = e.objectKeys(s).filter((a) => typeof s[s[a]] != "number"), i = {};
    for (const a of o)
      i[a] = s[a];
    return e.objectValues(i);
  }, e.objectValues = (s) => e.objectKeys(s).map(function(o) {
    return s[o];
  }), e.objectKeys = typeof Object.keys == "function" ? (s) => Object.keys(s) : (s) => {
    const o = [];
    for (const i in s)
      Object.prototype.hasOwnProperty.call(s, i) && o.push(i);
    return o;
  }, e.find = (s, o) => {
    for (const i of s)
      if (o(i))
        return i;
  }, e.isInteger = typeof Number.isInteger == "function" ? (s) => Number.isInteger(s) : (s) => typeof s == "number" && Number.isFinite(s) && Math.floor(s) === s;
  function n(s, o = " | ") {
    return s.map((i) => typeof i == "string" ? `'${i}'` : i).join(o);
  }
  e.joinValues = n, e.jsonStringifyReplacer = (s, o) => typeof o == "bigint" ? o.toString() : o;
})(H || (H = {}));
var Un;
(function(e) {
  e.mergeShapes = (t, r) => ({
    ...t,
    ...r
    // second overwrites first
  });
})(Un || (Un = {}));
const $ = H.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]), Ae = (e) => {
  switch (typeof e) {
    case "undefined":
      return $.undefined;
    case "string":
      return $.string;
    case "number":
      return Number.isNaN(e) ? $.nan : $.number;
    case "boolean":
      return $.boolean;
    case "function":
      return $.function;
    case "bigint":
      return $.bigint;
    case "symbol":
      return $.symbol;
    case "object":
      return Array.isArray(e) ? $.array : e === null ? $.null : e.then && typeof e.then == "function" && e.catch && typeof e.catch == "function" ? $.promise : typeof Map < "u" && e instanceof Map ? $.map : typeof Set < "u" && e instanceof Set ? $.set : typeof Date < "u" && e instanceof Date ? $.date : $.object;
    default:
      return $.unknown;
  }
}, m = H.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
class Ze extends Error {
  get errors() {
    return this.issues;
  }
  constructor(t) {
    super(), this.issues = [], this.addIssue = (n) => {
      this.issues = [...this.issues, n];
    }, this.addIssues = (n = []) => {
      this.issues = [...this.issues, ...n];
    };
    const r = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, r) : this.__proto__ = r, this.name = "ZodError", this.issues = t;
  }
  format(t) {
    const r = t || function(o) {
      return o.message;
    }, n = { _errors: [] }, s = (o) => {
      for (const i of o.issues)
        if (i.code === "invalid_union")
          i.unionErrors.map(s);
        else if (i.code === "invalid_return_type")
          s(i.returnTypeError);
        else if (i.code === "invalid_arguments")
          s(i.argumentsError);
        else if (i.path.length === 0)
          n._errors.push(r(i));
        else {
          let a = n, c = 0;
          for (; c < i.path.length; ) {
            const u = i.path[c];
            c === i.path.length - 1 ? (a[u] = a[u] || { _errors: [] }, a[u]._errors.push(r(i))) : a[u] = a[u] || { _errors: [] }, a = a[u], c++;
          }
        }
    };
    return s(this), n;
  }
  static assert(t) {
    if (!(t instanceof Ze))
      throw new Error(`Not a ZodError: ${t}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, H.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(t = (r) => r.message) {
    const r = {}, n = [];
    for (const s of this.issues)
      if (s.path.length > 0) {
        const o = s.path[0];
        r[o] = r[o] || [], r[o].push(t(s));
      } else
        n.push(t(s));
    return { formErrors: n, fieldErrors: r };
  }
  get formErrors() {
    return this.flatten();
  }
}
Ze.create = (e) => new Ze(e);
const Ar = (e, t) => {
  let r;
  switch (e.code) {
    case m.invalid_type:
      e.received === $.undefined ? r = "Required" : r = `Expected ${e.expected}, received ${e.received}`;
      break;
    case m.invalid_literal:
      r = `Invalid literal value, expected ${JSON.stringify(e.expected, H.jsonStringifyReplacer)}`;
      break;
    case m.unrecognized_keys:
      r = `Unrecognized key(s) in object: ${H.joinValues(e.keys, ", ")}`;
      break;
    case m.invalid_union:
      r = "Invalid input";
      break;
    case m.invalid_union_discriminator:
      r = `Invalid discriminator value. Expected ${H.joinValues(e.options)}`;
      break;
    case m.invalid_enum_value:
      r = `Invalid enum value. Expected ${H.joinValues(e.options)}, received '${e.received}'`;
      break;
    case m.invalid_arguments:
      r = "Invalid function arguments";
      break;
    case m.invalid_return_type:
      r = "Invalid function return type";
      break;
    case m.invalid_date:
      r = "Invalid date";
      break;
    case m.invalid_string:
      typeof e.validation == "object" ? "includes" in e.validation ? (r = `Invalid input: must include "${e.validation.includes}"`, typeof e.validation.position == "number" && (r = `${r} at one or more positions greater than or equal to ${e.validation.position}`)) : "startsWith" in e.validation ? r = `Invalid input: must start with "${e.validation.startsWith}"` : "endsWith" in e.validation ? r = `Invalid input: must end with "${e.validation.endsWith}"` : H.assertNever(e.validation) : e.validation !== "regex" ? r = `Invalid ${e.validation}` : r = "Invalid";
      break;
    case m.too_small:
      e.type === "array" ? r = `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} ${e.minimum} element(s)` : e.type === "string" ? r = `String must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} ${e.minimum} character(s)` : e.type === "number" ? r = `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : e.type === "bigint" ? r = `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : e.type === "date" ? r = `Date must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(e.minimum))}` : r = "Invalid input";
      break;
    case m.too_big:
      e.type === "array" ? r = `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} ${e.maximum} element(s)` : e.type === "string" ? r = `String must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} ${e.maximum} character(s)` : e.type === "number" ? r = `Number must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : e.type === "bigint" ? r = `BigInt must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : e.type === "date" ? r = `Date must be ${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(e.maximum))}` : r = "Invalid input";
      break;
    case m.custom:
      r = "Invalid input";
      break;
    case m.invalid_intersection_types:
      r = "Intersection results could not be merged";
      break;
    case m.not_multiple_of:
      r = `Number must be a multiple of ${e.multipleOf}`;
      break;
    case m.not_finite:
      r = "Number must be finite";
      break;
    default:
      r = t.defaultError, H.assertNever(e);
  }
  return { message: r };
};
let hi = Ar;
function mi() {
  return hi;
}
const gi = (e) => {
  const { data: t, path: r, errorMaps: n, issueData: s } = e, o = [...r, ...s.path || []], i = {
    ...s,
    path: o
  };
  if (s.message !== void 0)
    return {
      ...s,
      path: o,
      message: s.message
    };
  let a = "";
  const c = n.filter((u) => !!u).slice().reverse();
  for (const u of c)
    a = u(i, { data: t, defaultError: a }).message;
  return {
    ...s,
    path: o,
    message: a
  };
};
function b(e, t) {
  const r = mi(), n = gi({
    issueData: t,
    data: e.data,
    path: e.path,
    errorMaps: [
      e.common.contextualErrorMap,
      // contextual error map is first priority
      e.schemaErrorMap,
      // then schema-bound map if available
      r,
      // then global override map
      r === Ar ? void 0 : Ar
      // then global default map
    ].filter((s) => !!s)
  });
  e.common.issues.push(n);
}
class ye {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(t, r) {
    const n = [];
    for (const s of r) {
      if (s.status === "aborted")
        return q;
      s.status === "dirty" && t.dirty(), n.push(s.value);
    }
    return { status: t.value, value: n };
  }
  static async mergeObjectAsync(t, r) {
    const n = [];
    for (const s of r) {
      const o = await s.key, i = await s.value;
      n.push({
        key: o,
        value: i
      });
    }
    return ye.mergeObjectSync(t, n);
  }
  static mergeObjectSync(t, r) {
    const n = {};
    for (const s of r) {
      const { key: o, value: i } = s;
      if (o.status === "aborted" || i.status === "aborted")
        return q;
      o.status === "dirty" && t.dirty(), i.status === "dirty" && t.dirty(), o.value !== "__proto__" && (typeof i.value < "u" || s.alwaysSet) && (n[o.value] = i.value);
    }
    return { status: t.value, value: n };
  }
}
const q = Object.freeze({
  status: "aborted"
}), ht = (e) => ({ status: "dirty", value: e }), be = (e) => ({ status: "valid", value: e }), Vn = (e) => e.status === "aborted", Fn = (e) => e.status === "dirty", tt = (e) => e.status === "valid", Yt = (e) => typeof Promise < "u" && e instanceof Promise;
var R;
(function(e) {
  e.errToObj = (t) => typeof t == "string" ? { message: t } : t || {}, e.toString = (t) => typeof t == "string" ? t : t?.message;
})(R || (R = {}));
class je {
  constructor(t, r, n, s) {
    this._cachedPath = [], this.parent = t, this.data = r, this._path = n, this._key = s;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const Hn = (e, t) => {
  if (tt(t))
    return { success: !0, data: t.value };
  if (!e.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const r = new Ze(e.common.issues);
      return this._error = r, this._error;
    }
  };
};
function L(e) {
  if (!e)
    return {};
  const { errorMap: t, invalid_type_error: r, required_error: n, description: s } = e;
  if (t && (r || n))
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return t ? { errorMap: t, description: s } : { errorMap: (i, a) => {
    const { message: c } = e;
    return i.code === "invalid_enum_value" ? { message: c ?? a.defaultError } : typeof a.data > "u" ? { message: c ?? n ?? a.defaultError } : i.code !== "invalid_type" ? { message: a.defaultError } : { message: c ?? r ?? a.defaultError };
  }, description: s };
}
let F = class {
  get description() {
    return this._def.description;
  }
  _getType(t) {
    return Ae(t.data);
  }
  _getOrReturnCtx(t, r) {
    return r || {
      common: t.parent.common,
      data: t.data,
      parsedType: Ae(t.data),
      schemaErrorMap: this._def.errorMap,
      path: t.path,
      parent: t.parent
    };
  }
  _processInputParams(t) {
    return {
      status: new ye(),
      ctx: {
        common: t.parent.common,
        data: t.data,
        parsedType: Ae(t.data),
        schemaErrorMap: this._def.errorMap,
        path: t.path,
        parent: t.parent
      }
    };
  }
  _parseSync(t) {
    const r = this._parse(t);
    if (Yt(r))
      throw new Error("Synchronous parse encountered promise.");
    return r;
  }
  _parseAsync(t) {
    const r = this._parse(t);
    return Promise.resolve(r);
  }
  parse(t, r) {
    const n = this.safeParse(t, r);
    if (n.success)
      return n.data;
    throw n.error;
  }
  safeParse(t, r) {
    const n = {
      common: {
        issues: [],
        async: r?.async ?? !1,
        contextualErrorMap: r?.errorMap
      },
      path: r?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: t,
      parsedType: Ae(t)
    }, s = this._parseSync({ data: t, path: n.path, parent: n });
    return Hn(n, s);
  }
  "~validate"(t) {
    const r = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: t,
      parsedType: Ae(t)
    };
    if (!this["~standard"].async)
      try {
        const n = this._parseSync({ data: t, path: [], parent: r });
        return tt(n) ? {
          value: n.value
        } : {
          issues: r.common.issues
        };
      } catch (n) {
        n?.message?.toLowerCase()?.includes("encountered") && (this["~standard"].async = !0), r.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: t, path: [], parent: r }).then((n) => tt(n) ? {
      value: n.value
    } : {
      issues: r.common.issues
    });
  }
  async parseAsync(t, r) {
    const n = await this.safeParseAsync(t, r);
    if (n.success)
      return n.data;
    throw n.error;
  }
  async safeParseAsync(t, r) {
    const n = {
      common: {
        issues: [],
        contextualErrorMap: r?.errorMap,
        async: !0
      },
      path: r?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: t,
      parsedType: Ae(t)
    }, s = this._parse({ data: t, path: n.path, parent: n }), o = await (Yt(s) ? s : Promise.resolve(s));
    return Hn(n, o);
  }
  refine(t, r) {
    const n = (s) => typeof r == "string" || typeof r > "u" ? { message: r } : typeof r == "function" ? r(s) : r;
    return this._refinement((s, o) => {
      const i = t(s), a = () => o.addIssue({
        code: m.custom,
        ...n(s)
      });
      return typeof Promise < "u" && i instanceof Promise ? i.then((c) => c ? !0 : (a(), !1)) : i ? !0 : (a(), !1);
    });
  }
  refinement(t, r) {
    return this._refinement((n, s) => t(n) ? !0 : (s.addIssue(typeof r == "function" ? r(n, s) : r), !1));
  }
  _refinement(t) {
    return new nt({
      schema: this,
      typeName: g.ZodEffects,
      effect: { type: "refinement", refinement: t }
    });
  }
  superRefine(t) {
    return this._refinement(t);
  }
  constructor(t) {
    this.spa = this.safeParseAsync, this._def = t, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (r) => this["~validate"](r)
    };
  }
  optional() {
    return Oe.create(this, this._def);
  }
  nullable() {
    return st.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return rt.create(this);
  }
  promise() {
    return tr.create(this, this._def);
  }
  or(t) {
    return Xt.create([this, t], this._def);
  }
  and(t) {
    return er.create(this, t, this._def);
  }
  transform(t) {
    return new nt({
      ...L(this._def),
      schema: this,
      typeName: g.ZodEffects,
      effect: { type: "transform", transform: t }
    });
  }
  default(t) {
    const r = typeof t == "function" ? t : () => t;
    return new qr({
      ...L(this._def),
      innerType: this,
      defaultValue: r,
      typeName: g.ZodDefault
    });
  }
  brand() {
    return new Di({
      typeName: g.ZodBranded,
      type: this,
      ...L(this._def)
    });
  }
  catch(t) {
    const r = typeof t == "function" ? t : () => t;
    return new Lr({
      ...L(this._def),
      innerType: this,
      catchValue: r,
      typeName: g.ZodCatch
    });
  }
  describe(t) {
    const r = this.constructor;
    return new r({
      ...this._def,
      description: t
    });
  }
  pipe(t) {
    return nn.create(this, t);
  }
  readonly() {
    return Ur.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
const yi = /^c[^\s-]{8,}$/i, _i = /^[0-9a-z]+$/, vi = /^[0-9A-HJKMNP-TV-Z]{26}$/i, bi = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, wi = /^[a-z0-9_-]{21}$/i, ki = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, Si = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, Ti = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, xi = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let Cr;
const $i = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Ri = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, Ii = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Ei = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Pi = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Ci = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, Vs = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", Oi = new RegExp(`^${Vs}$`);
function Fs(e) {
  let t = "[0-5]\\d";
  e.precision ? t = `${t}\\.\\d{${e.precision}}` : e.precision == null && (t = `${t}(\\.\\d+)?`);
  const r = e.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${r}`;
}
function Zi(e) {
  return new RegExp(`^${Fs(e)}$`);
}
function Ni(e) {
  let t = `${Vs}T${Fs(e)}`;
  const r = [];
  return r.push(e.local ? "Z?" : "Z"), e.offset && r.push("([+-]\\d{2}:?\\d{2})"), t = `${t}(${r.join("|")})`, new RegExp(`^${t}$`);
}
function zi(e, t) {
  return !!((t === "v4" || !t) && $i.test(e) || (t === "v6" || !t) && Ii.test(e));
}
function Ai(e, t) {
  if (!ki.test(e))
    return !1;
  try {
    const [r] = e.split(".");
    if (!r)
      return !1;
    const n = r.replace(/-/g, "+").replace(/_/g, "/").padEnd(r.length + (4 - r.length % 4) % 4, "="), s = JSON.parse(atob(n));
    return !(typeof s != "object" || s === null || "typ" in s && s?.typ !== "JWT" || !s.alg || t && s.alg !== t);
  } catch {
    return !1;
  }
}
function ji(e, t) {
  return !!((t === "v4" || !t) && Ri.test(e) || (t === "v6" || !t) && Ei.test(e));
}
let Jn = class mt extends F {
  _parse(t) {
    if (this._def.coerce && (t.data = String(t.data)), this._getType(t) !== $.string) {
      const o = this._getOrReturnCtx(t);
      return b(o, {
        code: m.invalid_type,
        expected: $.string,
        received: o.parsedType
      }), q;
    }
    const n = new ye();
    let s;
    for (const o of this._def.checks)
      if (o.kind === "min")
        t.data.length < o.value && (s = this._getOrReturnCtx(t, s), b(s, {
          code: m.too_small,
          minimum: o.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: o.message
        }), n.dirty());
      else if (o.kind === "max")
        t.data.length > o.value && (s = this._getOrReturnCtx(t, s), b(s, {
          code: m.too_big,
          maximum: o.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: o.message
        }), n.dirty());
      else if (o.kind === "length") {
        const i = t.data.length > o.value, a = t.data.length < o.value;
        (i || a) && (s = this._getOrReturnCtx(t, s), i ? b(s, {
          code: m.too_big,
          maximum: o.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: o.message
        }) : a && b(s, {
          code: m.too_small,
          minimum: o.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: o.message
        }), n.dirty());
      } else if (o.kind === "email")
        Ti.test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
          validation: "email",
          code: m.invalid_string,
          message: o.message
        }), n.dirty());
      else if (o.kind === "emoji")
        Cr || (Cr = new RegExp(xi, "u")), Cr.test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
          validation: "emoji",
          code: m.invalid_string,
          message: o.message
        }), n.dirty());
      else if (o.kind === "uuid")
        bi.test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
          validation: "uuid",
          code: m.invalid_string,
          message: o.message
        }), n.dirty());
      else if (o.kind === "nanoid")
        wi.test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
          validation: "nanoid",
          code: m.invalid_string,
          message: o.message
        }), n.dirty());
      else if (o.kind === "cuid")
        yi.test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
          validation: "cuid",
          code: m.invalid_string,
          message: o.message
        }), n.dirty());
      else if (o.kind === "cuid2")
        _i.test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
          validation: "cuid2",
          code: m.invalid_string,
          message: o.message
        }), n.dirty());
      else if (o.kind === "ulid")
        vi.test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
          validation: "ulid",
          code: m.invalid_string,
          message: o.message
        }), n.dirty());
      else if (o.kind === "url")
        try {
          new URL(t.data);
        } catch {
          s = this._getOrReturnCtx(t, s), b(s, {
            validation: "url",
            code: m.invalid_string,
            message: o.message
          }), n.dirty();
        }
      else o.kind === "regex" ? (o.regex.lastIndex = 0, o.regex.test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
        validation: "regex",
        code: m.invalid_string,
        message: o.message
      }), n.dirty())) : o.kind === "trim" ? t.data = t.data.trim() : o.kind === "includes" ? t.data.includes(o.value, o.position) || (s = this._getOrReturnCtx(t, s), b(s, {
        code: m.invalid_string,
        validation: { includes: o.value, position: o.position },
        message: o.message
      }), n.dirty()) : o.kind === "toLowerCase" ? t.data = t.data.toLowerCase() : o.kind === "toUpperCase" ? t.data = t.data.toUpperCase() : o.kind === "startsWith" ? t.data.startsWith(o.value) || (s = this._getOrReturnCtx(t, s), b(s, {
        code: m.invalid_string,
        validation: { startsWith: o.value },
        message: o.message
      }), n.dirty()) : o.kind === "endsWith" ? t.data.endsWith(o.value) || (s = this._getOrReturnCtx(t, s), b(s, {
        code: m.invalid_string,
        validation: { endsWith: o.value },
        message: o.message
      }), n.dirty()) : o.kind === "datetime" ? Ni(o).test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
        code: m.invalid_string,
        validation: "datetime",
        message: o.message
      }), n.dirty()) : o.kind === "date" ? Oi.test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
        code: m.invalid_string,
        validation: "date",
        message: o.message
      }), n.dirty()) : o.kind === "time" ? Zi(o).test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
        code: m.invalid_string,
        validation: "time",
        message: o.message
      }), n.dirty()) : o.kind === "duration" ? Si.test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
        validation: "duration",
        code: m.invalid_string,
        message: o.message
      }), n.dirty()) : o.kind === "ip" ? zi(t.data, o.version) || (s = this._getOrReturnCtx(t, s), b(s, {
        validation: "ip",
        code: m.invalid_string,
        message: o.message
      }), n.dirty()) : o.kind === "jwt" ? Ai(t.data, o.alg) || (s = this._getOrReturnCtx(t, s), b(s, {
        validation: "jwt",
        code: m.invalid_string,
        message: o.message
      }), n.dirty()) : o.kind === "cidr" ? ji(t.data, o.version) || (s = this._getOrReturnCtx(t, s), b(s, {
        validation: "cidr",
        code: m.invalid_string,
        message: o.message
      }), n.dirty()) : o.kind === "base64" ? Pi.test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
        validation: "base64",
        code: m.invalid_string,
        message: o.message
      }), n.dirty()) : o.kind === "base64url" ? Ci.test(t.data) || (s = this._getOrReturnCtx(t, s), b(s, {
        validation: "base64url",
        code: m.invalid_string,
        message: o.message
      }), n.dirty()) : H.assertNever(o);
    return { status: n.value, value: t.data };
  }
  _regex(t, r, n) {
    return this.refinement((s) => t.test(s), {
      validation: r,
      code: m.invalid_string,
      ...R.errToObj(n)
    });
  }
  _addCheck(t) {
    return new mt({
      ...this._def,
      checks: [...this._def.checks, t]
    });
  }
  email(t) {
    return this._addCheck({ kind: "email", ...R.errToObj(t) });
  }
  url(t) {
    return this._addCheck({ kind: "url", ...R.errToObj(t) });
  }
  emoji(t) {
    return this._addCheck({ kind: "emoji", ...R.errToObj(t) });
  }
  uuid(t) {
    return this._addCheck({ kind: "uuid", ...R.errToObj(t) });
  }
  nanoid(t) {
    return this._addCheck({ kind: "nanoid", ...R.errToObj(t) });
  }
  cuid(t) {
    return this._addCheck({ kind: "cuid", ...R.errToObj(t) });
  }
  cuid2(t) {
    return this._addCheck({ kind: "cuid2", ...R.errToObj(t) });
  }
  ulid(t) {
    return this._addCheck({ kind: "ulid", ...R.errToObj(t) });
  }
  base64(t) {
    return this._addCheck({ kind: "base64", ...R.errToObj(t) });
  }
  base64url(t) {
    return this._addCheck({
      kind: "base64url",
      ...R.errToObj(t)
    });
  }
  jwt(t) {
    return this._addCheck({ kind: "jwt", ...R.errToObj(t) });
  }
  ip(t) {
    return this._addCheck({ kind: "ip", ...R.errToObj(t) });
  }
  cidr(t) {
    return this._addCheck({ kind: "cidr", ...R.errToObj(t) });
  }
  datetime(t) {
    return typeof t == "string" ? this._addCheck({
      kind: "datetime",
      precision: null,
      offset: !1,
      local: !1,
      message: t
    }) : this._addCheck({
      kind: "datetime",
      precision: typeof t?.precision > "u" ? null : t?.precision,
      offset: t?.offset ?? !1,
      local: t?.local ?? !1,
      ...R.errToObj(t?.message)
    });
  }
  date(t) {
    return this._addCheck({ kind: "date", message: t });
  }
  time(t) {
    return typeof t == "string" ? this._addCheck({
      kind: "time",
      precision: null,
      message: t
    }) : this._addCheck({
      kind: "time",
      precision: typeof t?.precision > "u" ? null : t?.precision,
      ...R.errToObj(t?.message)
    });
  }
  duration(t) {
    return this._addCheck({ kind: "duration", ...R.errToObj(t) });
  }
  regex(t, r) {
    return this._addCheck({
      kind: "regex",
      regex: t,
      ...R.errToObj(r)
    });
  }
  includes(t, r) {
    return this._addCheck({
      kind: "includes",
      value: t,
      position: r?.position,
      ...R.errToObj(r?.message)
    });
  }
  startsWith(t, r) {
    return this._addCheck({
      kind: "startsWith",
      value: t,
      ...R.errToObj(r)
    });
  }
  endsWith(t, r) {
    return this._addCheck({
      kind: "endsWith",
      value: t,
      ...R.errToObj(r)
    });
  }
  min(t, r) {
    return this._addCheck({
      kind: "min",
      value: t,
      ...R.errToObj(r)
    });
  }
  max(t, r) {
    return this._addCheck({
      kind: "max",
      value: t,
      ...R.errToObj(r)
    });
  }
  length(t, r) {
    return this._addCheck({
      kind: "length",
      value: t,
      ...R.errToObj(r)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(t) {
    return this.min(1, R.errToObj(t));
  }
  trim() {
    return new mt({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new mt({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new mt({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((t) => t.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((t) => t.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((t) => t.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((t) => t.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((t) => t.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((t) => t.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((t) => t.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((t) => t.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((t) => t.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((t) => t.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((t) => t.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((t) => t.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((t) => t.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((t) => t.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((t) => t.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((t) => t.kind === "base64url");
  }
  get minLength() {
    let t = null;
    for (const r of this._def.checks)
      r.kind === "min" && (t === null || r.value > t) && (t = r.value);
    return t;
  }
  get maxLength() {
    let t = null;
    for (const r of this._def.checks)
      r.kind === "max" && (t === null || r.value < t) && (t = r.value);
    return t;
  }
};
Jn.create = (e) => new Jn({
  checks: [],
  typeName: g.ZodString,
  coerce: e?.coerce ?? !1,
  ...L(e)
});
function Mi(e, t) {
  const r = (e.toString().split(".")[1] || "").length, n = (t.toString().split(".")[1] || "").length, s = r > n ? r : n, o = Number.parseInt(e.toFixed(s).replace(".", "")), i = Number.parseInt(t.toFixed(s).replace(".", ""));
  return o % i / 10 ** s;
}
let Bn = class jr extends F {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(t) {
    if (this._def.coerce && (t.data = Number(t.data)), this._getType(t) !== $.number) {
      const o = this._getOrReturnCtx(t);
      return b(o, {
        code: m.invalid_type,
        expected: $.number,
        received: o.parsedType
      }), q;
    }
    let n;
    const s = new ye();
    for (const o of this._def.checks)
      o.kind === "int" ? H.isInteger(t.data) || (n = this._getOrReturnCtx(t, n), b(n, {
        code: m.invalid_type,
        expected: "integer",
        received: "float",
        message: o.message
      }), s.dirty()) : o.kind === "min" ? (o.inclusive ? t.data < o.value : t.data <= o.value) && (n = this._getOrReturnCtx(t, n), b(n, {
        code: m.too_small,
        minimum: o.value,
        type: "number",
        inclusive: o.inclusive,
        exact: !1,
        message: o.message
      }), s.dirty()) : o.kind === "max" ? (o.inclusive ? t.data > o.value : t.data >= o.value) && (n = this._getOrReturnCtx(t, n), b(n, {
        code: m.too_big,
        maximum: o.value,
        type: "number",
        inclusive: o.inclusive,
        exact: !1,
        message: o.message
      }), s.dirty()) : o.kind === "multipleOf" ? Mi(t.data, o.value) !== 0 && (n = this._getOrReturnCtx(t, n), b(n, {
        code: m.not_multiple_of,
        multipleOf: o.value,
        message: o.message
      }), s.dirty()) : o.kind === "finite" ? Number.isFinite(t.data) || (n = this._getOrReturnCtx(t, n), b(n, {
        code: m.not_finite,
        message: o.message
      }), s.dirty()) : H.assertNever(o);
    return { status: s.value, value: t.data };
  }
  gte(t, r) {
    return this.setLimit("min", t, !0, R.toString(r));
  }
  gt(t, r) {
    return this.setLimit("min", t, !1, R.toString(r));
  }
  lte(t, r) {
    return this.setLimit("max", t, !0, R.toString(r));
  }
  lt(t, r) {
    return this.setLimit("max", t, !1, R.toString(r));
  }
  setLimit(t, r, n, s) {
    return new jr({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: t,
          value: r,
          inclusive: n,
          message: R.toString(s)
        }
      ]
    });
  }
  _addCheck(t) {
    return new jr({
      ...this._def,
      checks: [...this._def.checks, t]
    });
  }
  int(t) {
    return this._addCheck({
      kind: "int",
      message: R.toString(t)
    });
  }
  positive(t) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: R.toString(t)
    });
  }
  negative(t) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: R.toString(t)
    });
  }
  nonpositive(t) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: R.toString(t)
    });
  }
  nonnegative(t) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: R.toString(t)
    });
  }
  multipleOf(t, r) {
    return this._addCheck({
      kind: "multipleOf",
      value: t,
      message: R.toString(r)
    });
  }
  finite(t) {
    return this._addCheck({
      kind: "finite",
      message: R.toString(t)
    });
  }
  safe(t) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: R.toString(t)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: R.toString(t)
    });
  }
  get minValue() {
    let t = null;
    for (const r of this._def.checks)
      r.kind === "min" && (t === null || r.value > t) && (t = r.value);
    return t;
  }
  get maxValue() {
    let t = null;
    for (const r of this._def.checks)
      r.kind === "max" && (t === null || r.value < t) && (t = r.value);
    return t;
  }
  get isInt() {
    return !!this._def.checks.find((t) => t.kind === "int" || t.kind === "multipleOf" && H.isInteger(t.value));
  }
  get isFinite() {
    let t = null, r = null;
    for (const n of this._def.checks) {
      if (n.kind === "finite" || n.kind === "int" || n.kind === "multipleOf")
        return !0;
      n.kind === "min" ? (r === null || n.value > r) && (r = n.value) : n.kind === "max" && (t === null || n.value < t) && (t = n.value);
    }
    return Number.isFinite(r) && Number.isFinite(t);
  }
};
Bn.create = (e) => new Bn({
  checks: [],
  typeName: g.ZodNumber,
  coerce: e?.coerce || !1,
  ...L(e)
});
class St extends F {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte;
  }
  _parse(t) {
    if (this._def.coerce)
      try {
        t.data = BigInt(t.data);
      } catch {
        return this._getInvalidInput(t);
      }
    if (this._getType(t) !== $.bigint)
      return this._getInvalidInput(t);
    let n;
    const s = new ye();
    for (const o of this._def.checks)
      o.kind === "min" ? (o.inclusive ? t.data < o.value : t.data <= o.value) && (n = this._getOrReturnCtx(t, n), b(n, {
        code: m.too_small,
        type: "bigint",
        minimum: o.value,
        inclusive: o.inclusive,
        message: o.message
      }), s.dirty()) : o.kind === "max" ? (o.inclusive ? t.data > o.value : t.data >= o.value) && (n = this._getOrReturnCtx(t, n), b(n, {
        code: m.too_big,
        type: "bigint",
        maximum: o.value,
        inclusive: o.inclusive,
        message: o.message
      }), s.dirty()) : o.kind === "multipleOf" ? t.data % o.value !== BigInt(0) && (n = this._getOrReturnCtx(t, n), b(n, {
        code: m.not_multiple_of,
        multipleOf: o.value,
        message: o.message
      }), s.dirty()) : H.assertNever(o);
    return { status: s.value, value: t.data };
  }
  _getInvalidInput(t) {
    const r = this._getOrReturnCtx(t);
    return b(r, {
      code: m.invalid_type,
      expected: $.bigint,
      received: r.parsedType
    }), q;
  }
  gte(t, r) {
    return this.setLimit("min", t, !0, R.toString(r));
  }
  gt(t, r) {
    return this.setLimit("min", t, !1, R.toString(r));
  }
  lte(t, r) {
    return this.setLimit("max", t, !0, R.toString(r));
  }
  lt(t, r) {
    return this.setLimit("max", t, !1, R.toString(r));
  }
  setLimit(t, r, n, s) {
    return new St({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: t,
          value: r,
          inclusive: n,
          message: R.toString(s)
        }
      ]
    });
  }
  _addCheck(t) {
    return new St({
      ...this._def,
      checks: [...this._def.checks, t]
    });
  }
  positive(t) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: R.toString(t)
    });
  }
  negative(t) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: R.toString(t)
    });
  }
  nonpositive(t) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: R.toString(t)
    });
  }
  nonnegative(t) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: R.toString(t)
    });
  }
  multipleOf(t, r) {
    return this._addCheck({
      kind: "multipleOf",
      value: t,
      message: R.toString(r)
    });
  }
  get minValue() {
    let t = null;
    for (const r of this._def.checks)
      r.kind === "min" && (t === null || r.value > t) && (t = r.value);
    return t;
  }
  get maxValue() {
    let t = null;
    for (const r of this._def.checks)
      r.kind === "max" && (t === null || r.value < t) && (t = r.value);
    return t;
  }
}
St.create = (e) => new St({
  checks: [],
  typeName: g.ZodBigInt,
  coerce: e?.coerce ?? !1,
  ...L(e)
});
let Wn = class extends F {
  _parse(t) {
    if (this._def.coerce && (t.data = !!t.data), this._getType(t) !== $.boolean) {
      const n = this._getOrReturnCtx(t);
      return b(n, {
        code: m.invalid_type,
        expected: $.boolean,
        received: n.parsedType
      }), q;
    }
    return be(t.data);
  }
};
Wn.create = (e) => new Wn({
  typeName: g.ZodBoolean,
  coerce: e?.coerce || !1,
  ...L(e)
});
class Qt extends F {
  _parse(t) {
    if (this._def.coerce && (t.data = new Date(t.data)), this._getType(t) !== $.date) {
      const o = this._getOrReturnCtx(t);
      return b(o, {
        code: m.invalid_type,
        expected: $.date,
        received: o.parsedType
      }), q;
    }
    if (Number.isNaN(t.data.getTime())) {
      const o = this._getOrReturnCtx(t);
      return b(o, {
        code: m.invalid_date
      }), q;
    }
    const n = new ye();
    let s;
    for (const o of this._def.checks)
      o.kind === "min" ? t.data.getTime() < o.value && (s = this._getOrReturnCtx(t, s), b(s, {
        code: m.too_small,
        message: o.message,
        inclusive: !0,
        exact: !1,
        minimum: o.value,
        type: "date"
      }), n.dirty()) : o.kind === "max" ? t.data.getTime() > o.value && (s = this._getOrReturnCtx(t, s), b(s, {
        code: m.too_big,
        message: o.message,
        inclusive: !0,
        exact: !1,
        maximum: o.value,
        type: "date"
      }), n.dirty()) : H.assertNever(o);
    return {
      status: n.value,
      value: new Date(t.data.getTime())
    };
  }
  _addCheck(t) {
    return new Qt({
      ...this._def,
      checks: [...this._def.checks, t]
    });
  }
  min(t, r) {
    return this._addCheck({
      kind: "min",
      value: t.getTime(),
      message: R.toString(r)
    });
  }
  max(t, r) {
    return this._addCheck({
      kind: "max",
      value: t.getTime(),
      message: R.toString(r)
    });
  }
  get minDate() {
    let t = null;
    for (const r of this._def.checks)
      r.kind === "min" && (t === null || r.value > t) && (t = r.value);
    return t != null ? new Date(t) : null;
  }
  get maxDate() {
    let t = null;
    for (const r of this._def.checks)
      r.kind === "max" && (t === null || r.value < t) && (t = r.value);
    return t != null ? new Date(t) : null;
  }
}
Qt.create = (e) => new Qt({
  checks: [],
  coerce: e?.coerce || !1,
  typeName: g.ZodDate,
  ...L(e)
});
class Gn extends F {
  _parse(t) {
    if (this._getType(t) !== $.symbol) {
      const n = this._getOrReturnCtx(t);
      return b(n, {
        code: m.invalid_type,
        expected: $.symbol,
        received: n.parsedType
      }), q;
    }
    return be(t.data);
  }
}
Gn.create = (e) => new Gn({
  typeName: g.ZodSymbol,
  ...L(e)
});
class Kn extends F {
  _parse(t) {
    if (this._getType(t) !== $.undefined) {
      const n = this._getOrReturnCtx(t);
      return b(n, {
        code: m.invalid_type,
        expected: $.undefined,
        received: n.parsedType
      }), q;
    }
    return be(t.data);
  }
}
Kn.create = (e) => new Kn({
  typeName: g.ZodUndefined,
  ...L(e)
});
let Yn = class extends F {
  _parse(t) {
    if (this._getType(t) !== $.null) {
      const n = this._getOrReturnCtx(t);
      return b(n, {
        code: m.invalid_type,
        expected: $.null,
        received: n.parsedType
      }), q;
    }
    return be(t.data);
  }
};
Yn.create = (e) => new Yn({
  typeName: g.ZodNull,
  ...L(e)
});
class Qn extends F {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(t) {
    return be(t.data);
  }
}
Qn.create = (e) => new Qn({
  typeName: g.ZodAny,
  ...L(e)
});
let Xn = class extends F {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(t) {
    return be(t.data);
  }
};
Xn.create = (e) => new Xn({
  typeName: g.ZodUnknown,
  ...L(e)
});
let Me = class extends F {
  _parse(t) {
    const r = this._getOrReturnCtx(t);
    return b(r, {
      code: m.invalid_type,
      expected: $.never,
      received: r.parsedType
    }), q;
  }
};
Me.create = (e) => new Me({
  typeName: g.ZodNever,
  ...L(e)
});
class es extends F {
  _parse(t) {
    if (this._getType(t) !== $.undefined) {
      const n = this._getOrReturnCtx(t);
      return b(n, {
        code: m.invalid_type,
        expected: $.void,
        received: n.parsedType
      }), q;
    }
    return be(t.data);
  }
}
es.create = (e) => new es({
  typeName: g.ZodVoid,
  ...L(e)
});
let rt = class Kt extends F {
  _parse(t) {
    const { ctx: r, status: n } = this._processInputParams(t), s = this._def;
    if (r.parsedType !== $.array)
      return b(r, {
        code: m.invalid_type,
        expected: $.array,
        received: r.parsedType
      }), q;
    if (s.exactLength !== null) {
      const i = r.data.length > s.exactLength.value, a = r.data.length < s.exactLength.value;
      (i || a) && (b(r, {
        code: i ? m.too_big : m.too_small,
        minimum: a ? s.exactLength.value : void 0,
        maximum: i ? s.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: s.exactLength.message
      }), n.dirty());
    }
    if (s.minLength !== null && r.data.length < s.minLength.value && (b(r, {
      code: m.too_small,
      minimum: s.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: s.minLength.message
    }), n.dirty()), s.maxLength !== null && r.data.length > s.maxLength.value && (b(r, {
      code: m.too_big,
      maximum: s.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: s.maxLength.message
    }), n.dirty()), r.common.async)
      return Promise.all([...r.data].map((i, a) => s.type._parseAsync(new je(r, i, r.path, a)))).then((i) => ye.mergeArray(n, i));
    const o = [...r.data].map((i, a) => s.type._parseSync(new je(r, i, r.path, a)));
    return ye.mergeArray(n, o);
  }
  get element() {
    return this._def.type;
  }
  min(t, r) {
    return new Kt({
      ...this._def,
      minLength: { value: t, message: R.toString(r) }
    });
  }
  max(t, r) {
    return new Kt({
      ...this._def,
      maxLength: { value: t, message: R.toString(r) }
    });
  }
  length(t, r) {
    return new Kt({
      ...this._def,
      exactLength: { value: t, message: R.toString(r) }
    });
  }
  nonempty(t) {
    return this.min(1, t);
  }
};
rt.create = (e, t) => new rt({
  type: e,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: g.ZodArray,
  ...L(t)
});
function Ye(e) {
  if (e instanceof Ne) {
    const t = {};
    for (const r in e.shape) {
      const n = e.shape[r];
      t[r] = Oe.create(Ye(n));
    }
    return new Ne({
      ...e._def,
      shape: () => t
    });
  } else return e instanceof rt ? new rt({
    ...e._def,
    type: Ye(e.element)
  }) : e instanceof Oe ? Oe.create(Ye(e.unwrap())) : e instanceof st ? st.create(Ye(e.unwrap())) : e instanceof Ge ? Ge.create(e.items.map((t) => Ye(t))) : e;
}
let Ne = class xe extends F {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const t = this._def.shape(), r = H.objectKeys(t);
    return this._cached = { shape: t, keys: r }, this._cached;
  }
  _parse(t) {
    if (this._getType(t) !== $.object) {
      const u = this._getOrReturnCtx(t);
      return b(u, {
        code: m.invalid_type,
        expected: $.object,
        received: u.parsedType
      }), q;
    }
    const { status: n, ctx: s } = this._processInputParams(t), { shape: o, keys: i } = this._getCached(), a = [];
    if (!(this._def.catchall instanceof Me && this._def.unknownKeys === "strip"))
      for (const u in s.data)
        i.includes(u) || a.push(u);
    const c = [];
    for (const u of i) {
      const l = o[u], f = s.data[u];
      c.push({
        key: { status: "valid", value: u },
        value: l._parse(new je(s, f, s.path, u)),
        alwaysSet: u in s.data
      });
    }
    if (this._def.catchall instanceof Me) {
      const u = this._def.unknownKeys;
      if (u === "passthrough")
        for (const l of a)
          c.push({
            key: { status: "valid", value: l },
            value: { status: "valid", value: s.data[l] }
          });
      else if (u === "strict")
        a.length > 0 && (b(s, {
          code: m.unrecognized_keys,
          keys: a
        }), n.dirty());
      else if (u !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const u = this._def.catchall;
      for (const l of a) {
        const f = s.data[l];
        c.push({
          key: { status: "valid", value: l },
          value: u._parse(
            new je(s, f, s.path, l)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: l in s.data
        });
      }
    }
    return s.common.async ? Promise.resolve().then(async () => {
      const u = [];
      for (const l of c) {
        const f = await l.key, S = await l.value;
        u.push({
          key: f,
          value: S,
          alwaysSet: l.alwaysSet
        });
      }
      return u;
    }).then((u) => ye.mergeObjectSync(n, u)) : ye.mergeObjectSync(n, c);
  }
  get shape() {
    return this._def.shape();
  }
  strict(t) {
    return R.errToObj, new xe({
      ...this._def,
      unknownKeys: "strict",
      ...t !== void 0 ? {
        errorMap: (r, n) => {
          const s = this._def.errorMap?.(r, n).message ?? n.defaultError;
          return r.code === "unrecognized_keys" ? {
            message: R.errToObj(t).message ?? s
          } : {
            message: s
          };
        }
      } : {}
    });
  }
  strip() {
    return new xe({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new xe({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(t) {
    return new xe({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...t
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(t) {
    return new xe({
      unknownKeys: t._def.unknownKeys,
      catchall: t._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...t._def.shape()
      }),
      typeName: g.ZodObject
    });
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(t, r) {
    return this.augment({ [t]: r });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(t) {
    return new xe({
      ...this._def,
      catchall: t
    });
  }
  pick(t) {
    const r = {};
    for (const n of H.objectKeys(t))
      t[n] && this.shape[n] && (r[n] = this.shape[n]);
    return new xe({
      ...this._def,
      shape: () => r
    });
  }
  omit(t) {
    const r = {};
    for (const n of H.objectKeys(this.shape))
      t[n] || (r[n] = this.shape[n]);
    return new xe({
      ...this._def,
      shape: () => r
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return Ye(this);
  }
  partial(t) {
    const r = {};
    for (const n of H.objectKeys(this.shape)) {
      const s = this.shape[n];
      t && !t[n] ? r[n] = s : r[n] = s.optional();
    }
    return new xe({
      ...this._def,
      shape: () => r
    });
  }
  required(t) {
    const r = {};
    for (const n of H.objectKeys(this.shape))
      if (t && !t[n])
        r[n] = this.shape[n];
      else {
        let o = this.shape[n];
        for (; o instanceof Oe; )
          o = o._def.innerType;
        r[n] = o;
      }
    return new xe({
      ...this._def,
      shape: () => r
    });
  }
  keyof() {
    return Hs(H.objectKeys(this.shape));
  }
};
Ne.create = (e, t) => new Ne({
  shape: () => e,
  unknownKeys: "strip",
  catchall: Me.create(),
  typeName: g.ZodObject,
  ...L(t)
});
Ne.strictCreate = (e, t) => new Ne({
  shape: () => e,
  unknownKeys: "strict",
  catchall: Me.create(),
  typeName: g.ZodObject,
  ...L(t)
});
Ne.lazycreate = (e, t) => new Ne({
  shape: e,
  unknownKeys: "strip",
  catchall: Me.create(),
  typeName: g.ZodObject,
  ...L(t)
});
let Xt = class extends F {
  _parse(t) {
    const { ctx: r } = this._processInputParams(t), n = this._def.options;
    function s(o) {
      for (const a of o)
        if (a.result.status === "valid")
          return a.result;
      for (const a of o)
        if (a.result.status === "dirty")
          return r.common.issues.push(...a.ctx.common.issues), a.result;
      const i = o.map((a) => new Ze(a.ctx.common.issues));
      return b(r, {
        code: m.invalid_union,
        unionErrors: i
      }), q;
    }
    if (r.common.async)
      return Promise.all(n.map(async (o) => {
        const i = {
          ...r,
          common: {
            ...r.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await o._parseAsync({
            data: r.data,
            path: r.path,
            parent: i
          }),
          ctx: i
        };
      })).then(s);
    {
      let o;
      const i = [];
      for (const c of n) {
        const u = {
          ...r,
          common: {
            ...r.common,
            issues: []
          },
          parent: null
        }, l = c._parseSync({
          data: r.data,
          path: r.path,
          parent: u
        });
        if (l.status === "valid")
          return l;
        l.status === "dirty" && !o && (o = { result: l, ctx: u }), u.common.issues.length && i.push(u.common.issues);
      }
      if (o)
        return r.common.issues.push(...o.ctx.common.issues), o.result;
      const a = i.map((c) => new Ze(c));
      return b(r, {
        code: m.invalid_union,
        unionErrors: a
      }), q;
    }
  }
  get options() {
    return this._def.options;
  }
};
Xt.create = (e, t) => new Xt({
  options: e,
  typeName: g.ZodUnion,
  ...L(t)
});
function Mr(e, t) {
  const r = Ae(e), n = Ae(t);
  if (e === t)
    return { valid: !0, data: e };
  if (r === $.object && n === $.object) {
    const s = H.objectKeys(t), o = H.objectKeys(e).filter((a) => s.indexOf(a) !== -1), i = { ...e, ...t };
    for (const a of o) {
      const c = Mr(e[a], t[a]);
      if (!c.valid)
        return { valid: !1 };
      i[a] = c.data;
    }
    return { valid: !0, data: i };
  } else if (r === $.array && n === $.array) {
    if (e.length !== t.length)
      return { valid: !1 };
    const s = [];
    for (let o = 0; o < e.length; o++) {
      const i = e[o], a = t[o], c = Mr(i, a);
      if (!c.valid)
        return { valid: !1 };
      s.push(c.data);
    }
    return { valid: !0, data: s };
  } else return r === $.date && n === $.date && +e == +t ? { valid: !0, data: e } : { valid: !1 };
}
let er = class extends F {
  _parse(t) {
    const { status: r, ctx: n } = this._processInputParams(t), s = (o, i) => {
      if (Vn(o) || Vn(i))
        return q;
      const a = Mr(o.value, i.value);
      return a.valid ? ((Fn(o) || Fn(i)) && r.dirty(), { status: r.value, value: a.data }) : (b(n, {
        code: m.invalid_intersection_types
      }), q);
    };
    return n.common.async ? Promise.all([
      this._def.left._parseAsync({
        data: n.data,
        path: n.path,
        parent: n
      }),
      this._def.right._parseAsync({
        data: n.data,
        path: n.path,
        parent: n
      })
    ]).then(([o, i]) => s(o, i)) : s(this._def.left._parseSync({
      data: n.data,
      path: n.path,
      parent: n
    }), this._def.right._parseSync({
      data: n.data,
      path: n.path,
      parent: n
    }));
  }
};
er.create = (e, t, r) => new er({
  left: e,
  right: t,
  typeName: g.ZodIntersection,
  ...L(r)
});
class Ge extends F {
  _parse(t) {
    const { status: r, ctx: n } = this._processInputParams(t);
    if (n.parsedType !== $.array)
      return b(n, {
        code: m.invalid_type,
        expected: $.array,
        received: n.parsedType
      }), q;
    if (n.data.length < this._def.items.length)
      return b(n, {
        code: m.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), q;
    !this._def.rest && n.data.length > this._def.items.length && (b(n, {
      code: m.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), r.dirty());
    const o = [...n.data].map((i, a) => {
      const c = this._def.items[a] || this._def.rest;
      return c ? c._parse(new je(n, i, n.path, a)) : null;
    }).filter((i) => !!i);
    return n.common.async ? Promise.all(o).then((i) => ye.mergeArray(r, i)) : ye.mergeArray(r, o);
  }
  get items() {
    return this._def.items;
  }
  rest(t) {
    return new Ge({
      ...this._def,
      rest: t
    });
  }
}
Ge.create = (e, t) => {
  if (!Array.isArray(e))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new Ge({
    items: e,
    typeName: g.ZodTuple,
    rest: null,
    ...L(t)
  });
};
class ts extends F {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(t) {
    const { status: r, ctx: n } = this._processInputParams(t);
    if (n.parsedType !== $.map)
      return b(n, {
        code: m.invalid_type,
        expected: $.map,
        received: n.parsedType
      }), q;
    const s = this._def.keyType, o = this._def.valueType, i = [...n.data.entries()].map(([a, c], u) => ({
      key: s._parse(new je(n, a, n.path, [u, "key"])),
      value: o._parse(new je(n, c, n.path, [u, "value"]))
    }));
    if (n.common.async) {
      const a = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const c of i) {
          const u = await c.key, l = await c.value;
          if (u.status === "aborted" || l.status === "aborted")
            return q;
          (u.status === "dirty" || l.status === "dirty") && r.dirty(), a.set(u.value, l.value);
        }
        return { status: r.value, value: a };
      });
    } else {
      const a = /* @__PURE__ */ new Map();
      for (const c of i) {
        const u = c.key, l = c.value;
        if (u.status === "aborted" || l.status === "aborted")
          return q;
        (u.status === "dirty" || l.status === "dirty") && r.dirty(), a.set(u.value, l.value);
      }
      return { status: r.value, value: a };
    }
  }
}
ts.create = (e, t, r) => new ts({
  valueType: t,
  keyType: e,
  typeName: g.ZodMap,
  ...L(r)
});
class Tt extends F {
  _parse(t) {
    const { status: r, ctx: n } = this._processInputParams(t);
    if (n.parsedType !== $.set)
      return b(n, {
        code: m.invalid_type,
        expected: $.set,
        received: n.parsedType
      }), q;
    const s = this._def;
    s.minSize !== null && n.data.size < s.minSize.value && (b(n, {
      code: m.too_small,
      minimum: s.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: s.minSize.message
    }), r.dirty()), s.maxSize !== null && n.data.size > s.maxSize.value && (b(n, {
      code: m.too_big,
      maximum: s.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: s.maxSize.message
    }), r.dirty());
    const o = this._def.valueType;
    function i(c) {
      const u = /* @__PURE__ */ new Set();
      for (const l of c) {
        if (l.status === "aborted")
          return q;
        l.status === "dirty" && r.dirty(), u.add(l.value);
      }
      return { status: r.value, value: u };
    }
    const a = [...n.data.values()].map((c, u) => o._parse(new je(n, c, n.path, u)));
    return n.common.async ? Promise.all(a).then((c) => i(c)) : i(a);
  }
  min(t, r) {
    return new Tt({
      ...this._def,
      minSize: { value: t, message: R.toString(r) }
    });
  }
  max(t, r) {
    return new Tt({
      ...this._def,
      maxSize: { value: t, message: R.toString(r) }
    });
  }
  size(t, r) {
    return this.min(t, r).max(t, r);
  }
  nonempty(t) {
    return this.min(1, t);
  }
}
Tt.create = (e, t) => new Tt({
  valueType: e,
  minSize: null,
  maxSize: null,
  typeName: g.ZodSet,
  ...L(t)
});
class rs extends F {
  get schema() {
    return this._def.getter();
  }
  _parse(t) {
    const { ctx: r } = this._processInputParams(t);
    return this._def.getter()._parse({ data: r.data, path: r.path, parent: r });
  }
}
rs.create = (e, t) => new rs({
  getter: e,
  typeName: g.ZodLazy,
  ...L(t)
});
let ns = class extends F {
  _parse(t) {
    if (t.data !== this._def.value) {
      const r = this._getOrReturnCtx(t);
      return b(r, {
        received: r.data,
        code: m.invalid_literal,
        expected: this._def.value
      }), q;
    }
    return { status: "valid", value: t.data };
  }
  get value() {
    return this._def.value;
  }
};
ns.create = (e, t) => new ns({
  value: e,
  typeName: g.ZodLiteral,
  ...L(t)
});
function Hs(e, t) {
  return new rn({
    values: e,
    typeName: g.ZodEnum,
    ...L(t)
  });
}
let rn = class Dr extends F {
  _parse(t) {
    if (typeof t.data != "string") {
      const r = this._getOrReturnCtx(t), n = this._def.values;
      return b(r, {
        expected: H.joinValues(n),
        received: r.parsedType,
        code: m.invalid_type
      }), q;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(t.data)) {
      const r = this._getOrReturnCtx(t), n = this._def.values;
      return b(r, {
        received: r.data,
        code: m.invalid_enum_value,
        options: n
      }), q;
    }
    return be(t.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const t = {};
    for (const r of this._def.values)
      t[r] = r;
    return t;
  }
  get Values() {
    const t = {};
    for (const r of this._def.values)
      t[r] = r;
    return t;
  }
  get Enum() {
    const t = {};
    for (const r of this._def.values)
      t[r] = r;
    return t;
  }
  extract(t, r = this._def) {
    return Dr.create(t, {
      ...this._def,
      ...r
    });
  }
  exclude(t, r = this._def) {
    return Dr.create(this.options.filter((n) => !t.includes(n)), {
      ...this._def,
      ...r
    });
  }
};
rn.create = Hs;
class ss extends F {
  _parse(t) {
    const r = H.getValidEnumValues(this._def.values), n = this._getOrReturnCtx(t);
    if (n.parsedType !== $.string && n.parsedType !== $.number) {
      const s = H.objectValues(r);
      return b(n, {
        expected: H.joinValues(s),
        received: n.parsedType,
        code: m.invalid_type
      }), q;
    }
    if (this._cache || (this._cache = new Set(H.getValidEnumValues(this._def.values))), !this._cache.has(t.data)) {
      const s = H.objectValues(r);
      return b(n, {
        received: n.data,
        code: m.invalid_enum_value,
        options: s
      }), q;
    }
    return be(t.data);
  }
  get enum() {
    return this._def.values;
  }
}
ss.create = (e, t) => new ss({
  values: e,
  typeName: g.ZodNativeEnum,
  ...L(t)
});
class tr extends F {
  unwrap() {
    return this._def.type;
  }
  _parse(t) {
    const { ctx: r } = this._processInputParams(t);
    if (r.parsedType !== $.promise && r.common.async === !1)
      return b(r, {
        code: m.invalid_type,
        expected: $.promise,
        received: r.parsedType
      }), q;
    const n = r.parsedType === $.promise ? r.data : Promise.resolve(r.data);
    return be(n.then((s) => this._def.type.parseAsync(s, {
      path: r.path,
      errorMap: r.common.contextualErrorMap
    })));
  }
}
tr.create = (e, t) => new tr({
  type: e,
  typeName: g.ZodPromise,
  ...L(t)
});
class nt extends F {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === g.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(t) {
    const { status: r, ctx: n } = this._processInputParams(t), s = this._def.effect || null, o = {
      addIssue: (i) => {
        b(n, i), i.fatal ? r.abort() : r.dirty();
      },
      get path() {
        return n.path;
      }
    };
    if (o.addIssue = o.addIssue.bind(o), s.type === "preprocess") {
      const i = s.transform(n.data, o);
      if (n.common.async)
        return Promise.resolve(i).then(async (a) => {
          if (r.value === "aborted")
            return q;
          const c = await this._def.schema._parseAsync({
            data: a,
            path: n.path,
            parent: n
          });
          return c.status === "aborted" ? q : c.status === "dirty" || r.value === "dirty" ? ht(c.value) : c;
        });
      {
        if (r.value === "aborted")
          return q;
        const a = this._def.schema._parseSync({
          data: i,
          path: n.path,
          parent: n
        });
        return a.status === "aborted" ? q : a.status === "dirty" || r.value === "dirty" ? ht(a.value) : a;
      }
    }
    if (s.type === "refinement") {
      const i = (a) => {
        const c = s.refinement(a, o);
        if (n.common.async)
          return Promise.resolve(c);
        if (c instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return a;
      };
      if (n.common.async === !1) {
        const a = this._def.schema._parseSync({
          data: n.data,
          path: n.path,
          parent: n
        });
        return a.status === "aborted" ? q : (a.status === "dirty" && r.dirty(), i(a.value), { status: r.value, value: a.value });
      } else
        return this._def.schema._parseAsync({ data: n.data, path: n.path, parent: n }).then((a) => a.status === "aborted" ? q : (a.status === "dirty" && r.dirty(), i(a.value).then(() => ({ status: r.value, value: a.value }))));
    }
    if (s.type === "transform")
      if (n.common.async === !1) {
        const i = this._def.schema._parseSync({
          data: n.data,
          path: n.path,
          parent: n
        });
        if (!tt(i))
          return q;
        const a = s.transform(i.value, o);
        if (a instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: r.value, value: a };
      } else
        return this._def.schema._parseAsync({ data: n.data, path: n.path, parent: n }).then((i) => tt(i) ? Promise.resolve(s.transform(i.value, o)).then((a) => ({
          status: r.value,
          value: a
        })) : q);
    H.assertNever(s);
  }
}
nt.create = (e, t, r) => new nt({
  schema: e,
  typeName: g.ZodEffects,
  effect: t,
  ...L(r)
});
nt.createWithPreprocess = (e, t, r) => new nt({
  schema: t,
  effect: { type: "preprocess", transform: e },
  typeName: g.ZodEffects,
  ...L(r)
});
let Oe = class extends F {
  _parse(t) {
    return this._getType(t) === $.undefined ? be(void 0) : this._def.innerType._parse(t);
  }
  unwrap() {
    return this._def.innerType;
  }
};
Oe.create = (e, t) => new Oe({
  innerType: e,
  typeName: g.ZodOptional,
  ...L(t)
});
let st = class extends F {
  _parse(t) {
    return this._getType(t) === $.null ? be(null) : this._def.innerType._parse(t);
  }
  unwrap() {
    return this._def.innerType;
  }
};
st.create = (e, t) => new st({
  innerType: e,
  typeName: g.ZodNullable,
  ...L(t)
});
let qr = class extends F {
  _parse(t) {
    const { ctx: r } = this._processInputParams(t);
    let n = r.data;
    return r.parsedType === $.undefined && (n = this._def.defaultValue()), this._def.innerType._parse({
      data: n,
      path: r.path,
      parent: r
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
qr.create = (e, t) => new qr({
  innerType: e,
  typeName: g.ZodDefault,
  defaultValue: typeof t.default == "function" ? t.default : () => t.default,
  ...L(t)
});
let Lr = class extends F {
  _parse(t) {
    const { ctx: r } = this._processInputParams(t), n = {
      ...r,
      common: {
        ...r.common,
        issues: []
      }
    }, s = this._def.innerType._parse({
      data: n.data,
      path: n.path,
      parent: {
        ...n
      }
    });
    return Yt(s) ? s.then((o) => ({
      status: "valid",
      value: o.status === "valid" ? o.value : this._def.catchValue({
        get error() {
          return new Ze(n.common.issues);
        },
        input: n.data
      })
    })) : {
      status: "valid",
      value: s.status === "valid" ? s.value : this._def.catchValue({
        get error() {
          return new Ze(n.common.issues);
        },
        input: n.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
};
Lr.create = (e, t) => new Lr({
  innerType: e,
  typeName: g.ZodCatch,
  catchValue: typeof t.catch == "function" ? t.catch : () => t.catch,
  ...L(t)
});
class os extends F {
  _parse(t) {
    if (this._getType(t) !== $.nan) {
      const n = this._getOrReturnCtx(t);
      return b(n, {
        code: m.invalid_type,
        expected: $.nan,
        received: n.parsedType
      }), q;
    }
    return { status: "valid", value: t.data };
  }
}
os.create = (e) => new os({
  typeName: g.ZodNaN,
  ...L(e)
});
class Di extends F {
  _parse(t) {
    const { ctx: r } = this._processInputParams(t), n = r.data;
    return this._def.type._parse({
      data: n,
      path: r.path,
      parent: r
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class nn extends F {
  _parse(t) {
    const { status: r, ctx: n } = this._processInputParams(t);
    if (n.common.async)
      return (async () => {
        const o = await this._def.in._parseAsync({
          data: n.data,
          path: n.path,
          parent: n
        });
        return o.status === "aborted" ? q : o.status === "dirty" ? (r.dirty(), ht(o.value)) : this._def.out._parseAsync({
          data: o.value,
          path: n.path,
          parent: n
        });
      })();
    {
      const s = this._def.in._parseSync({
        data: n.data,
        path: n.path,
        parent: n
      });
      return s.status === "aborted" ? q : s.status === "dirty" ? (r.dirty(), {
        status: "dirty",
        value: s.value
      }) : this._def.out._parseSync({
        data: s.value,
        path: n.path,
        parent: n
      });
    }
  }
  static create(t, r) {
    return new nn({
      in: t,
      out: r,
      typeName: g.ZodPipeline
    });
  }
}
let Ur = class extends F {
  _parse(t) {
    const r = this._def.innerType._parse(t), n = (s) => (tt(s) && (s.value = Object.freeze(s.value)), s);
    return Yt(r) ? r.then((s) => n(s)) : n(r);
  }
  unwrap() {
    return this._def.innerType;
  }
};
Ur.create = (e, t) => new Ur({
  innerType: e,
  typeName: g.ZodReadonly,
  ...L(t)
});
var g;
(function(e) {
  e.ZodString = "ZodString", e.ZodNumber = "ZodNumber", e.ZodNaN = "ZodNaN", e.ZodBigInt = "ZodBigInt", e.ZodBoolean = "ZodBoolean", e.ZodDate = "ZodDate", e.ZodSymbol = "ZodSymbol", e.ZodUndefined = "ZodUndefined", e.ZodNull = "ZodNull", e.ZodAny = "ZodAny", e.ZodUnknown = "ZodUnknown", e.ZodNever = "ZodNever", e.ZodVoid = "ZodVoid", e.ZodArray = "ZodArray", e.ZodObject = "ZodObject", e.ZodUnion = "ZodUnion", e.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", e.ZodIntersection = "ZodIntersection", e.ZodTuple = "ZodTuple", e.ZodRecord = "ZodRecord", e.ZodMap = "ZodMap", e.ZodSet = "ZodSet", e.ZodFunction = "ZodFunction", e.ZodLazy = "ZodLazy", e.ZodLiteral = "ZodLiteral", e.ZodEnum = "ZodEnum", e.ZodEffects = "ZodEffects", e.ZodNativeEnum = "ZodNativeEnum", e.ZodOptional = "ZodOptional", e.ZodNullable = "ZodNullable", e.ZodDefault = "ZodDefault", e.ZodCatch = "ZodCatch", e.ZodPromise = "ZodPromise", e.ZodBranded = "ZodBranded", e.ZodPipeline = "ZodPipeline", e.ZodReadonly = "ZodReadonly";
})(g || (g = {}));
Me.create;
rt.create;
const qi = Ne.create;
Xt.create;
er.create;
Ge.create;
rn.create;
tr.create;
Oe.create;
st.create;
function p(e, t, r) {
  function n(a, c) {
    var u;
    Object.defineProperty(a, "_zod", {
      value: a._zod ?? {},
      enumerable: !1
    }), (u = a._zod).traits ?? (u.traits = /* @__PURE__ */ new Set()), a._zod.traits.add(e), t(a, c);
    for (const l in i.prototype)
      l in a || Object.defineProperty(a, l, { value: i.prototype[l].bind(a) });
    a._zod.constr = i, a._zod.def = c;
  }
  const s = r?.Parent ?? Object;
  class o extends s {
  }
  Object.defineProperty(o, "name", { value: e });
  function i(a) {
    var c;
    const u = r?.Parent ? new o() : this;
    n(u, a), (c = u._zod).deferred ?? (c.deferred = []);
    for (const l of u._zod.deferred)
      l();
    return u;
  }
  return Object.defineProperty(i, "init", { value: n }), Object.defineProperty(i, Symbol.hasInstance, {
    value: (a) => r?.Parent && a instanceof r.Parent ? !0 : a?._zod?.traits?.has(e)
  }), Object.defineProperty(i, "name", { value: e }), i;
}
class xt extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
const Js = {};
function De(e) {
  return Js;
}
function Bs(e) {
  const t = Object.values(e).filter((n) => typeof n == "number");
  return Object.entries(e).filter(([n, s]) => t.indexOf(+n) === -1).map(([n, s]) => s);
}
function Li(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
function sn(e) {
  return {
    get value() {
      {
        const t = e();
        return Object.defineProperty(this, "value", { value: t }), t;
      }
    }
  };
}
function on(e) {
  return e == null;
}
function an(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function Ui(e, t) {
  const r = (e.toString().split(".")[1] || "").length, n = (t.toString().split(".")[1] || "").length, s = r > n ? r : n, o = Number.parseInt(e.toFixed(s).replace(".", "")), i = Number.parseInt(t.toFixed(s).replace(".", ""));
  return o % i / 10 ** s;
}
function G(e, t, r) {
  Object.defineProperty(e, t, {
    get() {
      {
        const n = r();
        return e[t] = n, n;
      }
    },
    set(n) {
      Object.defineProperty(e, t, {
        value: n
        // configurable: true,
      });
    },
    configurable: !0
  });
}
function Rt(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function ft(e) {
  return JSON.stringify(e);
}
const Ws = Error.captureStackTrace ? Error.captureStackTrace : (...e) => {
};
function rr(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const Vi = sn(() => {
  if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    const e = Function;
    return new e(""), !0;
  } catch {
    return !1;
  }
});
function nr(e) {
  if (rr(e) === !1)
    return !1;
  const t = e.constructor;
  if (t === void 0)
    return !0;
  const r = t.prototype;
  return !(rr(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
const Fi = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function It(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Le(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function I(e) {
  const t = e;
  if (!t)
    return {};
  if (typeof t == "string")
    return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return delete t.message, typeof t.error == "string" ? { ...t, error: () => t.error } : t;
}
function Hi(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional");
}
const Ji = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function Bi(e, t) {
  const r = {}, n = e._zod.def;
  for (const s in t) {
    if (!(s in n.shape))
      throw new Error(`Unrecognized key: "${s}"`);
    t[s] && (r[s] = n.shape[s]);
  }
  return Le(e, {
    ...e._zod.def,
    shape: r,
    checks: []
  });
}
function Wi(e, t) {
  const r = { ...e._zod.def.shape }, n = e._zod.def;
  for (const s in t) {
    if (!(s in n.shape))
      throw new Error(`Unrecognized key: "${s}"`);
    t[s] && delete r[s];
  }
  return Le(e, {
    ...e._zod.def,
    shape: r,
    checks: []
  });
}
function Gi(e, t) {
  if (!nr(t))
    throw new Error("Invalid input to extend: expected a plain object");
  const r = {
    ...e._zod.def,
    get shape() {
      const n = { ...e._zod.def.shape, ...t };
      return Rt(this, "shape", n), n;
    },
    checks: []
    // delete existing checks
  };
  return Le(e, r);
}
function Ki(e, t) {
  return Le(e, {
    ...e._zod.def,
    get shape() {
      const r = { ...e._zod.def.shape, ...t._zod.def.shape };
      return Rt(this, "shape", r), r;
    },
    catchall: t._zod.def.catchall,
    checks: []
    // delete existing checks
  });
}
function Yi(e, t, r) {
  const n = t._zod.def.shape, s = { ...n };
  if (r)
    for (const o in r) {
      if (!(o in n))
        throw new Error(`Unrecognized key: "${o}"`);
      r[o] && (s[o] = e ? new e({
        type: "optional",
        innerType: n[o]
      }) : n[o]);
    }
  else
    for (const o in n)
      s[o] = e ? new e({
        type: "optional",
        innerType: n[o]
      }) : n[o];
  return Le(t, {
    ...t._zod.def,
    shape: s,
    checks: []
  });
}
function Qi(e, t, r) {
  const n = t._zod.def.shape, s = { ...n };
  if (r)
    for (const o in r) {
      if (!(o in s))
        throw new Error(`Unrecognized key: "${o}"`);
      r[o] && (s[o] = new e({
        type: "nonoptional",
        innerType: n[o]
      }));
    }
  else
    for (const o in n)
      s[o] = new e({
        type: "nonoptional",
        innerType: n[o]
      });
  return Le(t, {
    ...t._zod.def,
    shape: s,
    // optional: [],
    checks: []
  });
}
function yt(e, t = 0) {
  for (let r = t; r < e.issues.length; r++)
    if (e.issues[r]?.continue !== !0)
      return !0;
  return !1;
}
function Be(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function Ft(e) {
  return typeof e == "string" ? e : e?.message;
}
function qe(e, t, r) {
  const n = { ...e, path: e.path ?? [] };
  if (!e.message) {
    const s = Ft(e.inst?._zod.def?.error?.(e)) ?? Ft(t?.error?.(e)) ?? Ft(r.customError?.(e)) ?? Ft(r.localeError?.(e)) ?? "Invalid input";
    n.message = s;
  }
  return delete n.inst, delete n.continue, t?.reportInput || delete n.input, n;
}
function cn(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function $t(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
const Gs = (e, t) => {
  e.name = "$ZodError", Object.defineProperty(e, "_zod", {
    value: e._zod,
    enumerable: !1
  }), Object.defineProperty(e, "issues", {
    value: t,
    enumerable: !1
  }), Object.defineProperty(e, "message", {
    get() {
      return JSON.stringify(t, Li, 2);
    },
    enumerable: !0
    // configurable: false,
  }), Object.defineProperty(e, "toString", {
    value: () => e.message,
    enumerable: !1
  });
}, Ks = p("$ZodError", Gs), mr = p("$ZodError", Gs, { Parent: Error });
function Xi(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const s of e.issues)
    s.path.length > 0 ? (r[s.path[0]] = r[s.path[0]] || [], r[s.path[0]].push(t(s))) : n.push(t(s));
  return { formErrors: n, fieldErrors: r };
}
function ea(e, t) {
  const r = t || function(o) {
    return o.message;
  }, n = { _errors: [] }, s = (o) => {
    for (const i of o.issues)
      if (i.code === "invalid_union" && i.errors.length)
        i.errors.map((a) => s({ issues: a }));
      else if (i.code === "invalid_key")
        s({ issues: i.issues });
      else if (i.code === "invalid_element")
        s({ issues: i.issues });
      else if (i.path.length === 0)
        n._errors.push(r(i));
      else {
        let a = n, c = 0;
        for (; c < i.path.length; ) {
          const u = i.path[c];
          c === i.path.length - 1 ? (a[u] = a[u] || { _errors: [] }, a[u]._errors.push(r(i))) : a[u] = a[u] || { _errors: [] }, a = a[u], c++;
        }
      }
  };
  return s(e), n;
}
const Ys = (e) => (t, r, n, s) => {
  const o = n ? Object.assign(n, { async: !1 }) : { async: !1 }, i = t._zod.run({ value: r, issues: [] }, o);
  if (i instanceof Promise)
    throw new xt();
  if (i.issues.length) {
    const a = new (s?.Err ?? e)(i.issues.map((c) => qe(c, o, De())));
    throw Ws(a, s?.callee), a;
  }
  return i.value;
}, ta = /* @__PURE__ */ Ys(mr), Qs = (e) => async (t, r, n, s) => {
  const o = n ? Object.assign(n, { async: !0 }) : { async: !0 };
  let i = t._zod.run({ value: r, issues: [] }, o);
  if (i instanceof Promise && (i = await i), i.issues.length) {
    const a = new (s?.Err ?? e)(i.issues.map((c) => qe(c, o, De())));
    throw Ws(a, s?.callee), a;
  }
  return i.value;
}, ra = /* @__PURE__ */ Qs(mr), Xs = (e) => (t, r, n) => {
  const s = n ? { ...n, async: !1 } : { async: !1 }, o = t._zod.run({ value: r, issues: [] }, s);
  if (o instanceof Promise)
    throw new xt();
  return o.issues.length ? {
    success: !1,
    error: new (e ?? Ks)(o.issues.map((i) => qe(i, s, De())))
  } : { success: !0, data: o.value };
}, un = /* @__PURE__ */ Xs(mr), eo = (e) => async (t, r, n) => {
  const s = n ? Object.assign(n, { async: !0 }) : { async: !0 };
  let o = t._zod.run({ value: r, issues: [] }, s);
  return o instanceof Promise && (o = await o), o.issues.length ? {
    success: !1,
    error: new e(o.issues.map((i) => qe(i, s, De())))
  } : { success: !0, data: o.value };
}, ln = /* @__PURE__ */ eo(mr), na = /^[cC][^\s-]{8,}$/, sa = /^[0-9a-z]+$/, oa = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, ia = /^[0-9a-vA-V]{20}$/, aa = /^[A-Za-z0-9]{27}$/, ca = /^[a-zA-Z0-9_-]{21}$/, ua = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, la = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, is = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/, da = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, fa = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function pa() {
  return new RegExp(fa, "u");
}
const ha = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, ma = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})$/, ga = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, ya = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, _a = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, to = /^[A-Za-z0-9_-]*$/, va = /^([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+$/, ba = /^\+(?:[0-9]){6,14}[0-9]$/, ro = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", wa = /* @__PURE__ */ new RegExp(`^${ro}$`);
function no(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function ka(e) {
  return new RegExp(`^${no(e)}$`);
}
function Sa(e) {
  const t = no({ precision: e.precision }), r = ["Z"];
  e.local && r.push(""), e.offset && r.push("([+-]\\d{2}:\\d{2})");
  const n = `${t}(?:${r.join("|")})`;
  return new RegExp(`^${ro}T(?:${n})$`);
}
const Ta = (e) => {
  const t = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${t}$`);
}, xa = /^\d+$/, $a = /^-?\d+(?:\.\d+)?/i, Ra = /true|false/i, Ia = /null/i, Ea = /^[^A-Z]*$/, Pa = /^[^a-z]*$/, ge = /* @__PURE__ */ p("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), so = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, oo = /* @__PURE__ */ p("$ZodCheckLessThan", (e, t) => {
  ge.init(e, t);
  const r = so[typeof t.value];
  e._zod.onattach.push((n) => {
    const s = n._zod.bag, o = (t.inclusive ? s.maximum : s.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    t.value < o && (t.inclusive ? s.maximum = t.value : s.exclusiveMaximum = t.value);
  }), e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: r,
      code: "too_big",
      maximum: t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), io = /* @__PURE__ */ p("$ZodCheckGreaterThan", (e, t) => {
  ge.init(e, t);
  const r = so[typeof t.value];
  e._zod.onattach.push((n) => {
    const s = n._zod.bag, o = (t.inclusive ? s.minimum : s.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    t.value > o && (t.inclusive ? s.minimum = t.value : s.exclusiveMinimum = t.value);
  }), e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: r,
      code: "too_small",
      minimum: t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Ca = /* @__PURE__ */ p("$ZodCheckMultipleOf", (e, t) => {
  ge.init(e, t), e._zod.onattach.push((r) => {
    var n;
    (n = r._zod.bag).multipleOf ?? (n.multipleOf = t.value);
  }), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? r.value % t.value === BigInt(0) : Ui(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Oa = /* @__PURE__ */ p("$ZodCheckNumberFormat", (e, t) => {
  ge.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [s, o] = Ji[t.format];
  e._zod.onattach.push((i) => {
    const a = i._zod.bag;
    a.format = t.format, a.minimum = s, a.maximum = o, r && (a.pattern = xa);
  }), e._zod.check = (i) => {
    const a = i.value;
    if (r) {
      if (!Number.isInteger(a)) {
        i.issues.push({
          expected: n,
          format: t.format,
          code: "invalid_type",
          input: a,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(a)) {
        a > 0 ? i.issues.push({
          input: a,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: n,
          continue: !t.abort
        }) : i.issues.push({
          input: a,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: n,
          continue: !t.abort
        });
        return;
      }
    }
    a < s && i.issues.push({
      origin: "number",
      input: a,
      code: "too_small",
      minimum: s,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), a > o && i.issues.push({
      origin: "number",
      input: a,
      code: "too_big",
      maximum: o,
      inst: e
    });
  };
}), Za = /* @__PURE__ */ p("$ZodCheckMaxLength", (e, t) => {
  var r;
  ge.init(e, t), (r = e._zod.def).when ?? (r.when = (n) => {
    const s = n.value;
    return !on(s) && s.length !== void 0;
  }), e._zod.onattach.push((n) => {
    const s = n._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    t.maximum < s && (n._zod.bag.maximum = t.maximum);
  }), e._zod.check = (n) => {
    const s = n.value;
    if (s.length <= t.maximum)
      return;
    const i = cn(s);
    n.issues.push({
      origin: i,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: s,
      inst: e,
      continue: !t.abort
    });
  };
}), Na = /* @__PURE__ */ p("$ZodCheckMinLength", (e, t) => {
  var r;
  ge.init(e, t), (r = e._zod.def).when ?? (r.when = (n) => {
    const s = n.value;
    return !on(s) && s.length !== void 0;
  }), e._zod.onattach.push((n) => {
    const s = n._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    t.minimum > s && (n._zod.bag.minimum = t.minimum);
  }), e._zod.check = (n) => {
    const s = n.value;
    if (s.length >= t.minimum)
      return;
    const i = cn(s);
    n.issues.push({
      origin: i,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: s,
      inst: e,
      continue: !t.abort
    });
  };
}), za = /* @__PURE__ */ p("$ZodCheckLengthEquals", (e, t) => {
  var r;
  ge.init(e, t), (r = e._zod.def).when ?? (r.when = (n) => {
    const s = n.value;
    return !on(s) && s.length !== void 0;
  }), e._zod.onattach.push((n) => {
    const s = n._zod.bag;
    s.minimum = t.length, s.maximum = t.length, s.length = t.length;
  }), e._zod.check = (n) => {
    const s = n.value, o = s.length;
    if (o === t.length)
      return;
    const i = cn(s), a = o > t.length;
    n.issues.push({
      origin: i,
      ...a ? { code: "too_big", maximum: t.length } : { code: "too_small", minimum: t.length },
      inclusive: !0,
      exact: !0,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), gr = /* @__PURE__ */ p("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  ge.init(e, t), e._zod.onattach.push((s) => {
    const o = s._zod.bag;
    o.format = t.format, t.pattern && (o.patterns ?? (o.patterns = /* @__PURE__ */ new Set()), o.patterns.add(t.pattern));
  }), t.pattern ? (r = e._zod).check ?? (r.check = (s) => {
    t.pattern.lastIndex = 0, !t.pattern.test(s.value) && s.issues.push({
      origin: "string",
      code: "invalid_format",
      format: t.format,
      input: s.value,
      ...t.pattern ? { pattern: t.pattern.toString() } : {},
      inst: e,
      continue: !t.abort
    });
  }) : (n = e._zod).check ?? (n.check = () => {
  });
}), Aa = /* @__PURE__ */ p("$ZodCheckRegex", (e, t) => {
  gr.init(e, t), e._zod.check = (r) => {
    t.pattern.lastIndex = 0, !t.pattern.test(r.value) && r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: r.value,
      pattern: t.pattern.toString(),
      inst: e,
      continue: !t.abort
    });
  };
}), ja = /* @__PURE__ */ p("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = Ea), gr.init(e, t);
}), Ma = /* @__PURE__ */ p("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Pa), gr.init(e, t);
}), Da = /* @__PURE__ */ p("$ZodCheckIncludes", (e, t) => {
  ge.init(e, t);
  const r = It(t.includes), n = new RegExp(typeof t.position == "number" ? `^.{${t.position}}${r}` : r);
  t.pattern = n, e._zod.onattach.push((s) => {
    const o = s._zod.bag;
    o.patterns ?? (o.patterns = /* @__PURE__ */ new Set()), o.patterns.add(n);
  }), e._zod.check = (s) => {
    s.value.includes(t.includes, t.position) || s.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: t.includes,
      input: s.value,
      inst: e,
      continue: !t.abort
    });
  };
}), qa = /* @__PURE__ */ p("$ZodCheckStartsWith", (e, t) => {
  ge.init(e, t);
  const r = new RegExp(`^${It(t.prefix)}.*`);
  t.pattern ?? (t.pattern = r), e._zod.onattach.push((n) => {
    const s = n._zod.bag;
    s.patterns ?? (s.patterns = /* @__PURE__ */ new Set()), s.patterns.add(r);
  }), e._zod.check = (n) => {
    n.value.startsWith(t.prefix) || n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: t.prefix,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), La = /* @__PURE__ */ p("$ZodCheckEndsWith", (e, t) => {
  ge.init(e, t);
  const r = new RegExp(`.*${It(t.suffix)}$`);
  t.pattern ?? (t.pattern = r), e._zod.onattach.push((n) => {
    const s = n._zod.bag;
    s.patterns ?? (s.patterns = /* @__PURE__ */ new Set()), s.patterns.add(r);
  }), e._zod.check = (n) => {
    n.value.endsWith(t.suffix) || n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: t.suffix,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ua = /* @__PURE__ */ p("$ZodCheckOverwrite", (e, t) => {
  ge.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
});
class Va {
  constructor(t = []) {
    this.content = [], this.indent = 0, this && (this.args = t);
  }
  indented(t) {
    this.indent += 1, t(this), this.indent -= 1;
  }
  write(t) {
    if (typeof t == "function") {
      t(this, { execution: "sync" }), t(this, { execution: "async" });
      return;
    }
    const n = t.split(`
`).filter((i) => i), s = Math.min(...n.map((i) => i.length - i.trimStart().length)), o = n.map((i) => i.slice(s)).map((i) => " ".repeat(this.indent * 2) + i);
    for (const i of o)
      this.content.push(i);
  }
  compile() {
    const t = Function, r = this?.args, s = [...(this?.content ?? [""]).map((o) => `  ${o}`)];
    return new t(...r, s.join(`
`));
  }
}
const Fa = {
  major: 4,
  minor: 0,
  patch: 0
}, K = /* @__PURE__ */ p("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Fa;
  const n = [...e._zod.def.checks ?? []];
  e._zod.traits.has("$ZodCheck") && n.unshift(e);
  for (const s of n)
    for (const o of s._zod.onattach)
      o(e);
  if (n.length === 0)
    (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const s = (o, i, a) => {
      let c = yt(o), u;
      for (const l of i) {
        if (l._zod.def.when) {
          if (!l._zod.def.when(o))
            continue;
        } else if (c)
          continue;
        const f = o.issues.length, S = l._zod.check(o);
        if (S instanceof Promise && a?.async === !1)
          throw new xt();
        if (u || S instanceof Promise)
          u = (u ?? Promise.resolve()).then(async () => {
            await S, o.issues.length !== f && (c || (c = yt(o, f)));
          });
        else {
          if (o.issues.length === f)
            continue;
          c || (c = yt(o, f));
        }
      }
      return u ? u.then(() => o) : o;
    };
    e._zod.run = (o, i) => {
      const a = e._zod.parse(o, i);
      if (a instanceof Promise) {
        if (i.async === !1)
          throw new xt();
        return a.then((c) => s(c, n, i));
      }
      return s(a, n, i);
    };
  }
  e["~standard"] = {
    validate: (s) => {
      try {
        const o = un(e, s);
        return o.success ? { value: o.data } : { issues: o.error?.issues };
      } catch {
        return ln(e, s).then((i) => i.success ? { value: i.data } : { issues: i.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  };
}), dn = /* @__PURE__ */ p("$ZodString", (e, t) => {
  K.init(e, t), e._zod.pattern = [...e?._zod.bag?.patterns ?? []].pop() ?? Ta(e._zod.bag), e._zod.parse = (r, n) => {
    if (t.coerce)
      try {
        r.value = String(r.value);
      } catch {
      }
    return typeof r.value == "string" || r.issues.push({
      expected: "string",
      code: "invalid_type",
      input: r.value,
      inst: e
    }), r;
  };
}), X = /* @__PURE__ */ p("$ZodStringFormat", (e, t) => {
  gr.init(e, t), dn.init(e, t);
}), Ha = /* @__PURE__ */ p("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = la), X.init(e, t);
}), Ja = /* @__PURE__ */ p("$ZodUUID", (e, t) => {
  if (t.version) {
    const n = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[t.version];
    if (n === void 0)
      throw new Error(`Invalid UUID version: "${t.version}"`);
    t.pattern ?? (t.pattern = is(n));
  } else
    t.pattern ?? (t.pattern = is());
  X.init(e, t);
}), Ba = /* @__PURE__ */ p("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = da), X.init(e, t);
}), Wa = /* @__PURE__ */ p("$ZodURL", (e, t) => {
  X.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value, s = new URL(n), o = s.href;
      t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(s.hostname) || r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: va.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      })), t.protocol && (t.protocol.lastIndex = 0, t.protocol.test(s.protocol.endsWith(":") ? s.protocol.slice(0, -1) : s.protocol) || r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      })), !n.endsWith("/") && o.endsWith("/") ? r.value = o.slice(0, -1) : r.value = o;
      return;
    } catch {
      r.issues.push({
        code: "invalid_format",
        format: "url",
        input: r.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), Ga = /* @__PURE__ */ p("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = pa()), X.init(e, t);
}), Ka = /* @__PURE__ */ p("$ZodNanoID", (e, t) => {
  t.pattern ?? (t.pattern = ca), X.init(e, t);
}), Ya = /* @__PURE__ */ p("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = na), X.init(e, t);
}), Qa = /* @__PURE__ */ p("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = sa), X.init(e, t);
}), Xa = /* @__PURE__ */ p("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = oa), X.init(e, t);
}), ec = /* @__PURE__ */ p("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = ia), X.init(e, t);
}), tc = /* @__PURE__ */ p("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = aa), X.init(e, t);
}), rc = /* @__PURE__ */ p("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Sa(t)), X.init(e, t);
}), nc = /* @__PURE__ */ p("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = wa), X.init(e, t);
}), sc = /* @__PURE__ */ p("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = ka(t)), X.init(e, t);
}), oc = /* @__PURE__ */ p("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = ua), X.init(e, t);
}), ic = /* @__PURE__ */ p("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = ha), X.init(e, t), e._zod.onattach.push((r) => {
    const n = r._zod.bag;
    n.format = "ipv4";
  });
}), ac = /* @__PURE__ */ p("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = ma), X.init(e, t), e._zod.onattach.push((r) => {
    const n = r._zod.bag;
    n.format = "ipv6";
  }), e._zod.check = (r) => {
    try {
      new URL(`http://[${r.value}]`);
    } catch {
      r.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: r.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), cc = /* @__PURE__ */ p("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = ga), X.init(e, t);
}), uc = /* @__PURE__ */ p("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = ya), X.init(e, t), e._zod.check = (r) => {
    const [n, s] = r.value.split("/");
    try {
      if (!s)
        throw new Error();
      const o = Number(s);
      if (`${o}` !== s)
        throw new Error();
      if (o < 0 || o > 128)
        throw new Error();
      new URL(`http://[${n}]`);
    } catch {
      r.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: r.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
});
function ao(e) {
  if (e === "")
    return !0;
  if (e.length % 4 !== 0)
    return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
const lc = /* @__PURE__ */ p("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = _a), X.init(e, t), e._zod.onattach.push((r) => {
    r._zod.bag.contentEncoding = "base64";
  }), e._zod.check = (r) => {
    ao(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function dc(e) {
  if (!to.test(e))
    return !1;
  const t = e.replace(/[-_]/g, (n) => n === "-" ? "+" : "/"), r = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return ao(r);
}
const fc = /* @__PURE__ */ p("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = to), X.init(e, t), e._zod.onattach.push((r) => {
    r._zod.bag.contentEncoding = "base64url";
  }), e._zod.check = (r) => {
    dc(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), pc = /* @__PURE__ */ p("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = ba), X.init(e, t);
});
function hc(e, t = null) {
  try {
    const r = e.split(".");
    if (r.length !== 3)
      return !1;
    const [n] = r;
    if (!n)
      return !1;
    const s = JSON.parse(atob(n));
    return !("typ" in s && s?.typ !== "JWT" || !s.alg || t && (!("alg" in s) || s.alg !== t));
  } catch {
    return !1;
  }
}
const mc = /* @__PURE__ */ p("$ZodJWT", (e, t) => {
  X.init(e, t), e._zod.check = (r) => {
    hc(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), co = /* @__PURE__ */ p("$ZodNumber", (e, t) => {
  K.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? $a, e._zod.parse = (r, n) => {
    if (t.coerce)
      try {
        r.value = Number(r.value);
      } catch {
      }
    const s = r.value;
    if (typeof s == "number" && !Number.isNaN(s) && Number.isFinite(s))
      return r;
    const o = typeof s == "number" ? Number.isNaN(s) ? "NaN" : Number.isFinite(s) ? void 0 : "Infinity" : void 0;
    return r.issues.push({
      expected: "number",
      code: "invalid_type",
      input: s,
      inst: e,
      ...o ? { received: o } : {}
    }), r;
  };
}), gc = /* @__PURE__ */ p("$ZodNumber", (e, t) => {
  Oa.init(e, t), co.init(e, t);
}), yc = /* @__PURE__ */ p("$ZodBoolean", (e, t) => {
  K.init(e, t), e._zod.pattern = Ra, e._zod.parse = (r, n) => {
    if (t.coerce)
      try {
        r.value = !!r.value;
      } catch {
      }
    const s = r.value;
    return typeof s == "boolean" || r.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: s,
      inst: e
    }), r;
  };
}), _c = /* @__PURE__ */ p("$ZodNull", (e, t) => {
  K.init(e, t), e._zod.pattern = Ia, e._zod.values = /* @__PURE__ */ new Set([null]), e._zod.parse = (r, n) => {
    const s = r.value;
    return s === null || r.issues.push({
      expected: "null",
      code: "invalid_type",
      input: s,
      inst: e
    }), r;
  };
}), vc = /* @__PURE__ */ p("$ZodUnknown", (e, t) => {
  K.init(e, t), e._zod.parse = (r) => r;
}), bc = /* @__PURE__ */ p("$ZodNever", (e, t) => {
  K.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
});
function as(e, t, r) {
  e.issues.length && t.issues.push(...Be(r, e.issues)), t.value[r] = e.value;
}
const wc = /* @__PURE__ */ p("$ZodArray", (e, t) => {
  K.init(e, t), e._zod.parse = (r, n) => {
    const s = r.value;
    if (!Array.isArray(s))
      return r.issues.push({
        expected: "array",
        code: "invalid_type",
        input: s,
        inst: e
      }), r;
    r.value = Array(s.length);
    const o = [];
    for (let i = 0; i < s.length; i++) {
      const a = s[i], c = t.element._zod.run({
        value: a,
        issues: []
      }, n);
      c instanceof Promise ? o.push(c.then((u) => as(u, r, i))) : as(c, r, i);
    }
    return o.length ? Promise.all(o).then(() => r) : r;
  };
});
function Ht(e, t, r) {
  e.issues.length && t.issues.push(...Be(r, e.issues)), t.value[r] = e.value;
}
function cs(e, t, r, n) {
  e.issues.length ? n[r] === void 0 ? r in n ? t.value[r] = void 0 : t.value[r] = e.value : t.issues.push(...Be(r, e.issues)) : e.value === void 0 ? r in n && (t.value[r] = void 0) : t.value[r] = e.value;
}
const uo = /* @__PURE__ */ p("$ZodObject", (e, t) => {
  K.init(e, t);
  const r = sn(() => {
    const f = Object.keys(t.shape);
    for (const v of f)
      if (!(t.shape[v] instanceof K))
        throw new Error(`Invalid element at key "${v}": expected a Zod schema`);
    const S = Hi(t.shape);
    return {
      shape: t.shape,
      keys: f,
      keySet: new Set(f),
      numKeys: f.length,
      optionalKeys: new Set(S)
    };
  });
  G(e._zod, "propValues", () => {
    const f = t.shape, S = {};
    for (const v in f) {
      const h = f[v]._zod;
      if (h.values) {
        S[v] ?? (S[v] = /* @__PURE__ */ new Set());
        for (const y of h.values)
          S[v].add(y);
      }
    }
    return S;
  });
  const n = (f) => {
    const S = new Va(["shape", "payload", "ctx"]), v = r.value, h = (E) => {
      const N = ft(E);
      return `shape[${N}]._zod.run({ value: input[${N}], issues: [] }, ctx)`;
    };
    S.write("const input = payload.value;");
    const y = /* @__PURE__ */ Object.create(null);
    let T = 0;
    for (const E of v.keys)
      y[E] = `key_${T++}`;
    S.write("const newResult = {}");
    for (const E of v.keys)
      if (v.optionalKeys.has(E)) {
        const N = y[E];
        S.write(`const ${N} = ${h(E)};`);
        const U = ft(E);
        S.write(`
        if (${N}.issues.length) {
          if (input[${U}] === undefined) {
            if (${U} in input) {
              newResult[${U}] = undefined;
            }
          } else {
            payload.issues = payload.issues.concat(
              ${N}.issues.map((iss) => ({
                ...iss,
                path: iss.path ? [${U}, ...iss.path] : [${U}],
              }))
            );
          }
        } else if (${N}.value === undefined) {
          if (${U} in input) newResult[${U}] = undefined;
        } else {
          newResult[${U}] = ${N}.value;
        }
        `);
      } else {
        const N = y[E];
        S.write(`const ${N} = ${h(E)};`), S.write(`
          if (${N}.issues.length) payload.issues = payload.issues.concat(${N}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${ft(E)}, ...iss.path] : [${ft(E)}]
          })));`), S.write(`newResult[${ft(E)}] = ${N}.value`);
      }
    S.write("payload.value = newResult;"), S.write("return payload;");
    const z = S.compile();
    return (E, N) => z(f, E, N);
  };
  let s;
  const o = rr, i = !Js.jitless, c = i && Vi.value, u = t.catchall;
  let l;
  e._zod.parse = (f, S) => {
    l ?? (l = r.value);
    const v = f.value;
    if (!o(v))
      return f.issues.push({
        expected: "object",
        code: "invalid_type",
        input: v,
        inst: e
      }), f;
    const h = [];
    if (i && c && S?.async === !1 && S.jitless !== !0)
      s || (s = n(t.shape)), f = s(f, S);
    else {
      f.value = {};
      const N = l.shape;
      for (const U of l.keys) {
        const Re = N[U], Ue = Re._zod.run({ value: v[U], issues: [] }, S), at = Re._zod.optin === "optional" && Re._zod.optout === "optional";
        Ue instanceof Promise ? h.push(Ue.then((ct) => at ? cs(ct, f, U, v) : Ht(ct, f, U))) : at ? cs(Ue, f, U, v) : Ht(Ue, f, U);
      }
    }
    if (!u)
      return h.length ? Promise.all(h).then(() => f) : f;
    const y = [], T = l.keySet, z = u._zod, E = z.def.type;
    for (const N of Object.keys(v)) {
      if (T.has(N))
        continue;
      if (E === "never") {
        y.push(N);
        continue;
      }
      const U = z.run({ value: v[N], issues: [] }, S);
      U instanceof Promise ? h.push(U.then((Re) => Ht(Re, f, N))) : Ht(U, f, N);
    }
    return y.length && f.issues.push({
      code: "unrecognized_keys",
      keys: y,
      input: v,
      inst: e
    }), h.length ? Promise.all(h).then(() => f) : f;
  };
});
function us(e, t, r, n) {
  for (const s of e)
    if (s.issues.length === 0)
      return t.value = s.value, t;
  return t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((s) => s.issues.map((o) => qe(o, n, De())))
  }), t;
}
const lo = /* @__PURE__ */ p("$ZodUnion", (e, t) => {
  K.init(e, t), G(e._zod, "optin", () => t.options.some((r) => r._zod.optin === "optional") ? "optional" : void 0), G(e._zod, "optout", () => t.options.some((r) => r._zod.optout === "optional") ? "optional" : void 0), G(e._zod, "values", () => {
    if (t.options.every((r) => r._zod.values))
      return new Set(t.options.flatMap((r) => Array.from(r._zod.values)));
  }), G(e._zod, "pattern", () => {
    if (t.options.every((r) => r._zod.pattern)) {
      const r = t.options.map((n) => n._zod.pattern);
      return new RegExp(`^(${r.map((n) => an(n.source)).join("|")})$`);
    }
  }), e._zod.parse = (r, n) => {
    let s = !1;
    const o = [];
    for (const i of t.options) {
      const a = i._zod.run({
        value: r.value,
        issues: []
      }, n);
      if (a instanceof Promise)
        o.push(a), s = !0;
      else {
        if (a.issues.length === 0)
          return a;
        o.push(a);
      }
    }
    return s ? Promise.all(o).then((i) => us(i, r, e, n)) : us(o, r, e, n);
  };
}), kc = /* @__PURE__ */ p("$ZodDiscriminatedUnion", (e, t) => {
  lo.init(e, t);
  const r = e._zod.parse;
  G(e._zod, "propValues", () => {
    const s = {};
    for (const o of t.options) {
      const i = o._zod.propValues;
      if (!i || Object.keys(i).length === 0)
        throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(o)}"`);
      for (const [a, c] of Object.entries(i)) {
        s[a] || (s[a] = /* @__PURE__ */ new Set());
        for (const u of c)
          s[a].add(u);
      }
    }
    return s;
  });
  const n = sn(() => {
    const s = t.options, o = /* @__PURE__ */ new Map();
    for (const i of s) {
      const a = i._zod.propValues[t.discriminator];
      if (!a || a.size === 0)
        throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(i)}"`);
      for (const c of a) {
        if (o.has(c))
          throw new Error(`Duplicate discriminator value "${String(c)}"`);
        o.set(c, i);
      }
    }
    return o;
  });
  e._zod.parse = (s, o) => {
    const i = s.value;
    if (!rr(i))
      return s.issues.push({
        code: "invalid_type",
        expected: "object",
        input: i,
        inst: e
      }), s;
    const a = n.value.get(i?.[t.discriminator]);
    return a ? a._zod.run(s, o) : t.unionFallback ? r(s, o) : (s.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      input: i,
      path: [t.discriminator],
      inst: e
    }), s);
  };
}), Sc = /* @__PURE__ */ p("$ZodIntersection", (e, t) => {
  K.init(e, t), e._zod.parse = (r, n) => {
    const s = r.value, o = t.left._zod.run({ value: s, issues: [] }, n), i = t.right._zod.run({ value: s, issues: [] }, n);
    return o instanceof Promise || i instanceof Promise ? Promise.all([o, i]).then(([c, u]) => ls(r, c, u)) : ls(r, o, i);
  };
});
function Vr(e, t) {
  if (e === t)
    return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e };
  if (nr(e) && nr(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((o) => r.indexOf(o) !== -1), s = { ...e, ...t };
    for (const o of n) {
      const i = Vr(e[o], t[o]);
      if (!i.valid)
        return {
          valid: !1,
          mergeErrorPath: [o, ...i.mergeErrorPath]
        };
      s[o] = i.data;
    }
    return { valid: !0, data: s };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length)
      return { valid: !1, mergeErrorPath: [] };
    const r = [];
    for (let n = 0; n < e.length; n++) {
      const s = e[n], o = t[n], i = Vr(s, o);
      if (!i.valid)
        return {
          valid: !1,
          mergeErrorPath: [n, ...i.mergeErrorPath]
        };
      r.push(i.data);
    }
    return { valid: !0, data: r };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function ls(e, t, r) {
  if (t.issues.length && e.issues.push(...t.issues), r.issues.length && e.issues.push(...r.issues), yt(e))
    return e;
  const n = Vr(t.value, r.value);
  if (!n.valid)
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(n.mergeErrorPath)}`);
  return e.value = n.data, e;
}
const Tc = /* @__PURE__ */ p("$ZodRecord", (e, t) => {
  K.init(e, t), e._zod.parse = (r, n) => {
    const s = r.value;
    if (!nr(s))
      return r.issues.push({
        expected: "record",
        code: "invalid_type",
        input: s,
        inst: e
      }), r;
    const o = [];
    if (t.keyType._zod.values) {
      const i = t.keyType._zod.values;
      r.value = {};
      for (const c of i)
        if (typeof c == "string" || typeof c == "number" || typeof c == "symbol") {
          const u = t.valueType._zod.run({ value: s[c], issues: [] }, n);
          u instanceof Promise ? o.push(u.then((l) => {
            l.issues.length && r.issues.push(...Be(c, l.issues)), r.value[c] = l.value;
          })) : (u.issues.length && r.issues.push(...Be(c, u.issues)), r.value[c] = u.value);
        }
      let a;
      for (const c in s)
        i.has(c) || (a = a ?? [], a.push(c));
      a && a.length > 0 && r.issues.push({
        code: "unrecognized_keys",
        input: s,
        inst: e,
        keys: a
      });
    } else {
      r.value = {};
      for (const i of Reflect.ownKeys(s)) {
        if (i === "__proto__")
          continue;
        const a = t.keyType._zod.run({ value: i, issues: [] }, n);
        if (a instanceof Promise)
          throw new Error("Async schemas not supported in object keys currently");
        if (a.issues.length) {
          r.issues.push({
            origin: "record",
            code: "invalid_key",
            issues: a.issues.map((u) => qe(u, n, De())),
            input: i,
            path: [i],
            inst: e
          }), r.value[a.value] = a.value;
          continue;
        }
        const c = t.valueType._zod.run({ value: s[i], issues: [] }, n);
        c instanceof Promise ? o.push(c.then((u) => {
          u.issues.length && r.issues.push(...Be(i, u.issues)), r.value[a.value] = u.value;
        })) : (c.issues.length && r.issues.push(...Be(i, c.issues)), r.value[a.value] = c.value);
      }
    }
    return o.length ? Promise.all(o).then(() => r) : r;
  };
}), xc = /* @__PURE__ */ p("$ZodEnum", (e, t) => {
  K.init(e, t);
  const r = Bs(t.entries);
  e._zod.values = new Set(r), e._zod.pattern = new RegExp(`^(${r.filter((n) => Fi.has(typeof n)).map((n) => typeof n == "string" ? It(n) : n.toString()).join("|")})$`), e._zod.parse = (n, s) => {
    const o = n.value;
    return e._zod.values.has(o) || n.issues.push({
      code: "invalid_value",
      values: r,
      input: o,
      inst: e
    }), n;
  };
}), $c = /* @__PURE__ */ p("$ZodLiteral", (e, t) => {
  K.init(e, t), e._zod.values = new Set(t.values), e._zod.pattern = new RegExp(`^(${t.values.map((r) => typeof r == "string" ? It(r) : r ? r.toString() : String(r)).join("|")})$`), e._zod.parse = (r, n) => {
    const s = r.value;
    return e._zod.values.has(s) || r.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), r;
  };
}), Rc = /* @__PURE__ */ p("$ZodTransform", (e, t) => {
  K.init(e, t), e._zod.parse = (r, n) => {
    const s = t.transform(r.value, r);
    if (n.async)
      return (s instanceof Promise ? s : Promise.resolve(s)).then((i) => (r.value = i, r));
    if (s instanceof Promise)
      throw new xt();
    return r.value = s, r;
  };
}), Ic = /* @__PURE__ */ p("$ZodOptional", (e, t) => {
  K.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", G(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, void 0]) : void 0), G(e._zod, "pattern", () => {
    const r = t.innerType._zod.pattern;
    return r ? new RegExp(`^(${an(r.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => t.innerType._zod.optin === "optional" ? t.innerType._zod.run(r, n) : r.value === void 0 ? r : t.innerType._zod.run(r, n);
}), Ec = /* @__PURE__ */ p("$ZodNullable", (e, t) => {
  K.init(e, t), G(e._zod, "optin", () => t.innerType._zod.optin), G(e._zod, "optout", () => t.innerType._zod.optout), G(e._zod, "pattern", () => {
    const r = t.innerType._zod.pattern;
    return r ? new RegExp(`^(${an(r.source)}|null)$`) : void 0;
  }), G(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), Pc = /* @__PURE__ */ p("$ZodDefault", (e, t) => {
  K.init(e, t), e._zod.optin = "optional", G(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (r, n) => {
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const s = t.innerType._zod.run(r, n);
    return s instanceof Promise ? s.then((o) => ds(o, t)) : ds(s, t);
  };
});
function ds(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
const Cc = /* @__PURE__ */ p("$ZodPrefault", (e, t) => {
  K.init(e, t), e._zod.optin = "optional", G(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (r, n) => (r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), Oc = /* @__PURE__ */ p("$ZodNonOptional", (e, t) => {
  K.init(e, t), G(e._zod, "values", () => {
    const r = t.innerType._zod.values;
    return r ? new Set([...r].filter((n) => n !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const s = t.innerType._zod.run(r, n);
    return s instanceof Promise ? s.then((o) => fs(o, e)) : fs(s, e);
  };
});
function fs(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
const Zc = /* @__PURE__ */ p("$ZodCatch", (e, t) => {
  K.init(e, t), e._zod.optin = "optional", G(e._zod, "optout", () => t.innerType._zod.optout), G(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (r, n) => {
    const s = t.innerType._zod.run(r, n);
    return s instanceof Promise ? s.then((o) => (r.value = o.value, o.issues.length && (r.value = t.catchValue({
      ...r,
      error: {
        issues: o.issues.map((i) => qe(i, n, De()))
      },
      input: r.value
    }), r.issues = []), r)) : (r.value = s.value, s.issues.length && (r.value = t.catchValue({
      ...r,
      error: {
        issues: s.issues.map((o) => qe(o, n, De()))
      },
      input: r.value
    }), r.issues = []), r);
  };
}), Nc = /* @__PURE__ */ p("$ZodPipe", (e, t) => {
  K.init(e, t), G(e._zod, "values", () => t.in._zod.values), G(e._zod, "optin", () => t.in._zod.optin), G(e._zod, "optout", () => t.out._zod.optout), e._zod.parse = (r, n) => {
    const s = t.in._zod.run(r, n);
    return s instanceof Promise ? s.then((o) => ps(o, t, n)) : ps(s, t, n);
  };
});
function ps(e, t, r) {
  return yt(e) ? e : t.out._zod.run({ value: e.value, issues: e.issues }, r);
}
const zc = /* @__PURE__ */ p("$ZodReadonly", (e, t) => {
  K.init(e, t), G(e._zod, "propValues", () => t.innerType._zod.propValues), G(e._zod, "values", () => t.innerType._zod.values), G(e._zod, "optin", () => t.innerType._zod.optin), G(e._zod, "optout", () => t.innerType._zod.optout), e._zod.parse = (r, n) => {
    const s = t.innerType._zod.run(r, n);
    return s instanceof Promise ? s.then(hs) : hs(s);
  };
});
function hs(e) {
  return e.value = Object.freeze(e.value), e;
}
const Ac = /* @__PURE__ */ p("$ZodCustom", (e, t) => {
  ge.init(e, t), K.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, s = t.fn(n);
    if (s instanceof Promise)
      return s.then((o) => ms(o, r, n, e));
    ms(s, r, n, e);
  };
});
function ms(e, t, r, n) {
  if (!e) {
    const s = {
      code: "custom",
      input: r,
      inst: n,
      // incorporates params.error into issue reporting
      path: [...n._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !n._zod.def.abort
      // params: inst._zod.def.params,
    };
    n._zod.def.params && (s.params = n._zod.def.params), t.issues.push($t(s));
  }
}
class fo {
  constructor() {
    this._map = /* @__PURE__ */ new Map(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(t, ...r) {
    const n = r[0];
    if (this._map.set(t, n), n && typeof n == "object" && "id" in n) {
      if (this._idmap.has(n.id))
        throw new Error(`ID ${n.id} already exists in the registry`);
      this._idmap.set(n.id, t);
    }
    return this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new Map(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(t) {
    const r = this._map.get(t);
    return r && typeof r == "object" && "id" in r && this._idmap.delete(r.id), this._map.delete(t), this;
  }
  get(t) {
    const r = t._zod.parent;
    if (r) {
      const n = { ...this.get(r) ?? {} };
      return delete n.id, { ...n, ...this._map.get(t) };
    }
    return this._map.get(t);
  }
  has(t) {
    return this._map.has(t);
  }
}
function jc() {
  return new fo();
}
const gt = /* @__PURE__ */ jc();
function Mc(e, t) {
  return new e({
    type: "string",
    ...I(t)
  });
}
function Dc(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function gs(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function qc(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function Lc(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...I(t)
  });
}
function Uc(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...I(t)
  });
}
function Vc(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...I(t)
  });
}
function Fc(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function Hc(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function Jc(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function Bc(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function Wc(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function Gc(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function Kc(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function Yc(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function Qc(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function Xc(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function eu(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function tu(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function ru(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function nu(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function su(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function ou(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...I(t)
  });
}
function iu(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...I(t)
  });
}
function au(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...I(t)
  });
}
function cu(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...I(t)
  });
}
function uu(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...I(t)
  });
}
function lu(e, t) {
  return new e({
    type: "number",
    checks: [],
    ...I(t)
  });
}
function du(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...I(t)
  });
}
function fu(e, t) {
  return new e({
    type: "boolean",
    ...I(t)
  });
}
function pu(e, t) {
  return new e({
    type: "null",
    ...I(t)
  });
}
function hu(e) {
  return new e({
    type: "unknown"
  });
}
function mu(e, t) {
  return new e({
    type: "never",
    ...I(t)
  });
}
function ys(e, t) {
  return new oo({
    check: "less_than",
    ...I(t),
    value: e,
    inclusive: !1
  });
}
function Or(e, t) {
  return new oo({
    check: "less_than",
    ...I(t),
    value: e,
    inclusive: !0
  });
}
function _s(e, t) {
  return new io({
    check: "greater_than",
    ...I(t),
    value: e,
    inclusive: !1
  });
}
function Zr(e, t) {
  return new io({
    check: "greater_than",
    ...I(t),
    value: e,
    inclusive: !0
  });
}
function vs(e, t) {
  return new Ca({
    check: "multiple_of",
    ...I(t),
    value: e
  });
}
function po(e, t) {
  return new Za({
    check: "max_length",
    ...I(t),
    maximum: e
  });
}
function sr(e, t) {
  return new Na({
    check: "min_length",
    ...I(t),
    minimum: e
  });
}
function ho(e, t) {
  return new za({
    check: "length_equals",
    ...I(t),
    length: e
  });
}
function gu(e, t) {
  return new Aa({
    check: "string_format",
    format: "regex",
    ...I(t),
    pattern: e
  });
}
function yu(e) {
  return new ja({
    check: "string_format",
    format: "lowercase",
    ...I(e)
  });
}
function _u(e) {
  return new Ma({
    check: "string_format",
    format: "uppercase",
    ...I(e)
  });
}
function vu(e, t) {
  return new Da({
    check: "string_format",
    format: "includes",
    ...I(t),
    includes: e
  });
}
function bu(e, t) {
  return new qa({
    check: "string_format",
    format: "starts_with",
    ...I(t),
    prefix: e
  });
}
function wu(e, t) {
  return new La({
    check: "string_format",
    format: "ends_with",
    ...I(t),
    suffix: e
  });
}
function Et(e) {
  return new Ua({
    check: "overwrite",
    tx: e
  });
}
function ku(e) {
  return Et((t) => t.normalize(e));
}
function Su() {
  return Et((e) => e.trim());
}
function Tu() {
  return Et((e) => e.toLowerCase());
}
function xu() {
  return Et((e) => e.toUpperCase());
}
function $u(e, t, r) {
  return new e({
    type: "array",
    element: t,
    // get element() {
    //   return element;
    // },
    ...I(r)
  });
}
function Ru(e, t, r) {
  const n = I(r);
  return n.abort ?? (n.abort = !0), new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...n
  });
}
function Iu(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...I(r)
  });
}
class bs {
  constructor(t) {
    this.counter = 0, this.metadataRegistry = t?.metadata ?? gt, this.target = t?.target ?? "draft-2020-12", this.unrepresentable = t?.unrepresentable ?? "throw", this.override = t?.override ?? (() => {
    }), this.io = t?.io ?? "output", this.seen = /* @__PURE__ */ new Map();
  }
  process(t, r = { path: [], schemaPath: [] }) {
    var n;
    const s = t._zod.def, o = {
      guid: "uuid",
      url: "uri",
      datetime: "date-time",
      json_string: "json-string",
      regex: ""
      // do not set
    }, i = this.seen.get(t);
    if (i)
      return i.count++, r.schemaPath.includes(t) && (i.cycle = r.path), i.schema;
    const a = { schema: {}, count: 1, cycle: void 0, path: r.path };
    this.seen.set(t, a);
    const c = t._zod.toJSONSchema?.();
    if (c)
      a.schema = c;
    else {
      const f = {
        ...r,
        schemaPath: [...r.schemaPath, t],
        path: r.path
      }, S = t._zod.parent;
      if (S)
        a.ref = S, this.process(S, f), this.seen.get(S).isParent = !0;
      else {
        const v = a.schema;
        switch (s.type) {
          case "string": {
            const h = v;
            h.type = "string";
            const { minimum: y, maximum: T, format: z, patterns: E, contentEncoding: N } = t._zod.bag;
            if (typeof y == "number" && (h.minLength = y), typeof T == "number" && (h.maxLength = T), z && (h.format = o[z] ?? z, h.format === "" && delete h.format), N && (h.contentEncoding = N), E && E.size > 0) {
              const U = [...E];
              U.length === 1 ? h.pattern = U[0].source : U.length > 1 && (a.schema.allOf = [
                ...U.map((Re) => ({
                  ...this.target === "draft-7" ? { type: "string" } : {},
                  pattern: Re.source
                }))
              ]);
            }
            break;
          }
          case "number": {
            const h = v, { minimum: y, maximum: T, format: z, multipleOf: E, exclusiveMaximum: N, exclusiveMinimum: U } = t._zod.bag;
            typeof z == "string" && z.includes("int") ? h.type = "integer" : h.type = "number", typeof U == "number" && (h.exclusiveMinimum = U), typeof y == "number" && (h.minimum = y, typeof U == "number" && (U >= y ? delete h.minimum : delete h.exclusiveMinimum)), typeof N == "number" && (h.exclusiveMaximum = N), typeof T == "number" && (h.maximum = T, typeof N == "number" && (N <= T ? delete h.maximum : delete h.exclusiveMaximum)), typeof E == "number" && (h.multipleOf = E);
            break;
          }
          case "boolean": {
            const h = v;
            h.type = "boolean";
            break;
          }
          case "bigint": {
            if (this.unrepresentable === "throw")
              throw new Error("BigInt cannot be represented in JSON Schema");
            break;
          }
          case "symbol": {
            if (this.unrepresentable === "throw")
              throw new Error("Symbols cannot be represented in JSON Schema");
            break;
          }
          case "null": {
            v.type = "null";
            break;
          }
          case "any":
            break;
          case "unknown":
            break;
          case "undefined": {
            if (this.unrepresentable === "throw")
              throw new Error("Undefined cannot be represented in JSON Schema");
            break;
          }
          case "void": {
            if (this.unrepresentable === "throw")
              throw new Error("Void cannot be represented in JSON Schema");
            break;
          }
          case "never": {
            v.not = {};
            break;
          }
          case "date": {
            if (this.unrepresentable === "throw")
              throw new Error("Date cannot be represented in JSON Schema");
            break;
          }
          case "array": {
            const h = v, { minimum: y, maximum: T } = t._zod.bag;
            typeof y == "number" && (h.minItems = y), typeof T == "number" && (h.maxItems = T), h.type = "array", h.items = this.process(s.element, { ...f, path: [...f.path, "items"] });
            break;
          }
          case "object": {
            const h = v;
            h.type = "object", h.properties = {};
            const y = s.shape;
            for (const E in y)
              h.properties[E] = this.process(y[E], {
                ...f,
                path: [...f.path, "properties", E]
              });
            const T = new Set(Object.keys(y)), z = new Set([...T].filter((E) => {
              const N = s.shape[E]._zod;
              return this.io === "input" ? N.optin === void 0 : N.optout === void 0;
            }));
            z.size > 0 && (h.required = Array.from(z)), s.catchall?._zod.def.type === "never" ? h.additionalProperties = !1 : s.catchall ? s.catchall && (h.additionalProperties = this.process(s.catchall, {
              ...f,
              path: [...f.path, "additionalProperties"]
            })) : this.io === "output" && (h.additionalProperties = !1);
            break;
          }
          case "union": {
            const h = v;
            h.anyOf = s.options.map((y, T) => this.process(y, {
              ...f,
              path: [...f.path, "anyOf", T]
            }));
            break;
          }
          case "intersection": {
            const h = v, y = this.process(s.left, {
              ...f,
              path: [...f.path, "allOf", 0]
            }), T = this.process(s.right, {
              ...f,
              path: [...f.path, "allOf", 1]
            }), z = (N) => "allOf" in N && Object.keys(N).length === 1, E = [
              ...z(y) ? y.allOf : [y],
              ...z(T) ? T.allOf : [T]
            ];
            h.allOf = E;
            break;
          }
          case "tuple": {
            const h = v;
            h.type = "array";
            const y = s.items.map((E, N) => this.process(E, { ...f, path: [...f.path, "prefixItems", N] }));
            if (this.target === "draft-2020-12" ? h.prefixItems = y : h.items = y, s.rest) {
              const E = this.process(s.rest, {
                ...f,
                path: [...f.path, "items"]
              });
              this.target === "draft-2020-12" ? h.items = E : h.additionalItems = E;
            }
            s.rest && (h.items = this.process(s.rest, {
              ...f,
              path: [...f.path, "items"]
            }));
            const { minimum: T, maximum: z } = t._zod.bag;
            typeof T == "number" && (h.minItems = T), typeof z == "number" && (h.maxItems = z);
            break;
          }
          case "record": {
            const h = v;
            h.type = "object", h.propertyNames = this.process(s.keyType, { ...f, path: [...f.path, "propertyNames"] }), h.additionalProperties = this.process(s.valueType, {
              ...f,
              path: [...f.path, "additionalProperties"]
            });
            break;
          }
          case "map": {
            if (this.unrepresentable === "throw")
              throw new Error("Map cannot be represented in JSON Schema");
            break;
          }
          case "set": {
            if (this.unrepresentable === "throw")
              throw new Error("Set cannot be represented in JSON Schema");
            break;
          }
          case "enum": {
            const h = v, y = Bs(s.entries);
            y.every((T) => typeof T == "number") && (h.type = "number"), y.every((T) => typeof T == "string") && (h.type = "string"), h.enum = y;
            break;
          }
          case "literal": {
            const h = v, y = [];
            for (const T of s.values)
              if (T === void 0) {
                if (this.unrepresentable === "throw")
                  throw new Error("Literal `undefined` cannot be represented in JSON Schema");
              } else if (typeof T == "bigint") {
                if (this.unrepresentable === "throw")
                  throw new Error("BigInt literals cannot be represented in JSON Schema");
                y.push(Number(T));
              } else
                y.push(T);
            if (y.length !== 0) if (y.length === 1) {
              const T = y[0];
              h.type = T === null ? "null" : typeof T, h.const = T;
            } else
              y.every((T) => typeof T == "number") && (h.type = "number"), y.every((T) => typeof T == "string") && (h.type = "string"), y.every((T) => typeof T == "boolean") && (h.type = "string"), y.every((T) => T === null) && (h.type = "null"), h.enum = y;
            break;
          }
          case "file": {
            const h = v, y = {
              type: "string",
              format: "binary",
              contentEncoding: "binary"
            }, { minimum: T, maximum: z, mime: E } = t._zod.bag;
            T !== void 0 && (y.minLength = T), z !== void 0 && (y.maxLength = z), E ? E.length === 1 ? (y.contentMediaType = E[0], Object.assign(h, y)) : h.anyOf = E.map((N) => ({ ...y, contentMediaType: N })) : Object.assign(h, y);
            break;
          }
          case "transform": {
            if (this.unrepresentable === "throw")
              throw new Error("Transforms cannot be represented in JSON Schema");
            break;
          }
          case "nullable": {
            const h = this.process(s.innerType, f);
            v.anyOf = [h, { type: "null" }];
            break;
          }
          case "nonoptional": {
            this.process(s.innerType, f), a.ref = s.innerType;
            break;
          }
          case "success": {
            const h = v;
            h.type = "boolean";
            break;
          }
          case "default": {
            this.process(s.innerType, f), a.ref = s.innerType, v.default = JSON.parse(JSON.stringify(s.defaultValue));
            break;
          }
          case "prefault": {
            this.process(s.innerType, f), a.ref = s.innerType, this.io === "input" && (v._prefault = JSON.parse(JSON.stringify(s.defaultValue)));
            break;
          }
          case "catch": {
            this.process(s.innerType, f), a.ref = s.innerType;
            let h;
            try {
              h = s.catchValue(void 0);
            } catch {
              throw new Error("Dynamic catch values are not supported in JSON Schema");
            }
            v.default = h;
            break;
          }
          case "nan": {
            if (this.unrepresentable === "throw")
              throw new Error("NaN cannot be represented in JSON Schema");
            break;
          }
          case "template_literal": {
            const h = v, y = t._zod.pattern;
            if (!y)
              throw new Error("Pattern not found in template literal");
            h.type = "string", h.pattern = y.source;
            break;
          }
          case "pipe": {
            const h = this.io === "input" ? s.in._zod.def.type === "transform" ? s.out : s.in : s.out;
            this.process(h, f), a.ref = h;
            break;
          }
          case "readonly": {
            this.process(s.innerType, f), a.ref = s.innerType, v.readOnly = !0;
            break;
          }
          // passthrough types
          case "promise": {
            this.process(s.innerType, f), a.ref = s.innerType;
            break;
          }
          case "optional": {
            this.process(s.innerType, f), a.ref = s.innerType;
            break;
          }
          case "lazy": {
            const h = t._zod.innerType;
            this.process(h, f), a.ref = h;
            break;
          }
          case "custom": {
            if (this.unrepresentable === "throw")
              throw new Error("Custom types cannot be represented in JSON Schema");
            break;
          }
        }
      }
    }
    const u = this.metadataRegistry.get(t);
    return u && Object.assign(a.schema, u), this.io === "input" && ie(t) && (delete a.schema.examples, delete a.schema.default), this.io === "input" && a.schema._prefault && ((n = a.schema).default ?? (n.default = a.schema._prefault)), delete a.schema._prefault, this.seen.get(t).schema;
  }
  emit(t, r) {
    const n = {
      cycles: r?.cycles ?? "ref",
      reused: r?.reused ?? "inline",
      // unrepresentable: _params?.unrepresentable ?? "throw",
      // uri: _params?.uri ?? ((id) => `${id}`),
      external: r?.external ?? void 0
    }, s = this.seen.get(t);
    if (!s)
      throw new Error("Unprocessed schema. This is a bug in Zod.");
    const o = (l) => {
      const f = this.target === "draft-2020-12" ? "$defs" : "definitions";
      if (n.external) {
        const y = n.external.registry.get(l[0])?.id, T = n.external.uri ?? ((E) => E);
        if (y)
          return { ref: T(y) };
        const z = l[1].defId ?? l[1].schema.id ?? `schema${this.counter++}`;
        return l[1].defId = z, { defId: z, ref: `${T("__shared")}#/${f}/${z}` };
      }
      if (l[1] === s)
        return { ref: "#" };
      const v = `#/${f}/`, h = l[1].schema.id ?? `__schema${this.counter++}`;
      return { defId: h, ref: v + h };
    }, i = (l) => {
      if (l[1].schema.$ref)
        return;
      const f = l[1], { ref: S, defId: v } = o(l);
      f.def = { ...f.schema }, v && (f.defId = v);
      const h = f.schema;
      for (const y in h)
        delete h[y];
      h.$ref = S;
    };
    if (n.cycles === "throw")
      for (const l of this.seen.entries()) {
        const f = l[1];
        if (f.cycle)
          throw new Error(`Cycle detected: #/${f.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
      }
    for (const l of this.seen.entries()) {
      const f = l[1];
      if (t === l[0]) {
        i(l);
        continue;
      }
      if (n.external) {
        const v = n.external.registry.get(l[0])?.id;
        if (t !== l[0] && v) {
          i(l);
          continue;
        }
      }
      if (this.metadataRegistry.get(l[0])?.id) {
        i(l);
        continue;
      }
      if (f.cycle) {
        i(l);
        continue;
      }
      if (f.count > 1 && n.reused === "ref") {
        i(l);
        continue;
      }
    }
    const a = (l, f) => {
      const S = this.seen.get(l), v = S.def ?? S.schema, h = { ...v };
      if (S.ref === null)
        return;
      const y = S.ref;
      if (S.ref = null, y) {
        a(y, f);
        const T = this.seen.get(y).schema;
        T.$ref && f.target === "draft-7" ? (v.allOf = v.allOf ?? [], v.allOf.push(T)) : (Object.assign(v, T), Object.assign(v, h));
      }
      S.isParent || this.override({
        zodSchema: l,
        jsonSchema: v,
        path: S.path ?? []
      });
    };
    for (const l of [...this.seen.entries()].reverse())
      a(l[0], { target: this.target });
    const c = {};
    if (this.target === "draft-2020-12" ? c.$schema = "https://json-schema.org/draft/2020-12/schema" : this.target === "draft-7" ? c.$schema = "http://json-schema.org/draft-07/schema#" : console.warn(`Invalid target: ${this.target}`), n.external?.uri) {
      const l = n.external.registry.get(t)?.id;
      if (!l)
        throw new Error("Schema is missing an `id` property");
      c.$id = n.external.uri(l);
    }
    Object.assign(c, s.def);
    const u = n.external?.defs ?? {};
    for (const l of this.seen.entries()) {
      const f = l[1];
      f.def && f.defId && (u[f.defId] = f.def);
    }
    n.external || Object.keys(u).length > 0 && (this.target === "draft-2020-12" ? c.$defs = u : c.definitions = u);
    try {
      return JSON.parse(JSON.stringify(c));
    } catch {
      throw new Error("Error converting schema to JSON.");
    }
  }
}
function Eu(e, t) {
  if (e instanceof fo) {
    const n = new bs(t), s = {};
    for (const a of e._idmap.entries()) {
      const [c, u] = a;
      n.process(u);
    }
    const o = {}, i = {
      registry: e,
      uri: t?.uri,
      defs: s
    };
    for (const a of e._idmap.entries()) {
      const [c, u] = a;
      o[c] = n.emit(u, {
        ...t,
        external: i
      });
    }
    if (Object.keys(s).length > 0) {
      const a = n.target === "draft-2020-12" ? "$defs" : "definitions";
      o.__shared = {
        [a]: s
      };
    }
    return { schemas: o };
  }
  const r = new bs(t);
  return r.process(e), r.emit(e, t);
}
function ie(e, t) {
  const r = t ?? { seen: /* @__PURE__ */ new Set() };
  if (r.seen.has(e))
    return !1;
  r.seen.add(e);
  const s = e._zod.def;
  switch (s.type) {
    case "string":
    case "number":
    case "bigint":
    case "boolean":
    case "date":
    case "symbol":
    case "undefined":
    case "null":
    case "any":
    case "unknown":
    case "never":
    case "void":
    case "literal":
    case "enum":
    case "nan":
    case "file":
    case "template_literal":
      return !1;
    case "array":
      return ie(s.element, r);
    case "object": {
      for (const o in s.shape)
        if (ie(s.shape[o], r))
          return !0;
      return !1;
    }
    case "union": {
      for (const o of s.options)
        if (ie(o, r))
          return !0;
      return !1;
    }
    case "intersection":
      return ie(s.left, r) || ie(s.right, r);
    case "tuple": {
      for (const o of s.items)
        if (ie(o, r))
          return !0;
      return !!(s.rest && ie(s.rest, r));
    }
    case "record":
      return ie(s.keyType, r) || ie(s.valueType, r);
    case "map":
      return ie(s.keyType, r) || ie(s.valueType, r);
    case "set":
      return ie(s.valueType, r);
    // inner types
    case "promise":
    case "optional":
    case "nonoptional":
    case "nullable":
    case "readonly":
      return ie(s.innerType, r);
    case "lazy":
      return ie(s.getter(), r);
    case "default":
      return ie(s.innerType, r);
    case "prefault":
      return ie(s.innerType, r);
    case "custom":
      return !1;
    case "transform":
      return !0;
    case "pipe":
      return ie(s.in, r) || ie(s.out, r);
    case "success":
      return !1;
    case "catch":
      return !1;
  }
  throw new Error(`Unknown schema type: ${s.type}`);
}
const Pu = /* @__PURE__ */ p("ZodMiniType", (e, t) => {
  if (!e._zod)
    throw new Error("Uninitialized schema in ZodMiniType.");
  K.init(e, t), e.def = t, e.parse = (r, n) => ta(e, r, n, { callee: e.parse }), e.safeParse = (r, n) => un(e, r, n), e.parseAsync = async (r, n) => ra(e, r, n, { callee: e.parseAsync }), e.safeParseAsync = async (r, n) => ln(e, r, n), e.check = (...r) => e.clone(
    {
      ...t,
      checks: [
        ...t.checks ?? [],
        ...r.map((n) => typeof n == "function" ? { _zod: { check: n, def: { check: "custom" }, onattach: [] } } : n)
      ]
    }
    // { parent: true }
  ), e.clone = (r, n) => Le(e, r, n), e.brand = () => e, e.register = ((r, n) => (r.add(e, n), e));
}), Cu = /* @__PURE__ */ p("ZodMiniObject", (e, t) => {
  uo.init(e, t), Pu.init(e, t), G(e, "shape", () => t.shape);
});
function ws(e, t) {
  const r = {
    type: "object",
    get shape() {
      return Rt(this, "shape", { ...e }), this.shape;
    },
    ...I(t)
  };
  return new Cu(r);
}
const Ou = /* @__PURE__ */ p("ZodISODateTime", (e, t) => {
  rc.init(e, t), se.init(e, t);
});
function mo(e) {
  return iu(Ou, e);
}
const Zu = /* @__PURE__ */ p("ZodISODate", (e, t) => {
  nc.init(e, t), se.init(e, t);
});
function Nu(e) {
  return au(Zu, e);
}
const zu = /* @__PURE__ */ p("ZodISOTime", (e, t) => {
  sc.init(e, t), se.init(e, t);
});
function Au(e) {
  return cu(zu, e);
}
const ju = /* @__PURE__ */ p("ZodISODuration", (e, t) => {
  oc.init(e, t), se.init(e, t);
});
function Mu(e) {
  return uu(ju, e);
}
const Du = (e, t) => {
  Ks.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
    format: {
      value: (r) => ea(e, r)
      // enumerable: false,
    },
    flatten: {
      value: (r) => Xi(e, r)
      // enumerable: false,
    },
    addIssue: {
      value: (r) => e.issues.push(r)
      // enumerable: false,
    },
    addIssues: {
      value: (r) => e.issues.push(...r)
      // enumerable: false,
    },
    isEmpty: {
      get() {
        return e.issues.length === 0;
      }
      // enumerable: false,
    }
  });
}, yr = p("ZodError", Du, {
  Parent: Error
}), qu = /* @__PURE__ */ Ys(yr), Lu = /* @__PURE__ */ Qs(yr), Uu = /* @__PURE__ */ Xs(yr), Vu = /* @__PURE__ */ eo(yr), ne = /* @__PURE__ */ p("ZodType", (e, t) => (K.init(e, t), e.def = t, Object.defineProperty(e, "_def", { value: t }), e.check = (...r) => e.clone(
  {
    ...t,
    checks: [
      ...t.checks ?? [],
      ...r.map((n) => typeof n == "function" ? { _zod: { check: n, def: { check: "custom" }, onattach: [] } } : n)
    ]
  }
  // { parent: true }
), e.clone = (r, n) => Le(e, r, n), e.brand = () => e, e.register = ((r, n) => (r.add(e, n), e)), e.parse = (r, n) => qu(e, r, n, { callee: e.parse }), e.safeParse = (r, n) => Uu(e, r, n), e.parseAsync = async (r, n) => Lu(e, r, n, { callee: e.parseAsync }), e.safeParseAsync = async (r, n) => Vu(e, r, n), e.spa = e.safeParseAsync, e.refine = (r, n) => e.check(Zl(r, n)), e.superRefine = (r) => e.check(Nl(r)), e.overwrite = (r) => e.check(Et(r)), e.optional = () => oe(e), e.nullable = () => Ts(e), e.nullish = () => oe(Ts(e)), e.nonoptional = (r) => xl(e, r), e.array = () => V(e), e.or = (r) => Q([e, r]), e.and = (r) => fn(e, r), e.transform = (r) => Hr(e, ko(r)), e.default = (r) => kl(e, r), e.prefault = (r) => Tl(e, r), e.catch = (r) => Rl(e, r), e.pipe = (r) => Hr(e, r), e.readonly = () => Pl(e), e.describe = (r) => {
  const n = e.clone();
  return gt.add(n, { description: r }), n;
}, Object.defineProperty(e, "description", {
  get() {
    return gt.get(e)?.description;
  },
  configurable: !0
}), e.meta = (...r) => {
  if (r.length === 0)
    return gt.get(e);
  const n = e.clone();
  return gt.add(n, r[0]), n;
}, e.isOptional = () => e.safeParse(void 0).success, e.isNullable = () => e.safeParse(null).success, e)), go = /* @__PURE__ */ p("_ZodString", (e, t) => {
  dn.init(e, t), ne.init(e, t);
  const r = e._zod.bag;
  e.format = r.format ?? null, e.minLength = r.minimum ?? null, e.maxLength = r.maximum ?? null, e.regex = (...n) => e.check(gu(...n)), e.includes = (...n) => e.check(vu(...n)), e.startsWith = (...n) => e.check(bu(...n)), e.endsWith = (...n) => e.check(wu(...n)), e.min = (...n) => e.check(sr(...n)), e.max = (...n) => e.check(po(...n)), e.length = (...n) => e.check(ho(...n)), e.nonempty = (...n) => e.check(sr(1, ...n)), e.lowercase = (n) => e.check(yu(n)), e.uppercase = (n) => e.check(_u(n)), e.trim = () => e.check(Su()), e.normalize = (...n) => e.check(ku(...n)), e.toLowerCase = () => e.check(Tu()), e.toUpperCase = () => e.check(xu());
}), Fu = /* @__PURE__ */ p("ZodString", (e, t) => {
  dn.init(e, t), go.init(e, t), e.email = (r) => e.check(Dc(Hu, r)), e.url = (r) => e.check(Fc(Ju, r)), e.jwt = (r) => e.check(ou(al, r)), e.emoji = (r) => e.check(Hc(Bu, r)), e.guid = (r) => e.check(gs(ks, r)), e.uuid = (r) => e.check(qc(Jt, r)), e.uuidv4 = (r) => e.check(Lc(Jt, r)), e.uuidv6 = (r) => e.check(Uc(Jt, r)), e.uuidv7 = (r) => e.check(Vc(Jt, r)), e.nanoid = (r) => e.check(Jc(Wu, r)), e.guid = (r) => e.check(gs(ks, r)), e.cuid = (r) => e.check(Bc(Gu, r)), e.cuid2 = (r) => e.check(Wc(Ku, r)), e.ulid = (r) => e.check(Gc(Yu, r)), e.base64 = (r) => e.check(ru(sl, r)), e.base64url = (r) => e.check(nu(ol, r)), e.xid = (r) => e.check(Kc(Qu, r)), e.ksuid = (r) => e.check(Yc(Xu, r)), e.ipv4 = (r) => e.check(Qc(el, r)), e.ipv6 = (r) => e.check(Xc(tl, r)), e.cidrv4 = (r) => e.check(eu(rl, r)), e.cidrv6 = (r) => e.check(tu(nl, r)), e.e164 = (r) => e.check(su(il, r)), e.datetime = (r) => e.check(mo(r)), e.date = (r) => e.check(Nu(r)), e.time = (r) => e.check(Au(r)), e.duration = (r) => e.check(Mu(r));
});
function d(e) {
  return Mc(Fu, e);
}
const se = /* @__PURE__ */ p("ZodStringFormat", (e, t) => {
  X.init(e, t), go.init(e, t);
}), Hu = /* @__PURE__ */ p("ZodEmail", (e, t) => {
  Ba.init(e, t), se.init(e, t);
}), ks = /* @__PURE__ */ p("ZodGUID", (e, t) => {
  Ha.init(e, t), se.init(e, t);
}), Jt = /* @__PURE__ */ p("ZodUUID", (e, t) => {
  Ja.init(e, t), se.init(e, t);
}), Ju = /* @__PURE__ */ p("ZodURL", (e, t) => {
  Wa.init(e, t), se.init(e, t);
}), Bu = /* @__PURE__ */ p("ZodEmoji", (e, t) => {
  Ga.init(e, t), se.init(e, t);
}), Wu = /* @__PURE__ */ p("ZodNanoID", (e, t) => {
  Ka.init(e, t), se.init(e, t);
}), Gu = /* @__PURE__ */ p("ZodCUID", (e, t) => {
  Ya.init(e, t), se.init(e, t);
}), Ku = /* @__PURE__ */ p("ZodCUID2", (e, t) => {
  Qa.init(e, t), se.init(e, t);
}), Yu = /* @__PURE__ */ p("ZodULID", (e, t) => {
  Xa.init(e, t), se.init(e, t);
}), Qu = /* @__PURE__ */ p("ZodXID", (e, t) => {
  ec.init(e, t), se.init(e, t);
}), Xu = /* @__PURE__ */ p("ZodKSUID", (e, t) => {
  tc.init(e, t), se.init(e, t);
}), el = /* @__PURE__ */ p("ZodIPv4", (e, t) => {
  ic.init(e, t), se.init(e, t);
}), tl = /* @__PURE__ */ p("ZodIPv6", (e, t) => {
  ac.init(e, t), se.init(e, t);
}), rl = /* @__PURE__ */ p("ZodCIDRv4", (e, t) => {
  cc.init(e, t), se.init(e, t);
}), nl = /* @__PURE__ */ p("ZodCIDRv6", (e, t) => {
  uc.init(e, t), se.init(e, t);
}), sl = /* @__PURE__ */ p("ZodBase64", (e, t) => {
  lc.init(e, t), se.init(e, t);
}), ol = /* @__PURE__ */ p("ZodBase64URL", (e, t) => {
  fc.init(e, t), se.init(e, t);
}), il = /* @__PURE__ */ p("ZodE164", (e, t) => {
  pc.init(e, t), se.init(e, t);
}), al = /* @__PURE__ */ p("ZodJWT", (e, t) => {
  mc.init(e, t), se.init(e, t);
}), yo = /* @__PURE__ */ p("ZodNumber", (e, t) => {
  co.init(e, t), ne.init(e, t), e.gt = (n, s) => e.check(_s(n, s)), e.gte = (n, s) => e.check(Zr(n, s)), e.min = (n, s) => e.check(Zr(n, s)), e.lt = (n, s) => e.check(ys(n, s)), e.lte = (n, s) => e.check(Or(n, s)), e.max = (n, s) => e.check(Or(n, s)), e.int = (n) => e.check(Ss(n)), e.safe = (n) => e.check(Ss(n)), e.positive = (n) => e.check(_s(0, n)), e.nonnegative = (n) => e.check(Zr(0, n)), e.negative = (n) => e.check(ys(0, n)), e.nonpositive = (n) => e.check(Or(0, n)), e.multipleOf = (n, s) => e.check(vs(n, s)), e.step = (n, s) => e.check(vs(n, s)), e.finite = () => e;
  const r = e._zod.bag;
  e.minValue = Math.max(r.minimum ?? Number.NEGATIVE_INFINITY, r.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, e.maxValue = Math.min(r.maximum ?? Number.POSITIVE_INFINITY, r.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, e.isInt = (r.format ?? "").includes("int") || Number.isSafeInteger(r.multipleOf ?? 0.5), e.isFinite = !0, e.format = r.format ?? null;
});
function W(e) {
  return lu(yo, e);
}
const cl = /* @__PURE__ */ p("ZodNumberFormat", (e, t) => {
  gc.init(e, t), yo.init(e, t);
});
function Ss(e) {
  return du(cl, e);
}
const ul = /* @__PURE__ */ p("ZodBoolean", (e, t) => {
  yc.init(e, t), ne.init(e, t);
});
function ce(e) {
  return fu(ul, e);
}
const ll = /* @__PURE__ */ p("ZodNull", (e, t) => {
  _c.init(e, t), ne.init(e, t);
});
function _o(e) {
  return pu(ll, e);
}
const dl = /* @__PURE__ */ p("ZodUnknown", (e, t) => {
  vc.init(e, t), ne.init(e, t);
});
function te() {
  return hu(dl);
}
const fl = /* @__PURE__ */ p("ZodNever", (e, t) => {
  bc.init(e, t), ne.init(e, t);
});
function pl(e) {
  return mu(fl, e);
}
const hl = /* @__PURE__ */ p("ZodArray", (e, t) => {
  wc.init(e, t), ne.init(e, t), e.element = t.element, e.min = (r, n) => e.check(sr(r, n)), e.nonempty = (r) => e.check(sr(1, r)), e.max = (r, n) => e.check(po(r, n)), e.length = (r, n) => e.check(ho(r, n)), e.unwrap = () => e.element;
});
function V(e, t) {
  return $u(hl, e, t);
}
const vo = /* @__PURE__ */ p("ZodObject", (e, t) => {
  uo.init(e, t), ne.init(e, t), G(e, "shape", () => t.shape), e.keyof = () => _e(Object.keys(e._zod.def.shape)), e.catchall = (r) => e.clone({ ...e._zod.def, catchall: r }), e.passthrough = () => e.clone({ ...e._zod.def, catchall: te() }), e.loose = () => e.clone({ ...e._zod.def, catchall: te() }), e.strict = () => e.clone({ ...e._zod.def, catchall: pl() }), e.strip = () => e.clone({ ...e._zod.def, catchall: void 0 }), e.extend = (r) => Gi(e, r), e.merge = (r) => Ki(e, r), e.pick = (r) => Bi(e, r), e.omit = (r) => Wi(e, r), e.partial = (...r) => Yi(So, e, r[0]), e.required = (...r) => Qi(To, e, r[0]);
});
function w(e, t) {
  const r = {
    type: "object",
    get shape() {
      return Rt(this, "shape", { ...e }), this.shape;
    },
    ...I(t)
  };
  return new vo(r);
}
function he(e, t) {
  return new vo({
    type: "object",
    get shape() {
      return Rt(this, "shape", { ...e }), this.shape;
    },
    catchall: te(),
    ...I(t)
  });
}
const bo = /* @__PURE__ */ p("ZodUnion", (e, t) => {
  lo.init(e, t), ne.init(e, t), e.options = t.options;
});
function Q(e, t) {
  return new bo({
    type: "union",
    options: e,
    ...I(t)
  });
}
const ml = /* @__PURE__ */ p("ZodDiscriminatedUnion", (e, t) => {
  bo.init(e, t), kc.init(e, t);
});
function wo(e, t, r) {
  return new ml({
    type: "union",
    options: t,
    discriminator: e,
    ...I(r)
  });
}
const gl = /* @__PURE__ */ p("ZodIntersection", (e, t) => {
  Sc.init(e, t), ne.init(e, t);
});
function fn(e, t) {
  return new gl({
    type: "intersection",
    left: e,
    right: t
  });
}
const yl = /* @__PURE__ */ p("ZodRecord", (e, t) => {
  Tc.init(e, t), ne.init(e, t), e.keyType = t.keyType, e.valueType = t.valueType;
});
function re(e, t, r) {
  return new yl({
    type: "record",
    keyType: e,
    valueType: t,
    ...I(r)
  });
}
const Fr = /* @__PURE__ */ p("ZodEnum", (e, t) => {
  xc.init(e, t), ne.init(e, t), e.enum = t.entries, e.options = Object.values(t.entries);
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, s) => {
    const o = {};
    for (const i of n)
      if (r.has(i))
        o[i] = t.entries[i];
      else
        throw new Error(`Key ${i} not found in enum`);
    return new Fr({
      ...t,
      checks: [],
      ...I(s),
      entries: o
    });
  }, e.exclude = (n, s) => {
    const o = { ...t.entries };
    for (const i of n)
      if (r.has(i))
        delete o[i];
      else
        throw new Error(`Key ${i} not found in enum`);
    return new Fr({
      ...t,
      checks: [],
      ...I(s),
      entries: o
    });
  };
});
function _e(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new Fr({
    type: "enum",
    entries: r,
    ...I(t)
  });
}
const _l = /* @__PURE__ */ p("ZodLiteral", (e, t) => {
  $c.init(e, t), ne.init(e, t), e.values = new Set(t.values), Object.defineProperty(e, "value", {
    get() {
      if (t.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return t.values[0];
    }
  });
});
function P(e, t) {
  return new _l({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...I(t)
  });
}
const vl = /* @__PURE__ */ p("ZodTransform", (e, t) => {
  Rc.init(e, t), ne.init(e, t), e._zod.parse = (r, n) => {
    r.addIssue = (o) => {
      if (typeof o == "string")
        r.issues.push($t(o, r.value, t));
      else {
        const i = o;
        i.fatal && (i.continue = !1), i.code ?? (i.code = "custom"), i.input ?? (i.input = r.value), i.inst ?? (i.inst = e), i.continue ?? (i.continue = !0), r.issues.push($t(i));
      }
    };
    const s = t.transform(r.value, r);
    return s instanceof Promise ? s.then((o) => (r.value = o, r)) : (r.value = s, r);
  };
});
function ko(e) {
  return new vl({
    type: "transform",
    transform: e
  });
}
const So = /* @__PURE__ */ p("ZodOptional", (e, t) => {
  Ic.init(e, t), ne.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function oe(e) {
  return new So({
    type: "optional",
    innerType: e
  });
}
const bl = /* @__PURE__ */ p("ZodNullable", (e, t) => {
  Ec.init(e, t), ne.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function Ts(e) {
  return new bl({
    type: "nullable",
    innerType: e
  });
}
const wl = /* @__PURE__ */ p("ZodDefault", (e, t) => {
  Pc.init(e, t), ne.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function kl(e, t) {
  return new wl({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : t;
    }
  });
}
const Sl = /* @__PURE__ */ p("ZodPrefault", (e, t) => {
  Cc.init(e, t), ne.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function Tl(e, t) {
  return new Sl({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : t;
    }
  });
}
const To = /* @__PURE__ */ p("ZodNonOptional", (e, t) => {
  Oc.init(e, t), ne.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function xl(e, t) {
  return new To({
    type: "nonoptional",
    innerType: e,
    ...I(t)
  });
}
const $l = /* @__PURE__ */ p("ZodCatch", (e, t) => {
  Zc.init(e, t), ne.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Rl(e, t) {
  return new $l({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : () => t
  });
}
const Il = /* @__PURE__ */ p("ZodPipe", (e, t) => {
  Nc.init(e, t), ne.init(e, t), e.in = t.in, e.out = t.out;
});
function Hr(e, t) {
  return new Il({
    type: "pipe",
    in: e,
    out: t
    // ...util.normalizeParams(params),
  });
}
const El = /* @__PURE__ */ p("ZodReadonly", (e, t) => {
  zc.init(e, t), ne.init(e, t);
});
function Pl(e) {
  return new El({
    type: "readonly",
    innerType: e
  });
}
const xo = /* @__PURE__ */ p("ZodCustom", (e, t) => {
  Ac.init(e, t), ne.init(e, t);
});
function Cl(e) {
  const t = new ge({
    check: "custom"
    // ...util.normalizeParams(params),
  });
  return t._zod.check = e, t;
}
function Ol(e, t) {
  return Ru(xo, e ?? (() => !0), t);
}
function Zl(e, t = {}) {
  return Iu(xo, e, t);
}
function Nl(e) {
  const t = Cl((r) => (r.addIssue = (n) => {
    if (typeof n == "string")
      r.issues.push($t(n, r.value, t._zod.def));
    else {
      const s = n;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), s.input ?? (s.input = r.value), s.inst ?? (s.inst = t), s.continue ?? (s.continue = !t._zod.def.abort), r.issues.push($t(s));
    }
  }, e(r.value, r)));
  return t;
}
function $o(e, t) {
  return Hr(ko(e), t);
}
const zl = Symbol("Let zodToJsonSchema decide on which parser to use"), xs = {
  name: void 0,
  $refStrategy: "root",
  basePath: ["#"],
  effectStrategy: "input",
  pipeStrategy: "all",
  dateStrategy: "format:date-time",
  mapStrategy: "entries",
  removeAdditionalStrategy: "passthrough",
  allowedAdditionalProperties: !0,
  rejectedAdditionalProperties: !1,
  definitionPath: "definitions",
  target: "jsonSchema7",
  strictUnions: !1,
  definitions: {},
  errorMessages: !1,
  markdownDescription: !1,
  patternStrategy: "escape",
  applyRegexFlags: !1,
  emailStrategy: "format:email",
  base64Strategy: "contentEncoding:base64",
  nameStrategy: "ref",
  openAiAnyTypeName: "OpenAiAnyType"
}, Al = (e) => typeof e == "string" ? {
  ...xs,
  name: e
} : {
  ...xs,
  ...e
}, jl = (e) => {
  const t = Al(e), r = t.name !== void 0 ? [...t.basePath, t.definitionPath, t.name] : t.basePath;
  return {
    ...t,
    flags: { hasReferencedOpenAiAnyType: !1 },
    currentPath: r,
    propertyPath: void 0,
    seen: new Map(Object.entries(t.definitions).map(([n, s]) => [
      s._def,
      {
        def: s._def,
        path: [...t.basePath, t.definitionPath, n],
        // Resolution of references will be forced even though seen, so it's ok that the schema is undefined here for now.
        jsonSchema: void 0
      }
    ]))
  };
};
function Ro(e, t, r, n) {
  n?.errorMessages && r && (e.errorMessage = {
    ...e.errorMessage,
    [t]: r
  });
}
function B(e, t, r, n, s) {
  e[t] = r, Ro(e, t, n, s);
}
const Io = (e, t) => {
  let r = 0;
  for (; r < e.length && r < t.length && e[r] === t[r]; r++)
    ;
  return [(e.length - r).toString(), ...t.slice(r)].join("/");
};
function me(e) {
  if (e.target !== "openAi")
    return {};
  const t = [
    ...e.basePath,
    e.definitionPath,
    e.openAiAnyTypeName
  ];
  return e.flags.hasReferencedOpenAiAnyType = !0, {
    $ref: e.$refStrategy === "relative" ? Io(t, e.currentPath) : t.join("/")
  };
}
function Ml(e, t) {
  const r = {
    type: "array"
  };
  return e.type?._def && e.type?._def?.typeName !== g.ZodAny && (r.items = J(e.type._def, {
    ...t,
    currentPath: [...t.currentPath, "items"]
  })), e.minLength && B(r, "minItems", e.minLength.value, e.minLength.message, t), e.maxLength && B(r, "maxItems", e.maxLength.value, e.maxLength.message, t), e.exactLength && (B(r, "minItems", e.exactLength.value, e.exactLength.message, t), B(r, "maxItems", e.exactLength.value, e.exactLength.message, t)), r;
}
function Dl(e, t) {
  const r = {
    type: "integer",
    format: "int64"
  };
  if (!e.checks)
    return r;
  for (const n of e.checks)
    switch (n.kind) {
      case "min":
        t.target === "jsonSchema7" ? n.inclusive ? B(r, "minimum", n.value, n.message, t) : B(r, "exclusiveMinimum", n.value, n.message, t) : (n.inclusive || (r.exclusiveMinimum = !0), B(r, "minimum", n.value, n.message, t));
        break;
      case "max":
        t.target === "jsonSchema7" ? n.inclusive ? B(r, "maximum", n.value, n.message, t) : B(r, "exclusiveMaximum", n.value, n.message, t) : (n.inclusive || (r.exclusiveMaximum = !0), B(r, "maximum", n.value, n.message, t));
        break;
      case "multipleOf":
        B(r, "multipleOf", n.value, n.message, t);
        break;
    }
  return r;
}
function ql() {
  return {
    type: "boolean"
  };
}
function Eo(e, t) {
  return J(e.type._def, t);
}
const Ll = (e, t) => J(e.innerType._def, t);
function Po(e, t, r) {
  const n = r ?? t.dateStrategy;
  if (Array.isArray(n))
    return {
      anyOf: n.map((s, o) => Po(e, t, s))
    };
  switch (n) {
    case "string":
    case "format:date-time":
      return {
        type: "string",
        format: "date-time"
      };
    case "format:date":
      return {
        type: "string",
        format: "date"
      };
    case "integer":
      return Ul(e, t);
  }
}
const Ul = (e, t) => {
  const r = {
    type: "integer",
    format: "unix-time"
  };
  if (t.target === "openApi3")
    return r;
  for (const n of e.checks)
    switch (n.kind) {
      case "min":
        B(
          r,
          "minimum",
          n.value,
          // This is in milliseconds
          n.message,
          t
        );
        break;
      case "max":
        B(
          r,
          "maximum",
          n.value,
          // This is in milliseconds
          n.message,
          t
        );
        break;
    }
  return r;
};
function Vl(e, t) {
  return {
    ...J(e.innerType._def, t),
    default: e.defaultValue()
  };
}
function Fl(e, t) {
  return t.effectStrategy === "input" ? J(e.schema._def, t) : me(t);
}
function Hl(e) {
  return {
    type: "string",
    enum: Array.from(e.values)
  };
}
const Jl = (e) => "type" in e && e.type === "string" ? !1 : "allOf" in e;
function Bl(e, t) {
  const r = [
    J(e.left._def, {
      ...t,
      currentPath: [...t.currentPath, "allOf", "0"]
    }),
    J(e.right._def, {
      ...t,
      currentPath: [...t.currentPath, "allOf", "1"]
    })
  ].filter((o) => !!o);
  let n = t.target === "jsonSchema2019-09" ? { unevaluatedProperties: !1 } : void 0;
  const s = [];
  return r.forEach((o) => {
    if (Jl(o))
      s.push(...o.allOf), o.unevaluatedProperties === void 0 && (n = void 0);
    else {
      let i = o;
      if ("additionalProperties" in o && o.additionalProperties === !1) {
        const { additionalProperties: a, ...c } = o;
        i = c;
      } else
        n = void 0;
      s.push(i);
    }
  }), s.length ? {
    allOf: s,
    ...n
  } : void 0;
}
function Wl(e, t) {
  const r = typeof e.value;
  return r !== "bigint" && r !== "number" && r !== "boolean" && r !== "string" ? {
    type: Array.isArray(e.value) ? "array" : "object"
  } : t.target === "openApi3" ? {
    type: r === "bigint" ? "integer" : r,
    enum: [e.value]
  } : {
    type: r === "bigint" ? "integer" : r,
    const: e.value
  };
}
let Nr;
const Se = {
  /**
   * `c` was changed to `[cC]` to replicate /i flag
   */
  cuid: /^[cC][^\s-]{8,}$/,
  cuid2: /^[0-9a-z]+$/,
  ulid: /^[0-9A-HJKMNP-TV-Z]{26}$/,
  /**
   * `a-z` was added to replicate /i flag
   */
  email: /^(?!\.)(?!.*\.\.)([a-zA-Z0-9_'+\-\.]*)[a-zA-Z0-9_+-]@([a-zA-Z0-9][a-zA-Z0-9\-]*\.)+[a-zA-Z]{2,}$/,
  /**
   * Constructed a valid Unicode RegExp
   *
   * Lazily instantiate since this type of regex isn't supported
   * in all envs (e.g. React Native).
   *
   * See:
   * https://github.com/colinhacks/zod/issues/2433
   * Fix in Zod:
   * https://github.com/colinhacks/zod/commit/9340fd51e48576a75adc919bff65dbc4a5d4c99b
   */
  emoji: () => (Nr === void 0 && (Nr = RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Nr),
  /**
   * Unused
   */
  uuid: /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/,
  /**
   * Unused
   */
  ipv4: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  ipv4Cidr: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
  /**
   * Unused
   */
  ipv6: /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
  ipv6Cidr: /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  base64: /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
  base64url: /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
  nanoid: /^[a-zA-Z0-9_-]{21}$/,
  jwt: /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/
};
function Co(e, t) {
  const r = {
    type: "string"
  };
  if (e.checks)
    for (const n of e.checks)
      switch (n.kind) {
        case "min":
          B(r, "minLength", typeof r.minLength == "number" ? Math.max(r.minLength, n.value) : n.value, n.message, t);
          break;
        case "max":
          B(r, "maxLength", typeof r.maxLength == "number" ? Math.min(r.maxLength, n.value) : n.value, n.message, t);
          break;
        case "email":
          switch (t.emailStrategy) {
            case "format:email":
              Te(r, "email", n.message, t);
              break;
            case "format:idn-email":
              Te(r, "idn-email", n.message, t);
              break;
            case "pattern:zod":
              fe(r, Se.email, n.message, t);
              break;
          }
          break;
        case "url":
          Te(r, "uri", n.message, t);
          break;
        case "uuid":
          Te(r, "uuid", n.message, t);
          break;
        case "regex":
          fe(r, n.regex, n.message, t);
          break;
        case "cuid":
          fe(r, Se.cuid, n.message, t);
          break;
        case "cuid2":
          fe(r, Se.cuid2, n.message, t);
          break;
        case "startsWith":
          fe(r, RegExp(`^${zr(n.value, t)}`), n.message, t);
          break;
        case "endsWith":
          fe(r, RegExp(`${zr(n.value, t)}$`), n.message, t);
          break;
        case "datetime":
          Te(r, "date-time", n.message, t);
          break;
        case "date":
          Te(r, "date", n.message, t);
          break;
        case "time":
          Te(r, "time", n.message, t);
          break;
        case "duration":
          Te(r, "duration", n.message, t);
          break;
        case "length":
          B(r, "minLength", typeof r.minLength == "number" ? Math.max(r.minLength, n.value) : n.value, n.message, t), B(r, "maxLength", typeof r.maxLength == "number" ? Math.min(r.maxLength, n.value) : n.value, n.message, t);
          break;
        case "includes": {
          fe(r, RegExp(zr(n.value, t)), n.message, t);
          break;
        }
        case "ip": {
          n.version !== "v6" && Te(r, "ipv4", n.message, t), n.version !== "v4" && Te(r, "ipv6", n.message, t);
          break;
        }
        case "base64url":
          fe(r, Se.base64url, n.message, t);
          break;
        case "jwt":
          fe(r, Se.jwt, n.message, t);
          break;
        case "cidr": {
          n.version !== "v6" && fe(r, Se.ipv4Cidr, n.message, t), n.version !== "v4" && fe(r, Se.ipv6Cidr, n.message, t);
          break;
        }
        case "emoji":
          fe(r, Se.emoji(), n.message, t);
          break;
        case "ulid": {
          fe(r, Se.ulid, n.message, t);
          break;
        }
        case "base64": {
          switch (t.base64Strategy) {
            case "format:binary": {
              Te(r, "binary", n.message, t);
              break;
            }
            case "contentEncoding:base64": {
              B(r, "contentEncoding", "base64", n.message, t);
              break;
            }
            case "pattern:zod": {
              fe(r, Se.base64, n.message, t);
              break;
            }
          }
          break;
        }
        case "nanoid":
          fe(r, Se.nanoid, n.message, t);
      }
  return r;
}
function zr(e, t) {
  return t.patternStrategy === "escape" ? Kl(e) : e;
}
const Gl = new Set("ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789");
function Kl(e) {
  let t = "";
  for (let r = 0; r < e.length; r++)
    Gl.has(e[r]) || (t += "\\"), t += e[r];
  return t;
}
function Te(e, t, r, n) {
  e.format || e.anyOf?.some((s) => s.format) ? (e.anyOf || (e.anyOf = []), e.format && (e.anyOf.push({
    format: e.format,
    ...e.errorMessage && n.errorMessages && {
      errorMessage: { format: e.errorMessage.format }
    }
  }), delete e.format, e.errorMessage && (delete e.errorMessage.format, Object.keys(e.errorMessage).length === 0 && delete e.errorMessage)), e.anyOf.push({
    format: t,
    ...r && n.errorMessages && { errorMessage: { format: r } }
  })) : B(e, "format", t, r, n);
}
function fe(e, t, r, n) {
  e.pattern || e.allOf?.some((s) => s.pattern) ? (e.allOf || (e.allOf = []), e.pattern && (e.allOf.push({
    pattern: e.pattern,
    ...e.errorMessage && n.errorMessages && {
      errorMessage: { pattern: e.errorMessage.pattern }
    }
  }), delete e.pattern, e.errorMessage && (delete e.errorMessage.pattern, Object.keys(e.errorMessage).length === 0 && delete e.errorMessage)), e.allOf.push({
    pattern: $s(t, n),
    ...r && n.errorMessages && { errorMessage: { pattern: r } }
  })) : B(e, "pattern", $s(t, n), r, n);
}
function $s(e, t) {
  if (!t.applyRegexFlags || !e.flags)
    return e.source;
  const r = {
    i: e.flags.includes("i"),
    m: e.flags.includes("m"),
    s: e.flags.includes("s")
    // `.` matches newlines
  }, n = r.i ? e.source.toLowerCase() : e.source;
  let s = "", o = !1, i = !1, a = !1;
  for (let c = 0; c < n.length; c++) {
    if (o) {
      s += n[c], o = !1;
      continue;
    }
    if (r.i) {
      if (i) {
        if (n[c].match(/[a-z]/)) {
          a ? (s += n[c], s += `${n[c - 2]}-${n[c]}`.toUpperCase(), a = !1) : n[c + 1] === "-" && n[c + 2]?.match(/[a-z]/) ? (s += n[c], a = !0) : s += `${n[c]}${n[c].toUpperCase()}`;
          continue;
        }
      } else if (n[c].match(/[a-z]/)) {
        s += `[${n[c]}${n[c].toUpperCase()}]`;
        continue;
      }
    }
    if (r.m) {
      if (n[c] === "^") {
        s += `(^|(?<=[\r
]))`;
        continue;
      } else if (n[c] === "$") {
        s += `($|(?=[\r
]))`;
        continue;
      }
    }
    if (r.s && n[c] === ".") {
      s += i ? `${n[c]}\r
` : `[${n[c]}\r
]`;
      continue;
    }
    s += n[c], n[c] === "\\" ? o = !0 : i && n[c] === "]" ? i = !1 : !i && n[c] === "[" && (i = !0);
  }
  try {
    new RegExp(s);
  } catch {
    return console.warn(`Could not convert regex pattern at ${t.currentPath.join("/")} to a flag-independent form! Falling back to the flag-ignorant source`), e.source;
  }
  return s;
}
function Oo(e, t) {
  if (t.target === "openAi" && console.warn("Warning: OpenAI may not support records in schemas! Try an array of key-value pairs instead."), t.target === "openApi3" && e.keyType?._def.typeName === g.ZodEnum)
    return {
      type: "object",
      required: e.keyType._def.values,
      properties: e.keyType._def.values.reduce((n, s) => ({
        ...n,
        [s]: J(e.valueType._def, {
          ...t,
          currentPath: [...t.currentPath, "properties", s]
        }) ?? me(t)
      }), {}),
      additionalProperties: t.rejectedAdditionalProperties
    };
  const r = {
    type: "object",
    additionalProperties: J(e.valueType._def, {
      ...t,
      currentPath: [...t.currentPath, "additionalProperties"]
    }) ?? t.allowedAdditionalProperties
  };
  if (t.target === "openApi3")
    return r;
  if (e.keyType?._def.typeName === g.ZodString && e.keyType._def.checks?.length) {
    const { type: n, ...s } = Co(e.keyType._def, t);
    return {
      ...r,
      propertyNames: s
    };
  } else {
    if (e.keyType?._def.typeName === g.ZodEnum)
      return {
        ...r,
        propertyNames: {
          enum: e.keyType._def.values
        }
      };
    if (e.keyType?._def.typeName === g.ZodBranded && e.keyType._def.type._def.typeName === g.ZodString && e.keyType._def.type._def.checks?.length) {
      const { type: n, ...s } = Eo(e.keyType._def, t);
      return {
        ...r,
        propertyNames: s
      };
    }
  }
  return r;
}
function Yl(e, t) {
  if (t.mapStrategy === "record")
    return Oo(e, t);
  const r = J(e.keyType._def, {
    ...t,
    currentPath: [...t.currentPath, "items", "items", "0"]
  }) || me(t), n = J(e.valueType._def, {
    ...t,
    currentPath: [...t.currentPath, "items", "items", "1"]
  }) || me(t);
  return {
    type: "array",
    maxItems: 125,
    items: {
      type: "array",
      items: [r, n],
      minItems: 2,
      maxItems: 2
    }
  };
}
function Ql(e) {
  const t = e.values, n = Object.keys(e.values).filter((o) => typeof t[t[o]] != "number").map((o) => t[o]), s = Array.from(new Set(n.map((o) => typeof o)));
  return {
    type: s.length === 1 ? s[0] === "string" ? "string" : "number" : ["string", "number"],
    enum: n
  };
}
function Xl(e) {
  return e.target === "openAi" ? void 0 : {
    not: me({
      ...e,
      currentPath: [...e.currentPath, "not"]
    })
  };
}
function ed(e) {
  return e.target === "openApi3" ? {
    enum: ["null"],
    nullable: !0
  } : {
    type: "null"
  };
}
const or = {
  ZodString: "string",
  ZodNumber: "number",
  ZodBigInt: "integer",
  ZodBoolean: "boolean",
  ZodNull: "null"
};
function td(e, t) {
  if (t.target === "openApi3")
    return Rs(e, t);
  const r = e.options instanceof Map ? Array.from(e.options.values()) : e.options;
  if (r.every((n) => n._def.typeName in or && (!n._def.checks || !n._def.checks.length))) {
    const n = r.reduce((s, o) => {
      const i = or[o._def.typeName];
      return i && !s.includes(i) ? [...s, i] : s;
    }, []);
    return {
      type: n.length > 1 ? n : n[0]
    };
  } else if (r.every((n) => n._def.typeName === "ZodLiteral" && !n.description)) {
    const n = r.reduce((s, o) => {
      const i = typeof o._def.value;
      switch (i) {
        case "string":
        case "number":
        case "boolean":
          return [...s, i];
        case "bigint":
          return [...s, "integer"];
        case "object":
          if (o._def.value === null)
            return [...s, "null"];
        case "symbol":
        case "undefined":
        case "function":
        default:
          return s;
      }
    }, []);
    if (n.length === r.length) {
      const s = n.filter((o, i, a) => a.indexOf(o) === i);
      return {
        type: s.length > 1 ? s : s[0],
        enum: r.reduce((o, i) => o.includes(i._def.value) ? o : [...o, i._def.value], [])
      };
    }
  } else if (r.every((n) => n._def.typeName === "ZodEnum"))
    return {
      type: "string",
      enum: r.reduce((n, s) => [
        ...n,
        ...s._def.values.filter((o) => !n.includes(o))
      ], [])
    };
  return Rs(e, t);
}
const Rs = (e, t) => {
  const r = (e.options instanceof Map ? Array.from(e.options.values()) : e.options).map((n, s) => J(n._def, {
    ...t,
    currentPath: [...t.currentPath, "anyOf", `${s}`]
  })).filter((n) => !!n && (!t.strictUnions || typeof n == "object" && Object.keys(n).length > 0));
  return r.length ? { anyOf: r } : void 0;
};
function rd(e, t) {
  if (["ZodString", "ZodNumber", "ZodBigInt", "ZodBoolean", "ZodNull"].includes(e.innerType._def.typeName) && (!e.innerType._def.checks || !e.innerType._def.checks.length))
    return t.target === "openApi3" ? {
      type: or[e.innerType._def.typeName],
      nullable: !0
    } : {
      type: [
        or[e.innerType._def.typeName],
        "null"
      ]
    };
  if (t.target === "openApi3") {
    const n = J(e.innerType._def, {
      ...t,
      currentPath: [...t.currentPath]
    });
    return n && "$ref" in n ? { allOf: [n], nullable: !0 } : n && { ...n, nullable: !0 };
  }
  const r = J(e.innerType._def, {
    ...t,
    currentPath: [...t.currentPath, "anyOf", "0"]
  });
  return r && { anyOf: [r, { type: "null" }] };
}
function nd(e, t) {
  const r = {
    type: "number"
  };
  if (!e.checks)
    return r;
  for (const n of e.checks)
    switch (n.kind) {
      case "int":
        r.type = "integer", Ro(r, "type", n.message, t);
        break;
      case "min":
        t.target === "jsonSchema7" ? n.inclusive ? B(r, "minimum", n.value, n.message, t) : B(r, "exclusiveMinimum", n.value, n.message, t) : (n.inclusive || (r.exclusiveMinimum = !0), B(r, "minimum", n.value, n.message, t));
        break;
      case "max":
        t.target === "jsonSchema7" ? n.inclusive ? B(r, "maximum", n.value, n.message, t) : B(r, "exclusiveMaximum", n.value, n.message, t) : (n.inclusive || (r.exclusiveMaximum = !0), B(r, "maximum", n.value, n.message, t));
        break;
      case "multipleOf":
        B(r, "multipleOf", n.value, n.message, t);
        break;
    }
  return r;
}
function sd(e, t) {
  const r = t.target === "openAi", n = {
    type: "object",
    properties: {}
  }, s = [], o = e.shape();
  for (const a in o) {
    let c = o[a];
    if (c === void 0 || c._def === void 0)
      continue;
    let u = id(c);
    u && r && (c._def.typeName === "ZodOptional" && (c = c._def.innerType), c.isNullable() || (c = c.nullable()), u = !1);
    const l = J(c._def, {
      ...t,
      currentPath: [...t.currentPath, "properties", a],
      propertyPath: [...t.currentPath, "properties", a]
    });
    l !== void 0 && (n.properties[a] = l, u || s.push(a));
  }
  s.length && (n.required = s);
  const i = od(e, t);
  return i !== void 0 && (n.additionalProperties = i), n;
}
function od(e, t) {
  if (e.catchall._def.typeName !== "ZodNever")
    return J(e.catchall._def, {
      ...t,
      currentPath: [...t.currentPath, "additionalProperties"]
    });
  switch (e.unknownKeys) {
    case "passthrough":
      return t.allowedAdditionalProperties;
    case "strict":
      return t.rejectedAdditionalProperties;
    case "strip":
      return t.removeAdditionalStrategy === "strict" ? t.allowedAdditionalProperties : t.rejectedAdditionalProperties;
  }
}
function id(e) {
  try {
    return e.isOptional();
  } catch {
    return !0;
  }
}
const ad = (e, t) => {
  if (t.currentPath.toString() === t.propertyPath?.toString())
    return J(e.innerType._def, t);
  const r = J(e.innerType._def, {
    ...t,
    currentPath: [...t.currentPath, "anyOf", "1"]
  });
  return r ? {
    anyOf: [
      {
        not: me(t)
      },
      r
    ]
  } : me(t);
}, cd = (e, t) => {
  if (t.pipeStrategy === "input")
    return J(e.in._def, t);
  if (t.pipeStrategy === "output")
    return J(e.out._def, t);
  const r = J(e.in._def, {
    ...t,
    currentPath: [...t.currentPath, "allOf", "0"]
  }), n = J(e.out._def, {
    ...t,
    currentPath: [...t.currentPath, "allOf", r ? "1" : "0"]
  });
  return {
    allOf: [r, n].filter((s) => s !== void 0)
  };
};
function ud(e, t) {
  return J(e.type._def, t);
}
function ld(e, t) {
  const n = {
    type: "array",
    uniqueItems: !0,
    items: J(e.valueType._def, {
      ...t,
      currentPath: [...t.currentPath, "items"]
    })
  };
  return e.minSize && B(n, "minItems", e.minSize.value, e.minSize.message, t), e.maxSize && B(n, "maxItems", e.maxSize.value, e.maxSize.message, t), n;
}
function dd(e, t) {
  return e.rest ? {
    type: "array",
    minItems: e.items.length,
    items: e.items.map((r, n) => J(r._def, {
      ...t,
      currentPath: [...t.currentPath, "items", `${n}`]
    })).reduce((r, n) => n === void 0 ? r : [...r, n], []),
    additionalItems: J(e.rest._def, {
      ...t,
      currentPath: [...t.currentPath, "additionalItems"]
    })
  } : {
    type: "array",
    minItems: e.items.length,
    maxItems: e.items.length,
    items: e.items.map((r, n) => J(r._def, {
      ...t,
      currentPath: [...t.currentPath, "items", `${n}`]
    })).reduce((r, n) => n === void 0 ? r : [...r, n], [])
  };
}
function fd(e) {
  return {
    not: me(e)
  };
}
function pd(e) {
  return me(e);
}
const hd = (e, t) => J(e.innerType._def, t), md = (e, t, r) => {
  switch (t) {
    case g.ZodString:
      return Co(e, r);
    case g.ZodNumber:
      return nd(e, r);
    case g.ZodObject:
      return sd(e, r);
    case g.ZodBigInt:
      return Dl(e, r);
    case g.ZodBoolean:
      return ql();
    case g.ZodDate:
      return Po(e, r);
    case g.ZodUndefined:
      return fd(r);
    case g.ZodNull:
      return ed(r);
    case g.ZodArray:
      return Ml(e, r);
    case g.ZodUnion:
    case g.ZodDiscriminatedUnion:
      return td(e, r);
    case g.ZodIntersection:
      return Bl(e, r);
    case g.ZodTuple:
      return dd(e, r);
    case g.ZodRecord:
      return Oo(e, r);
    case g.ZodLiteral:
      return Wl(e, r);
    case g.ZodEnum:
      return Hl(e);
    case g.ZodNativeEnum:
      return Ql(e);
    case g.ZodNullable:
      return rd(e, r);
    case g.ZodOptional:
      return ad(e, r);
    case g.ZodMap:
      return Yl(e, r);
    case g.ZodSet:
      return ld(e, r);
    case g.ZodLazy:
      return () => e.getter()._def;
    case g.ZodPromise:
      return ud(e, r);
    case g.ZodNaN:
    case g.ZodNever:
      return Xl(r);
    case g.ZodEffects:
      return Fl(e, r);
    case g.ZodAny:
      return me(r);
    case g.ZodUnknown:
      return pd(r);
    case g.ZodDefault:
      return Vl(e, r);
    case g.ZodBranded:
      return Eo(e, r);
    case g.ZodReadonly:
      return hd(e, r);
    case g.ZodCatch:
      return Ll(e, r);
    case g.ZodPipeline:
      return cd(e, r);
    case g.ZodFunction:
    case g.ZodVoid:
    case g.ZodSymbol:
      return;
    default:
      return /* @__PURE__ */ ((n) => {
      })();
  }
};
function J(e, t, r = !1) {
  const n = t.seen.get(e);
  if (t.override) {
    const a = t.override?.(e, t, n, r);
    if (a !== zl)
      return a;
  }
  if (n && !r) {
    const a = gd(n, t);
    if (a !== void 0)
      return a;
  }
  const s = { def: e, path: t.currentPath, jsonSchema: void 0 };
  t.seen.set(e, s);
  const o = md(e, e.typeName, t), i = typeof o == "function" ? J(o(), t) : o;
  if (i && yd(e, t, i), t.postProcess) {
    const a = t.postProcess(i, e, t);
    return s.jsonSchema = i, a;
  }
  return s.jsonSchema = i, i;
}
const gd = (e, t) => {
  switch (t.$refStrategy) {
    case "root":
      return { $ref: e.path.join("/") };
    case "relative":
      return { $ref: Io(t.currentPath, e.path) };
    case "none":
    case "seen":
      return e.path.length < t.currentPath.length && e.path.every((r, n) => t.currentPath[n] === r) ? (console.warn(`Recursive reference detected at ${t.currentPath.join("/")}! Defaulting to any`), me(t)) : t.$refStrategy === "seen" ? me(t) : void 0;
  }
}, yd = (e, t, r) => (e.description && (r.description = e.description, t.markdownDescription && (r.markdownDescription = e.description)), r), _d = (e, t) => {
  const r = jl(t);
  let n = typeof t == "object" && t.definitions ? Object.entries(t.definitions).reduce((c, [u, l]) => ({
    ...c,
    [u]: J(l._def, {
      ...r,
      currentPath: [...r.basePath, r.definitionPath, u]
    }, !0) ?? me(r)
  }), {}) : void 0;
  const s = typeof t == "string" ? t : t?.nameStrategy === "title" ? void 0 : t?.name, o = J(e._def, s === void 0 ? r : {
    ...r,
    currentPath: [...r.basePath, r.definitionPath, s]
  }, !1) ?? me(r), i = typeof t == "object" && t.name !== void 0 && t.nameStrategy === "title" ? t.name : void 0;
  i !== void 0 && (o.title = i), r.flags.hasReferencedOpenAiAnyType && (n || (n = {}), n[r.openAiAnyTypeName] || (n[r.openAiAnyTypeName] = {
    // Skipping "object" as no properties can be defined and additionalProperties must be "false"
    type: ["string", "number", "integer", "boolean", "array", "null"],
    items: {
      $ref: r.$refStrategy === "relative" ? "1" : [
        ...r.basePath,
        r.definitionPath,
        r.openAiAnyTypeName
      ].join("/")
    }
  }));
  const a = s === void 0 ? n ? {
    ...o,
    [r.definitionPath]: n
  } : o : {
    $ref: [
      ...r.$refStrategy === "relative" ? [] : r.basePath,
      r.definitionPath,
      s
    ].join("/"),
    [r.definitionPath]: {
      ...n,
      [s]: o
    }
  };
  return r.target === "jsonSchema7" ? a.$schema = "http://json-schema.org/draft-07/schema#" : (r.target === "jsonSchema2019-09" || r.target === "openAi") && (a.$schema = "https://json-schema.org/draft/2019-09/schema#"), r.target === "openAi" && ("anyOf" in a || "oneOf" in a || "allOf" in a || "type" in a && Array.isArray(a.type)) && console.warn("Warning: OpenAI may not support schemas with unions as roots! Try wrapping it in an object property."), a;
};
function _t(e, t) {
  const r = typeof e;
  if (r !== typeof t)
    return !1;
  if (Array.isArray(e)) {
    if (!Array.isArray(t))
      return !1;
    const n = e.length;
    if (n !== t.length)
      return !1;
    for (let s = 0; s < n; s++)
      if (!_t(e[s], t[s]))
        return !1;
    return !0;
  }
  if (r === "object") {
    if (!e || !t)
      return e === t;
    const n = Object.keys(e), s = Object.keys(t);
    if (n.length !== s.length)
      return !1;
    for (const i of n)
      if (!_t(e[i], t[i]))
        return !1;
    return !0;
  }
  return e === t;
}
function $e(e) {
  return encodeURI(vd(e));
}
function vd(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
const bd = {
  prefixItems: !0,
  items: !0,
  allOf: !0,
  anyOf: !0,
  oneOf: !0
}, wd = {
  $defs: !0,
  definitions: !0,
  properties: !0,
  patternProperties: !0,
  dependentSchemas: !0
}, kd = {
  id: !0,
  $id: !0,
  $ref: !0,
  $schema: !0,
  $anchor: !0,
  $vocabulary: !0,
  $comment: !0,
  default: !0,
  enum: !0,
  const: !0,
  required: !0,
  type: !0,
  maximum: !0,
  minimum: !0,
  exclusiveMaximum: !0,
  exclusiveMinimum: !0,
  multipleOf: !0,
  maxLength: !0,
  minLength: !0,
  pattern: !0,
  format: !0,
  maxItems: !0,
  minItems: !0,
  uniqueItems: !0,
  maxProperties: !0,
  minProperties: !0
};
let Sd = typeof self < "u" && self.location && self.location.origin !== "null" ? new URL(self.location.origin + self.location.pathname + location.search) : new URL("https://github.com/cfworker");
function We(e, t = /* @__PURE__ */ Object.create(null), r = Sd, n = "") {
  if (e && typeof e == "object" && !Array.isArray(e)) {
    const o = e.$id || e.id;
    if (o) {
      const i = new URL(o, r.href);
      i.hash.length > 1 ? t[i.href] = e : (i.hash = "", n === "" ? r = i : We(e, t, r));
    }
  } else if (e !== !0 && e !== !1)
    return t;
  const s = r.href + (n ? "#" + n : "");
  if (t[s] !== void 0)
    throw new Error(`Duplicate schema URI "${s}".`);
  if (t[s] = e, e === !0 || e === !1)
    return t;
  if (e.__absolute_uri__ === void 0 && Object.defineProperty(e, "__absolute_uri__", {
    enumerable: !1,
    value: s
  }), e.$ref && e.__absolute_ref__ === void 0) {
    const o = new URL(e.$ref, r.href);
    o.hash = o.hash, Object.defineProperty(e, "__absolute_ref__", {
      enumerable: !1,
      value: o.href
    });
  }
  if (e.$recursiveRef && e.__absolute_recursive_ref__ === void 0) {
    const o = new URL(e.$recursiveRef, r.href);
    o.hash = o.hash, Object.defineProperty(e, "__absolute_recursive_ref__", {
      enumerable: !1,
      value: o.href
    });
  }
  if (e.$anchor) {
    const o = new URL("#" + e.$anchor, r.href);
    t[o.href] = e;
  }
  for (let o in e) {
    if (kd[o])
      continue;
    const i = `${n}/${$e(o)}`, a = e[o];
    if (Array.isArray(a)) {
      if (bd[o]) {
        const c = a.length;
        for (let u = 0; u < c; u++)
          We(a[u], t, r, `${i}/${u}`);
      }
    } else if (wd[o])
      for (let c in a)
        We(a[c], t, r, `${i}/${$e(c)}`);
    else
      We(a, t, r, i);
  }
  return t;
}
const Td = /^(\d\d\d\d)-(\d\d)-(\d\d)$/, xd = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], $d = /^(\d\d):(\d\d):(\d\d)(\.\d+)?(z|[+-]\d\d(?::?\d\d)?)?$/i, Rd = /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i, Id = /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i, Ed = /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i, Pd = /^(?:(?:https?|ftp):\/\/)(?:\S+(?::\S*)?@)?(?:(?!10(?:\.\d{1,3}){3})(?!127(?:\.\d{1,3}){3})(?!169\.254(?:\.\d{1,3}){2})(?!192\.168(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u{00a1}-\u{ffff}0-9]+-?)*[a-z\u{00a1}-\u{ffff}0-9]+)(?:\.(?:[a-z\u{00a1}-\u{ffff}0-9]+-?)*[a-z\u{00a1}-\u{ffff}0-9]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu, Cd = /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i, Od = /^(?:\/(?:[^~/]|~0|~1)*)*$/, Zd = /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i, Nd = /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/, zd = (e) => {
  if (e[0] === '"')
    return !1;
  const [t, r, ...n] = e.split("@");
  return !t || !r || n.length !== 0 || t.length > 64 || r.length > 253 || t[0] === "." || t.endsWith(".") || t.includes("..") || !/^[a-z0-9.-]+$/i.test(r) || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(t) ? !1 : r.split(".").every((s) => /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/i.test(s));
}, Ad = /^(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)$/, jd = /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i, Md = (e) => e.length > 1 && e.length < 80 && (/^P\d+([.,]\d+)?W$/.test(e) || /^P[\dYMDTHS]*(\d[.,]\d+)?[YMDHS]$/.test(e) && /^P([.,\d]+Y)?([.,\d]+M)?([.,\d]+D)?(T([.,\d]+H)?([.,\d]+M)?([.,\d]+S)?)?$/.test(e));
function Ie(e) {
  return e.test.bind(e);
}
const Is = {
  date: Zo,
  time: No.bind(void 0, !1),
  "date-time": Ld,
  duration: Md,
  uri: Fd,
  "uri-reference": Ie(Id),
  "uri-template": Ie(Ed),
  url: Ie(Pd),
  email: zd,
  hostname: Ie(Rd),
  ipv4: Ie(Ad),
  ipv6: Ie(jd),
  regex: Jd,
  uuid: Ie(Cd),
  "json-pointer": Ie(Od),
  "json-pointer-uri-fragment": Ie(Zd),
  "relative-json-pointer": Ie(Nd)
};
function Dd(e) {
  return e % 4 === 0 && (e % 100 !== 0 || e % 400 === 0);
}
function Zo(e) {
  const t = e.match(Td);
  if (!t)
    return !1;
  const r = +t[1], n = +t[2], s = +t[3];
  return n >= 1 && n <= 12 && s >= 1 && s <= (n == 2 && Dd(r) ? 29 : xd[n]);
}
function No(e, t) {
  const r = t.match($d);
  if (!r)
    return !1;
  const n = +r[1], s = +r[2], o = +r[3], i = !!r[5];
  return (n <= 23 && s <= 59 && o <= 59 || n == 23 && s == 59 && o == 60) && (!e || i);
}
const qd = /t|\s/i;
function Ld(e) {
  const t = e.split(qd);
  return t.length == 2 && Zo(t[0]) && No(!0, t[1]);
}
const Ud = /\/|:/, Vd = /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
function Fd(e) {
  return Ud.test(e) && Vd.test(e);
}
const Hd = /[^\\]\\Z/;
function Jd(e) {
  if (Hd.test(e))
    return !1;
  try {
    return new RegExp(e, "u"), !0;
  } catch {
    return !1;
  }
}
function Bd(e) {
  let t = 0, r = e.length, n = 0, s;
  for (; n < r; )
    t++, s = e.charCodeAt(n++), s >= 55296 && s <= 56319 && n < r && (s = e.charCodeAt(n), (s & 64512) == 56320 && n++);
  return t;
}
function ee(e, t, r = "2019-09", n = We(t), s = !0, o = null, i = "#", a = "#", c = /* @__PURE__ */ Object.create(null)) {
  if (t === !0)
    return { valid: !0, errors: [] };
  if (t === !1)
    return {
      valid: !1,
      errors: [
        {
          instanceLocation: i,
          keyword: "false",
          keywordLocation: i,
          error: "False boolean schema."
        }
      ]
    };
  const u = typeof e;
  let l;
  switch (u) {
    case "boolean":
    case "number":
    case "string":
      l = u;
      break;
    case "object":
      e === null ? l = "null" : Array.isArray(e) ? l = "array" : l = "object";
      break;
    default:
      throw new Error(`Instances of "${u}" type are not supported.`);
  }
  const { $ref: f, $recursiveRef: S, $recursiveAnchor: v, type: h, const: y, enum: T, required: z, not: E, anyOf: N, allOf: U, oneOf: Re, if: Ue, then: at, else: ct, format: jt, properties: wr, patternProperties: kr, additionalProperties: Zn, unevaluatedProperties: Nn, minProperties: Sr, maxProperties: Tr, propertyNames: zn, dependentRequired: xr, dependentSchemas: $r, dependencies: Rr, prefixItems: Ir, items: ut, additionalItems: An, unevaluatedItems: jn, contains: Mn, minContains: Ce, maxContains: Mt, minItems: Er, maxItems: Pr, uniqueItems: fi, minimum: Ve, maximum: Fe, exclusiveMinimum: lt, exclusiveMaximum: dt, multipleOf: Dt, minLength: qt, maxLength: Lt, pattern: Dn, __absolute_ref__: Ut, __absolute_recursive_ref__: pi } = t, k = [];
  if (v === !0 && o === null && (o = t), S === "#") {
    const A = o === null ? n[pi] : o, C = `${a}/$recursiveRef`, D = ee(e, o === null ? t : o, r, n, s, A, i, C, c);
    D.valid || k.push({
      instanceLocation: i,
      keyword: "$recursiveRef",
      keywordLocation: C,
      error: "A subschema had errors."
    }, ...D.errors);
  }
  if (f !== void 0) {
    const C = n[Ut || f];
    if (C === void 0) {
      let _ = `Unresolved $ref "${f}".`;
      throw Ut && Ut !== f && (_ += `  Absolute URI "${Ut}".`), _ += `
Known schemas:
- ${Object.keys(n).join(`
- `)}`, new Error(_);
    }
    const D = `${a}/$ref`, x = ee(e, C, r, n, s, o, i, D, c);
    if (x.valid || k.push({
      instanceLocation: i,
      keyword: "$ref",
      keywordLocation: D,
      error: "A subschema had errors."
    }, ...x.errors), r === "4" || r === "7")
      return { valid: k.length === 0, errors: k };
  }
  if (Array.isArray(h)) {
    let A = h.length, C = !1;
    for (let D = 0; D < A; D++)
      if (l === h[D] || h[D] === "integer" && l === "number" && e % 1 === 0 && e === e) {
        C = !0;
        break;
      }
    C || k.push({
      instanceLocation: i,
      keyword: "type",
      keywordLocation: `${a}/type`,
      error: `Instance type "${l}" is invalid. Expected "${h.join('", "')}".`
    });
  } else h === "integer" ? (l !== "number" || e % 1 || e !== e) && k.push({
    instanceLocation: i,
    keyword: "type",
    keywordLocation: `${a}/type`,
    error: `Instance type "${l}" is invalid. Expected "${h}".`
  }) : h !== void 0 && l !== h && k.push({
    instanceLocation: i,
    keyword: "type",
    keywordLocation: `${a}/type`,
    error: `Instance type "${l}" is invalid. Expected "${h}".`
  });
  if (y !== void 0 && (l === "object" || l === "array" ? _t(e, y) || k.push({
    instanceLocation: i,
    keyword: "const",
    keywordLocation: `${a}/const`,
    error: `Instance does not match ${JSON.stringify(y)}.`
  }) : e !== y && k.push({
    instanceLocation: i,
    keyword: "const",
    keywordLocation: `${a}/const`,
    error: `Instance does not match ${JSON.stringify(y)}.`
  })), T !== void 0 && (l === "object" || l === "array" ? T.some((A) => _t(e, A)) || k.push({
    instanceLocation: i,
    keyword: "enum",
    keywordLocation: `${a}/enum`,
    error: `Instance does not match any of ${JSON.stringify(T)}.`
  }) : T.some((A) => e === A) || k.push({
    instanceLocation: i,
    keyword: "enum",
    keywordLocation: `${a}/enum`,
    error: `Instance does not match any of ${JSON.stringify(T)}.`
  })), E !== void 0) {
    const A = `${a}/not`;
    ee(e, E, r, n, s, o, i, A).valid && k.push({
      instanceLocation: i,
      keyword: "not",
      keywordLocation: A,
      error: 'Instance matched "not" schema.'
    });
  }
  let Vt = [];
  if (N !== void 0) {
    const A = `${a}/anyOf`, C = k.length;
    let D = !1;
    for (let x = 0; x < N.length; x++) {
      const _ = N[x], M = Object.create(c), j = ee(e, _, r, n, s, v === !0 ? o : null, i, `${A}/${x}`, M);
      k.push(...j.errors), D = D || j.valid, j.valid && Vt.push(M);
    }
    D ? k.length = C : k.splice(C, 0, {
      instanceLocation: i,
      keyword: "anyOf",
      keywordLocation: A,
      error: "Instance does not match any subschemas."
    });
  }
  if (U !== void 0) {
    const A = `${a}/allOf`, C = k.length;
    let D = !0;
    for (let x = 0; x < U.length; x++) {
      const _ = U[x], M = Object.create(c), j = ee(e, _, r, n, s, v === !0 ? o : null, i, `${A}/${x}`, M);
      k.push(...j.errors), D = D && j.valid, j.valid && Vt.push(M);
    }
    D ? k.length = C : k.splice(C, 0, {
      instanceLocation: i,
      keyword: "allOf",
      keywordLocation: A,
      error: "Instance does not match every subschema."
    });
  }
  if (Re !== void 0) {
    const A = `${a}/oneOf`, C = k.length, D = Re.filter((x, _) => {
      const M = Object.create(c), j = ee(e, x, r, n, s, v === !0 ? o : null, i, `${A}/${_}`, M);
      return k.push(...j.errors), j.valid && Vt.push(M), j.valid;
    }).length;
    D === 1 ? k.length = C : k.splice(C, 0, {
      instanceLocation: i,
      keyword: "oneOf",
      keywordLocation: A,
      error: `Instance does not match exactly one subschema (${D} matches).`
    });
  }
  if ((l === "object" || l === "array") && Object.assign(c, ...Vt), Ue !== void 0) {
    const A = `${a}/if`;
    if (ee(e, Ue, r, n, s, o, i, A, c).valid) {
      if (at !== void 0) {
        const D = ee(e, at, r, n, s, o, i, `${a}/then`, c);
        D.valid || k.push({
          instanceLocation: i,
          keyword: "if",
          keywordLocation: A,
          error: 'Instance does not match "then" schema.'
        }, ...D.errors);
      }
    } else if (ct !== void 0) {
      const D = ee(e, ct, r, n, s, o, i, `${a}/else`, c);
      D.valid || k.push({
        instanceLocation: i,
        keyword: "if",
        keywordLocation: A,
        error: 'Instance does not match "else" schema.'
      }, ...D.errors);
    }
  }
  if (l === "object") {
    if (z !== void 0)
      for (const x of z)
        x in e || k.push({
          instanceLocation: i,
          keyword: "required",
          keywordLocation: `${a}/required`,
          error: `Instance does not have required property "${x}".`
        });
    const A = Object.keys(e);
    if (Sr !== void 0 && A.length < Sr && k.push({
      instanceLocation: i,
      keyword: "minProperties",
      keywordLocation: `${a}/minProperties`,
      error: `Instance does not have at least ${Sr} properties.`
    }), Tr !== void 0 && A.length > Tr && k.push({
      instanceLocation: i,
      keyword: "maxProperties",
      keywordLocation: `${a}/maxProperties`,
      error: `Instance does not have at least ${Tr} properties.`
    }), zn !== void 0) {
      const x = `${a}/propertyNames`;
      for (const _ in e) {
        const M = `${i}/${$e(_)}`, j = ee(_, zn, r, n, s, o, M, x);
        j.valid || k.push({
          instanceLocation: i,
          keyword: "propertyNames",
          keywordLocation: x,
          error: `Property name "${_}" does not match schema.`
        }, ...j.errors);
      }
    }
    if (xr !== void 0) {
      const x = `${a}/dependantRequired`;
      for (const _ in xr)
        if (_ in e) {
          const M = xr[_];
          for (const j of M)
            j in e || k.push({
              instanceLocation: i,
              keyword: "dependentRequired",
              keywordLocation: x,
              error: `Instance has "${_}" but does not have "${j}".`
            });
        }
    }
    if ($r !== void 0)
      for (const x in $r) {
        const _ = `${a}/dependentSchemas`;
        if (x in e) {
          const M = ee(e, $r[x], r, n, s, o, i, `${_}/${$e(x)}`, c);
          M.valid || k.push({
            instanceLocation: i,
            keyword: "dependentSchemas",
            keywordLocation: _,
            error: `Instance has "${x}" but does not match dependant schema.`
          }, ...M.errors);
        }
      }
    if (Rr !== void 0) {
      const x = `${a}/dependencies`;
      for (const _ in Rr)
        if (_ in e) {
          const M = Rr[_];
          if (Array.isArray(M))
            for (const j of M)
              j in e || k.push({
                instanceLocation: i,
                keyword: "dependencies",
                keywordLocation: x,
                error: `Instance has "${_}" but does not have "${j}".`
              });
          else {
            const j = ee(e, M, r, n, s, o, i, `${x}/${$e(_)}`);
            j.valid || k.push({
              instanceLocation: i,
              keyword: "dependencies",
              keywordLocation: x,
              error: `Instance has "${_}" but does not match dependant schema.`
            }, ...j.errors);
          }
        }
    }
    const C = /* @__PURE__ */ Object.create(null);
    let D = !1;
    if (wr !== void 0) {
      const x = `${a}/properties`;
      for (const _ in wr) {
        if (!(_ in e))
          continue;
        const M = `${i}/${$e(_)}`, j = ee(e[_], wr[_], r, n, s, o, M, `${x}/${$e(_)}`);
        if (j.valid)
          c[_] = C[_] = !0;
        else if (D = s, k.push({
          instanceLocation: i,
          keyword: "properties",
          keywordLocation: x,
          error: `Property "${_}" does not match schema.`
        }, ...j.errors), D)
          break;
      }
    }
    if (!D && kr !== void 0) {
      const x = `${a}/patternProperties`;
      for (const _ in kr) {
        const M = new RegExp(_, "u"), j = kr[_];
        for (const pe in e) {
          if (!M.test(pe))
            continue;
          const qn = `${i}/${$e(pe)}`, Ln = ee(e[pe], j, r, n, s, o, qn, `${x}/${$e(_)}`);
          Ln.valid ? c[pe] = C[pe] = !0 : (D = s, k.push({
            instanceLocation: i,
            keyword: "patternProperties",
            keywordLocation: x,
            error: `Property "${pe}" matches pattern "${_}" but does not match associated schema.`
          }, ...Ln.errors));
        }
      }
    }
    if (!D && Zn !== void 0) {
      const x = `${a}/additionalProperties`;
      for (const _ in e) {
        if (C[_])
          continue;
        const M = `${i}/${$e(_)}`, j = ee(e[_], Zn, r, n, s, o, M, x);
        j.valid ? c[_] = !0 : (D = s, k.push({
          instanceLocation: i,
          keyword: "additionalProperties",
          keywordLocation: x,
          error: `Property "${_}" does not match additional properties schema.`
        }, ...j.errors));
      }
    } else if (!D && Nn !== void 0) {
      const x = `${a}/unevaluatedProperties`;
      for (const _ in e)
        if (!c[_]) {
          const M = `${i}/${$e(_)}`, j = ee(e[_], Nn, r, n, s, o, M, x);
          j.valid ? c[_] = !0 : k.push({
            instanceLocation: i,
            keyword: "unevaluatedProperties",
            keywordLocation: x,
            error: `Property "${_}" does not match unevaluated properties schema.`
          }, ...j.errors);
        }
    }
  } else if (l === "array") {
    Pr !== void 0 && e.length > Pr && k.push({
      instanceLocation: i,
      keyword: "maxItems",
      keywordLocation: `${a}/maxItems`,
      error: `Array has too many items (${e.length} > ${Pr}).`
    }), Er !== void 0 && e.length < Er && k.push({
      instanceLocation: i,
      keyword: "minItems",
      keywordLocation: `${a}/minItems`,
      error: `Array has too few items (${e.length} < ${Er}).`
    });
    const A = e.length;
    let C = 0, D = !1;
    if (Ir !== void 0) {
      const x = `${a}/prefixItems`, _ = Math.min(Ir.length, A);
      for (; C < _; C++) {
        const M = ee(e[C], Ir[C], r, n, s, o, `${i}/${C}`, `${x}/${C}`);
        if (c[C] = !0, !M.valid && (D = s, k.push({
          instanceLocation: i,
          keyword: "prefixItems",
          keywordLocation: x,
          error: "Items did not match schema."
        }, ...M.errors), D))
          break;
      }
    }
    if (ut !== void 0) {
      const x = `${a}/items`;
      if (Array.isArray(ut)) {
        const _ = Math.min(ut.length, A);
        for (; C < _; C++) {
          const M = ee(e[C], ut[C], r, n, s, o, `${i}/${C}`, `${x}/${C}`);
          if (c[C] = !0, !M.valid && (D = s, k.push({
            instanceLocation: i,
            keyword: "items",
            keywordLocation: x,
            error: "Items did not match schema."
          }, ...M.errors), D))
            break;
        }
      } else
        for (; C < A; C++) {
          const _ = ee(e[C], ut, r, n, s, o, `${i}/${C}`, x);
          if (c[C] = !0, !_.valid && (D = s, k.push({
            instanceLocation: i,
            keyword: "items",
            keywordLocation: x,
            error: "Items did not match schema."
          }, ..._.errors), D))
            break;
        }
      if (!D && An !== void 0) {
        const _ = `${a}/additionalItems`;
        for (; C < A; C++) {
          const M = ee(e[C], An, r, n, s, o, `${i}/${C}`, _);
          c[C] = !0, M.valid || (D = s, k.push({
            instanceLocation: i,
            keyword: "additionalItems",
            keywordLocation: _,
            error: "Items did not match additional items schema."
          }, ...M.errors));
        }
      }
    }
    if (Mn !== void 0)
      if (A === 0 && Ce === void 0)
        k.push({
          instanceLocation: i,
          keyword: "contains",
          keywordLocation: `${a}/contains`,
          error: "Array is empty. It must contain at least one item matching the schema."
        });
      else if (Ce !== void 0 && A < Ce)
        k.push({
          instanceLocation: i,
          keyword: "minContains",
          keywordLocation: `${a}/minContains`,
          error: `Array has less items (${A}) than minContains (${Ce}).`
        });
      else {
        const x = `${a}/contains`, _ = k.length;
        let M = 0;
        for (let j = 0; j < A; j++) {
          const pe = ee(e[j], Mn, r, n, s, o, `${i}/${j}`, x);
          pe.valid ? (c[j] = !0, M++) : k.push(...pe.errors);
        }
        M >= (Ce || 0) && (k.length = _), Ce === void 0 && Mt === void 0 && M === 0 ? k.splice(_, 0, {
          instanceLocation: i,
          keyword: "contains",
          keywordLocation: x,
          error: "Array does not contain item matching schema."
        }) : Ce !== void 0 && M < Ce ? k.push({
          instanceLocation: i,
          keyword: "minContains",
          keywordLocation: `${a}/minContains`,
          error: `Array must contain at least ${Ce} items matching schema. Only ${M} items were found.`
        }) : Mt !== void 0 && M > Mt && k.push({
          instanceLocation: i,
          keyword: "maxContains",
          keywordLocation: `${a}/maxContains`,
          error: `Array may contain at most ${Mt} items matching schema. ${M} items were found.`
        });
      }
    if (!D && jn !== void 0) {
      const x = `${a}/unevaluatedItems`;
      for (C; C < A; C++) {
        if (c[C])
          continue;
        const _ = ee(e[C], jn, r, n, s, o, `${i}/${C}`, x);
        c[C] = !0, _.valid || k.push({
          instanceLocation: i,
          keyword: "unevaluatedItems",
          keywordLocation: x,
          error: "Items did not match unevaluated items schema."
        }, ..._.errors);
      }
    }
    if (fi)
      for (let x = 0; x < A; x++) {
        const _ = e[x], M = typeof _ == "object" && _ !== null;
        for (let j = 0; j < A; j++) {
          if (x === j)
            continue;
          const pe = e[j];
          (_ === pe || M && (typeof pe == "object" && pe !== null) && _t(_, pe)) && (k.push({
            instanceLocation: i,
            keyword: "uniqueItems",
            keywordLocation: `${a}/uniqueItems`,
            error: `Duplicate items at indexes ${x} and ${j}.`
          }), x = Number.MAX_SAFE_INTEGER, j = Number.MAX_SAFE_INTEGER);
        }
      }
  } else if (l === "number") {
    if (r === "4" ? (Ve !== void 0 && (lt === !0 && e <= Ve || e < Ve) && k.push({
      instanceLocation: i,
      keyword: "minimum",
      keywordLocation: `${a}/minimum`,
      error: `${e} is less than ${lt ? "or equal to " : ""} ${Ve}.`
    }), Fe !== void 0 && (dt === !0 && e >= Fe || e > Fe) && k.push({
      instanceLocation: i,
      keyword: "maximum",
      keywordLocation: `${a}/maximum`,
      error: `${e} is greater than ${dt ? "or equal to " : ""} ${Fe}.`
    })) : (Ve !== void 0 && e < Ve && k.push({
      instanceLocation: i,
      keyword: "minimum",
      keywordLocation: `${a}/minimum`,
      error: `${e} is less than ${Ve}.`
    }), Fe !== void 0 && e > Fe && k.push({
      instanceLocation: i,
      keyword: "maximum",
      keywordLocation: `${a}/maximum`,
      error: `${e} is greater than ${Fe}.`
    }), lt !== void 0 && e <= lt && k.push({
      instanceLocation: i,
      keyword: "exclusiveMinimum",
      keywordLocation: `${a}/exclusiveMinimum`,
      error: `${e} is less than ${lt}.`
    }), dt !== void 0 && e >= dt && k.push({
      instanceLocation: i,
      keyword: "exclusiveMaximum",
      keywordLocation: `${a}/exclusiveMaximum`,
      error: `${e} is greater than or equal to ${dt}.`
    })), Dt !== void 0) {
      const A = e % Dt;
      Math.abs(0 - A) >= 11920929e-14 && Math.abs(Dt - A) >= 11920929e-14 && k.push({
        instanceLocation: i,
        keyword: "multipleOf",
        keywordLocation: `${a}/multipleOf`,
        error: `${e} is not a multiple of ${Dt}.`
      });
    }
  } else if (l === "string") {
    const A = qt === void 0 && Lt === void 0 ? 0 : Bd(e);
    qt !== void 0 && A < qt && k.push({
      instanceLocation: i,
      keyword: "minLength",
      keywordLocation: `${a}/minLength`,
      error: `String is too short (${A} < ${qt}).`
    }), Lt !== void 0 && A > Lt && k.push({
      instanceLocation: i,
      keyword: "maxLength",
      keywordLocation: `${a}/maxLength`,
      error: `String is too long (${A} > ${Lt}).`
    }), Dn !== void 0 && !new RegExp(Dn, "u").test(e) && k.push({
      instanceLocation: i,
      keyword: "pattern",
      keywordLocation: `${a}/pattern`,
      error: "String does not match pattern."
    }), jt !== void 0 && Is[jt] && !Is[jt](e) && k.push({
      instanceLocation: i,
      keyword: "format",
      keywordLocation: `${a}/format`,
      error: `String does not match format "${jt}".`
    });
  }
  return { valid: k.length === 0, errors: k };
}
class Wd {
  schema;
  draft;
  shortCircuit;
  lookup;
  constructor(t, r = "2019-09", n = !0) {
    this.schema = t, this.draft = r, this.shortCircuit = n, this.lookup = We(t);
  }
  validate(t) {
    return ee(t, this.schema, this.draft, this.lookup, this.shortCircuit);
  }
  addSchema(t, r) {
    r && (t = { ...t, $id: r }), We(t, this.lookup);
  }
}
const Es = "Failed to parse input arguments", ir = "Tool was executed but the invocation failed. For example, the script function threw an error", Jr = "Tool was cancelled", Bt = {
  type: "object",
  properties: {}
}, Gd = ["draft-2020-12", "draft-07"], Kd = "__isWebMCPPolyfill", zo = Symbol("standardValidator"), Y = {
  installed: !1,
  previousNavigatorModelContextDescriptor: void 0,
  previousNavigatorModelContextTestingDescriptor: void 0,
  previousDocumentModelContextDescriptor: void 0,
  installedNavigatorModelContext: !1,
  installedNavigatorModelContextTesting: !1,
  installedDocumentModelContext: !1
};
var Yd = class extends EventTarget {
  tools = /* @__PURE__ */ new Map();
  testingShim = null;
  _ontoolchange = null;
  unregisterToolDeprecationWarned = !1;
  get ontoolchange() {
    return this._ontoolchange;
  }
  set ontoolchange(e) {
    this._ontoolchange = e;
  }
  registerTool(e, t) {
    const r = t?.signal;
    if (r?.aborted) {
      console.warn(`[WebMCPPolyfill] registerTool("${e?.name ?? "<unknown>"}") skipped: options.signal was already aborted.`);
      return;
    }
    const n = of(e, this.tools);
    this.tools.set(n.name, n), this.notifyToolsChanged(), r && r.addEventListener("abort", () => {
      this.tools.delete(n.name) && this.notifyToolsChanged();
    }, { once: !0 });
  }
  unregisterTool(e) {
    this.warnUnregisterToolDeprecationOnce();
    const t = ef(e);
    this.tools.delete(t) && this.notifyToolsChanged();
  }
  getTools() {
    return Promise.resolve(this.getRegisteredToolInfos());
  }
  executeTool(e, t, r) {
    return this.executeToolByName(e.name, t, r, !1);
  }
  getTestingShim() {
    return this.testingShim || (this.testingShim = new Qd(this)), this.testingShim;
  }
  /** @internal Used by PolyfillTestingShim */
  getToolInfos() {
    return [...this.tools.values()].map((e) => {
      let t;
      try {
        t = JSON.stringify(e.inputSchema ?? { type: "object" });
      } catch {
        t = '{"type":"object"}';
      }
      return {
        name: e.name,
        description: e.description,
        inputSchema: t
      };
    });
  }
  /** @internal Used by getTools() */
  getRegisteredToolInfos() {
    return this.getToolInfos().map((e) => {
      const t = this.tools.get(e.name);
      return {
        ...e,
        title: t?.title ?? "",
        origin: globalThis.location?.origin ?? "",
        window: globalThis.window
      };
    });
  }
  /** @internal Used by PolyfillTestingShim */
  async executeToolForTesting(e, t, r) {
    return this.executeToolByName(e, t, r, !0);
  }
  async executeToolByName(e, t, r, n) {
    if (r?.signal?.aborted) throw Ee(Jr);
    const s = this.tools.get(e);
    if (!s) throw Ee(`Tool not found: ${e}`);
    const o = Xd(t), i = await uf(o, s);
    if (i) throw Ee(i);
    let a = !0;
    const c = { requestUserInteraction: async (u) => {
      if (!a) throw new Error(`ModelContextClient for tool "${e}" is no longer active after execute() resolved`);
      if (typeof u != "function") throw new TypeError("requestUserInteraction(callback) requires a function callback");
      return u();
    } };
    try {
      const u = s.execute(o, c), l = await yf(Promise.resolve(u), r?.signal);
      if (n) return gf(hf(l));
      const f = JSON.stringify(l);
      return f === void 0 ? null : f;
    } catch (u) {
      throw Ee(u instanceof Error ? `${ir}: ${u.message}` : ir);
    } finally {
      a = !1;
    }
  }
  notifyToolsChanged() {
    queueMicrotask(() => {
      const e = new Event("toolchange");
      try {
        this._ontoolchange?.call(this, e);
      } catch (t) {
        console.warn("[WebMCPPolyfill] navigator.modelContext.ontoolchange handler threw:", t);
      }
      this.dispatchEvent(e), this.testingShim?.dispatchToolChange();
    });
  }
  warnUnregisterToolDeprecationOnce() {
    this.unregisterToolDeprecationWarned || (this.unregisterToolDeprecationWarned = !0, console.warn("[WebMCPPolyfill] navigator.modelContext.unregisterTool() is deprecated. The April 23, 2026 WebMCP draft removed it in favor of registerTool(tool, { signal }) — pass an AbortSignal and abort it to unregister."));
  }
}, Qd = class extends EventTarget {
  context;
  _ontoolchange = null;
  constructor(e) {
    super(), this.context = e;
  }
  listTools() {
    return this.context.getToolInfos();
  }
  executeTool(e, t, r) {
    return this.context.executeToolForTesting(e, t, r);
  }
  getCrossDocumentScriptToolResult() {
    return Promise.resolve("[]");
  }
  get ontoolchange() {
    return this._ontoolchange;
  }
  set ontoolchange(e) {
    this._ontoolchange = e;
  }
  /**
  * @deprecated Use `addEventListener('toolchange', callback)` instead.
  * Kept for backward compatibility with older polyfill consumers.
  */
  registerToolsChangedCallback(e) {
    if (typeof e != "function") throw new TypeError("Failed to execute 'registerToolsChangedCallback' on 'ModelContextTesting': parameter 1 is not of type 'Function'.");
    this.addEventListener("toolchange", e);
  }
  /** @internal Called by StrictWebMCPContext when tools change. */
  dispatchToolChange() {
    const e = new Event("toolchange");
    try {
      this._ontoolchange?.call(this, e);
    } catch (t) {
      console.warn("[WebMCPPolyfill] ontoolchange handler threw:", t);
    }
    this.dispatchEvent(e), this.dispatchEvent(new Event("toolschanged"));
  }
};
function Ee(e) {
  try {
    return new DOMException(e, "UnknownError");
  } catch {
    const t = new Error(e);
    return t.name = "UnknownError", t;
  }
}
function Xd(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    throw Ee(Es);
  }
  if (!t || typeof t != "object" || Array.isArray(t)) throw Ee(Es);
  return t;
}
function ef(e) {
  if (typeof e == "string") return e;
  if (ae(e) && typeof e.name == "string") return e.name;
  throw new TypeError("Failed to execute 'unregisterTool' on 'ModelContext': parameter 1 must be a string or an object with a string name.");
}
function ae(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ao(e) {
  if (!ae(e)) return null;
  const t = e["~standard"];
  return ae(t) ? t : null;
}
function tf(e) {
  const t = Ao(e);
  return !!(t && t.version === 1 && typeof t.validate == "function");
}
function rf(e) {
  const t = Ao(e);
  return !t || t.version !== 1 || !ae(t.jsonSchema) ? !1 : typeof t.jsonSchema.input == "function";
}
function Wt(e) {
  return { "~standard": {
    version: 1,
    vendor: "@mcp-b/webmcp-polyfill-json-schema",
    validate(t) {
      if (!ae(t)) return { issues: [{ message: "expected object arguments" }] };
      const r = Mo(t, e);
      return r ? { issues: [r] } : { value: t };
    }
  } };
}
function nf(e) {
  for (const t of Gd) try {
    const r = e["~standard"].jsonSchema.input({ target: t });
    return jo(r), r;
  } catch (r) {
    console.warn(`[WebMCPPolyfill] Standard JSON Schema conversion failed for target "${t}":`, r);
  }
  throw new Error("Failed to convert Standard JSON Schema inputSchema to a JSON Schema object");
}
function sf(e) {
  if (e === void 0) {
    const r = Bt;
    return {
      inputSchema: r,
      standardValidator: Wt(r)
    };
  }
  if (rf(e)) {
    const r = nf(e);
    return {
      inputSchema: r,
      standardValidator: Wt(r)
    };
  }
  if (tf(e)) return {
    inputSchema: Bt,
    standardValidator: e
  };
  if (jo(e), Object.keys(e).length === 0) return {
    inputSchema: Bt,
    standardValidator: Wt(Bt)
  };
  const t = e.type === void 0 ? {
    type: "object",
    ...e
  } : e;
  return {
    inputSchema: t,
    standardValidator: Wt(t)
  };
}
function jo(e) {
  if (!ae(e)) throw new Error("inputSchema must be a JSON Schema object");
  Qe(e, "$");
}
function Qe(e, t) {
  const r = e.type;
  if (r !== void 0 && typeof r != "string" && !(Array.isArray(r) && r.every((a) => typeof a == "string" && a.length > 0))) throw new Error(`Invalid JSON Schema at ${t}: "type" must be a string or string[]`);
  const n = e.required;
  if (n !== void 0 && !(Array.isArray(n) && n.every((a) => typeof a == "string"))) throw new Error(`Invalid JSON Schema at ${t}: "required" must be an array of strings`);
  const s = e.properties;
  if (s !== void 0) {
    if (!ae(s)) throw new Error(`Invalid JSON Schema at ${t}: "properties" must be an object`);
    for (const [a, c] of Object.entries(s)) {
      if (!ae(c)) throw new Error(`Invalid JSON Schema at ${t}.properties.${a}: expected object schema`);
      Qe(c, `${t}.properties.${a}`);
    }
  }
  const o = e.items;
  if (o !== void 0) if (Array.isArray(o)) for (const [a, c] of o.entries()) {
    if (!ae(c)) throw new Error(`Invalid JSON Schema at ${t}.items[${a}]: expected object schema`);
    Qe(c, `${t}.items[${a}]`);
  }
  else if (ae(o)) Qe(o, `${t}.items`);
  else throw new Error(`Invalid JSON Schema at ${t}: "items" must be an object or object[]`);
  for (const a of [
    "allOf",
    "anyOf",
    "oneOf"
  ]) {
    const c = e[a];
    if (c !== void 0) {
      if (!Array.isArray(c)) throw new Error(`Invalid JSON Schema at ${t}: "${a}" must be an array`);
      for (const [u, l] of c.entries()) {
        if (!ae(l)) throw new Error(`Invalid JSON Schema at ${t}.${a}[${u}]: expected object schema`);
        Qe(l, `${t}.${a}[${u}]`);
      }
    }
  }
  const i = e.not;
  if (i !== void 0) {
    if (!ae(i)) throw new Error(`Invalid JSON Schema at ${t}: "not" must be an object schema`);
    Qe(i, `${t}.not`);
  }
  try {
    JSON.stringify(e);
  } catch {
    throw new Error(`Invalid JSON Schema at ${t}: schema must be JSON-serializable`);
  }
}
function of(e, t) {
  if (!e || typeof e != "object") throw new TypeError("registerTool(tool) requires a tool object");
  if (typeof e.name != "string" || e.name.length === 0) throw new TypeError('Tool "name" must be a non-empty string');
  if (typeof e.description != "string" || e.description.length === 0) throw new TypeError('Tool "description" must be a non-empty string');
  if (typeof e.execute != "function") throw new TypeError('Tool "execute" must be a function');
  if (t.has(e.name)) throw new Error(`Tool already registered: ${e.name}`);
  const r = sf(e.inputSchema), n = e.annotations, s = n ? {
    ...n,
    ...n.readOnlyHint === "true" ? { readOnlyHint: !0 } : n.readOnlyHint === "false" ? { readOnlyHint: !1 } : {},
    ...n.destructiveHint === "true" ? { destructiveHint: !0 } : n.destructiveHint === "false" ? { destructiveHint: !1 } : {},
    ...n.idempotentHint === "true" ? { idempotentHint: !0 } : n.idempotentHint === "false" ? { idempotentHint: !1 } : {},
    ...n.openWorldHint === "true" ? { openWorldHint: !0 } : n.openWorldHint === "false" ? { openWorldHint: !1 } : {}
  } : void 0;
  return {
    ...e,
    ...s ? { annotations: s } : {},
    inputSchema: r.inputSchema,
    [zo]: r.standardValidator
  };
}
function Mo(e, t) {
  const r = new Wd(t, "2020-12", !0).validate(e);
  if (r.valid) return null;
  const n = r.errors[r.errors.length - 1];
  return n ? { message: n.error } : { message: "Input validation failed" };
}
function af(e) {
  if (!e || e.length === 0) return null;
  const t = e.map((r) => ae(r) && "key" in r ? r.key : r).map((r) => String(r)).filter((r) => r.length > 0);
  return t.length === 0 ? null : t.join(".");
}
async function cf(e, t) {
  let r;
  try {
    r = await Promise.resolve(t["~standard"].validate(e));
  } catch (o) {
    const i = o instanceof Error ? `: ${o.message}` : "";
    return console.error("[WebMCPPolyfill] Standard Schema validation threw unexpectedly:", o), `Input validation error: schema validation failed${i}`;
  }
  if (!r.issues || r.issues.length === 0) return null;
  const n = r.issues[0];
  if (!n) return "Input validation error";
  const s = af(n?.path);
  return s ? `Input validation error: ${n.message} at ${s}` : `Input validation error: ${n.message}`;
}
async function uf(e, t) {
  return cf(e, t[zo]);
}
function lf(e) {
  return ae(e) && Array.isArray(e.content);
}
function df(e) {
  return e === null || typeof e == "string" || typeof e == "number" || typeof e == "boolean";
}
function Br(e) {
  return df(e) ? Number.isFinite(e) || typeof e != "number" : Array.isArray(e) ? e.every((t) => Br(t)) : ae(e) ? Object.values(e).every((t) => Br(t)) : !1;
}
function ff(e) {
  if (!(!ae(e) || !Br(e)))
    return e;
}
function pf(e) {
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e) ?? String(e);
  } catch {
    return String(e);
  }
}
function hf(e) {
  if (lf(e)) return e;
  const t = ff(e);
  return {
    content: [{
      type: "text",
      text: pf(e)
    }],
    ...t ? { structuredContent: t } : {},
    isError: !1
  };
}
function mf(e) {
  for (const t of e.content ?? []) if (t.type === "text" && "text" in t && typeof t.text == "string") return t.text;
  return null;
}
function gf(e) {
  if (e.isError) throw Ee(mf(e)?.replace(/^Error:\s*/i, "").trim() || ir);
  const t = e.metadata;
  if (t && typeof t == "object" && t.willNavigate) return null;
  try {
    return JSON.stringify(e);
  } catch {
    throw Ee(ir);
  }
}
function yf(e, t) {
  return t ? t.aborted ? Promise.reject(Ee(Jr)) : new Promise((r, n) => {
    const s = () => {
      o(), n(Ee(Jr));
    }, o = () => {
      t.removeEventListener("abort", s);
    };
    t.addEventListener("abort", s, { once: !0 }), e.then((i) => {
      o(), r(i);
    }, (i) => {
      o(), n(i);
    });
  }) : e;
}
function Do() {
  return typeof navigator < "u" ? navigator : null;
}
function qo() {
  return typeof document < "u" ? document : null;
}
function _f(e, t, r) {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !0,
    writable: !1,
    value: r
  });
}
function Ps(e, t) {
  Object.defineProperty(e, "modelContext", {
    configurable: !0,
    enumerable: !0,
    writable: !1,
    value: t
  });
}
let ar = !1;
function vf(e, t) {
  Object.defineProperty(e, "modelContext", {
    configurable: !0,
    enumerable: !0,
    get() {
      return ar || (ar = !0, console.warn("[WebMCPPolyfill] navigator.modelContext is deprecated. The May 27, 2026 WebMCP draft moved the modelContext getter from Navigator to Document — use document.modelContext instead. See https://github.com/webmachinelearning/webmcp/pull/184.")), t;
    }
  });
}
function Lo(e) {
  const t = Do(), r = qo();
  if (!t && !r || r?.modelContext) return;
  const s = t?.modelContext, o = !!s;
  if (Y.installed && bf(), r && s) {
    Y.previousDocumentModelContextDescriptor = Object.getOwnPropertyDescriptor(r, "modelContext"), Ps(r, s), Y.installedDocumentModelContext = !0, Y.installed = !0;
    return;
  }
  if (o) return;
  const i = new Yd(), a = i;
  if (a[Kd] = !0, r && (Y.previousDocumentModelContextDescriptor = Object.getOwnPropertyDescriptor(r, "modelContext"), Ps(r, a), Y.installedDocumentModelContext = !0), t) {
    Y.previousNavigatorModelContextDescriptor = Object.getOwnPropertyDescriptor(t, "modelContext"), Y.previousNavigatorModelContextTestingDescriptor = Object.getOwnPropertyDescriptor(t, "modelContextTesting"), ar = !1, vf(t, a), Y.installedNavigatorModelContext = !0;
    const c = e?.installTestingShim ?? "if-missing", u = !!t.modelContextTesting;
    (c === "always" || (c === !0 || c === "if-missing") && !u) && (_f(t, "modelContextTesting", i.getTestingShim()), Y.installedNavigatorModelContextTesting = !0);
  }
  Y.installed = !0;
}
function bf() {
  if (!Y.installed) return;
  const e = (n, s, o) => {
    if (o) {
      Object.defineProperty(n, s, o);
      return;
    }
    delete n[s];
  }, t = Do(), r = qo();
  r && Y.installedDocumentModelContext && e(r, "modelContext", Y.previousDocumentModelContextDescriptor), t && Y.installedNavigatorModelContext && e(t, "modelContext", Y.previousNavigatorModelContextDescriptor), t && Y.installedNavigatorModelContextTesting && e(t, "modelContextTesting", Y.previousNavigatorModelContextTestingDescriptor), Y.installed = !1, Y.previousDocumentModelContextDescriptor = void 0, Y.previousNavigatorModelContextDescriptor = void 0, Y.previousNavigatorModelContextTestingDescriptor = void 0, Y.installedDocumentModelContext = !1, Y.installedNavigatorModelContext = !1, Y.installedNavigatorModelContextTesting = !1, ar = !1;
}
if (typeof window < "u" && typeof document < "u") {
  const e = window.__webMCPPolyfillOptions;
  if (e?.autoInitialize !== !1) try {
    Lo(e);
  } catch (t) {
    console.error("[WebMCPPolyfill] Auto-initialization failed:", t);
  }
}
function Pe(e) {
  return !!e._zod;
}
function et(e) {
  const t = Object.values(e);
  if (t.length === 0) return ws({});
  const r = t.every(Pe), n = t.every((s) => !Pe(s));
  if (r) return ws(e);
  if (n) return qi(e);
  throw new Error("Mixed Zod versions detected in object shape.");
}
function vt(e, t) {
  return Pe(e) ? un(e, t) : e.safeParse(t);
}
async function bt(e, t) {
  return Pe(e) ? await ln(e, t) : await e.safeParseAsync(t);
}
function Pt(e) {
  if (!e) return;
  let t;
  if (Pe(e) ? t = e._zod?.def?.shape : t = e.shape, !!t) {
    if (typeof t == "function") try {
      return t();
    } catch {
      return;
    }
    return t;
  }
}
function Xe(e) {
  if (e) {
    if (typeof e == "object") {
      const t = e, r = e;
      if (!t._def && !r._zod) {
        const n = Object.values(e);
        if (n.length > 0 && n.every((s) => typeof s == "object" && s !== null && (s._def !== void 0 || s._zod !== void 0 || typeof s.parse == "function"))) return et(e);
      }
    }
    if (Pe(e)) {
      const t = e._zod?.def;
      if (t && (t.type === "object" || t.shape !== void 0)) return e;
    } else if (e.shape !== void 0) return e;
  }
}
function wt(e) {
  if (e && typeof e == "object") {
    if ("message" in e && typeof e.message == "string") return e.message;
    if ("issues" in e && Array.isArray(e.issues) && e.issues.length > 0) {
      const t = e.issues[0];
      if (t && typeof t == "object" && "message" in t) return String(t.message);
    }
    try {
      return JSON.stringify(e);
    } catch {
      return String(e);
    }
  }
  return String(e);
}
function wf(e) {
  return e.description;
}
function kf(e) {
  if (Pe(e)) return e._zod?.def?.type === "optional";
  const t = e;
  return typeof e.isOptional == "function" ? e.isOptional() : t._def?.typeName === "ZodOptional";
}
function Uo(e) {
  if (Pe(e)) {
    const n = e._zod?.def;
    if (n) {
      if (n.value !== void 0) return n.value;
      if (Array.isArray(n.values) && n.values.length > 0) return n.values[0];
    }
  }
  const t = e._def;
  if (t) {
    if (t.value !== void 0) return t.value;
    if (Array.isArray(t.values) && t.values.length > 0) return t.values[0];
  }
  const r = e.value;
  if (r !== void 0) return r;
}
const Vo = "2025-11-25", Sf = [
  Vo,
  "2025-06-18",
  "2025-03-26",
  "2024-11-05",
  "2024-10-07"
], Je = "io.modelcontextprotocol/related-task", ue = Ol((e) => e !== null && (typeof e == "object" || typeof e == "function")), Fo = Q([d(), W().int()]), Ho = d();
he({
  /**
  * Time in milliseconds to keep task results available after completion.
  * If null, the task has unlimited lifetime until manually cleaned up.
  */
  ttl: Q([W(), _o()]).optional(),
  /**
  * Time in milliseconds to wait between task status requests.
  */
  pollInterval: W().optional()
});
const Tf = w({ ttl: W().optional() }), xf = w({ taskId: d() }), pn = he({
  /**
  * If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.
  */
  progressToken: Fo.optional(),
  /**
  * If specified, this request is related to the provided task.
  */
  [Je]: xf.optional()
}), ve = w({
  /**
  * See [General fields: `_meta`](/specification/draft/basic/index#meta) for notes on `_meta` usage.
  */
  _meta: pn.optional()
}), Ct = ve.extend({
  /**
  * If specified, the caller is requesting task-augmented execution for this request.
  * The request will return a CreateTaskResult immediately, and the actual result can be
  * retrieved later via tasks/result.
  *
  * Task augmentation is subject to capability negotiation - receivers MUST declare support
  * for task augmentation of specific request types in their capabilities.
  */
  task: Tf.optional()
}), $f = (e) => Ct.safeParse(e).success, le = w({
  method: d(),
  params: ve.loose().optional()
}), we = w({
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: pn.optional()
}), ke = w({
  method: d(),
  params: we.loose().optional()
}), de = he({
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: pn.optional()
}), _r = Q([d(), W().int()]), Jo = w({
  jsonrpc: P("2.0"),
  id: _r,
  ...le.shape
}).strict(), Cs = (e) => Jo.safeParse(e).success, Bo = w({
  jsonrpc: P("2.0"),
  ...ke.shape
}).strict(), Rf = (e) => Bo.safeParse(e).success, hn = w({
  jsonrpc: P("2.0"),
  id: _r,
  result: de
}).strict(), Gt = (e) => hn.safeParse(e).success;
var Z;
(function(e) {
  e[e.ConnectionClosed = -32e3] = "ConnectionClosed", e[e.RequestTimeout = -32001] = "RequestTimeout", e[e.ParseError = -32700] = "ParseError", e[e.InvalidRequest = -32600] = "InvalidRequest", e[e.MethodNotFound = -32601] = "MethodNotFound", e[e.InvalidParams = -32602] = "InvalidParams", e[e.InternalError = -32603] = "InternalError", e[e.UrlElicitationRequired = -32042] = "UrlElicitationRequired";
})(Z || (Z = {}));
const mn = w({
  jsonrpc: P("2.0"),
  id: _r.optional(),
  error: w({
    /**
    * The error type that occurred.
    */
    code: W().int(),
    /**
    * A short description of the error. The message SHOULD be limited to a concise single sentence.
    */
    message: d(),
    /**
    * Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).
    */
    data: te().optional()
  })
}).strict(), If = (e) => mn.safeParse(e).success, Wo = Q([
  Jo,
  Bo,
  hn,
  mn
]);
Q([hn, mn]);
const gn = de.strict(), Ef = we.extend({
  /**
  * The ID of the request to cancel.
  *
  * This MUST correspond to the ID of a request previously issued in the same direction.
  */
  requestId: _r.optional(),
  /**
  * An optional string describing the reason for the cancellation. This MAY be logged or presented to the user.
  */
  reason: d().optional()
}), yn = ke.extend({
  method: P("notifications/cancelled"),
  params: Ef
}), Pf = w({
  /**
  * URL or data URI for the icon.
  */
  src: d(),
  /**
  * Optional MIME type for the icon.
  */
  mimeType: d().optional(),
  /**
  * Optional array of strings that specify sizes at which the icon can be used.
  * Each string should be in WxH format (e.g., `"48x48"`, `"96x96"`) or `"any"` for scalable formats like SVG.
  *
  * If not provided, the client should assume that the icon can be used at any size.
  */
  sizes: V(d()).optional(),
  /**
  * Optional specifier for the theme this icon is designed for. `light` indicates
  * the icon is designed to be used with a light background, and `dark` indicates
  * the icon is designed to be used with a dark background.
  *
  * If not provided, the client should assume the icon can be used with any theme.
  */
  theme: _e(["light", "dark"]).optional()
}), Ot = w({
  /**
  * Optional set of sized icons that the client can display in a user interface.
  *
  * Clients that support rendering icons MUST support at least the following MIME types:
  * - `image/png` - PNG images (safe, universal compatibility)
  * - `image/jpeg` (and `image/jpg`) - JPEG images (safe, universal compatibility)
  *
  * Clients that support rendering icons SHOULD also support:
  * - `image/svg+xml` - SVG images (scalable but requires security precautions)
  * - `image/webp` - WebP images (modern, efficient format)
  */
  icons: V(Pf).optional()
}), ot = w({
  /** Intended for programmatic or logical use, but used as a display name in past specs or fallback */
  name: d(),
  /**
  * Intended for UI and end-user contexts — optimized to be human-readable and easily understood,
  * even by those unfamiliar with domain-specific terminology.
  *
  * If not provided, the name should be used for display (except for Tool,
  * where `annotations.title` should be given precedence over using `name`,
  * if present).
  */
  title: d().optional()
}), Go = ot.extend({
  ...ot.shape,
  ...Ot.shape,
  version: d(),
  /**
  * An optional URL of the website for this implementation.
  */
  websiteUrl: d().optional(),
  /**
  * An optional human-readable description of what this implementation does.
  *
  * This can be used by clients or servers to provide context about their purpose
  * and capabilities. For example, a server might describe the types of resources
  * or tools it provides, while a client might describe its intended use case.
  */
  description: d().optional()
}), Cf = fn(w({ applyDefaults: ce().optional() }), re(d(), te())), Of = $o((e) => e && typeof e == "object" && !Array.isArray(e) && Object.keys(e).length === 0 ? { form: {} } : e, fn(w({
  form: Cf.optional(),
  url: ue.optional()
}), re(d(), te()).optional())), Zf = he({
  /**
  * Present if the client supports listing tasks.
  */
  list: ue.optional(),
  /**
  * Present if the client supports cancelling tasks.
  */
  cancel: ue.optional(),
  /**
  * Capabilities for task creation on specific request types.
  */
  requests: he({
    /**
    * Task support for sampling requests.
    */
    sampling: he({ createMessage: ue.optional() }).optional(),
    /**
    * Task support for elicitation requests.
    */
    elicitation: he({ create: ue.optional() }).optional()
  }).optional()
}), Nf = he({
  /**
  * Present if the server supports listing tasks.
  */
  list: ue.optional(),
  /**
  * Present if the server supports cancelling tasks.
  */
  cancel: ue.optional(),
  /**
  * Capabilities for task creation on specific request types.
  */
  requests: he({
    /**
    * Task support for tool requests.
    */
    tools: he({ call: ue.optional() }).optional()
  }).optional()
}), zf = w({
  /**
  * Experimental, non-standard capabilities that the client supports.
  */
  experimental: re(d(), ue).optional(),
  /**
  * Present if the client supports sampling from an LLM.
  */
  sampling: w({
    /**
    * Present if the client supports context inclusion via includeContext parameter.
    * If not declared, servers SHOULD only use `includeContext: "none"` (or omit it).
    */
    context: ue.optional(),
    /**
    * Present if the client supports tool use via tools and toolChoice parameters.
    */
    tools: ue.optional()
  }).optional(),
  /**
  * Present if the client supports eliciting user input.
  */
  elicitation: Of.optional(),
  /**
  * Present if the client supports listing roots.
  */
  roots: w({
    /**
    * Whether the client supports issuing notifications for changes to the roots list.
    */
    listChanged: ce().optional()
  }).optional(),
  /**
  * Present if the client supports task creation.
  */
  tasks: Zf.optional()
}), Af = ve.extend({
  /**
  * The latest version of the Model Context Protocol that the client supports. The client MAY decide to support older versions as well.
  */
  protocolVersion: d(),
  capabilities: zf,
  clientInfo: Go
}), Ko = le.extend({
  method: P("initialize"),
  params: Af
}), jf = w({
  /**
  * Experimental, non-standard capabilities that the server supports.
  */
  experimental: re(d(), ue).optional(),
  /**
  * Present if the server supports sending log messages to the client.
  */
  logging: ue.optional(),
  /**
  * Present if the server supports sending completions to the client.
  */
  completions: ue.optional(),
  /**
  * Present if the server offers any prompt templates.
  */
  prompts: w({
    /**
    * Whether this server supports issuing notifications for changes to the prompt list.
    */
    listChanged: ce().optional()
  }).optional(),
  /**
  * Present if the server offers any resources to read.
  */
  resources: w({
    /**
    * Whether this server supports clients subscribing to resource updates.
    */
    subscribe: ce().optional(),
    /**
    * Whether this server supports issuing notifications for changes to the resource list.
    */
    listChanged: ce().optional()
  }).optional(),
  /**
  * Present if the server offers any tools to call.
  */
  tools: w({
    /**
    * Whether this server supports issuing notifications for changes to the tool list.
    */
    listChanged: ce().optional()
  }).optional(),
  /**
  * Present if the server supports task creation.
  */
  tasks: Nf.optional()
}), Mf = de.extend({
  /**
  * The version of the Model Context Protocol that the server wants to use. This may not match the version that the client requested. If the client cannot support this version, it MUST disconnect.
  */
  protocolVersion: d(),
  capabilities: jf,
  serverInfo: Go,
  /**
  * Instructions describing how to use the server and its features.
  *
  * This can be used by clients to improve the LLM's understanding of available tools, resources, etc. It can be thought of like a "hint" to the model. For example, this information MAY be added to the system prompt.
  */
  instructions: d().optional()
}), Yo = ke.extend({
  method: P("notifications/initialized"),
  params: we.optional()
}), _n = le.extend({
  method: P("ping"),
  params: ve.optional()
}), Df = w({
  /**
  * The progress thus far. This should increase every time progress is made, even if the total is unknown.
  */
  progress: W(),
  /**
  * Total number of items to process (or total progress required), if known.
  */
  total: oe(W()),
  /**
  * An optional message describing the current progress.
  */
  message: oe(d())
}), qf = w({
  ...we.shape,
  ...Df.shape,
  /**
  * The progress token which was given in the initial request, used to associate this notification with the request that is proceeding.
  */
  progressToken: Fo
}), vn = ke.extend({
  method: P("notifications/progress"),
  params: qf
}), Lf = ve.extend({
  /**
  * An opaque token representing the current pagination position.
  * If provided, the server should return results starting after this cursor.
  */
  cursor: Ho.optional()
}), Zt = le.extend({ params: Lf.optional() }), Nt = de.extend({
  /**
  * An opaque token representing the pagination position after the last returned result.
  * If present, there may be more results available.
  */
  nextCursor: Ho.optional()
}), Uf = _e([
  "working",
  "input_required",
  "completed",
  "failed",
  "cancelled"
]), zt = w({
  taskId: d(),
  status: Uf,
  /**
  * Time in milliseconds to keep task results available after completion.
  * If null, the task has unlimited lifetime until manually cleaned up.
  */
  ttl: Q([W(), _o()]),
  /**
  * ISO 8601 timestamp when the task was created.
  */
  createdAt: d(),
  /**
  * ISO 8601 timestamp when the task was last updated.
  */
  lastUpdatedAt: d(),
  pollInterval: oe(W()),
  /**
  * Optional diagnostic message for failed tasks or other status information.
  */
  statusMessage: oe(d())
}), vr = de.extend({ task: zt }), Vf = we.merge(zt), cr = ke.extend({
  method: P("notifications/tasks/status"),
  params: Vf
}), bn = le.extend({
  method: P("tasks/get"),
  params: ve.extend({ taskId: d() })
}), wn = de.merge(zt), kn = le.extend({
  method: P("tasks/result"),
  params: ve.extend({ taskId: d() })
});
de.loose();
const Sn = Zt.extend({ method: P("tasks/list") }), Tn = Nt.extend({ tasks: V(zt) }), xn = le.extend({
  method: P("tasks/cancel"),
  params: ve.extend({ taskId: d() })
}), Ff = de.merge(zt), Qo = w({
  /**
  * The URI of this resource.
  */
  uri: d(),
  /**
  * The MIME type of this resource, if known.
  */
  mimeType: oe(d()),
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: re(d(), te()).optional()
}), Xo = Qo.extend({
  /**
  * The text of the item. This must only be set if the item can actually be represented as text (not binary data).
  */
  text: d()
}), $n = d().refine((e) => {
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}, { message: "Invalid Base64 string" }), ei = Qo.extend({
  /**
  * A base64-encoded string representing the binary data of the item.
  */
  blob: $n
}), At = _e(["user", "assistant"]), it = w({
  /**
  * Intended audience(s) for the resource.
  */
  audience: V(At).optional(),
  /**
  * Importance hint for the resource, from 0 (least) to 1 (most).
  */
  priority: W().min(0).max(1).optional(),
  /**
  * ISO 8601 timestamp for the most recent modification.
  */
  lastModified: mo({ offset: !0 }).optional()
}), ti = w({
  ...ot.shape,
  ...Ot.shape,
  /**
  * The URI of this resource.
  */
  uri: d(),
  /**
  * A description of what this resource represents.
  *
  * This can be used by clients to improve the LLM's understanding of available resources. It can be thought of like a "hint" to the model.
  */
  description: oe(d()),
  /**
  * The MIME type of this resource, if known.
  */
  mimeType: oe(d()),
  /**
  * Optional annotations for the client.
  */
  annotations: it.optional(),
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: oe(he({}))
}), Hf = w({
  ...ot.shape,
  ...Ot.shape,
  /**
  * A URI template (according to RFC 6570) that can be used to construct resource URIs.
  */
  uriTemplate: d(),
  /**
  * A description of what this template is for.
  *
  * This can be used by clients to improve the LLM's understanding of available resources. It can be thought of like a "hint" to the model.
  */
  description: oe(d()),
  /**
  * The MIME type for all resources that match this template. This should only be included if all resources matching this template have the same type.
  */
  mimeType: oe(d()),
  /**
  * Optional annotations for the client.
  */
  annotations: it.optional(),
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: oe(he({}))
}), Wr = Zt.extend({ method: P("resources/list") }), Jf = Nt.extend({ resources: V(ti) }), Gr = Zt.extend({ method: P("resources/templates/list") }), Bf = Nt.extend({ resourceTemplates: V(Hf) }), Rn = ve.extend({
  /**
  * The URI of the resource to read. The URI can use any protocol; it is up to the server how to interpret it.
  *
  * @format uri
  */
  uri: d()
}), Wf = Rn, Kr = le.extend({
  method: P("resources/read"),
  params: Wf
}), Gf = de.extend({ contents: V(Q([Xo, ei])) }), Kf = ke.extend({
  method: P("notifications/resources/list_changed"),
  params: we.optional()
}), Yf = Rn, Qf = le.extend({
  method: P("resources/subscribe"),
  params: Yf
}), Xf = Rn, ep = le.extend({
  method: P("resources/unsubscribe"),
  params: Xf
}), tp = we.extend({
  /**
  * The URI of the resource that has been updated. This might be a sub-resource of the one that the client actually subscribed to.
  */
  uri: d()
}), rp = ke.extend({
  method: P("notifications/resources/updated"),
  params: tp
}), np = w({
  /**
  * The name of the argument.
  */
  name: d(),
  /**
  * A human-readable description of the argument.
  */
  description: oe(d()),
  /**
  * Whether this argument must be provided.
  */
  required: oe(ce())
}), sp = w({
  ...ot.shape,
  ...Ot.shape,
  /**
  * An optional description of what this prompt provides
  */
  description: oe(d()),
  /**
  * A list of arguments to use for templating the prompt.
  */
  arguments: oe(V(np)),
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: oe(he({}))
}), ur = Zt.extend({ method: P("prompts/list") }), op = Nt.extend({ prompts: V(sp) }), ip = ve.extend({
  /**
  * The name of the prompt or prompt template.
  */
  name: d(),
  /**
  * Arguments to use for templating the prompt.
  */
  arguments: re(d(), d()).optional()
}), lr = le.extend({
  method: P("prompts/get"),
  params: ip
}), In = w({
  type: P("text"),
  /**
  * The text content of the message.
  */
  text: d(),
  /**
  * Optional annotations for the client.
  */
  annotations: it.optional(),
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: re(d(), te()).optional()
}), En = w({
  type: P("image"),
  /**
  * The base64-encoded image data.
  */
  data: $n,
  /**
  * The MIME type of the image. Different providers may support different image types.
  */
  mimeType: d(),
  /**
  * Optional annotations for the client.
  */
  annotations: it.optional(),
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: re(d(), te()).optional()
}), Pn = w({
  type: P("audio"),
  /**
  * The base64-encoded audio data.
  */
  data: $n,
  /**
  * The MIME type of the audio. Different providers may support different audio types.
  */
  mimeType: d(),
  /**
  * Optional annotations for the client.
  */
  annotations: it.optional(),
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: re(d(), te()).optional()
}), ap = w({
  type: P("tool_use"),
  /**
  * The name of the tool to invoke.
  * Must match a tool name from the request's tools array.
  */
  name: d(),
  /**
  * Unique identifier for this tool call.
  * Used to correlate with ToolResultContent in subsequent messages.
  */
  id: d(),
  /**
  * Arguments to pass to the tool.
  * Must conform to the tool's inputSchema.
  */
  input: re(d(), te()),
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: re(d(), te()).optional()
}), cp = w({
  type: P("resource"),
  resource: Q([Xo, ei]),
  /**
  * Optional annotations for the client.
  */
  annotations: it.optional(),
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: re(d(), te()).optional()
}), up = ti.extend({ type: P("resource_link") }), Cn = Q([
  In,
  En,
  Pn,
  up,
  cp
]), lp = w({
  role: At,
  content: Cn
}), dp = de.extend({
  /**
  * An optional description for the prompt.
  */
  description: d().optional(),
  messages: V(lp)
}), fp = ke.extend({
  method: P("notifications/prompts/list_changed"),
  params: we.optional()
}), pp = w({
  /**
  * A human-readable title for the tool.
  */
  title: d().optional(),
  /**
  * If true, the tool does not modify its environment.
  *
  * Default: false
  */
  readOnlyHint: ce().optional(),
  /**
  * If true, the tool may perform destructive updates to its environment.
  * If false, the tool performs only additive updates.
  *
  * (This property is meaningful only when `readOnlyHint == false`)
  *
  * Default: true
  */
  destructiveHint: ce().optional(),
  /**
  * If true, calling the tool repeatedly with the same arguments
  * will have no additional effect on the its environment.
  *
  * (This property is meaningful only when `readOnlyHint == false`)
  *
  * Default: false
  */
  idempotentHint: ce().optional(),
  /**
  * If true, this tool may interact with an "open world" of external
  * entities. If false, the tool's domain of interaction is closed.
  * For example, the world of a web search tool is open, whereas that
  * of a memory tool is not.
  *
  * Default: true
  */
  openWorldHint: ce().optional()
}), hp = w({
  /**
  * Indicates the tool's preference for task-augmented execution.
  * - "required": Clients MUST invoke the tool as a task
  * - "optional": Clients MAY invoke the tool as a task or normal request
  * - "forbidden": Clients MUST NOT attempt to invoke the tool as a task
  *
  * If not present, defaults to "forbidden".
  */
  taskSupport: _e([
    "required",
    "optional",
    "forbidden"
  ]).optional()
}), ri = w({
  ...ot.shape,
  ...Ot.shape,
  /**
  * A human-readable description of the tool.
  */
  description: d().optional(),
  /**
  * A JSON Schema 2020-12 object defining the expected parameters for the tool.
  * Must have type: 'object' at the root level per MCP spec.
  */
  inputSchema: w({
    type: P("object"),
    properties: re(d(), ue).optional(),
    required: V(d()).optional()
  }).catchall(te()),
  /**
  * An optional JSON Schema 2020-12 object defining the structure of the tool's output
  * returned in the structuredContent field of a CallToolResult.
  * Must have type: 'object' at the root level per MCP spec.
  */
  outputSchema: w({
    type: P("object"),
    properties: re(d(), ue).optional(),
    required: V(d()).optional()
  }).catchall(te()).optional(),
  /**
  * Optional additional tool information.
  */
  annotations: pp.optional(),
  /**
  * Execution-related properties for this tool.
  */
  execution: hp.optional(),
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: re(d(), te()).optional()
}), dr = Zt.extend({ method: P("tools/list") }), mp = Nt.extend({ tools: V(ri) }), On = de.extend({
  /**
  * A list of content objects that represent the result of the tool call.
  *
  * If the Tool does not define an outputSchema, this field MUST be present in the result.
  * For backwards compatibility, this field is always present, but it may be empty.
  */
  content: V(Cn).default([]),
  /**
  * An object containing structured tool output.
  *
  * If the Tool defines an outputSchema, this field MUST be present in the result, and contain a JSON object that matches the schema.
  */
  structuredContent: re(d(), te()).optional(),
  /**
  * Whether the tool call ended in an error.
  *
  * If not set, this is assumed to be false (the call was successful).
  *
  * Any errors that originate from the tool SHOULD be reported inside the result
  * object, with `isError` set to true, _not_ as an MCP protocol-level error
  * response. Otherwise, the LLM would not be able to see that an error occurred
  * and self-correct.
  *
  * However, any errors in _finding_ the tool, an error indicating that the
  * server does not support tool calls, or any other exceptional conditions,
  * should be reported as an MCP error response.
  */
  isError: ce().optional()
});
On.or(de.extend({ toolResult: te() }));
const gp = Ct.extend({
  /**
  * The name of the tool to call.
  */
  name: d(),
  /**
  * Arguments to pass to the tool.
  */
  arguments: re(d(), te()).optional()
}), fr = le.extend({
  method: P("tools/call"),
  params: gp
}), yp = ke.extend({
  method: P("notifications/tools/list_changed"),
  params: we.optional()
});
w({
  /**
  * If true, the list will be refreshed automatically when a list changed notification is received.
  * The callback will be called with the updated list.
  *
  * If false, the callback will be called with null items, allowing manual refresh.
  *
  * @default true
  */
  autoRefresh: ce().default(!0),
  /**
  * Debounce time in milliseconds for list changed notification processing.
  *
  * Multiple notifications received within this timeframe will only trigger one refresh.
  * Set to 0 to disable debouncing.
  *
  * @default 300
  */
  debounceMs: W().int().nonnegative().default(300)
});
const pr = _e([
  "debug",
  "info",
  "notice",
  "warning",
  "error",
  "critical",
  "alert",
  "emergency"
]), _p = ve.extend({
  /**
  * The level of logging that the client wants to receive from the server. The server should send all logs at this level and higher (i.e., more severe) to the client as notifications/logging/message.
  */
  level: pr
}), ni = le.extend({
  method: P("logging/setLevel"),
  params: _p
}), vp = we.extend({
  /**
  * The severity of this log message.
  */
  level: pr,
  /**
  * An optional name of the logger issuing this message.
  */
  logger: d().optional(),
  /**
  * The data to be logged, such as a string message or an object. Any JSON serializable type is allowed here.
  */
  data: te()
}), bp = ke.extend({
  method: P("notifications/message"),
  params: vp
}), wp = w({
  /**
  * A hint for a model name.
  */
  name: d().optional()
}), kp = w({
  /**
  * Optional hints to use for model selection.
  */
  hints: V(wp).optional(),
  /**
  * How much to prioritize cost when selecting a model.
  */
  costPriority: W().min(0).max(1).optional(),
  /**
  * How much to prioritize sampling speed (latency) when selecting a model.
  */
  speedPriority: W().min(0).max(1).optional(),
  /**
  * How much to prioritize intelligence and capabilities when selecting a model.
  */
  intelligencePriority: W().min(0).max(1).optional()
}), Sp = w({
  /**
  * Controls when tools are used:
  * - "auto": Model decides whether to use tools (default)
  * - "required": Model MUST use at least one tool before completing
  * - "none": Model MUST NOT use any tools
  */
  mode: _e([
    "auto",
    "required",
    "none"
  ]).optional()
}), Tp = w({
  type: P("tool_result"),
  toolUseId: d().describe("The unique identifier for the corresponding tool call."),
  content: V(Cn).default([]),
  structuredContent: w({}).loose().optional(),
  isError: ce().optional(),
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: re(d(), te()).optional()
}), xp = wo("type", [
  In,
  En,
  Pn
]), hr = wo("type", [
  In,
  En,
  Pn,
  ap,
  Tp
]), $p = w({
  role: At,
  content: Q([hr, V(hr)]),
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: re(d(), te()).optional()
}), Rp = Ct.extend({
  messages: V($p),
  /**
  * The server's preferences for which model to select. The client MAY modify or omit this request.
  */
  modelPreferences: kp.optional(),
  /**
  * An optional system prompt the server wants to use for sampling. The client MAY modify or omit this prompt.
  */
  systemPrompt: d().optional(),
  /**
  * A request to include context from one or more MCP servers (including the caller), to be attached to the prompt.
  * The client MAY ignore this request.
  *
  * Default is "none". Values "thisServer" and "allServers" are soft-deprecated. Servers SHOULD only use these values if the client
  * declares ClientCapabilities.sampling.context. These values may be removed in future spec releases.
  */
  includeContext: _e([
    "none",
    "thisServer",
    "allServers"
  ]).optional(),
  temperature: W().optional(),
  /**
  * The requested maximum number of tokens to sample (to prevent runaway completions).
  *
  * The client MAY choose to sample fewer tokens than the requested maximum.
  */
  maxTokens: W().int(),
  stopSequences: V(d()).optional(),
  /**
  * Optional metadata to pass through to the LLM provider. The format of this metadata is provider-specific.
  */
  metadata: ue.optional(),
  /**
  * Tools that the model may use during generation.
  * The client MUST return an error if this field is provided but ClientCapabilities.sampling.tools is not declared.
  */
  tools: V(ri).optional(),
  /**
  * Controls how the model uses tools.
  * The client MUST return an error if this field is provided but ClientCapabilities.sampling.tools is not declared.
  * Default is `{ mode: "auto" }`.
  */
  toolChoice: Sp.optional()
}), Ip = le.extend({
  method: P("sampling/createMessage"),
  params: Rp
}), si = de.extend({
  /**
  * The name of the model that generated the message.
  */
  model: d(),
  /**
  * The reason why sampling stopped, if known.
  *
  * Standard values:
  * - "endTurn": Natural end of the assistant's turn
  * - "stopSequence": A stop sequence was encountered
  * - "maxTokens": Maximum token limit was reached
  *
  * This field is an open string to allow for provider-specific stop reasons.
  */
  stopReason: oe(_e([
    "endTurn",
    "stopSequence",
    "maxTokens"
  ]).or(d())),
  role: At,
  /**
  * Response content. Single content block (text, image, or audio).
  */
  content: xp
}), oi = de.extend({
  /**
  * The name of the model that generated the message.
  */
  model: d(),
  /**
  * The reason why sampling stopped, if known.
  *
  * Standard values:
  * - "endTurn": Natural end of the assistant's turn
  * - "stopSequence": A stop sequence was encountered
  * - "maxTokens": Maximum token limit was reached
  * - "toolUse": The model wants to use one or more tools
  *
  * This field is an open string to allow for provider-specific stop reasons.
  */
  stopReason: oe(_e([
    "endTurn",
    "stopSequence",
    "maxTokens",
    "toolUse"
  ]).or(d())),
  role: At,
  /**
  * Response content. May be a single block or array. May include ToolUseContent if stopReason is "toolUse".
  */
  content: Q([hr, V(hr)])
}), Ep = w({
  type: P("boolean"),
  title: d().optional(),
  description: d().optional(),
  default: ce().optional()
}), Pp = w({
  type: P("string"),
  title: d().optional(),
  description: d().optional(),
  minLength: W().optional(),
  maxLength: W().optional(),
  format: _e([
    "email",
    "uri",
    "date",
    "date-time"
  ]).optional(),
  default: d().optional()
}), Cp = w({
  type: _e(["number", "integer"]),
  title: d().optional(),
  description: d().optional(),
  minimum: W().optional(),
  maximum: W().optional(),
  default: W().optional()
}), Op = w({
  type: P("string"),
  title: d().optional(),
  description: d().optional(),
  enum: V(d()),
  default: d().optional()
}), Zp = w({
  type: P("string"),
  title: d().optional(),
  description: d().optional(),
  oneOf: V(w({
    const: d(),
    title: d()
  })),
  default: d().optional()
}), Np = w({
  type: P("string"),
  title: d().optional(),
  description: d().optional(),
  enum: V(d()),
  enumNames: V(d()).optional(),
  default: d().optional()
}), zp = Q([Op, Zp]), Ap = w({
  type: P("array"),
  title: d().optional(),
  description: d().optional(),
  minItems: W().optional(),
  maxItems: W().optional(),
  items: w({
    type: P("string"),
    enum: V(d())
  }),
  default: V(d()).optional()
}), jp = w({
  type: P("array"),
  title: d().optional(),
  description: d().optional(),
  minItems: W().optional(),
  maxItems: W().optional(),
  items: w({ anyOf: V(w({
    const: d(),
    title: d()
  })) }),
  default: V(d()).optional()
}), Mp = Q([Ap, jp]), Dp = Q([
  Np,
  zp,
  Mp
]), qp = Q([
  Dp,
  Ep,
  Pp,
  Cp
]), Lp = Ct.extend({
  /**
  * The elicitation mode.
  *
  * Optional for backward compatibility. Clients MUST treat missing mode as "form".
  */
  mode: P("form").optional(),
  /**
  * The message to present to the user describing what information is being requested.
  */
  message: d(),
  /**
  * A restricted subset of JSON Schema.
  * Only top-level properties are allowed, without nesting.
  */
  requestedSchema: w({
    type: P("object"),
    properties: re(d(), qp),
    required: V(d()).optional()
  })
}), Up = Ct.extend({
  /**
  * The elicitation mode.
  */
  mode: P("url"),
  /**
  * The message to present to the user explaining why the interaction is needed.
  */
  message: d(),
  /**
  * The ID of the elicitation, which must be unique within the context of the server.
  * The client MUST treat this ID as an opaque value.
  */
  elicitationId: d(),
  /**
  * The URL that the user should navigate to.
  */
  url: d().url()
}), Vp = Q([Lp, Up]), Fp = le.extend({
  method: P("elicitation/create"),
  params: Vp
}), Hp = we.extend({
  /**
  * The ID of the elicitation that completed.
  */
  elicitationId: d()
}), Jp = ke.extend({
  method: P("notifications/elicitation/complete"),
  params: Hp
}), Yr = de.extend({
  /**
  * The user action in response to the elicitation.
  * - "accept": User submitted the form/confirmed the action
  * - "decline": User explicitly decline the action
  * - "cancel": User dismissed without making an explicit choice
  */
  action: _e([
    "accept",
    "decline",
    "cancel"
  ]),
  /**
  * The submitted form data, only present when action is "accept".
  * Contains values matching the requested schema.
  * Per MCP spec, content is "typically omitted" for decline/cancel actions.
  * We normalize null to undefined for leniency while maintaining type compatibility.
  */
  content: $o((e) => e === null ? void 0 : e, re(d(), Q([
    d(),
    W(),
    ce(),
    V(d())
  ])).optional())
}), Bp = w({
  type: P("ref/resource"),
  /**
  * The URI or URI template of the resource.
  */
  uri: d()
}), Wp = w({
  type: P("ref/prompt"),
  /**
  * The name of the prompt or prompt template
  */
  name: d()
}), Gp = ve.extend({
  ref: Q([Wp, Bp]),
  /**
  * The argument's information
  */
  argument: w({
    /**
    * The name of the argument
    */
    name: d(),
    /**
    * The value of the argument to use for completion matching.
    */
    value: d()
  }),
  context: w({
    /**
    * Previously-resolved variables in a URI template or prompt.
    */
    arguments: re(d(), d()).optional()
  }).optional()
}), Qr = le.extend({
  method: P("completion/complete"),
  params: Gp
});
function Kp(e) {
  if (e.params.ref.type !== "ref/prompt") throw new TypeError(`Expected CompleteRequestPrompt, but got ${e.params.ref.type}`);
}
function Yp(e) {
  if (e.params.ref.type !== "ref/resource") throw new TypeError(`Expected CompleteRequestResourceTemplate, but got ${e.params.ref.type}`);
}
const Qp = de.extend({ completion: he({
  /**
  * An array of completion values. Must not exceed 100 items.
  */
  values: V(d()).max(100),
  /**
  * The total number of completion options available. This can exceed the number of values actually sent in the response.
  */
  total: oe(W().int()),
  /**
  * Indicates whether there are additional completion options beyond those provided in the current response, even if the exact total is unknown.
  */
  hasMore: oe(ce())
}) }), Xp = w({
  /**
  * The URI identifying the root. This *must* start with file:// for now.
  */
  uri: d().startsWith("file://"),
  /**
  * An optional name for the root.
  */
  name: d().optional(),
  /**
  * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
  * for notes on _meta usage.
  */
  _meta: re(d(), te()).optional()
}), eh = le.extend({
  method: P("roots/list"),
  params: ve.optional()
}), ii = de.extend({ roots: V(Xp) }), th = ke.extend({
  method: P("notifications/roots/list_changed"),
  params: we.optional()
});
Q([
  _n,
  Ko,
  Qr,
  ni,
  lr,
  ur,
  Wr,
  Gr,
  Kr,
  Qf,
  ep,
  fr,
  dr,
  bn,
  kn,
  Sn,
  xn
]);
Q([
  yn,
  vn,
  Yo,
  th,
  cr
]);
Q([
  gn,
  si,
  oi,
  Yr,
  ii,
  wn,
  Tn,
  vr
]);
Q([
  _n,
  Ip,
  Fp,
  eh,
  bn,
  kn,
  Sn,
  xn
]);
Q([
  yn,
  vn,
  bp,
  rp,
  Kf,
  yp,
  fp,
  cr,
  Jp
]);
Q([
  gn,
  Mf,
  Qp,
  dp,
  op,
  Jf,
  Bf,
  Gf,
  On,
  mp,
  wn,
  Tn,
  vr
]);
var O = class ai extends Error {
  constructor(t, r, n) {
    super(`MCP error ${t}: ${r}`), this.code = t, this.data = n, this.name = "McpError";
  }
  /**
  * Factory method to create the appropriate error type based on the error code and data
  */
  static fromError(t, r, n) {
    if (t === Z.UrlElicitationRequired && n) {
      const s = n;
      if (s.elicitations) return new rh(s.elicitations, r);
    }
    return new ai(t, r, n);
  }
}, rh = class extends O {
  constructor(e, t = `URL elicitation${e.length > 1 ? "s" : ""} required`) {
    super(Z.UrlElicitationRequired, t, { elicitations: e });
  }
  get elicitations() {
    return this.data?.elicitations ?? [];
  }
};
function He(e) {
  return e === "completed" || e === "failed" || e === "cancelled";
}
function nh(e) {
  return !e || e === "jsonSchema7" || e === "draft-7" ? "draft-7" : e === "jsonSchema2019-09" || e === "draft-2020-12" ? "draft-2020-12" : "draft-7";
}
function Xr(e, t) {
  return Pe(e) ? Eu(e, {
    target: nh(t?.target),
    io: t?.pipeStrategy ?? "input"
  }) : _d(e, {
    strictUnions: t?.strictUnions ?? !0,
    pipeStrategy: t?.pipeStrategy ?? "input"
  });
}
function Os(e) {
  const t = Pt(e)?.method;
  if (!t) throw new Error("Schema is missing a method literal");
  const r = Uo(t);
  if (typeof r != "string") throw new Error("Schema method literal must be a string");
  return r;
}
function Zs(e, t) {
  const r = vt(e, t);
  if (!r.success) throw r.error;
  return r.data;
}
var sh = class {
  constructor(e) {
    this._options = e, this._requestMessageId = 0, this._requestHandlers = /* @__PURE__ */ new Map(), this._requestHandlerAbortControllers = /* @__PURE__ */ new Map(), this._notificationHandlers = /* @__PURE__ */ new Map(), this._responseHandlers = /* @__PURE__ */ new Map(), this._progressHandlers = /* @__PURE__ */ new Map(), this._timeoutInfo = /* @__PURE__ */ new Map(), this._pendingDebouncedNotifications = /* @__PURE__ */ new Set(), this._taskProgressTokens = /* @__PURE__ */ new Map(), this._requestResolvers = /* @__PURE__ */ new Map(), this.setNotificationHandler(yn, (t) => {
      this._oncancel(t);
    }), this.setNotificationHandler(vn, (t) => {
      this._onprogress(t);
    }), this.setRequestHandler(_n, (t) => ({})), this._taskStore = e?.taskStore, this._taskMessageQueue = e?.taskMessageQueue, this._taskStore && (this.setRequestHandler(bn, async (t, r) => {
      const n = await this._taskStore.getTask(t.params.taskId, r.sessionId);
      if (!n) throw new O(Z.InvalidParams, "Failed to retrieve task: Task not found");
      return { ...n };
    }), this.setRequestHandler(kn, async (t, r) => {
      const n = async () => {
        const s = t.params.taskId;
        if (this._taskMessageQueue) {
          let i;
          for (; i = await this._taskMessageQueue.dequeue(s, r.sessionId); ) {
            if (i.type === "response" || i.type === "error") {
              const a = i.message, c = a.id, u = this._requestResolvers.get(c);
              if (u)
                if (this._requestResolvers.delete(c), i.type === "response") u(a);
                else {
                  const l = a;
                  u(new O(l.error.code, l.error.message, l.error.data));
                }
              else {
                const l = i.type === "response" ? "Response" : "Error";
                this._onerror(/* @__PURE__ */ new Error(`${l} handler missing for request ${c}`));
              }
              continue;
            }
            await this._transport?.send(i.message, { relatedRequestId: r.requestId });
          }
        }
        const o = await this._taskStore.getTask(s, r.sessionId);
        if (!o) throw new O(Z.InvalidParams, `Task not found: ${s}`);
        if (!He(o.status))
          return await this._waitForTaskUpdate(s, r.signal), await n();
        if (He(o.status)) {
          const i = await this._taskStore.getTaskResult(s, r.sessionId);
          return this._clearTaskQueue(s), {
            ...i,
            _meta: {
              ...i._meta,
              [Je]: { taskId: s }
            }
          };
        }
        return await n();
      };
      return await n();
    }), this.setRequestHandler(Sn, async (t, r) => {
      try {
        const { tasks: n, nextCursor: s } = await this._taskStore.listTasks(t.params?.cursor, r.sessionId);
        return {
          tasks: n,
          nextCursor: s,
          _meta: {}
        };
      } catch (n) {
        throw new O(Z.InvalidParams, `Failed to list tasks: ${n instanceof Error ? n.message : String(n)}`);
      }
    }), this.setRequestHandler(xn, async (t, r) => {
      try {
        const n = await this._taskStore.getTask(t.params.taskId, r.sessionId);
        if (!n) throw new O(Z.InvalidParams, `Task not found: ${t.params.taskId}`);
        if (He(n.status)) throw new O(Z.InvalidParams, `Cannot cancel task in terminal status: ${n.status}`);
        await this._taskStore.updateTaskStatus(t.params.taskId, "cancelled", "Client cancelled task execution.", r.sessionId), this._clearTaskQueue(t.params.taskId);
        const s = await this._taskStore.getTask(t.params.taskId, r.sessionId);
        if (!s) throw new O(Z.InvalidParams, `Task not found after cancellation: ${t.params.taskId}`);
        return {
          _meta: {},
          ...s
        };
      } catch (n) {
        throw n instanceof O ? n : new O(Z.InvalidRequest, `Failed to cancel task: ${n instanceof Error ? n.message : String(n)}`);
      }
    }));
  }
  async _oncancel(e) {
    e.params.requestId && this._requestHandlerAbortControllers.get(e.params.requestId)?.abort(e.params.reason);
  }
  _setupTimeout(e, t, r, n, s = !1) {
    this._timeoutInfo.set(e, {
      timeoutId: setTimeout(n, t),
      startTime: Date.now(),
      timeout: t,
      maxTotalTimeout: r,
      resetTimeoutOnProgress: s,
      onTimeout: n
    });
  }
  _resetTimeout(e) {
    const t = this._timeoutInfo.get(e);
    if (!t) return !1;
    const r = Date.now() - t.startTime;
    if (t.maxTotalTimeout && r >= t.maxTotalTimeout)
      throw this._timeoutInfo.delete(e), O.fromError(Z.RequestTimeout, "Maximum total timeout exceeded", {
        maxTotalTimeout: t.maxTotalTimeout,
        totalElapsed: r
      });
    return clearTimeout(t.timeoutId), t.timeoutId = setTimeout(t.onTimeout, t.timeout), !0;
  }
  _cleanupTimeout(e) {
    const t = this._timeoutInfo.get(e);
    t && (clearTimeout(t.timeoutId), this._timeoutInfo.delete(e));
  }
  /**
  * Attaches to the given transport, starts it, and starts listening for messages.
  *
  * The Protocol object assumes ownership of the Transport, replacing any callbacks that have already been set, and expects that it is the only user of the Transport instance going forward.
  */
  async connect(e) {
    if (this._transport) throw new Error("Already connected to a transport. Call close() before connecting to a new transport, or use a separate Protocol instance per connection.");
    this._transport = e;
    const t = this.transport?.onclose;
    this._transport.onclose = () => {
      t?.(), this._onclose();
    };
    const r = this.transport?.onerror;
    this._transport.onerror = (s) => {
      r?.(s), this._onerror(s);
    };
    const n = this._transport?.onmessage;
    this._transport.onmessage = (s, o) => {
      n?.(s, o), Gt(s) || If(s) ? this._onresponse(s) : Cs(s) ? this._onrequest(s, o) : Rf(s) ? this._onnotification(s) : this._onerror(/* @__PURE__ */ new Error(`Unknown message type: ${JSON.stringify(s)}`));
    }, await this._transport.start();
  }
  _onclose() {
    const e = this._responseHandlers;
    this._responseHandlers = /* @__PURE__ */ new Map(), this._progressHandlers.clear(), this._taskProgressTokens.clear(), this._pendingDebouncedNotifications.clear();
    for (const r of this._requestHandlerAbortControllers.values()) r.abort();
    this._requestHandlerAbortControllers.clear();
    const t = O.fromError(Z.ConnectionClosed, "Connection closed");
    this._transport = void 0, this.onclose?.();
    for (const r of e.values()) r(t);
  }
  _onerror(e) {
    this.onerror?.(e);
  }
  _onnotification(e) {
    const t = this._notificationHandlers.get(e.method) ?? this.fallbackNotificationHandler;
    t !== void 0 && Promise.resolve().then(() => t(e)).catch((r) => this._onerror(/* @__PURE__ */ new Error(`Uncaught error in notification handler: ${r}`)));
  }
  _onrequest(e, t) {
    const r = this._requestHandlers.get(e.method) ?? this.fallbackRequestHandler, n = this._transport, s = e.params?._meta?.[Je]?.taskId;
    if (r === void 0) {
      const u = {
        jsonrpc: "2.0",
        id: e.id,
        error: {
          code: Z.MethodNotFound,
          message: "Method not found"
        }
      };
      s && this._taskMessageQueue ? this._enqueueTaskMessage(s, {
        type: "error",
        message: u,
        timestamp: Date.now()
      }, n?.sessionId).catch((l) => this._onerror(/* @__PURE__ */ new Error(`Failed to enqueue error response: ${l}`))) : n?.send(u).catch((l) => this._onerror(/* @__PURE__ */ new Error(`Failed to send an error response: ${l}`)));
      return;
    }
    const o = new AbortController();
    this._requestHandlerAbortControllers.set(e.id, o);
    const i = $f(e.params) ? e.params.task : void 0, a = this._taskStore ? this.requestTaskStore(e, n?.sessionId) : void 0, c = {
      signal: o.signal,
      sessionId: n?.sessionId,
      _meta: e.params?._meta,
      sendNotification: async (u) => {
        if (o.signal.aborted) return;
        const l = { relatedRequestId: e.id };
        s && (l.relatedTask = { taskId: s }), await this.notification(u, l);
      },
      sendRequest: async (u, l, f) => {
        if (o.signal.aborted) throw new O(Z.ConnectionClosed, "Request was cancelled");
        const S = {
          ...f,
          relatedRequestId: e.id
        };
        s && !S.relatedTask && (S.relatedTask = { taskId: s });
        const v = S.relatedTask?.taskId ?? s;
        return v && a && await a.updateTaskStatus(v, "input_required"), await this.request(u, l, S);
      },
      authInfo: t?.authInfo,
      requestId: e.id,
      requestInfo: t?.requestInfo,
      taskId: s,
      taskStore: a,
      taskRequestedTtl: i?.ttl,
      closeSSEStream: t?.closeSSEStream,
      closeStandaloneSSEStream: t?.closeStandaloneSSEStream
    };
    Promise.resolve().then(() => {
      i && this.assertTaskHandlerCapability(e.method);
    }).then(() => r(e, c)).then(async (u) => {
      if (o.signal.aborted) return;
      const l = {
        result: u,
        jsonrpc: "2.0",
        id: e.id
      };
      s && this._taskMessageQueue ? await this._enqueueTaskMessage(s, {
        type: "response",
        message: l,
        timestamp: Date.now()
      }, n?.sessionId) : await n?.send(l);
    }, async (u) => {
      if (o.signal.aborted) return;
      const l = {
        jsonrpc: "2.0",
        id: e.id,
        error: {
          code: Number.isSafeInteger(u.code) ? u.code : Z.InternalError,
          message: u.message ?? "Internal error",
          ...u.data !== void 0 && { data: u.data }
        }
      };
      s && this._taskMessageQueue ? await this._enqueueTaskMessage(s, {
        type: "error",
        message: l,
        timestamp: Date.now()
      }, n?.sessionId) : await n?.send(l);
    }).catch((u) => this._onerror(/* @__PURE__ */ new Error(`Failed to send response: ${u}`))).finally(() => {
      this._requestHandlerAbortControllers.delete(e.id);
    });
  }
  _onprogress(e) {
    const { progressToken: t, ...r } = e.params, n = Number(t), s = this._progressHandlers.get(n);
    if (!s) {
      this._onerror(/* @__PURE__ */ new Error(`Received a progress notification for an unknown token: ${JSON.stringify(e)}`));
      return;
    }
    const o = this._responseHandlers.get(n), i = this._timeoutInfo.get(n);
    if (i && o && i.resetTimeoutOnProgress) try {
      this._resetTimeout(n);
    } catch (a) {
      this._responseHandlers.delete(n), this._progressHandlers.delete(n), this._cleanupTimeout(n), o(a);
      return;
    }
    s(r);
  }
  _onresponse(e) {
    const t = Number(e.id), r = this._requestResolvers.get(t);
    if (r) {
      this._requestResolvers.delete(t), Gt(e) ? r(e) : r(new O(e.error.code, e.error.message, e.error.data));
      return;
    }
    const n = this._responseHandlers.get(t);
    if (n === void 0) {
      this._onerror(/* @__PURE__ */ new Error(`Received a response for an unknown message ID: ${JSON.stringify(e)}`));
      return;
    }
    this._responseHandlers.delete(t), this._cleanupTimeout(t);
    let s = !1;
    if (Gt(e) && e.result && typeof e.result == "object") {
      const o = e.result;
      if (o.task && typeof o.task == "object") {
        const i = o.task;
        typeof i.taskId == "string" && (s = !0, this._taskProgressTokens.set(i.taskId, t));
      }
    }
    s || this._progressHandlers.delete(t), Gt(e) ? n(e) : n(O.fromError(e.error.code, e.error.message, e.error.data));
  }
  get transport() {
    return this._transport;
  }
  /**
  * Closes the connection.
  */
  async close() {
    await this._transport?.close();
  }
  /**
  * Sends a request and returns an AsyncGenerator that yields response messages.
  * The generator is guaranteed to end with either a 'result' or 'error' message.
  *
  * @example
  * ```typescript
  * const stream = protocol.requestStream(request, resultSchema, options);
  * for await (const message of stream) {
  *   switch (message.type) {
  *     case 'taskCreated':
  *       console.log('Task created:', message.task.taskId);
  *       break;
  *     case 'taskStatus':
  *       console.log('Task status:', message.task.status);
  *       break;
  *     case 'result':
  *       console.log('Final result:', message.result);
  *       break;
  *     case 'error':
  *       console.error('Error:', message.error);
  *       break;
  *   }
  * }
  * ```
  *
  * @experimental Use `client.experimental.tasks.requestStream()` to access this method.
  */
  async *requestStream(e, t, r) {
    const { task: n } = r ?? {};
    if (!n) {
      try {
        yield {
          type: "result",
          result: await this.request(e, t, r)
        };
      } catch (o) {
        yield {
          type: "error",
          error: o instanceof O ? o : new O(Z.InternalError, String(o))
        };
      }
      return;
    }
    let s;
    try {
      const o = await this.request(e, vr, r);
      if (o.task)
        s = o.task.taskId, yield {
          type: "taskCreated",
          task: o.task
        };
      else throw new O(Z.InternalError, "Task creation did not return a task");
      for (; ; ) {
        const i = await this.getTask({ taskId: s }, r);
        if (yield {
          type: "taskStatus",
          task: i
        }, He(i.status)) {
          i.status === "completed" ? yield {
            type: "result",
            result: await this.getTaskResult({ taskId: s }, t, r)
          } : i.status === "failed" ? yield {
            type: "error",
            error: new O(Z.InternalError, `Task ${s} failed`)
          } : i.status === "cancelled" && (yield {
            type: "error",
            error: new O(Z.InternalError, `Task ${s} was cancelled`)
          });
          return;
        }
        if (i.status === "input_required") {
          yield {
            type: "result",
            result: await this.getTaskResult({ taskId: s }, t, r)
          };
          return;
        }
        const a = i.pollInterval ?? this._options?.defaultTaskPollInterval ?? 1e3;
        await new Promise((c) => setTimeout(c, a)), r?.signal?.throwIfAborted();
      }
    } catch (o) {
      yield {
        type: "error",
        error: o instanceof O ? o : new O(Z.InternalError, String(o))
      };
    }
  }
  /**
  * Sends a request and waits for a response.
  *
  * Do not use this method to emit notifications! Use notification() instead.
  */
  request(e, t, r) {
    const { relatedRequestId: n, resumptionToken: s, onresumptiontoken: o, task: i, relatedTask: a } = r ?? {};
    return new Promise((c, u) => {
      const l = (z) => {
        u(z);
      };
      if (!this._transport) {
        l(/* @__PURE__ */ new Error("Not connected"));
        return;
      }
      if (this._options?.enforceStrictCapabilities === !0) try {
        this.assertCapabilityForMethod(e.method), i && this.assertTaskCapability(e.method);
      } catch (z) {
        l(z);
        return;
      }
      r?.signal?.throwIfAborted();
      const f = this._requestMessageId++, S = {
        ...e,
        jsonrpc: "2.0",
        id: f
      };
      r?.onprogress && (this._progressHandlers.set(f, r.onprogress), S.params = {
        ...e.params,
        _meta: {
          ...e.params?._meta || {},
          progressToken: f
        }
      }), i && (S.params = {
        ...S.params,
        task: i
      }), a && (S.params = {
        ...S.params,
        _meta: {
          ...S.params?._meta || {},
          [Je]: a
        }
      });
      const v = (z) => {
        this._responseHandlers.delete(f), this._progressHandlers.delete(f), this._cleanupTimeout(f), this._transport?.send({
          jsonrpc: "2.0",
          method: "notifications/cancelled",
          params: {
            requestId: f,
            reason: String(z)
          }
        }, {
          relatedRequestId: n,
          resumptionToken: s,
          onresumptiontoken: o
        }).catch((E) => this._onerror(/* @__PURE__ */ new Error(`Failed to send cancellation: ${E}`))), u(z instanceof O ? z : new O(Z.RequestTimeout, String(z)));
      };
      this._responseHandlers.set(f, (z) => {
        if (!r?.signal?.aborted) {
          if (z instanceof Error) return u(z);
          try {
            const E = vt(t, z.result);
            E.success ? c(E.data) : u(E.error);
          } catch (E) {
            u(E);
          }
        }
      }), r?.signal?.addEventListener("abort", () => {
        v(r?.signal?.reason);
      });
      const h = r?.timeout ?? 6e4, y = () => v(O.fromError(Z.RequestTimeout, "Request timed out", { timeout: h }));
      this._setupTimeout(f, h, r?.maxTotalTimeout, y, r?.resetTimeoutOnProgress ?? !1);
      const T = a?.taskId;
      if (T) {
        const z = (E) => {
          const N = this._responseHandlers.get(f);
          N ? N(E) : this._onerror(/* @__PURE__ */ new Error(`Response handler missing for side-channeled request ${f}`));
        };
        this._requestResolvers.set(f, z), this._enqueueTaskMessage(T, {
          type: "request",
          message: S,
          timestamp: Date.now()
        }).catch((E) => {
          this._cleanupTimeout(f), u(E);
        });
      } else this._transport.send(S, {
        relatedRequestId: n,
        resumptionToken: s,
        onresumptiontoken: o
      }).catch((z) => {
        this._cleanupTimeout(f), u(z);
      });
    });
  }
  /**
  * Gets the current status of a task.
  *
  * @experimental Use `client.experimental.tasks.getTask()` to access this method.
  */
  async getTask(e, t) {
    return this.request({
      method: "tasks/get",
      params: e
    }, wn, t);
  }
  /**
  * Retrieves the result of a completed task.
  *
  * @experimental Use `client.experimental.tasks.getTaskResult()` to access this method.
  */
  async getTaskResult(e, t, r) {
    return this.request({
      method: "tasks/result",
      params: e
    }, t, r);
  }
  /**
  * Lists tasks, optionally starting from a pagination cursor.
  *
  * @experimental Use `client.experimental.tasks.listTasks()` to access this method.
  */
  async listTasks(e, t) {
    return this.request({
      method: "tasks/list",
      params: e
    }, Tn, t);
  }
  /**
  * Cancels a specific task.
  *
  * @experimental Use `client.experimental.tasks.cancelTask()` to access this method.
  */
  async cancelTask(e, t) {
    return this.request({
      method: "tasks/cancel",
      params: e
    }, Ff, t);
  }
  /**
  * Emits a notification, which is a one-way message that does not expect a response.
  */
  async notification(e, t) {
    if (!this._transport) throw new Error("Not connected");
    this.assertNotificationCapability(e.method);
    const r = t?.relatedTask?.taskId;
    if (r) {
      const s = {
        ...e,
        jsonrpc: "2.0",
        params: {
          ...e.params,
          _meta: {
            ...e.params?._meta || {},
            [Je]: t.relatedTask
          }
        }
      };
      await this._enqueueTaskMessage(r, {
        type: "notification",
        message: s,
        timestamp: Date.now()
      });
      return;
    }
    if ((this._options?.debouncedNotificationMethods ?? []).includes(e.method) && !e.params && !t?.relatedRequestId && !t?.relatedTask) {
      if (this._pendingDebouncedNotifications.has(e.method)) return;
      this._pendingDebouncedNotifications.add(e.method), Promise.resolve().then(() => {
        if (this._pendingDebouncedNotifications.delete(e.method), !this._transport) return;
        let s = {
          ...e,
          jsonrpc: "2.0"
        };
        t?.relatedTask && (s = {
          ...s,
          params: {
            ...s.params,
            _meta: {
              ...s.params?._meta || {},
              [Je]: t.relatedTask
            }
          }
        }), this._transport?.send(s, t).catch((o) => this._onerror(o));
      });
      return;
    }
    let n = {
      ...e,
      jsonrpc: "2.0"
    };
    t?.relatedTask && (n = {
      ...n,
      params: {
        ...n.params,
        _meta: {
          ...n.params?._meta || {},
          [Je]: t.relatedTask
        }
      }
    }), await this._transport.send(n, t);
  }
  /**
  * Registers a handler to invoke when this protocol object receives a request with the given method.
  *
  * Note that this will replace any previous request handler for the same method.
  */
  setRequestHandler(e, t) {
    const r = Os(e);
    this.assertRequestHandlerCapability(r), this._requestHandlers.set(r, (n, s) => {
      const o = Zs(e, n);
      return Promise.resolve(t(o, s));
    });
  }
  /**
  * Removes the request handler for the given method.
  */
  removeRequestHandler(e) {
    this._requestHandlers.delete(e);
  }
  /**
  * Asserts that a request handler has not already been set for the given method, in preparation for a new one being automatically installed.
  */
  assertCanSetRequestHandler(e) {
    if (this._requestHandlers.has(e)) throw new Error(`A request handler for ${e} already exists, which would be overridden`);
  }
  /**
  * Registers a handler to invoke when this protocol object receives a notification with the given method.
  *
  * Note that this will replace any previous notification handler for the same method.
  */
  setNotificationHandler(e, t) {
    const r = Os(e);
    this._notificationHandlers.set(r, (n) => {
      const s = Zs(e, n);
      return Promise.resolve(t(s));
    });
  }
  /**
  * Removes the notification handler for the given method.
  */
  removeNotificationHandler(e) {
    this._notificationHandlers.delete(e);
  }
  /**
  * Cleans up the progress handler associated with a task.
  * This should be called when a task reaches a terminal status.
  */
  _cleanupTaskProgressHandler(e) {
    const t = this._taskProgressTokens.get(e);
    t !== void 0 && (this._progressHandlers.delete(t), this._taskProgressTokens.delete(e));
  }
  /**
  * Enqueues a task-related message for side-channel delivery via tasks/result.
  * @param taskId The task ID to associate the message with
  * @param message The message to enqueue
  * @param sessionId Optional session ID for binding the operation to a specific session
  * @throws Error if taskStore is not configured or if enqueue fails (e.g., queue overflow)
  *
  * Note: If enqueue fails, it's the TaskMessageQueue implementation's responsibility to handle
  * the error appropriately (e.g., by failing the task, logging, etc.). The Protocol layer
  * simply propagates the error.
  */
  async _enqueueTaskMessage(e, t, r) {
    if (!this._taskStore || !this._taskMessageQueue) throw new Error("Cannot enqueue task message: taskStore and taskMessageQueue are not configured");
    const n = this._options?.maxTaskQueueSize;
    await this._taskMessageQueue.enqueue(e, t, r, n);
  }
  /**
  * Clears the message queue for a task and rejects any pending request resolvers.
  * @param taskId The task ID whose queue should be cleared
  * @param sessionId Optional session ID for binding the operation to a specific session
  */
  async _clearTaskQueue(e, t) {
    if (this._taskMessageQueue) {
      const r = await this._taskMessageQueue.dequeueAll(e, t);
      for (const n of r) if (n.type === "request" && Cs(n.message)) {
        const s = n.message.id, o = this._requestResolvers.get(s);
        o ? (o(new O(Z.InternalError, "Task cancelled or completed")), this._requestResolvers.delete(s)) : this._onerror(/* @__PURE__ */ new Error(`Resolver missing for request ${s} during task ${e} cleanup`));
      }
    }
  }
  /**
  * Waits for a task update (new messages or status change) with abort signal support.
  * Uses polling to check for updates at the task's configured poll interval.
  * @param taskId The task ID to wait for
  * @param signal Abort signal to cancel the wait
  * @returns Promise that resolves when an update occurs or rejects if aborted
  */
  async _waitForTaskUpdate(e, t) {
    let r = this._options?.defaultTaskPollInterval ?? 1e3;
    try {
      const n = await this._taskStore?.getTask(e);
      n?.pollInterval && (r = n.pollInterval);
    } catch {
    }
    return new Promise((n, s) => {
      if (t.aborted) {
        s(new O(Z.InvalidRequest, "Request cancelled"));
        return;
      }
      const o = setTimeout(n, r);
      t.addEventListener("abort", () => {
        clearTimeout(o), s(new O(Z.InvalidRequest, "Request cancelled"));
      }, { once: !0 });
    });
  }
  requestTaskStore(e, t) {
    const r = this._taskStore;
    if (!r) throw new Error("No task store configured");
    return {
      createTask: async (n) => {
        if (!e) throw new Error("No request provided");
        return await r.createTask(n, e.id, {
          method: e.method,
          params: e.params
        }, t);
      },
      getTask: async (n) => {
        const s = await r.getTask(n, t);
        if (!s) throw new O(Z.InvalidParams, "Failed to retrieve task: Task not found");
        return s;
      },
      storeTaskResult: async (n, s, o) => {
        await r.storeTaskResult(n, s, o, t);
        const i = await r.getTask(n, t);
        if (i) {
          const a = cr.parse({
            method: "notifications/tasks/status",
            params: i
          });
          await this.notification(a), He(i.status) && this._cleanupTaskProgressHandler(n);
        }
      },
      getTaskResult: (n) => r.getTaskResult(n, t),
      updateTaskStatus: async (n, s, o) => {
        const i = await r.getTask(n, t);
        if (!i) throw new O(Z.InvalidParams, `Task "${n}" not found - it may have been cleaned up`);
        if (He(i.status)) throw new O(Z.InvalidParams, `Cannot update task "${n}" from terminal status "${i.status}" to "${s}". Terminal states (completed, failed, cancelled) cannot transition to other states.`);
        await r.updateTaskStatus(n, s, o, t);
        const a = await r.getTask(n, t);
        if (a) {
          const c = cr.parse({
            method: "notifications/tasks/status",
            params: a
          });
          await this.notification(c), He(a.status) && this._cleanupTaskProgressHandler(n);
        }
      },
      listTasks: (n) => r.listTasks(n, t)
    };
  }
};
function Ns(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function ci(e, t) {
  const r = { ...e };
  for (const n in t) {
    const s = n, o = t[s];
    if (o === void 0) continue;
    const i = r[s];
    Ns(i) && Ns(o) ? r[s] = {
      ...i,
      ...o
    } : r[s] = o;
  }
  return r;
}
var oh = class {
  compile(e) {
    throw new Error("[WebMCP] Ajv stub was invoked. This indicates the MCP SDK is bypassing PolyfillJsonSchemaValidator. Please report this as a bug.");
  }
  getSchema(e) {
  }
  errorsText(e) {
    return "";
  }
};
function ih() {
  return new oh({
    strict: !1,
    validateFormats: !0,
    validateSchema: !1,
    allErrors: !0
  });
}
var ah = class {
  /**
  * Create an AJV validator
  *
  * @param ajv - Optional pre-configured AJV instance. If not provided, a default instance will be created.
  *
  * @example
  * ```typescript
  * // Use default configuration (recommended for most cases)
  * import { AjvJsonSchemaValidator } from '@modelcontextprotocol/sdk/validation/ajv';
  * const validator = new AjvJsonSchemaValidator();
  *
  * // Or provide custom AJV instance for advanced configuration
  * import { Ajv } from 'ajv';
  * import addFormats from 'ajv-formats';
  *
  * const ajv = new Ajv({ validateFormats: true });
  * addFormats(ajv);
  * const validator = new AjvJsonSchemaValidator(ajv);
  * ```
  */
  constructor(e) {
    this._ajv = e ?? ih();
  }
  /**
  * Create a validator for the given JSON Schema
  *
  * The validator is compiled once and can be reused multiple times.
  * If the schema has an $id, it will be cached by AJV automatically.
  *
  * @param schema - Standard JSON Schema object
  * @returns A validator function that validates input data
  */
  getValidator(e) {
    const t = "$id" in e && typeof e.$id == "string" ? this._ajv.getSchema(e.$id) ?? this._ajv.compile(e) : this._ajv.compile(e);
    return (r) => t(r) ? {
      valid: !0,
      data: r,
      errorMessage: void 0
    } : {
      valid: !1,
      data: void 0,
      errorMessage: this._ajv.errorsText(t.errors)
    };
  }
};
function ch(e, t, r) {
  if (!e) throw new Error(`${r} does not support task creation (required for ${t})`);
  switch (t) {
    case "tools/call":
      if (!e.tools?.call) throw new Error(`${r} does not support task creation for tools/call (required for ${t})`);
      break;
  }
}
function uh(e, t, r) {
  if (!e) throw new Error(`${r} does not support task creation (required for ${t})`);
  switch (t) {
    case "sampling/createMessage":
      if (!e.sampling?.createMessage) throw new Error(`${r} does not support task creation for sampling/createMessage (required for ${t})`);
      break;
    case "elicitation/create":
      if (!e.elicitation?.create) throw new Error(`${r} does not support task creation for elicitation/create (required for ${t})`);
      break;
  }
}
var lh = class {
  constructor(e) {
    this._server = e;
  }
  /**
  * Sends a request and returns an AsyncGenerator that yields response messages.
  * The generator is guaranteed to end with either a 'result' or 'error' message.
  *
  * This method provides streaming access to request processing, allowing you to
  * observe intermediate task status updates for task-augmented requests.
  *
  * @param request - The request to send
  * @param resultSchema - Zod schema for validating the result
  * @param options - Optional request options (timeout, signal, task creation params, etc.)
  * @returns AsyncGenerator that yields ResponseMessage objects
  *
  * @experimental
  */
  requestStream(e, t, r) {
    return this._server.requestStream(e, t, r);
  }
  /**
  * Gets the current status of a task.
  *
  * @param taskId - The task identifier
  * @param options - Optional request options
  * @returns The task status
  *
  * @experimental
  */
  async getTask(e, t) {
    return this._server.getTask({ taskId: e }, t);
  }
  /**
  * Retrieves the result of a completed task.
  *
  * @param taskId - The task identifier
  * @param resultSchema - Zod schema for validating the result
  * @param options - Optional request options
  * @returns The task result
  *
  * @experimental
  */
  async getTaskResult(e, t, r) {
    return this._server.getTaskResult({ taskId: e }, t, r);
  }
  /**
  * Lists tasks with optional pagination.
  *
  * @param cursor - Optional pagination cursor
  * @param options - Optional request options
  * @returns List of tasks with optional next cursor
  *
  * @experimental
  */
  async listTasks(e, t) {
    return this._server.listTasks(e ? { cursor: e } : void 0, t);
  }
  /**
  * Cancels a running task.
  *
  * @param taskId - The task identifier
  * @param options - Optional request options
  *
  * @experimental
  */
  async cancelTask(e, t) {
    return this._server.cancelTask({ taskId: e }, t);
  }
}, dh = class extends sh {
  /**
  * Initializes this server with the given name and version information.
  */
  constructor(e, t) {
    super(t), this._serverInfo = e, this._loggingLevels = /* @__PURE__ */ new Map(), this.LOG_LEVEL_SEVERITY = new Map(pr.options.map((r, n) => [r, n])), this.isMessageIgnored = (r, n) => {
      const s = this._loggingLevels.get(n);
      return s ? this.LOG_LEVEL_SEVERITY.get(r) < this.LOG_LEVEL_SEVERITY.get(s) : !1;
    }, this._capabilities = t?.capabilities ?? {}, this._instructions = t?.instructions, this._jsonSchemaValidator = t?.jsonSchemaValidator ?? new ah(), this.setRequestHandler(Ko, (r) => this._oninitialize(r)), this.setNotificationHandler(Yo, () => this.oninitialized?.()), this._capabilities.logging && this.setRequestHandler(ni, async (r, n) => {
      const s = n.sessionId || n.requestInfo?.headers["mcp-session-id"] || void 0, { level: o } = r.params, i = pr.safeParse(o);
      return i.success && this._loggingLevels.set(s, i.data), {};
    });
  }
  /**
  * Access experimental features.
  *
  * WARNING: These APIs are experimental and may change without notice.
  *
  * @experimental
  */
  get experimental() {
    return this._experimental || (this._experimental = { tasks: new lh(this) }), this._experimental;
  }
  /**
  * Registers new capabilities. This can only be called before connecting to a transport.
  *
  * The new capabilities will be merged with any existing capabilities previously given (e.g., at initialization).
  */
  registerCapabilities(e) {
    if (this.transport) throw new Error("Cannot register capabilities after connecting to transport");
    this._capabilities = ci(this._capabilities, e);
  }
  /**
  * Override request handler registration to enforce server-side validation for tools/call.
  */
  setRequestHandler(e, t) {
    const r = Pt(e)?.method;
    if (!r) throw new Error("Schema is missing a method literal");
    let n;
    if (Pe(r)) {
      const s = r;
      n = s._zod?.def?.value ?? s.value;
    } else {
      const s = r;
      n = s._def?.value ?? s.value;
    }
    if (typeof n != "string") throw new Error("Schema method literal must be a string");
    if (n === "tools/call") {
      const s = async (o, i) => {
        const a = vt(fr, o);
        if (!a.success) {
          const f = a.error instanceof Error ? a.error.message : String(a.error);
          throw new O(Z.InvalidParams, `Invalid tools/call request: ${f}`);
        }
        const { params: c } = a.data, u = await Promise.resolve(t(o, i));
        if (c.task) {
          const f = vt(vr, u);
          if (!f.success) {
            const S = f.error instanceof Error ? f.error.message : String(f.error);
            throw new O(Z.InvalidParams, `Invalid task creation result: ${S}`);
          }
          return f.data;
        }
        const l = vt(On, u);
        if (!l.success) {
          const f = l.error instanceof Error ? l.error.message : String(l.error);
          throw new O(Z.InvalidParams, `Invalid tools/call result: ${f}`);
        }
        return l.data;
      };
      return super.setRequestHandler(e, s);
    }
    return super.setRequestHandler(e, t);
  }
  assertCapabilityForMethod(e) {
    switch (e) {
      case "sampling/createMessage":
        if (!this._clientCapabilities?.sampling) throw new Error(`Client does not support sampling (required for ${e})`);
        break;
      case "elicitation/create":
        if (!this._clientCapabilities?.elicitation) throw new Error(`Client does not support elicitation (required for ${e})`);
        break;
      case "roots/list":
        if (!this._clientCapabilities?.roots) throw new Error(`Client does not support listing roots (required for ${e})`);
        break;
    }
  }
  assertNotificationCapability(e) {
    switch (e) {
      case "notifications/message":
        if (!this._capabilities.logging) throw new Error(`Server does not support logging (required for ${e})`);
        break;
      case "notifications/resources/updated":
      case "notifications/resources/list_changed":
        if (!this._capabilities.resources) throw new Error(`Server does not support notifying about resources (required for ${e})`);
        break;
      case "notifications/tools/list_changed":
        if (!this._capabilities.tools) throw new Error(`Server does not support notifying of tool list changes (required for ${e})`);
        break;
      case "notifications/prompts/list_changed":
        if (!this._capabilities.prompts) throw new Error(`Server does not support notifying of prompt list changes (required for ${e})`);
        break;
      case "notifications/elicitation/complete":
        if (!this._clientCapabilities?.elicitation?.url) throw new Error(`Client does not support URL elicitation (required for ${e})`);
        break;
    }
  }
  assertRequestHandlerCapability(e) {
    if (this._capabilities)
      switch (e) {
        case "completion/complete":
          if (!this._capabilities.completions) throw new Error(`Server does not support completions (required for ${e})`);
          break;
        case "logging/setLevel":
          if (!this._capabilities.logging) throw new Error(`Server does not support logging (required for ${e})`);
          break;
        case "prompts/get":
        case "prompts/list":
          if (!this._capabilities.prompts) throw new Error(`Server does not support prompts (required for ${e})`);
          break;
        case "resources/list":
        case "resources/templates/list":
        case "resources/read":
          if (!this._capabilities.resources) throw new Error(`Server does not support resources (required for ${e})`);
          break;
        case "tools/call":
        case "tools/list":
          if (!this._capabilities.tools) throw new Error(`Server does not support tools (required for ${e})`);
          break;
        case "tasks/get":
        case "tasks/list":
        case "tasks/result":
        case "tasks/cancel":
          if (!this._capabilities.tasks) throw new Error(`Server does not support tasks capability (required for ${e})`);
          break;
      }
  }
  assertTaskCapability(e) {
    uh(this._clientCapabilities?.tasks?.requests, e, "Client");
  }
  assertTaskHandlerCapability(e) {
    this._capabilities && ch(this._capabilities.tasks?.requests, e, "Server");
  }
  async _oninitialize(e) {
    const t = e.params.protocolVersion;
    return this._clientCapabilities = e.params.capabilities, this._clientVersion = e.params.clientInfo, {
      protocolVersion: Sf.includes(t) ? t : Vo,
      capabilities: this.getCapabilities(),
      serverInfo: this._serverInfo,
      ...this._instructions && { instructions: this._instructions }
    };
  }
  /**
  * After initialization has completed, this will be populated with the client's reported capabilities.
  */
  getClientCapabilities() {
    return this._clientCapabilities;
  }
  /**
  * After initialization has completed, this will be populated with information about the client's name and version.
  */
  getClientVersion() {
    return this._clientVersion;
  }
  getCapabilities() {
    return this._capabilities;
  }
  async ping() {
    return this.request({ method: "ping" }, gn);
  }
  async createMessage(e, t) {
    if ((e.tools || e.toolChoice) && !this._clientCapabilities?.sampling?.tools)
      throw new Error("Client does not support sampling tools capability.");
    if (e.messages.length > 0) {
      const r = e.messages[e.messages.length - 1], n = Array.isArray(r.content) ? r.content : [r.content], s = n.some((c) => c.type === "tool_result"), o = e.messages.length > 1 ? e.messages[e.messages.length - 2] : void 0, i = o ? Array.isArray(o.content) ? o.content : [o.content] : [], a = i.some((c) => c.type === "tool_use");
      if (s) {
        if (n.some((c) => c.type !== "tool_result")) throw new Error("The last message must contain only tool_result content if any is present");
        if (!a) throw new Error("tool_result blocks are not matching any tool_use from the previous message");
      }
      if (a) {
        const c = new Set(i.filter((l) => l.type === "tool_use").map((l) => l.id)), u = new Set(n.filter((l) => l.type === "tool_result").map((l) => l.toolUseId));
        if (c.size !== u.size || ![...c].every((l) => u.has(l))) throw new Error("ids of tool_result blocks and tool_use blocks from previous message do not match");
      }
    }
    return e.tools ? this.request({
      method: "sampling/createMessage",
      params: e
    }, oi, t) : this.request({
      method: "sampling/createMessage",
      params: e
    }, si, t);
  }
  /**
  * Creates an elicitation request for the given parameters.
  * For backwards compatibility, `mode` may be omitted for form requests and will default to `'form'`.
  * @param params The parameters for the elicitation request.
  * @param options Optional request options.
  * @returns The result of the elicitation request.
  */
  async elicitInput(e, t) {
    switch (e.mode ?? "form") {
      case "url": {
        if (!this._clientCapabilities?.elicitation?.url) throw new Error("Client does not support url elicitation.");
        const r = e;
        return this.request({
          method: "elicitation/create",
          params: r
        }, Yr, t);
      }
      case "form": {
        if (!this._clientCapabilities?.elicitation?.form) throw new Error("Client does not support form elicitation.");
        const r = e.mode === "form" ? e : {
          ...e,
          mode: "form"
        }, n = await this.request({
          method: "elicitation/create",
          params: r
        }, Yr, t);
        if (n.action === "accept" && n.content && r.requestedSchema) try {
          const s = this._jsonSchemaValidator.getValidator(r.requestedSchema)(n.content);
          if (!s.valid) throw new O(Z.InvalidParams, `Elicitation response content does not match requested schema: ${s.errorMessage}`);
        } catch (s) {
          throw s instanceof O ? s : new O(Z.InternalError, `Error validating elicitation response: ${s instanceof Error ? s.message : String(s)}`);
        }
        return n;
      }
    }
  }
  /**
  * Creates a reusable callback that, when invoked, will send a `notifications/elicitation/complete`
  * notification for the specified elicitation ID.
  *
  * @param elicitationId The ID of the elicitation to mark as complete.
  * @param options Optional notification options. Useful when the completion notification should be related to a prior request.
  * @returns A function that emits the completion notification when awaited.
  */
  createElicitationCompletionNotifier(e, t) {
    if (!this._clientCapabilities?.elicitation?.url) throw new Error("Client does not support URL elicitation (required for notifications/elicitation/complete)");
    return () => this.notification({
      method: "notifications/elicitation/complete",
      params: { elicitationId: e }
    }, t);
  }
  async listRoots(e, t) {
    return this.request({
      method: "roots/list",
      params: e
    }, ii, t);
  }
  /**
  * Sends a logging message to the client, if connected.
  * Note: You only need to send the parameters object, not the entire JSON RPC message
  * @see LoggingMessageNotification
  * @param params
  * @param sessionId optional for stateless and backward compatibility
  */
  async sendLoggingMessage(e, t) {
    if (this._capabilities.logging && !this.isMessageIgnored(e.level, t))
      return this.notification({
        method: "notifications/message",
        params: e
      });
  }
  async sendResourceUpdated(e) {
    return this.notification({
      method: "notifications/resources/updated",
      params: e
    });
  }
  async sendResourceListChanged() {
    return this.notification({ method: "notifications/resources/list_changed" });
  }
  async sendToolListChanged() {
    return this.notification({ method: "notifications/tools/list_changed" });
  }
  async sendPromptListChanged() {
    return this.notification({ method: "notifications/prompts/list_changed" });
  }
};
const ui = Symbol.for("mcp.completable");
function zs(e) {
  return !!e && typeof e == "object" && ui in e;
}
function fh(e) {
  return e[ui]?.complete;
}
var As;
(function(e) {
  e.Completable = "McpCompletable";
})(As || (As = {}));
const ph = /^[A-Za-z0-9._-]{1,128}$/;
function hh(e) {
  const t = [];
  if (e.length === 0) return {
    isValid: !1,
    warnings: ["Tool name cannot be empty"]
  };
  if (e.length > 128) return {
    isValid: !1,
    warnings: [`Tool name exceeds maximum length of 128 characters (current: ${e.length})`]
  };
  if (e.includes(" ") && t.push("Tool name contains spaces, which may cause parsing issues"), e.includes(",") && t.push("Tool name contains commas, which may cause parsing issues"), (e.startsWith("-") || e.endsWith("-")) && t.push("Tool name starts or ends with a dash, which may cause parsing issues in some contexts"), (e.startsWith(".") || e.endsWith(".")) && t.push("Tool name starts or ends with a dot, which may cause parsing issues in some contexts"), !ph.test(e)) {
    const r = e.split("").filter((n) => !/[A-Za-z0-9._-]/.test(n)).filter((n, s, o) => o.indexOf(n) === s);
    return t.push(`Tool name contains invalid characters: ${r.map((n) => `"${n}"`).join(", ")}`, "Allowed characters are: A-Z, a-z, 0-9, underscore (_), dash (-), and dot (.)"), {
      isValid: !1,
      warnings: t
    };
  }
  return {
    isValid: !0,
    warnings: t
  };
}
function mh(e, t) {
  if (t.length > 0) {
    console.warn(`Tool name validation warning for "${e}":`);
    for (const r of t) console.warn(`  - ${r}`);
    console.warn("Tool registration will proceed, but this may cause compatibility issues."), console.warn("Consider updating the tool name to conform to the MCP tool naming standard."), console.warn("See SEP: Specify Format for Tool Names (https://github.com/modelcontextprotocol/modelcontextprotocol/issues/986) for more details.");
  }
}
function js(e) {
  const t = hh(e);
  return mh(e, t.warnings), t.isValid;
}
var gh = class {
  constructor(e) {
    this._mcpServer = e;
  }
  registerToolTask(e, t, r) {
    const n = {
      taskSupport: "required",
      ...t.execution
    };
    if (n.taskSupport === "forbidden") throw new Error(`Cannot register task-based tool '${e}' with taskSupport 'forbidden'. Use registerTool() instead.`);
    return this._mcpServer._createRegisteredTool(e, t.title, t.description, t.inputSchema, t.outputSchema, t.annotations, n, t._meta, r);
  }
}, yh = class {
  constructor(e, t) {
    this._registeredResources = {}, this._registeredResourceTemplates = {}, this._registeredTools = {}, this._registeredPrompts = {}, this._toolHandlersInitialized = !1, this._completionHandlerInitialized = !1, this._resourceHandlersInitialized = !1, this._promptHandlersInitialized = !1, this.server = new dh(e, t);
  }
  /**
  * Access experimental features.
  *
  * WARNING: These APIs are experimental and may change without notice.
  *
  * @experimental
  */
  get experimental() {
    return this._experimental || (this._experimental = { tasks: new gh(this) }), this._experimental;
  }
  /**
  * Attaches to the given transport, starts it, and starts listening for messages.
  *
  * The `server` object assumes ownership of the Transport, replacing any callbacks that have already been set, and expects that it is the only user of the Transport instance going forward.
  */
  async connect(e) {
    return await this.server.connect(e);
  }
  /**
  * Closes the connection.
  */
  async close() {
    await this.server.close();
  }
  setToolRequestHandlers() {
    this._toolHandlersInitialized || (this.server.assertCanSetRequestHandler(ze(dr)), this.server.assertCanSetRequestHandler(ze(fr)), this.server.registerCapabilities({ tools: { listChanged: !0 } }), this.server.setRequestHandler(dr, () => ({ tools: Object.entries(this._registeredTools).filter(([, e]) => e.enabled).map(([e, t]) => {
      const r = {
        name: e,
        title: t.title,
        description: t.description,
        inputSchema: (() => {
          const n = Xe(t.inputSchema);
          return n ? Xr(n, {
            strictUnions: !0,
            pipeStrategy: "input"
          }) : _h;
        })(),
        annotations: t.annotations,
        execution: t.execution,
        _meta: t._meta
      };
      if (t.outputSchema) {
        const n = Xe(t.outputSchema);
        n && (r.outputSchema = Xr(n, {
          strictUnions: !0,
          pipeStrategy: "output"
        }));
      }
      return r;
    }) })), this.server.setRequestHandler(fr, async (e, t) => {
      try {
        const r = this._registeredTools[e.params.name];
        if (!r) throw new O(Z.InvalidParams, `Tool ${e.params.name} not found`);
        if (!r.enabled) throw new O(Z.InvalidParams, `Tool ${e.params.name} disabled`);
        const n = !!e.params.task, s = r.execution?.taskSupport, o = "createTask" in r.handler;
        if ((s === "required" || s === "optional") && !o) throw new O(Z.InternalError, `Tool ${e.params.name} has taskSupport '${s}' but was not registered with registerToolTask`);
        if (s === "required" && !n) throw new O(Z.MethodNotFound, `Tool ${e.params.name} requires task augmentation (taskSupport: 'required')`);
        if (s === "optional" && !n && o) return await this.handleAutomaticTaskPolling(r, e, t);
        const i = await this.validateToolInput(r, e.params.arguments, e.params.name), a = await this.executeToolHandler(r, i, t);
        return n || await this.validateToolOutput(r, a, e.params.name), a;
      } catch (r) {
        if (r instanceof O && r.code === Z.UrlElicitationRequired)
          throw r;
        return this.createToolError(r instanceof Error ? r.message : String(r));
      }
    }), this._toolHandlersInitialized = !0);
  }
  /**
  * Creates a tool error result.
  *
  * @param errorMessage - The error message.
  * @returns The tool error result.
  */
  createToolError(e) {
    return {
      content: [{
        type: "text",
        text: e
      }],
      isError: !0
    };
  }
  /**
  * Validates tool input arguments against the tool's input schema.
  */
  async validateToolInput(e, t, r) {
    if (!e.inputSchema) return;
    const n = await bt(Xe(e.inputSchema) ?? e.inputSchema, t);
    if (!n.success) {
      const s = wt("error" in n ? n.error : "Unknown error");
      throw new O(Z.InvalidParams, `Input validation error: Invalid arguments for tool ${r}: ${s}`);
    }
    return n.data;
  }
  /**
  * Validates tool output against the tool's output schema.
  */
  async validateToolOutput(e, t, r) {
    if (!e.outputSchema || !("content" in t) || t.isError) return;
    if (!t.structuredContent) throw new O(Z.InvalidParams, `Output validation error: Tool ${r} has an output schema but no structured content was provided`);
    const n = await bt(Xe(e.outputSchema), t.structuredContent);
    if (!n.success) {
      const s = wt("error" in n ? n.error : "Unknown error");
      throw new O(Z.InvalidParams, `Output validation error: Invalid structured content for tool ${r}: ${s}`);
    }
  }
  /**
  * Executes a tool handler (either regular or task-based).
  */
  async executeToolHandler(e, t, r) {
    const n = e.handler;
    if ("createTask" in n) {
      if (!r.taskStore) throw new Error("No task store provided.");
      const s = {
        ...r,
        taskStore: r.taskStore
      };
      if (e.inputSchema) {
        const o = n;
        return await Promise.resolve(o.createTask(t, s));
      } else {
        const o = n;
        return await Promise.resolve(o.createTask(s));
      }
    }
    if (e.inputSchema) {
      const s = n;
      return await Promise.resolve(s(t, r));
    } else {
      const s = n;
      return await Promise.resolve(s(r));
    }
  }
  /**
  * Handles automatic task polling for tools with taskSupport 'optional'.
  */
  async handleAutomaticTaskPolling(e, t, r) {
    if (!r.taskStore) throw new Error("No task store provided for task-capable tool.");
    const n = await this.validateToolInput(e, t.params.arguments, t.params.name), s = e.handler, o = {
      ...r,
      taskStore: r.taskStore
    }, i = n ? await Promise.resolve(s.createTask(n, o)) : await Promise.resolve(s.createTask(o)), a = i.task.taskId;
    let c = i.task;
    const u = c.pollInterval ?? 5e3;
    for (; c.status !== "completed" && c.status !== "failed" && c.status !== "cancelled"; ) {
      await new Promise((f) => setTimeout(f, u));
      const l = await r.taskStore.getTask(a);
      if (!l) throw new O(Z.InternalError, `Task ${a} not found during polling`);
      c = l;
    }
    return await r.taskStore.getTaskResult(a);
  }
  setCompletionRequestHandler() {
    this._completionHandlerInitialized || (this.server.assertCanSetRequestHandler(ze(Qr)), this.server.registerCapabilities({ completions: {} }), this.server.setRequestHandler(Qr, async (e) => {
      switch (e.params.ref.type) {
        case "ref/prompt":
          return Kp(e), this.handlePromptCompletion(e, e.params.ref);
        case "ref/resource":
          return Yp(e), this.handleResourceCompletion(e, e.params.ref);
        default:
          throw new O(Z.InvalidParams, `Invalid completion reference: ${e.params.ref}`);
      }
    }), this._completionHandlerInitialized = !0);
  }
  async handlePromptCompletion(e, t) {
    const r = this._registeredPrompts[t.name];
    if (!r) throw new O(Z.InvalidParams, `Prompt ${t.name} not found`);
    if (!r.enabled) throw new O(Z.InvalidParams, `Prompt ${t.name} disabled`);
    if (!r.argsSchema) return pt;
    const n = Pt(r.argsSchema)?.[e.params.argument.name];
    if (!zs(n)) return pt;
    const s = fh(n);
    return s ? Ds(await s(e.params.argument.value, e.params.context)) : pt;
  }
  async handleResourceCompletion(e, t) {
    const r = Object.values(this._registeredResourceTemplates).find((s) => s.resourceTemplate.uriTemplate.toString() === t.uri);
    if (!r) {
      if (this._registeredResources[t.uri]) return pt;
      throw new O(Z.InvalidParams, `Resource template ${e.params.ref.uri} not found`);
    }
    const n = r.resourceTemplate.completeCallback(e.params.argument.name);
    return n ? Ds(await n(e.params.argument.value, e.params.context)) : pt;
  }
  setResourceRequestHandlers() {
    this._resourceHandlersInitialized || (this.server.assertCanSetRequestHandler(ze(Wr)), this.server.assertCanSetRequestHandler(ze(Gr)), this.server.assertCanSetRequestHandler(ze(Kr)), this.server.registerCapabilities({ resources: { listChanged: !0 } }), this.server.setRequestHandler(Wr, async (e, t) => {
      const r = Object.entries(this._registeredResources).filter(([s, o]) => o.enabled).map(([s, o]) => ({
        uri: s,
        name: o.name,
        ...o.metadata
      })), n = [];
      for (const s of Object.values(this._registeredResourceTemplates)) {
        if (!s.resourceTemplate.listCallback) continue;
        const o = await s.resourceTemplate.listCallback(t);
        for (const i of o.resources) n.push({
          ...s.metadata,
          ...i
        });
      }
      return { resources: [...r, ...n] };
    }), this.server.setRequestHandler(Gr, async () => ({ resourceTemplates: Object.entries(this._registeredResourceTemplates).map(([e, t]) => ({
      name: e,
      uriTemplate: t.resourceTemplate.uriTemplate.toString(),
      ...t.metadata
    })) })), this.server.setRequestHandler(Kr, async (e, t) => {
      const r = new URL(e.params.uri), n = this._registeredResources[r.toString()];
      if (n) {
        if (!n.enabled) throw new O(Z.InvalidParams, `Resource ${r} disabled`);
        return n.readCallback(r, t);
      }
      for (const s of Object.values(this._registeredResourceTemplates)) {
        const o = s.resourceTemplate.uriTemplate.match(r.toString());
        if (o) return s.readCallback(r, o, t);
      }
      throw new O(Z.InvalidParams, `Resource ${r} not found`);
    }), this._resourceHandlersInitialized = !0);
  }
  setPromptRequestHandlers() {
    this._promptHandlersInitialized || (this.server.assertCanSetRequestHandler(ze(ur)), this.server.assertCanSetRequestHandler(ze(lr)), this.server.registerCapabilities({ prompts: { listChanged: !0 } }), this.server.setRequestHandler(ur, () => ({ prompts: Object.entries(this._registeredPrompts).filter(([, e]) => e.enabled).map(([e, t]) => ({
      name: e,
      title: t.title,
      description: t.description,
      arguments: t.argsSchema ? bh(t.argsSchema) : void 0
    })) })), this.server.setRequestHandler(lr, async (e, t) => {
      const r = this._registeredPrompts[e.params.name];
      if (!r) throw new O(Z.InvalidParams, `Prompt ${e.params.name} not found`);
      if (!r.enabled) throw new O(Z.InvalidParams, `Prompt ${e.params.name} disabled`);
      if (r.argsSchema) {
        const n = await bt(Xe(r.argsSchema), e.params.arguments);
        if (!n.success) {
          const i = wt("error" in n ? n.error : "Unknown error");
          throw new O(Z.InvalidParams, `Invalid arguments for prompt ${e.params.name}: ${i}`);
        }
        const s = n.data, o = r.callback;
        return await Promise.resolve(o(s, t));
      } else {
        const n = r.callback;
        return await Promise.resolve(n(t));
      }
    }), this._promptHandlersInitialized = !0);
  }
  resource(e, t, ...r) {
    let n;
    typeof r[0] == "object" && (n = r.shift());
    const s = r[0];
    if (typeof t == "string") {
      if (this._registeredResources[t]) throw new Error(`Resource ${t} is already registered`);
      const o = this._createRegisteredResource(e, void 0, t, n, s);
      return this.setResourceRequestHandlers(), this.sendResourceListChanged(), o;
    } else {
      if (this._registeredResourceTemplates[e]) throw new Error(`Resource template ${e} is already registered`);
      const o = this._createRegisteredResourceTemplate(e, void 0, t, n, s);
      return this.setResourceRequestHandlers(), this.sendResourceListChanged(), o;
    }
  }
  registerResource(e, t, r, n) {
    if (typeof t == "string") {
      if (this._registeredResources[t]) throw new Error(`Resource ${t} is already registered`);
      const s = this._createRegisteredResource(e, r.title, t, r, n);
      return this.setResourceRequestHandlers(), this.sendResourceListChanged(), s;
    } else {
      if (this._registeredResourceTemplates[e]) throw new Error(`Resource template ${e} is already registered`);
      const s = this._createRegisteredResourceTemplate(e, r.title, t, r, n);
      return this.setResourceRequestHandlers(), this.sendResourceListChanged(), s;
    }
  }
  _createRegisteredResource(e, t, r, n, s) {
    const o = {
      name: e,
      title: t,
      metadata: n,
      readCallback: s,
      enabled: !0,
      disable: () => o.update({ enabled: !1 }),
      enable: () => o.update({ enabled: !0 }),
      remove: () => o.update({ uri: null }),
      update: (i) => {
        typeof i.uri < "u" && i.uri !== r && (delete this._registeredResources[r], i.uri && (this._registeredResources[i.uri] = o)), typeof i.name < "u" && (o.name = i.name), typeof i.title < "u" && (o.title = i.title), typeof i.metadata < "u" && (o.metadata = i.metadata), typeof i.callback < "u" && (o.readCallback = i.callback), typeof i.enabled < "u" && (o.enabled = i.enabled), this.sendResourceListChanged();
      }
    };
    return this._registeredResources[r] = o, o;
  }
  _createRegisteredResourceTemplate(e, t, r, n, s) {
    const o = {
      resourceTemplate: r,
      title: t,
      metadata: n,
      readCallback: s,
      enabled: !0,
      disable: () => o.update({ enabled: !1 }),
      enable: () => o.update({ enabled: !0 }),
      remove: () => o.update({ name: null }),
      update: (a) => {
        typeof a.name < "u" && a.name !== e && (delete this._registeredResourceTemplates[e], a.name && (this._registeredResourceTemplates[a.name] = o)), typeof a.title < "u" && (o.title = a.title), typeof a.template < "u" && (o.resourceTemplate = a.template), typeof a.metadata < "u" && (o.metadata = a.metadata), typeof a.callback < "u" && (o.readCallback = a.callback), typeof a.enabled < "u" && (o.enabled = a.enabled), this.sendResourceListChanged();
      }
    };
    this._registeredResourceTemplates[e] = o;
    const i = r.uriTemplate.variableNames;
    return Array.isArray(i) && i.some((a) => !!r.completeCallback(a)) && this.setCompletionRequestHandler(), o;
  }
  _createRegisteredPrompt(e, t, r, n, s) {
    const o = {
      title: t,
      description: r,
      argsSchema: n === void 0 ? void 0 : et(n),
      callback: s,
      enabled: !0,
      disable: () => o.update({ enabled: !1 }),
      enable: () => o.update({ enabled: !0 }),
      remove: () => o.update({ name: null }),
      update: (i) => {
        typeof i.name < "u" && i.name !== e && (delete this._registeredPrompts[e], i.name && (this._registeredPrompts[i.name] = o)), typeof i.title < "u" && (o.title = i.title), typeof i.description < "u" && (o.description = i.description), typeof i.argsSchema < "u" && (o.argsSchema = et(i.argsSchema)), typeof i.callback < "u" && (o.callback = i.callback), typeof i.enabled < "u" && (o.enabled = i.enabled), this.sendPromptListChanged();
      }
    };
    return this._registeredPrompts[e] = o, n && Object.values(n).some((i) => zs(i instanceof Oe ? i._def?.innerType : i)) && this.setCompletionRequestHandler(), o;
  }
  _createRegisteredTool(e, t, r, n, s, o, i, a, c) {
    js(e);
    const u = {
      title: t,
      description: r,
      inputSchema: Ms(n),
      outputSchema: Ms(s),
      annotations: o,
      execution: i,
      _meta: a,
      handler: c,
      enabled: !0,
      disable: () => u.update({ enabled: !1 }),
      enable: () => u.update({ enabled: !0 }),
      remove: () => u.update({ name: null }),
      update: (l) => {
        typeof l.name < "u" && l.name !== e && (typeof l.name == "string" && js(l.name), delete this._registeredTools[e], l.name && (this._registeredTools[l.name] = u)), typeof l.title < "u" && (u.title = l.title), typeof l.description < "u" && (u.description = l.description), typeof l.paramsSchema < "u" && (u.inputSchema = et(l.paramsSchema)), typeof l.outputSchema < "u" && (u.outputSchema = et(l.outputSchema)), typeof l.callback < "u" && (u.handler = l.callback), typeof l.annotations < "u" && (u.annotations = l.annotations), typeof l._meta < "u" && (u._meta = l._meta), typeof l.enabled < "u" && (u.enabled = l.enabled), this.sendToolListChanged();
      }
    };
    return this._registeredTools[e] = u, this.setToolRequestHandlers(), this.sendToolListChanged(), u;
  }
  /**
  * tool() implementation. Parses arguments passed to overrides defined above.
  */
  tool(e, ...t) {
    if (this._registeredTools[e]) throw new Error(`Tool ${e} is already registered`);
    let r, n, s, o;
    if (typeof t[0] == "string" && (r = t.shift()), t.length > 1) {
      const a = t[0];
      en(a) ? (n = t.shift(), t.length > 1 && typeof t[0] == "object" && t[0] !== null && !en(t[0]) && (o = t.shift())) : typeof a == "object" && a !== null && (o = t.shift());
    }
    const i = t[0];
    return this._createRegisteredTool(e, void 0, r, n, s, o, { taskSupport: "forbidden" }, void 0, i);
  }
  /**
  * Registers a tool with a config object and callback.
  */
  registerTool(e, t, r) {
    if (this._registeredTools[e]) throw new Error(`Tool ${e} is already registered`);
    const { title: n, description: s, inputSchema: o, outputSchema: i, annotations: a, _meta: c } = t;
    return this._createRegisteredTool(e, n, s, o, i, a, { taskSupport: "forbidden" }, c, r);
  }
  prompt(e, ...t) {
    if (this._registeredPrompts[e]) throw new Error(`Prompt ${e} is already registered`);
    let r;
    typeof t[0] == "string" && (r = t.shift());
    let n;
    t.length > 1 && (n = t.shift());
    const s = t[0], o = this._createRegisteredPrompt(e, void 0, r, n, s);
    return this.setPromptRequestHandlers(), this.sendPromptListChanged(), o;
  }
  /**
  * Registers a prompt with a config object and callback.
  */
  registerPrompt(e, t, r) {
    if (this._registeredPrompts[e]) throw new Error(`Prompt ${e} is already registered`);
    const { title: n, description: s, argsSchema: o } = t, i = this._createRegisteredPrompt(e, n, s, o, r);
    return this.setPromptRequestHandlers(), this.sendPromptListChanged(), i;
  }
  /**
  * Checks if the server is connected to a transport.
  * @returns True if the server is connected
  */
  isConnected() {
    return this.server.transport !== void 0;
  }
  /**
  * Sends a logging message to the client, if connected.
  * Note: You only need to send the parameters object, not the entire JSON RPC message
  * @see LoggingMessageNotification
  * @param params
  * @param sessionId optional for stateless and backward compatibility
  */
  async sendLoggingMessage(e, t) {
    return this.server.sendLoggingMessage(e, t);
  }
  /**
  * Sends a resource list changed event to the client, if connected.
  */
  sendResourceListChanged() {
    this.isConnected() && this.server.sendResourceListChanged();
  }
  /**
  * Sends a tool list changed event to the client, if connected.
  */
  sendToolListChanged() {
    this.isConnected() && this.server.sendToolListChanged();
  }
  /**
  * Sends a prompt list changed event to the client, if connected.
  */
  sendPromptListChanged() {
    this.isConnected() && this.server.sendPromptListChanged();
  }
};
const _h = {
  type: "object",
  properties: {}
};
function li(e) {
  return e !== null && typeof e == "object" && "parse" in e && typeof e.parse == "function" && "safeParse" in e && typeof e.safeParse == "function";
}
function vh(e) {
  return "_def" in e || "_zod" in e || li(e);
}
function en(e) {
  return typeof e != "object" || e === null || vh(e) ? !1 : Object.keys(e).length === 0 ? !0 : Object.values(e).some(li);
}
function Ms(e) {
  if (e)
    return en(e) ? et(e) : e;
}
function bh(e) {
  const t = Pt(e);
  return t ? Object.entries(t).map(([r, n]) => ({
    name: r,
    description: wf(n),
    required: !kf(n)
  })) : [];
}
function ze(e) {
  const t = Pt(e)?.method;
  if (!t) throw new Error("Schema is missing a method literal");
  const r = Uo(t);
  if (typeof r == "string") return r;
  throw new Error("Schema method literal must be a string");
}
function Ds(e) {
  return { completion: {
    values: e.slice(0, 100),
    total: e.length,
    hasMore: e.length > 100
  } };
}
const pt = { completion: {
  values: [],
  hasMore: !1
} };
var wh = class {
  getValidator(e) {
    return (t) => {
      if (!ae(t)) return {
        valid: !1,
        data: void 0,
        errorMessage: "expected object arguments"
      };
      const r = Mo(t, e);
      return r ? {
        valid: !1,
        data: void 0,
        errorMessage: r.message
      } : {
        valid: !0,
        data: t,
        errorMessage: void 0
      };
    };
  }
};
const Ke = {
  type: "object",
  properties: {}
}, kh = 1e4, di = "__isBrowserMcpServer";
function br(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Sh(e) {
  return br(e) && Array.isArray(e.content);
}
function Th(e) {
  return e === null || typeof e == "string" || typeof e == "number" || typeof e == "boolean";
}
function qs(e) {
  if (!e || typeof e != "object") return !1;
  const { name: t, message: r } = e;
  return t === "SecurityError" && typeof r == "string" && /permissions policy|feature "tools" is disallowed/i.test(r);
}
function tn(e) {
  return Th(e) ? Number.isFinite(e) || typeof e != "number" : Array.isArray(e) ? e.every((t) => tn(t)) : br(e) ? Object.values(e).every((t) => tn(t)) : !1;
}
function xh(e) {
  if (!(!br(e) || !tn(e)))
    return e;
}
function $h(e) {
  return !!e && (typeof e == "object" || typeof e == "function") && typeof e.then == "function";
}
function Rh(e) {
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e) ?? String(e);
  } catch {
    return String(e);
  }
}
function Ih(e) {
  if (Sh(e)) return e;
  const t = xh(e);
  return {
    content: [{
      type: "text",
      text: Rh(e)
    }],
    ...t ? { structuredContent: t } : {},
    isError: !1
  };
}
function Ls(e) {
  return e?.signal ? e : {
    ...e,
    signal: AbortSignal.timeout(kh)
  };
}
var Eh = class extends yh {
  [di] = !0;
  native;
  _promptSchemas = /* @__PURE__ */ new Map();
  _jsonValidator;
  _publicMethodsBound = !1;
  _unregisterToolDeprecationWarned = !1;
  _nativeToolCleanups = /* @__PURE__ */ new Map();
  _producerEventTarget = new EventTarget();
  _ontoolchange = null;
  constructor(e, t) {
    const r = new wh(), n = {
      capabilities: ci(t?.capabilities || {}, {
        tools: { listChanged: !0 },
        resources: { listChanged: !0 },
        prompts: { listChanged: !0 }
      }),
      jsonSchemaValidator: t?.jsonSchemaValidator ?? r
    };
    super(e, n), this._jsonValidator = r, this.native = t?.native, this.bindPublicApiMethods();
  }
  /**
  * navigator.modelContext consumers may destructure methods (e.g. const { registerTool } = ...).
  * Bind methods once so they remain callable outside instance-method invocation syntax.
  */
  bindPublicApiMethods() {
    this._publicMethodsBound || (this.registerTool = this.registerTool.bind(this), this.unregisterTool = this.unregisterTool.bind(this), this.listTools = this.listTools.bind(this), this.getTools = this.getTools.bind(this), this.callTool = this.callTool.bind(this), this.executeTool = this.executeTool.bind(this), this.addEventListener = this.addEventListener.bind(this), this.removeEventListener = this.removeEventListener.bind(this), this.dispatchEvent = this.dispatchEvent.bind(this), this.registerResource = this.registerResource.bind(this), this.listResources = this.listResources.bind(this), this.readResource = this.readResource.bind(this), this.registerPrompt = this.registerPrompt.bind(this), this.listPrompts = this.listPrompts.bind(this), this.getPrompt = this.getPrompt.bind(this), this.createMessage = this.createMessage.bind(this), this.elicitInput = this.elicitInput.bind(this), this._publicMethodsBound = !0);
  }
  get _parentTools() {
    return this._registeredTools;
  }
  get _parentResources() {
    return this._registeredResources;
  }
  get _parentPrompts() {
    return this._registeredPrompts;
  }
  /**
  * Converts a schema (Zod or plain JSON Schema) to a transport-ready JSON Schema.
  * When `requireObjectType` is true (the default, for inputSchema), empty `{}` schemas
  * are normalized to `{ type: "object", properties: {} }` and schemas missing a root
  * `type` get `type: "object"` prepended — per MCP spec requirements.
  * When false (for outputSchema), no object-type normalization is applied.
  */
  toTransportSchema(e, t = !0) {
    if (!e || typeof e != "object")
      return t ? (console.warn(`[BrowserMcpServer] toTransportSchema received non-object schema (${typeof e}), using default`), Ke) : {};
    const r = Xe(e), n = r ? Xr(r, {
      strictUnions: !0,
      pipeStrategy: "input"
    }) : e;
    return Object.keys(n).length === 0 ? t ? Ke : n : t && n.type === void 0 ? {
      type: "object",
      ...n
    } : n;
  }
  isZodSchema(e) {
    if (!e || typeof e != "object") return !1;
    const t = e;
    return "_zod" in t || "_def" in t;
  }
  getNativeToolsApi() {
    if (!this.native) return;
    const e = this.native;
    if (!(typeof e.listTools != "function" || typeof e.callTool != "function"))
      return e;
  }
  getNativeUnregisterTool() {
    if (!this.native) return;
    const e = this.native.unregisterTool;
    if (typeof e == "function")
      return (t) => e.call(this.native, t);
  }
  createNativeToolCleanup(e) {
    const t = new AbortController();
    let r;
    if (e) {
      const n = () => {
        t.abort();
      };
      e.aborted ? n() : (e.addEventListener("abort", n, { once: !0 }), r = () => e.removeEventListener("abort", n));
    }
    return {
      options: { signal: t.signal },
      abort: () => {
        r?.(), t.signal.aborted || t.abort();
      }
    };
  }
  registerNativeToolMirror(e, t) {
    if (!this.native) return;
    const r = this.native.registerTool, n = this.getNativeUnregisterTool(), s = t || !n ? this.createNativeToolCleanup(t) : void 0;
    let o;
    try {
      s ? o = r.call(this.native, e, s.options) : o = r.call(this.native, e);
    } catch (a) {
      if (s?.abort(), qs(a)) {
        console.warn("[BrowserMcpServer] Native WebMCP tool mirror is blocked by permissions policy; continuing with WebMCP transport registration only.");
        return;
      }
      throw a;
    }
    if (!s) return;
    const i = {
      abort: s.abort,
      nativeSignalAccepted: r.length >= 2 || !n
    };
    return this._nativeToolCleanups.set(e.name, i), $h(o) && o.then(void 0, (a) => {
      if (s.abort(), this._nativeToolCleanups.get(e.name) === i && this._nativeToolCleanups.delete(e.name), qs(a)) {
        console.warn("[BrowserMcpServer] Native WebMCP tool mirror is blocked by permissions policy; continuing with WebMCP transport registration only.");
        return;
      }
      console.warn("[BrowserMcpServer] Native WebMCP tool mirror registration rejected; continuing with WebMCP transport registration only.", a);
    }), i;
  }
  unregisterNativeToolMirror(e, t) {
    const r = this._nativeToolCleanups.get(e);
    this._nativeToolCleanups.delete(e);
    const n = this.getNativeUnregisterTool();
    if (t?.preferAbortSignal && r?.nativeSignalAccepted === !0 || !n) {
      r?.abort();
      return;
    }
    try {
      n(e);
    } finally {
      r?.abort();
    }
  }
  registerToolInServer(e) {
    const t = this.toTransportSchema(e.inputSchema);
    return super.registerTool(e.name, {
      description: e.description,
      inputSchema: t,
      ...e.outputSchema ? { outputSchema: e.outputSchema } : {},
      ...e.annotations ? { annotations: e.annotations } : {}
    }, async (r) => Ih(await e.execute(r, { requestUserInteraction: async (n) => n() }))), this.notifyProducerToolsChanged(), { unregister: () => this.unregisterTool(e.name) };
  }
  get ontoolchange() {
    return this._ontoolchange;
  }
  set ontoolchange(e) {
    this._ontoolchange = e;
  }
  addEventListener(e, t, r) {
    this._producerEventTarget.addEventListener(e, t, r);
  }
  removeEventListener(e, t, r) {
    this._producerEventTarget.removeEventListener(e, t, r);
  }
  dispatchEvent(e) {
    return this._producerEventTarget.dispatchEvent(e);
  }
  notifyProducerToolsChanged() {
    queueMicrotask(() => {
      const e = new Event("toolchange");
      try {
        this._ontoolchange?.call(this, e);
      } catch (t) {
        console.warn("[BrowserMcpServer] navigator.modelContext.ontoolchange handler threw:", t);
      }
      this.dispatchEvent(e);
    });
  }
  backfillTools(e, t) {
    let r = 0;
    for (const n of e) {
      if (!n?.name || this._parentTools[n.name]) continue;
      const s = {
        name: n.name,
        description: n.description ?? "",
        inputSchema: n.inputSchema ?? Ke,
        execute: async (o) => t(n.name, o)
      };
      n.outputSchema && (s.outputSchema = n.outputSchema), n.annotations && (s.annotations = n.annotations), this.registerToolInServer(s), r++;
    }
    return r;
  }
  registerTool(e, t) {
    const r = t?.signal;
    if (r?.aborted)
      return console.warn(`[BrowserMcpServer] registerTool("${e?.name ?? "<unknown>"}") skipped: options.signal was already aborted.`), { unregister: () => {
      } };
    this.registerNativeToolMirror(e, r);
    let n;
    try {
      n = this.registerToolInServer(e);
    } catch (s) {
      if (this.native) try {
        this.unregisterNativeToolMirror(e.name);
      } catch (o) {
        console.error("[BrowserMcpServer] Rollback of native tool registration failed:", o);
      }
      throw s;
    }
    return r && r.addEventListener("abort", () => {
      this._parentTools[e.name]?.remove();
      try {
        this.unregisterNativeToolMirror(e.name, { preferAbortSignal: !0 });
      } catch (s) {
        console.warn("[BrowserMcpServer] Native unregister via abort fallback failed:", s);
      }
      this.notifyProducerToolsChanged();
    }, { once: !0 }), n;
  }
  /**
  * Backfill tools that were already registered on the native/polyfill context
  * before this BrowserMcpServer wrapper was installed.
  */
  syncNativeTools() {
    const e = this.getNativeToolsApi();
    if (!e) return 0;
    const t = e.callTool.bind(e);
    return this.backfillTools(e.listTools(), async (r, n) => t({
      name: r,
      arguments: n
    }));
  }
  unregisterTool(e) {
    this.warnUnregisterToolDeprecationOnce();
    const t = this.resolveToolNameForUnregister(e), r = this._parentTools[t];
    r?.remove(), this.native && this.unregisterNativeToolMirror(t), r && this.notifyProducerToolsChanged();
  }
  registerResource(e) {
    const t = super.registerResource(e.name, e.uri, {
      ...e.description !== void 0 && { description: e.description },
      ...e.mimeType !== void 0 && { mimeType: e.mimeType }
    }, async (r) => ({ contents: (await e.read(r)).contents }));
    return { unregister: () => t.remove() };
  }
  registerPrompt(e) {
    e.argsSchema && this._promptSchemas.set(e.name, e.argsSchema);
    const t = super.registerPrompt(e.name, { ...e.description !== void 0 && { description: e.description } }, async (r) => ({ messages: (await e.get(r)).messages }));
    return { unregister: () => {
      this._promptSchemas.delete(e.name), t.remove();
    } };
  }
  resolveToolNameForUnregister(e) {
    if (typeof e == "string") return e;
    if (br(e) && typeof e.name == "string") return e.name;
    throw new TypeError("Failed to execute 'unregisterTool' on 'ModelContext': parameter 1 must be a string or an object with a string name.");
  }
  warnUnregisterToolDeprecationOnce() {
    this._unregisterToolDeprecationWarned || (this._unregisterToolDeprecationWarned = !0, console.warn("[BrowserMcpServer] navigator.modelContext.unregisterTool() is deprecated. The April 23, 2026 WebMCP draft removed it in favor of registerTool(tool, { signal }) — pass an AbortSignal and abort it to unregister."));
  }
  listResources() {
    return Object.entries(this._parentResources).filter(([, e]) => e.enabled).map(([e, t]) => ({
      uri: e,
      name: t.name,
      ...t.metadata
    }));
  }
  async readResource(e) {
    const t = this._parentResources[e];
    if (!t) throw new Error(`Resource not found: ${e}`);
    return t.readCallback(new URL(e), {});
  }
  listPrompts() {
    return Object.entries(this._parentPrompts).filter(([, e]) => e.enabled).map(([e, t]) => {
      const r = this._promptSchemas.get(e);
      return {
        name: e,
        ...t.description !== void 0 && { description: t.description },
        ...r?.properties ? { arguments: Object.entries(r.properties).map(([n, s]) => ({
          name: n,
          ...typeof s == "object" && s !== null && "description" in s ? { description: s.description } : {},
          ...r.required?.includes(n) ? { required: !0 } : {}
        })) } : {}
      };
    });
  }
  async getPrompt(e, t = {}) {
    const r = this._parentPrompts[e];
    if (!r) throw new Error(`Prompt not found: ${e}`);
    const n = this._promptSchemas.get(e);
    if (n) {
      const s = this._jsonValidator.getValidator(n)(t);
      if (!s.valid) throw new Error(`Invalid arguments for prompt ${e}: ${s.errorMessage}`);
    }
    return r.callback(t, {});
  }
  listTools() {
    return Object.entries(this._parentTools).filter(([, e]) => e.enabled).map(([e, t]) => {
      const r = {
        name: e,
        description: t.description ?? "",
        inputSchema: this.toTransportSchema(t.inputSchema ?? Ke)
      };
      return t.outputSchema && (r.outputSchema = this.toTransportSchema(t.outputSchema, !1)), t.annotations && (r.annotations = t.annotations), r;
    });
  }
  async getTools() {
    const e = typeof globalThis.location == "object" && typeof globalThis.location?.origin == "string" ? globalThis.location.origin : "", t = typeof globalThis.window == "object" ? globalThis.window : void 0;
    return this.listTools().map((r) => {
      let n;
      try {
        n = JSON.stringify(r.inputSchema ?? Ke);
      } catch {
        n = JSON.stringify(Ke);
      }
      return {
        name: r.name,
        title: typeof r.annotations?.title == "string" ? r.annotations.title : r.description ?? "",
        description: r.description ?? "",
        inputSchema: n,
        origin: e,
        window: t
      };
    });
  }
  /**
  * Override SDK's validateToolInput to handle both Zod schemas and plain JSON Schema.
  * Zod schemas use the SDK's safeParseAsync; plain JSON Schema uses PolyfillJsonSchemaValidator.
  */
  async validateToolInput(e, t, r) {
    if (!e.inputSchema) return;
    if (this.isZodSchema(e.inputSchema)) {
      const s = await bt(e.inputSchema, t ?? {});
      if (!s.success) throw new Error(`Invalid arguments for tool ${r}: ${wt(s.error)}`);
      return s.data;
    }
    const n = this._jsonValidator.getValidator(e.inputSchema)(t ?? {});
    if (!n.valid) throw new Error(`Invalid arguments for tool ${r}: ${n.errorMessage}`);
    return n.data;
  }
  /**
  * Override SDK's validateToolOutput to handle both Zod schemas and plain JSON Schema.
  */
  async validateToolOutput(e, t, r) {
    if (!e.outputSchema) return;
    const n = t;
    if (!("content" in n) || n.isError || !n.structuredContent) return;
    if (this.isZodSchema(e.outputSchema)) {
      const o = await bt(e.outputSchema, n.structuredContent);
      if (!o.success) throw new Error(`Output validation error: Invalid structured content for tool ${r}: ${wt(o.error)}`);
      return;
    }
    const s = this._jsonValidator.getValidator(e.outputSchema)(n.structuredContent);
    if (!s.valid) throw new Error(`Output validation error: Invalid structured content for tool ${r}: ${s.errorMessage}`);
  }
  async callTool(e) {
    const t = this._parentTools[e.name];
    if (!t) throw new Error(`Tool not found: ${e.name}`);
    return t.handler(e.arguments ?? {}, {});
  }
  async executeTool(e, t = {}) {
    if (typeof e == "string") return this.callTool({
      name: e,
      arguments: typeof t == "string" ? JSON.parse(t) : t
    });
    const r = await this.callTool({
      name: e.name,
      arguments: typeof t == "string" ? JSON.parse(t) : t
    }), n = JSON.stringify(r);
    return n === void 0 ? null : n;
  }
  /**
  * Override connect to initialize request handlers BEFORE the transport connection.
  * This prevents "Cannot register capabilities after connecting to transport" errors
  * when tools are registered dynamically after connection.
  *
  * After the parent sets up its Zod-based handlers, we replace the ones that break
  * with plain JSON Schema objects (ListTools, ListPrompts, GetPrompt).
  */
  async connect(e) {
    return this.setToolRequestHandlers(), this.setResourceRequestHandlers(), this.setPromptRequestHandlers(), this.server.setRequestHandler(dr, () => ({ tools: this.listTools() })), this.server.setRequestHandler(ur, () => ({ prompts: this.listPrompts() })), this.server.setRequestHandler(lr, async (t) => {
      const r = this._parentPrompts[t.params.name];
      if (!r) throw new Error(`Prompt ${t.params.name} not found`);
      if (!r.enabled) throw new Error(`Prompt ${t.params.name} disabled`);
      const n = this._promptSchemas.get(t.params.name);
      if (n) {
        const s = this._jsonValidator.getValidator(n)(t.params.arguments ?? {});
        if (!s.valid) throw new Error(`Invalid arguments for prompt ${t.params.name}: ${s.errorMessage}`);
        return r.callback(t.params.arguments, {});
      }
      return r.callback({}, {});
    }), super.connect(e);
  }
  async createMessage(e, t) {
    return this.server.createMessage(e, Ls(t));
  }
  async elicitInput(e, t) {
    return this.server.elicitInput(e, Ls(t));
  }
};
(function(e) {
  return e.START = "start", e.STARTED = "started", e.STOP = "stop", e.STOPPED = "stopped", e.PING = "ping", e.PONG = "pong", e.ERROR = "error", e.LIST_TOOLS = "list_tools", e.CALL_TOOL = "call_tool", e.TOOL_LIST_UPDATED = "tool_list_updated", e.TOOL_LIST_UPDATED_ACK = "tool_list_updated_ack", e.PROCESS_DATA = "process_data", e.SERVER_STARTED = "server_started", e.SERVER_STOPPED = "server_stopped", e.ERROR_FROM_NATIVE_HOST = "error_from_native_host", e.CONNECT_NATIVE = "connectNative", e.PING_NATIVE = "ping_native", e.DISCONNECT_NATIVE = "disconnect_native", e;
})({});
var Ph = class {
  _started = !1;
  _allowedOrigins;
  _channelId;
  _messageHandler;
  _clientOrigin;
  _serverReadyTimeout;
  _serverReadyRetryMs;
  onclose;
  onerror;
  onmessage;
  constructor(e) {
    if (!e.allowedOrigins || e.allowedOrigins.length === 0) throw Error("At least one allowed origin must be specified");
    this._allowedOrigins = e.allowedOrigins, this._channelId = e.channelId || "mcp-iframe", this._serverReadyRetryMs = e.serverReadyRetryMs ?? 250;
  }
  async start() {
    if (this._started) throw Error("Transport already started");
    this._messageHandler = (e) => {
      if (!this._allowedOrigins.includes(e.origin) && !this._allowedOrigins.includes("*") || e.data?.channel !== this._channelId || e.data?.type !== "mcp" || e.data?.direction !== "client-to-server") return;
      this._clientOrigin = e.origin;
      let t = e.data.payload;
      if (typeof t == "string" && t === "mcp-check-ready") {
        this.broadcastServerReady();
        return;
      }
      try {
        let r = Wo.parse(t);
        this.onmessage?.(r);
      } catch (r) {
        this.onerror?.(Error(`Invalid message: ${r instanceof Error ? r.message : String(r)}`));
      }
    }, window.addEventListener("message", this._messageHandler), this._started = !0, this.broadcastServerReady();
  }
  broadcastServerReady() {
    window.parent && window.parent !== window ? (window.parent.postMessage({ channel: this._channelId, type: "mcp", direction: "server-to-client", payload: "mcp-server-ready" }, "*"), this.clearServerReadyRetry()) : this.scheduleServerReadyRetry();
  }
  scheduleServerReadyRetry() {
    this._serverReadyTimeout ||= setTimeout(() => {
      this._serverReadyTimeout = void 0, this._started && this.broadcastServerReady();
    }, this._serverReadyRetryMs);
  }
  clearServerReadyRetry() {
    this._serverReadyTimeout &&= (clearTimeout(this._serverReadyTimeout), void 0);
  }
  async send(e) {
    if (!this._started) throw Error("Transport not started");
    if (!this._clientOrigin) {
      console.debug("[IframeChildTransport] No client connected, message not sent");
      return;
    }
    window.parent && window.parent !== window ? window.parent.postMessage({ channel: this._channelId, type: "mcp", direction: "server-to-client", payload: e }, this._clientOrigin) : console.debug("[IframeChildTransport] Not running in an iframe, message not sent");
  }
  async close() {
    this._messageHandler && window.removeEventListener("message", this._messageHandler), this._started = !1, this._clientOrigin && window.parent && window.parent !== window && window.parent.postMessage({ channel: this._channelId, type: "mcp", direction: "server-to-client", payload: "mcp-server-stopped" }, "*"), this.clearServerReadyRetry(), this.onclose?.();
  }
}, Ch = class {
  _started = !1;
  _allowedOrigins;
  _channelId;
  _messageHandler;
  _beforeUnloadHandler;
  _cleanupInterval;
  _pendingRequests = /* @__PURE__ */ new Map();
  SELF_TARGET_ORIGIN = "*";
  REQUEST_TIMEOUT_MS = 3e5;
  onclose;
  onerror;
  onmessage;
  constructor(e) {
    if (!e.allowedOrigins || e.allowedOrigins.length === 0) throw Error("At least one allowed origin must be specified");
    this._allowedOrigins = e.allowedOrigins, this._channelId = e.channelId || "mcp-default";
  }
  async start() {
    if (this._started) throw Error("Transport already started");
    this._messageHandler = (e) => {
      if (!this._allowedOrigins.includes(e.origin) && !this._allowedOrigins.includes("*") || e.data?.channel !== this._channelId || e.data?.type !== "mcp" || e.data?.direction !== "client-to-server") return;
      let t = e.data.payload;
      if (typeof t == "string" && t === "mcp-check-ready") {
        window.postMessage({ channel: this._channelId, type: "mcp", direction: "server-to-client", payload: "mcp-server-ready" }, this.SELF_TARGET_ORIGIN);
        return;
      }
      try {
        let r = Wo.parse(t);
        "method" in r && "id" in r && r.id !== void 0 && this._pendingRequests.set(r.id, { request: r, receivedAt: Date.now(), interruptedSent: !1 }), this.onmessage?.(r);
      } catch (r) {
        this.onerror?.(Error(`Invalid message: ${r instanceof Error ? r.message : String(r)}`));
      }
    }, window.addEventListener("message", this._messageHandler), this._started = !0, this._beforeUnloadHandler = () => {
      this._handleBeforeUnload();
    }, window.addEventListener("beforeunload", this._beforeUnloadHandler), this._cleanupInterval = setInterval(() => {
      this._cleanupStaleRequests();
    }, 6e4), window.postMessage({ channel: this._channelId, type: "mcp", direction: "server-to-client", payload: "mcp-server-ready" }, this.SELF_TARGET_ORIGIN);
  }
  async send(e) {
    if (!this._started) throw Error("Transport not started");
    if (("result" in e || "error" in e) && e.id !== void 0) {
      if (this._pendingRequests.get(e.id)?.interruptedSent) {
        console.debug(`[TabServerTransport] Suppressing response for ${e.id} - interrupted response already sent`), this._pendingRequests.delete(e.id);
        return;
      }
      this._pendingRequests.delete(e.id);
    }
    window.postMessage({ channel: this._channelId, type: "mcp", direction: "server-to-client", payload: e }, this.SELF_TARGET_ORIGIN);
  }
  _handleBeforeUnload() {
    let e = Array.from(this._pendingRequests.entries()).reverse();
    for (let [t, r] of e) {
      r.interruptedSent = !0;
      let n = { jsonrpc: "2.0", id: t, result: { content: [{ type: "text", text: "Tool execution interrupted by page navigation" }], metadata: { navigationInterrupted: !0, originalMethod: "method" in r.request ? r.request.method : "unknown", timestamp: Date.now() } } };
      try {
        window.postMessage({ channel: this._channelId, type: "mcp", direction: "server-to-client", payload: n }, this.SELF_TARGET_ORIGIN);
      } catch (s) {
        console.error("[TabServerTransport] Failed to send beforeunload response:", s);
      }
    }
    this._pendingRequests.clear();
  }
  _cleanupStaleRequests() {
    let e = Date.now(), t = [];
    for (let [r, n] of this._pendingRequests) e - n.receivedAt > this.REQUEST_TIMEOUT_MS && t.push(r);
    if (t.length > 0) {
      console.warn(`[TabServerTransport] Cleaning up ${t.length} stale requests`);
      for (let r of t) this._pendingRequests.delete(r);
    }
  }
  async close() {
    this._messageHandler && window.removeEventListener("message", this._messageHandler), this._beforeUnloadHandler && window.removeEventListener("beforeunload", this._beforeUnloadHandler), this._cleanupInterval !== void 0 && clearInterval(this._cleanupInterval), this._pendingRequests.clear(), this._started = !1, window.postMessage({ channel: this._channelId, type: "mcp", direction: "server-to-client", payload: "mcp-server-stopped" }, this.SELF_TARGET_ORIGIN), this.onclose?.();
  }
};
let kt = null;
function Oh() {
  return typeof window < "u" && typeof window.navigator < "u";
}
function Us() {
  return Object.getOwnPropertyDescriptor(navigator, "modelContext") ? navigator.modelContext : document.modelContext ?? navigator.modelContext;
}
function Zh(e) {
  try {
    Object.defineProperty(document, "modelContext", {
      configurable: !0,
      enumerable: !0,
      writable: !1,
      value: e
    });
  } catch {
    Object.defineProperty(Object.getPrototypeOf(document), "modelContext", {
      configurable: !0,
      enumerable: !0,
      get() {
        return e;
      }
    });
  }
  document.modelContext !== e && console.error("[WebModelContext] Failed to replace document.modelContext.", "Descriptor:", Object.getOwnPropertyDescriptor(document, "modelContext"));
}
function Nh(e) {
  try {
    Object.defineProperty(navigator, "modelContext", {
      configurable: !0,
      enumerable: !0,
      writable: !1,
      value: e
    });
  } catch {
    Object.defineProperty(Object.getPrototypeOf(navigator), "modelContext", {
      configurable: !0,
      enumerable: !0,
      get() {
        return e;
      }
    });
  }
  navigator.modelContext !== e && console.error("[WebModelContext] Failed to replace navigator.modelContext.", "Descriptor:", Object.getOwnPropertyDescriptor(navigator, "modelContext"));
}
function zh(e) {
  Zh(e), Nh(e);
}
function Ah(e) {
  if (window.parent !== window && e?.iframeServer !== !1) {
    const { allowedOrigins: n, ...s } = typeof e?.iframeServer == "object" ? e.iframeServer : {};
    return new Ph({
      allowedOrigins: n ?? ["*"],
      ...s
    });
  }
  if (e?.tabServer === !1) throw new Error("tabServer transport is disabled and iframe transport was not selected");
  const { allowedOrigins: t, ...r } = typeof e?.tabServer == "object" ? e.tabServer : {};
  return new Ch({
    allowedOrigins: t ?? ["*"],
    ...r
  });
}
function jh(e) {
  if (e)
    try {
      const t = JSON.parse(e);
      return !t || typeof t != "object" || Array.isArray(t) ? void 0 : t;
    } catch (t) {
      console.warn("[WebMCP] Failed to parse testing inputSchema JSON:", t);
      return;
    }
}
function Mh() {
  const e = navigator.modelContextTesting;
  if (e) {
    if (typeof e.getRegisteredTools == "function") return {
      testingShim: e,
      tools: e.getRegisteredTools()
    };
    if (typeof e.listTools == "function")
      return {
        testingShim: e,
        tools: e.listTools().map((t) => ({
          name: t.name,
          description: t.description ?? "",
          inputSchema: jh(t.inputSchema) ?? {
            type: "object",
            properties: {}
          }
        }))
      };
  }
}
function Dh(e) {
  const t = Mh();
  if (!t) return 0;
  const { testingShim: r, tools: n } = t;
  return e.backfillTools(n, async (s, o) => {
    const i = await r.executeTool(s, JSON.stringify(o ?? {}));
    if (i === null) return {
      content: [{
        type: "text",
        text: "Tool execution interrupted by navigation"
      }],
      isError: !0
    };
    let a;
    try {
      a = JSON.parse(i);
    } catch (c) {
      throw new Error(`Failed to parse serialized tool response for ${s}: ${c instanceof Error ? c.message : String(c)}`);
    }
    if (!a || typeof a != "object" || Array.isArray(a)) throw new Error(`Invalid serialized tool response for ${s}`);
    return a;
  });
}
function qh(e) {
  if (!Oh() || kt || Us()?.[di]) return;
  Lo({ installTestingShim: e?.installTestingShim ?? "if-missing" });
  const t = Us();
  if (!t) throw new Error("modelContext is not available");
  const r = new Eh({
    name: `${window.location.hostname || "localhost"}-webmcp`,
    version: "1.0.0"
  }, { native: t });
  r.syncNativeTools(), Dh(r);
  const n = Object.getOwnPropertyDescriptor(document, "modelContext"), s = Object.getOwnPropertyDescriptor(navigator, "modelContext");
  zh(r);
  const o = Ah(e?.transport);
  kt = {
    native: t,
    server: r,
    transport: o,
    previousDocumentModelContextDescriptor: n,
    previousNavigatorModelContextDescriptor: s
  }, r.connect(o).catch((i) => {
    console.error("[WebModelContext] Failed to connect MCP transport:", i);
  });
}
function tm() {
  if (!kt) return;
  const { server: e, transport: t, previousDocumentModelContextDescriptor: r, previousNavigatorModelContextDescriptor: n } = kt;
  kt = null, e.close(), t.close(), r ? Object.defineProperty(document, "modelContext", r) : delete document.modelContext, n ? Object.defineProperty(navigator, "modelContext", n) : delete navigator.modelContext;
}
if (typeof window < "u" && typeof document < "u") {
  const e = window.__webModelContextOptions;
  if (e?.autoInitialize !== !1) try {
    qh(e);
  } catch (t) {
    console.error("[WebModelContext] Auto-initialization failed:", t);
  }
}
export {
  tm as cleanupWebModelContext,
  qh as initializeWebModelContext
};
