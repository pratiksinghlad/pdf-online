var ol = Object.create, Pa = Object.defineProperty, ll = Object.getOwnPropertyDescriptor, fl = Object.getOwnPropertyNames, sl = Object.getPrototypeOf, za = Object.prototype.hasOwnProperty, Oe = (r, e) => () => (e || (r((e = { exports: {} }).exports, e, e.exports), r = null), e.exports), ul = (r, e, t, n) => {
	if (e && typeof e == "object" || typeof e == "function") for (let i of fl(e)) !za.call(r, i) && i !== t && (n = ll(e, i), Pa(r, i, {
		get: n && n.get && !n.configurable ? n.get : () => e[i],
		enumerable: !n || n.enumerable
	}));
	return r;
}, Ai = (r, e, t) => (t = r != null ? ol(sl(r)) : {}, ul(e || !r || !r.__esModule || !za.call(r, "default") ? Pa(t, "default", {
	value: r,
	enumerable: !0
}) : t, r));
var pi = function(r, e) {
	return pi = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(t, n) {
		t.__proto__ = n;
	} || function(t, n) {
		for (var i in n) n.hasOwnProperty(i) && (t[i] = n[i]);
	}, pi(r, e);
};
function le(r, e) {
	pi(r, e);
	function t() {
		this.constructor = r;
	}
	r.prototype = e === null ? Object.create(e) : (t.prototype = e.prototype, new t());
}
var ze = function() {
	return ze = Object.assign || function(e) {
		for (var t, n = 1, i = arguments.length; n < i; n++) {
			t = arguments[n];
			for (var o in t) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
		}
		return e;
	}, ze.apply(this, arguments);
};
function hl(r, e) {
	var t = {};
	for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && e.indexOf(n) < 0 && (t[n] = r[n]);
	if (r != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, n = Object.getOwnPropertySymbols(r); i < n.length; i++) e.indexOf(n[i]) < 0 && Object.prototype.propertyIsEnumerable.call(r, n[i]) && (t[n[i]] = r[n[i]]);
	return t;
}
function Ue(r, e, t, n) {
	function i(o) {
		return o instanceof t ? o : new t(function(l) {
			l(o);
		});
	}
	return new (t || (t = Promise))(function(o, l) {
		function h(v) {
			try {
				u(n.next(v));
			} catch (g) {
				l(g);
			}
		}
		function c(v) {
			try {
				u(n.throw(v));
			} catch (g) {
				l(g);
			}
		}
		function u(v) {
			v.done ? o(v.value) : i(v.value).then(h, c);
		}
		u((n = n.apply(r, e || [])).next());
	});
}
function je(r, e) {
	var t = {
		label: 0,
		sent: function() {
			if (o[0] & 1) throw o[1];
			return o[1];
		},
		trys: [],
		ops: []
	}, n, i, o, l = {
		next: h(0),
		throw: h(1),
		return: h(2)
	};
	return typeof Symbol == "function" && (l[Symbol.iterator] = function() {
		return this;
	}), l;
	function h(u) {
		return function(v) {
			return c([u, v]);
		};
	}
	function c(u) {
		if (n) throw new TypeError("Generator is already executing.");
		for (; t;) try {
			if (n = 1, i && (o = u[0] & 2 ? i.return : u[0] ? i.throw || ((o = i.return) && o.call(i), 0) : i.next) && !(o = o.call(i, u[1])).done) return o;
			switch (i = 0, o && (u = [u[0] & 2, o.value]), u[0]) {
				case 0:
				case 1:
					o = u;
					break;
				case 4: return t.label++, {
					value: u[1],
					done: !1
				};
				case 5:
					t.label++, i = u[1], u = [0];
					continue;
				case 7:
					u = t.ops.pop(), t.trys.pop();
					continue;
				default:
					if (o = t.trys, !(o = o.length > 0 && o[o.length - 1]) && (u[0] === 6 || u[0] === 2)) {
						t = 0;
						continue;
					}
					if (u[0] === 3 && (!o || u[1] > o[0] && u[1] < o[3])) {
						t.label = u[1];
						break;
					}
					if (u[0] === 6 && t.label < o[1]) {
						t.label = o[1], o = u;
						break;
					}
					if (o && t.label < o[2]) {
						t.label = o[2], t.ops.push(u);
						break;
					}
					o[2] && t.ops.pop(), t.trys.pop();
					continue;
			}
			u = e.call(r, t);
		} catch (v) {
			u = [6, v], i = 0;
		} finally {
			n = o = 0;
		}
		if (u[0] & 5) throw u[1];
		return {
			value: u[0] ? u[1] : void 0,
			done: !0
		};
	}
}
function $e() {
	for (var r = 0, e = 0, t = arguments.length; e < t; e++) r += arguments[e].length;
	for (var n = Array(r), i = 0, e = 0; e < t; e++) for (var o = arguments[e], l = 0, h = o.length; l < h; l++, i++) n[i] = o[l];
	return n;
}
var Ar = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Kr = /* @__PURE__ */ new Uint8Array(256);
for (var bn = 0; bn < Ar.length; bn++) Kr[Ar.charCodeAt(bn)] = bn;
var cl = function(r) {
	for (var e = "", t = r.length, n = 0; n < t; n += 3) e += Ar[r[n] >> 2], e += Ar[(r[n] & 3) << 4 | r[n + 1] >> 4], e += Ar[(r[n + 1] & 15) << 2 | r[n + 2] >> 6], e += Ar[r[n + 2] & 63];
	return t % 3 === 2 ? e = e.substring(0, e.length - 1) + "=" : t % 3 === 1 && (e = e.substring(0, e.length - 2) + "=="), e;
}, ra = function(r) {
	var e = r.length * .75, t = r.length, n, i = 0, o, l, h, c;
	r[r.length - 1] === "=" && (e--, r[r.length - 2] === "=" && e--);
	var u = new Uint8Array(e);
	for (n = 0; n < t; n += 4) o = Kr[r.charCodeAt(n)], l = Kr[r.charCodeAt(n + 1)], h = Kr[r.charCodeAt(n + 2)], c = Kr[r.charCodeAt(n + 3)], u[i++] = o << 2 | l >> 4, u[i++] = (l & 15) << 4 | h >> 2, u[i++] = (h & 3) << 6 | c & 63;
	return u;
}, dl = /^(data)?:?([\w\/\+]+)?;?(charset=[\w-]+|base64)?.*,/i, vl = function(r) {
	var e = r.trim(), t = e.substring(0, 100).match(dl);
	if (!t) return ra(e);
	var n = t[0];
	return ra(e.substring(n.length));
}, Pe = function(r) {
	return r.charCodeAt(0);
}, pl = function(r) {
	return r.codePointAt(0);
}, un = function(r, e) {
	return Yt(r.toString(16), e, "0").toUpperCase();
}, Hn = function(r) {
	return un(r, 2);
}, er = function(r) {
	return String.fromCharCode(r);
}, gl = function(r) {
	return er(parseInt(r, 16));
}, Yt = function(r, e, t) {
	for (var n = "", i = 0, o = e - r.length; i < o; i++) n += t;
	return n + r;
}, Ct = function(r, e, t) {
	for (var n = r.length, i = 0; i < n; i++) e[t++] = r.charCodeAt(i);
	return n;
}, bl = function(r) {
	return r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}, hn = function(r) {
	return r.replace(/\t|\u0085|\u2028|\u2029/g, "    ").replace(/[\b\v]/g, "");
}, yl = [
	"\\n",
	"\\f",
	"\\r",
	"\\u000B"
], Ba = function(r) {
	return /^[\n\f\r\u000B]$/.test(r);
}, Na = function(r) {
	return r.split(/[\n\f\r\u000B]/);
}, Ia = function(r) {
	return r.replace(/[\n\f\r\u000B]/g, " ");
}, Ma = function(r, e) {
	var t = r.charCodeAt(e), n, i = e + 1, o = 1;
	return t >= 55296 && t <= 56319 && r.length > i && (n = r.charCodeAt(i), n >= 56320 && n <= 57343 && (o = 2)), [r.slice(e, e + o), o];
}, ml = function(r) {
	for (var e = [], t = 0, n = r.length; t < n;) {
		var i = Ma(r, t), o = i[0], l = i[1];
		e.push(o), t += l;
	}
	return e;
}, wl = function(r) {
	for (var e = yl.join("|"), t = ["$"], n = 0, i = r.length; n < i; n++) {
		var o = r[n];
		if (Ba(o)) throw new TypeError("`wordBreak` must not include " + e);
		t.push(o === "" ? "." : bl(o));
	}
	var l = t.join("|");
	return new RegExp("(" + e + ")|((.*?)(" + l + "))", "gm");
}, Sl = function(r, e, t, n) {
	for (var i = wl(e), o = hn(r).match(i), l = "", h = 0, c = [], u = function() {
		l !== "" && c.push(l), l = "", h = 0;
	}, v = 0, g = o.length; v < g; v++) {
		var m = o[v];
		if (Ba(m)) u();
		else {
			var y = n(m);
			h + y > t && u(), l += m, h += y;
		}
	}
	return u(), c;
}, kl = /^D:(\d\d\d\d)(\d\d)?(\d\d)?(\d\d)?(\d\d)?(\d\d)?([+\-Z])?(\d\d)?'?(\d\d)?'?$/, Ua = function(r) {
	var e = r.match(kl);
	if (e) {
		var t = e[1], n = e[2], i = n === void 0 ? "01" : n, o = e[3], l = o === void 0 ? "01" : o, h = e[4], c = h === void 0 ? "00" : h, u = e[5], v = u === void 0 ? "00" : u, g = e[6], m = g === void 0 ? "00" : g, y = e[7], k = y === void 0 ? "Z" : y, _ = e[8], N = _ === void 0 ? "00" : _, T = e[9], B = T === void 0 ? "00" : T, C = k === "Z" ? "Z" : "" + k + N + ":" + B;
		return /* @__PURE__ */ new Date(t + "-" + i + "-" + l + "T" + c + ":" + v + ":" + m + C);
	}
}, Di = function(r, e) {
	for (var t, n = 0, i; n < r.length;) {
		var o = r.substring(n).match(e);
		if (!o) return {
			match: i,
			pos: n
		};
		i = o, n += ((t = o.index) !== null && t !== void 0 ? t : 0) + o[0].length;
	}
	return {
		match: i,
		pos: n
	};
}, zn = function(r) {
	return r[r.length - 1];
}, gi = function(r) {
	if (r instanceof Uint8Array) return r;
	for (var e = r.length, t = new Uint8Array(e), n = 0; n < e; n++) t[n] = r.charCodeAt(n);
	return t;
}, Fl = function() {
	for (var r = [], e = 0; e < arguments.length; e++) r[e] = arguments[e];
	for (var t = r.length, n = [], i = 0; i < t; i++) {
		var o = r[i];
		n[i] = o instanceof Uint8Array ? o : gi(o);
	}
	for (var l = 0, i = 0; i < t; i++) l += r[i].length;
	for (var h = new Uint8Array(l), c = 0, u = 0; u < t; u++) for (var v = n[u], g = 0, m = v.length; g < m; g++) h[c++] = v[g];
	return h;
}, _l = function(r) {
	for (var e = 0, t = 0, n = r.length; t < n; t++) e += r[t].length;
	for (var i = new Uint8Array(e), o = 0, t = 0, n = r.length; t < n; t++) {
		var l = r[t];
		i.set(l, o), o += l.length;
	}
	return i;
}, ja = function(r) {
	for (var e = "", t = 0, n = r.length; t < n; t++) e += er(r[t]);
	return e;
}, xl = function(r, e) {
	return r.id - e.id;
}, El = function(r, e) {
	for (var t = [], n = 0, i = r.length; n < i; n++) {
		var o = r[n], l = r[n - 1];
		(n === 0 || e(o) !== e(l)) && t.push(o);
	}
	return t;
}, xr = function(r) {
	for (var e = r.length, t = 0, n = Math.floor(e / 2); t < n; t++) {
		var i = t, o = e - t - 1, l = r[t];
		r[i] = r[o], r[o] = l;
	}
	return r;
}, Cl = function(r) {
	for (var e = 0, t = 0, n = r.length; t < n; t++) e += r[t];
	return e;
}, Tl = function(r, e) {
	for (var t = new Array(e - r), n = 0, i = t.length; n < i; n++) t[n] = r + n;
	return t;
}, Al = function(r, e) {
	for (var t = new Array(e.length), n = 0, i = e.length; n < i; n++) t[n] = r[e[n]];
	return t;
}, Dl = function(r) {
	return r instanceof Uint8Array || r instanceof ArrayBuffer || typeof r == "string";
}, Mr = function(r) {
	if (typeof r == "string") return vl(r);
	if (r instanceof ArrayBuffer) return new Uint8Array(r);
	if (r instanceof Uint8Array) return r;
	throw new TypeError("`input` must be one of `string | ArrayBuffer | Uint8Array`");
}, Rr = function() {
	return new Promise(function(r) {
		setTimeout(function() {
			return r();
		}, 0);
	});
}, Ol = function(r, e) {
	e === void 0 && (e = !0);
	var t = [];
	e && t.push(65279);
	for (var n = 0, i = r.length; n < i;) {
		var o = r.codePointAt(n);
		if (o < 65536) t.push(o), n += 1;
		else if (o < 1114112) t.push(La(o), Va(o)), n += 2;
		else throw new Error("Invalid code point: 0x" + Hn(o));
	}
	return new Uint16Array(t);
}, Rl = function(r) {
	return r >= 0 && r <= 65535;
}, Pl = function(r) {
	return r >= 65536 && r <= 1114111;
}, La = function(r) {
	return Math.floor((r - 65536) / 1024) + 55296;
}, Va = function(r) {
	return (r - 65536) % 1024 + 56320;
}, sr;
(function(r) {
	r.BigEndian = "BigEndian", r.LittleEndian = "LittleEndian";
})(sr || (sr = {}));
var Ur = "�".codePointAt(0), Wa = function(r, e) {
	if (e === void 0 && (e = !0), r.length <= 1) return String.fromCodePoint(Ur);
	for (var t = e ? Bl(r) : sr.BigEndian, n = e ? 2 : 0, i = []; r.length - n >= 2;) {
		var o = ia(r[n++], r[n++], t);
		if (zl(o)) if (r.length - n < 2) i.push(Ur);
		else {
			var l = ia(r[n++], r[n++], t);
			na(l) ? i.push(o, l) : i.push(Ur);
		}
		else na(o) ? (n += 2, i.push(Ur)) : i.push(o);
	}
	return n < r.length && i.push(Ur), String.fromCodePoint.apply(String, i);
}, zl = function(r) {
	return r >= 55296 && r <= 56319;
}, na = function(r) {
	return r >= 56320 && r <= 57343;
}, ia = function(r, e, t) {
	if (t === sr.LittleEndian) return e << 8 | r;
	if (t === sr.BigEndian) return r << 8 | e;
	throw new Error("Invalid byteOrder: " + t);
}, Bl = function(r) {
	return qa(r) ? sr.BigEndian : Ka(r) ? sr.LittleEndian : sr.BigEndian;
}, qa = function(r) {
	return r[0] === 254 && r[1] === 255;
}, Ka = function(r) {
	return r[0] === 255 && r[1] === 254;
}, Za = function(r) {
	return qa(r) || Ka(r);
}, Nl = function(r) {
	var e = String(r);
	if (Math.abs(r) < 1) {
		var t = parseInt(r.toString().split("e-")[1]);
		if (t) {
			var n = r < 0;
			n && (r *= -1), r *= Math.pow(10, t - 1), e = "0." + new Array(t).join("0") + r.toString().substring(2), n && (e = "-" + e);
		}
	} else {
		var t = parseInt(r.toString().split("+")[1]);
		t > 20 && (t -= 20, r /= Math.pow(10, t), e = r.toString() + new Array(t + 1).join("0"));
	}
	return e;
}, Tn = function(r) {
	return Math.ceil(r.toString(2).length / 8);
}, Er = function(r) {
	for (var e = new Uint8Array(Tn(r)), t = 1; t <= e.length; t++) e[t - 1] = r >> (e.length - t) * 8;
	return e;
}, cn = function(r) {
	throw new Error(r);
}, vr = Oe(((r) => {
	var e = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
	function t(o, l) {
		return Object.prototype.hasOwnProperty.call(o, l);
	}
	r.assign = function(o) {
		for (var l = Array.prototype.slice.call(arguments, 1); l.length;) {
			var h = l.shift();
			if (h) {
				if (typeof h != "object") throw new TypeError(h + "must be non-object");
				for (var c in h) t(h, c) && (o[c] = h[c]);
			}
		}
		return o;
	}, r.shrinkBuf = function(o, l) {
		return o.length === l ? o : o.subarray ? o.subarray(0, l) : (o.length = l, o);
	};
	var n = {
		arraySet: function(o, l, h, c, u) {
			if (l.subarray && o.subarray) {
				o.set(l.subarray(h, h + c), u);
				return;
			}
			for (var v = 0; v < c; v++) o[u + v] = l[h + v];
		},
		flattenChunks: function(o) {
			var l, h, c = 0, u, v, g;
			for (l = 0, h = o.length; l < h; l++) c += o[l].length;
			for (g = new Uint8Array(c), u = 0, l = 0, h = o.length; l < h; l++) v = o[l], g.set(v, u), u += v.length;
			return g;
		}
	}, i = {
		arraySet: function(o, l, h, c, u) {
			for (var v = 0; v < c; v++) o[u + v] = l[h + v];
		},
		flattenChunks: function(o) {
			return [].concat.apply([], o);
		}
	};
	r.setTyped = function(o) {
		o ? (r.Buf8 = Uint8Array, r.Buf16 = Uint16Array, r.Buf32 = Int32Array, r.assign(r, n)) : (r.Buf8 = Array, r.Buf16 = Array, r.Buf32 = Array, r.assign(r, i));
	}, r.setTyped(e);
})), Il = Oe(((r) => {
	var e = vr(), t = 4, n = 0, i = 1, o = 2;
	function l(d) {
		for (var D = d.length; --D >= 0;) d[D] = 0;
	}
	var h = 0, c = 1, u = 2, v = 3, g = 258, m = 29, y = 256, k = y + 1 + m, _ = 30, N = 19, T = 2 * k + 1, B = 15, C = 16, R = 7, U = 256, q = 16, j = 17, V = 18, P = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		3,
		3,
		3,
		3,
		4,
		4,
		4,
		4,
		5,
		5,
		5,
		5,
		0
	], W = [
		0,
		0,
		0,
		0,
		1,
		1,
		2,
		2,
		3,
		3,
		4,
		4,
		5,
		5,
		6,
		6,
		7,
		7,
		8,
		8,
		9,
		9,
		10,
		10,
		11,
		11,
		12,
		12,
		13,
		13
	], Y = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		2,
		3,
		7
	], Z = [
		16,
		17,
		18,
		0,
		8,
		7,
		9,
		6,
		10,
		5,
		11,
		4,
		12,
		3,
		13,
		2,
		14,
		1,
		15
	], X = 512, J = new Array((k + 2) * 2);
	l(J);
	var K = new Array(_ * 2);
	l(K);
	var L = new Array(X);
	l(L);
	var te = new Array(g - v + 1);
	l(te);
	var oe = new Array(m);
	l(oe);
	var be = new Array(_);
	l(be);
	function ke(d, D, I, b, F) {
		this.static_tree = d, this.extra_bits = D, this.extra_base = I, this.elems = b, this.max_length = F, this.has_stree = d && d.length;
	}
	var ve, ge, xe;
	function he(d, D) {
		this.dyn_tree = d, this.max_code = 0, this.stat_desc = D;
	}
	function ue(d) {
		return d < 256 ? L[d] : L[256 + (d >>> 7)];
	}
	function de(d, D) {
		d.pending_buf[d.pending++] = D & 255, d.pending_buf[d.pending++] = D >>> 8 & 255;
	}
	function Q(d, D, I) {
		d.bi_valid > C - I ? (d.bi_buf |= D << d.bi_valid & 65535, de(d, d.bi_buf), d.bi_buf = D >> C - d.bi_valid, d.bi_valid += I - C) : (d.bi_buf |= D << d.bi_valid & 65535, d.bi_valid += I);
	}
	function ie(d, D, I) {
		Q(d, I[D * 2], I[D * 2 + 1]);
	}
	function _e(d, D) {
		var I = 0;
		do
			I |= d & 1, d >>>= 1, I <<= 1;
		while (--D > 0);
		return I >>> 1;
	}
	function Se(d) {
		d.bi_valid === 16 ? (de(d, d.bi_buf), d.bi_buf = 0, d.bi_valid = 0) : d.bi_valid >= 8 && (d.pending_buf[d.pending++] = d.bi_buf & 255, d.bi_buf >>= 8, d.bi_valid -= 8);
	}
	function Ye(d, D) {
		var I = D.dyn_tree, b = D.max_code, F = D.stat_desc.static_tree, s = D.stat_desc.has_stree, E = D.stat_desc.extra_bits, a = D.stat_desc.extra_base, p = D.stat_desc.max_length, A, f, x, w, S, H, $ = 0;
		for (w = 0; w <= B; w++) d.bl_count[w] = 0;
		for (I[d.heap[d.heap_max] * 2 + 1] = 0, A = d.heap_max + 1; A < T; A++) f = d.heap[A], w = I[I[f * 2 + 1] * 2 + 1] + 1, w > p && (w = p, $++), I[f * 2 + 1] = w, !(f > b) && (d.bl_count[w]++, S = 0, f >= a && (S = E[f - a]), H = I[f * 2], d.opt_len += H * (w + S), s && (d.static_len += H * (F[f * 2 + 1] + S)));
		if ($ !== 0) {
			do {
				for (w = p - 1; d.bl_count[w] === 0;) w--;
				d.bl_count[w]--, d.bl_count[w + 1] += 2, d.bl_count[p]--, $ -= 2;
			} while ($ > 0);
			for (w = p; w !== 0; w--) for (f = d.bl_count[w]; f !== 0;) x = d.heap[--A], !(x > b) && (I[x * 2 + 1] !== w && (d.opt_len += (w - I[x * 2 + 1]) * I[x * 2], I[x * 2 + 1] = w), f--);
		}
	}
	function Ne(d, D, I) {
		var b = new Array(B + 1), F = 0, s = 1, E;
		for (; s <= B; s++) b[s] = F = F + I[s - 1] << 1;
		for (E = 0; E <= D; E++) {
			var a = d[E * 2 + 1];
			a !== 0 && (d[E * 2] = _e(b[a]++, a));
		}
	}
	function fe() {
		var d, D, I, b, F, s = new Array(B + 1);
		for (I = 0, b = 0; b < m - 1; b++) for (oe[b] = I, d = 0; d < 1 << P[b]; d++) te[I++] = b;
		for (te[I - 1] = b, F = 0, b = 0; b < 16; b++) for (be[b] = F, d = 0; d < 1 << W[b]; d++) L[F++] = b;
		for (F >>= 7; b < _; b++) for (be[b] = F << 7, d = 0; d < 1 << W[b] - 7; d++) L[256 + F++] = b;
		for (D = 0; D <= B; D++) s[D] = 0;
		for (d = 0; d <= 143;) J[d * 2 + 1] = 8, d++, s[8]++;
		for (; d <= 255;) J[d * 2 + 1] = 9, d++, s[9]++;
		for (; d <= 279;) J[d * 2 + 1] = 7, d++, s[7]++;
		for (; d <= 287;) J[d * 2 + 1] = 8, d++, s[8]++;
		for (Ne(J, k + 1, s), d = 0; d < _; d++) K[d * 2 + 1] = 5, K[d * 2] = _e(d, 5);
		ve = new ke(J, P, y + 1, k, B), ge = new ke(K, W, 0, _, B), xe = new ke(new Array(0), Y, 0, N, R);
	}
	function Re(d) {
		for (var D = 0; D < k; D++) d.dyn_ltree[D * 2] = 0;
		for (D = 0; D < _; D++) d.dyn_dtree[D * 2] = 0;
		for (D = 0; D < N; D++) d.bl_tree[D * 2] = 0;
		d.dyn_ltree[U * 2] = 1, d.opt_len = d.static_len = 0, d.last_lit = d.matches = 0;
	}
	function Ve(d) {
		d.bi_valid > 8 ? de(d, d.bi_buf) : d.bi_valid > 0 && (d.pending_buf[d.pending++] = d.bi_buf), d.bi_buf = 0, d.bi_valid = 0;
	}
	function ce(d, D, I, b) {
		Ve(d), b && (de(d, I), de(d, ~I)), e.arraySet(d.pending_buf, d.window, D, I, d.pending), d.pending += I;
	}
	function ee(d, D, I, b) {
		var F = D * 2, s = I * 2;
		return d[F] < d[s] || d[F] === d[s] && b[D] <= b[I];
	}
	function Je(d, D, I) {
		for (var b = d.heap[I], F = I << 1; F <= d.heap_len && (F < d.heap_len && ee(D, d.heap[F + 1], d.heap[F], d.depth) && F++, !ee(D, b, d.heap[F], d.depth));) d.heap[I] = d.heap[F], I = F, F <<= 1;
		d.heap[I] = b;
	}
	function ct(d, D, I) {
		var b, F, s = 0, E, a;
		if (d.last_lit !== 0) do
			b = d.pending_buf[d.d_buf + s * 2] << 8 | d.pending_buf[d.d_buf + s * 2 + 1], F = d.pending_buf[d.l_buf + s], s++, b === 0 ? ie(d, F, D) : (E = te[F], ie(d, E + y + 1, D), a = P[E], a !== 0 && (F -= oe[E], Q(d, F, a)), b--, E = ue(b), ie(d, E, I), a = W[E], a !== 0 && (b -= be[E], Q(d, b, a)));
		while (s < d.last_lit);
		ie(d, U, D);
	}
	function ut(d, D) {
		var I = D.dyn_tree, b = D.stat_desc.static_tree, F = D.stat_desc.has_stree, s = D.stat_desc.elems, E, a, p = -1, A;
		for (d.heap_len = 0, d.heap_max = T, E = 0; E < s; E++) I[E * 2] !== 0 ? (d.heap[++d.heap_len] = p = E, d.depth[E] = 0) : I[E * 2 + 1] = 0;
		for (; d.heap_len < 2;) A = d.heap[++d.heap_len] = p < 2 ? ++p : 0, I[A * 2] = 1, d.depth[A] = 0, d.opt_len--, F && (d.static_len -= b[A * 2 + 1]);
		for (D.max_code = p, E = d.heap_len >> 1; E >= 1; E--) Je(d, I, E);
		A = s;
		do
			E = d.heap[1], d.heap[1] = d.heap[d.heap_len--], Je(d, I, 1), a = d.heap[1], d.heap[--d.heap_max] = E, d.heap[--d.heap_max] = a, I[A * 2] = I[E * 2] + I[a * 2], d.depth[A] = (d.depth[E] >= d.depth[a] ? d.depth[E] : d.depth[a]) + 1, I[E * 2 + 1] = I[a * 2 + 1] = A, d.heap[1] = A++, Je(d, I, 1);
		while (d.heap_len >= 2);
		d.heap[--d.heap_max] = d.heap[1], Ye(d, D), Ne(I, p, d.bl_count);
	}
	function We(d, D, I) {
		var b, F = -1, s, E = D[1], a = 0, p = 7, A = 4;
		for (E === 0 && (p = 138, A = 3), D[(I + 1) * 2 + 1] = 65535, b = 0; b <= I; b++) s = E, E = D[(b + 1) * 2 + 1], !(++a < p && s === E) && (a < A ? d.bl_tree[s * 2] += a : s !== 0 ? (s !== F && d.bl_tree[s * 2]++, d.bl_tree[q * 2]++) : a <= 10 ? d.bl_tree[j * 2]++ : d.bl_tree[V * 2]++, a = 0, F = s, E === 0 ? (p = 138, A = 3) : s === E ? (p = 6, A = 3) : (p = 7, A = 4));
	}
	function dt(d, D, I) {
		var b, F = -1, s, E = D[1], a = 0, p = 7, A = 4;
		for (E === 0 && (p = 138, A = 3), b = 0; b <= I; b++) if (s = E, E = D[(b + 1) * 2 + 1], !(++a < p && s === E)) {
			if (a < A) do
				ie(d, s, d.bl_tree);
			while (--a !== 0);
			else s !== 0 ? (s !== F && (ie(d, s, d.bl_tree), a--), ie(d, q, d.bl_tree), Q(d, a - 3, 2)) : a <= 10 ? (ie(d, j, d.bl_tree), Q(d, a - 3, 3)) : (ie(d, V, d.bl_tree), Q(d, a - 11, 7));
			a = 0, F = s, E === 0 ? (p = 138, A = 3) : s === E ? (p = 6, A = 3) : (p = 7, A = 4);
		}
	}
	function ht(d) {
		var D;
		for (We(d, d.dyn_ltree, d.l_desc.max_code), We(d, d.dyn_dtree, d.d_desc.max_code), ut(d, d.bl_desc), D = N - 1; D >= 3 && d.bl_tree[Z[D] * 2 + 1] === 0; D--);
		return d.opt_len += 3 * (D + 1) + 5 + 5 + 4, D;
	}
	function Qe(d, D, I, b) {
		var F;
		for (Q(d, D - 257, 5), Q(d, I - 1, 5), Q(d, b - 4, 4), F = 0; F < b; F++) Q(d, d.bl_tree[Z[F] * 2 + 1], 3);
		dt(d, d.dyn_ltree, D - 1), dt(d, d.dyn_dtree, I - 1);
	}
	function _t(d) {
		for (var D = 0xf3ffc07f, I = 0; I <= 31; I++, D >>>= 1) if (D & 1 && d.dyn_ltree[I * 2] !== 0) return n;
		if (d.dyn_ltree[18] !== 0 || d.dyn_ltree[20] !== 0 || d.dyn_ltree[26] !== 0) return i;
		for (I = 32; I < y; I++) if (d.dyn_ltree[I * 2] !== 0) return i;
		return n;
	}
	var vt = !1;
	function Ee(d) {
		vt || (fe(), vt = !0), d.l_desc = new he(d.dyn_ltree, ve), d.d_desc = new he(d.dyn_dtree, ge), d.bl_desc = new he(d.bl_tree, xe), d.bi_buf = 0, d.bi_valid = 0, Re(d);
	}
	function Ke(d, D, I, b) {
		Q(d, (h << 1) + (b ? 1 : 0), 3), ce(d, D, I, !0);
	}
	function xt(d) {
		Q(d, c << 1, 3), ie(d, U, J), Se(d);
	}
	function gt(d, D, I, b) {
		var F, s, E = 0;
		d.level > 0 ? (d.strm.data_type === o && (d.strm.data_type = _t(d)), ut(d, d.l_desc), ut(d, d.d_desc), E = ht(d), F = d.opt_len + 3 + 7 >>> 3, s = d.static_len + 3 + 7 >>> 3, s <= F && (F = s)) : F = s = I + 5, I + 4 <= F && D !== -1 ? Ke(d, D, I, b) : d.strategy === t || s === F ? (Q(d, (c << 1) + (b ? 1 : 0), 3), ct(d, J, K)) : (Q(d, (u << 1) + (b ? 1 : 0), 3), Qe(d, d.l_desc.max_code + 1, d.d_desc.max_code + 1, E + 1), ct(d, d.dyn_ltree, d.dyn_dtree)), Re(d), b && Ve(d);
	}
	function bt(d, D, I) {
		return d.pending_buf[d.d_buf + d.last_lit * 2] = D >>> 8 & 255, d.pending_buf[d.d_buf + d.last_lit * 2 + 1] = D & 255, d.pending_buf[d.l_buf + d.last_lit] = I & 255, d.last_lit++, D === 0 ? d.dyn_ltree[I * 2]++ : (d.matches++, D--, d.dyn_ltree[(te[I] + y + 1) * 2]++, d.dyn_dtree[ue(D) * 2]++), d.last_lit === d.lit_bufsize - 1;
	}
	r._tr_init = Ee, r._tr_stored_block = Ke, r._tr_flush_block = gt, r._tr_tally = bt, r._tr_align = xt;
})), Ha = Oe(((r, e) => {
	function t(n, i, o, l) {
		for (var h = n & 65535 | 0, c = n >>> 16 & 65535 | 0, u = 0; o !== 0;) {
			u = o > 2e3 ? 2e3 : o, o -= u;
			do
				h = h + i[l++] | 0, c = c + h | 0;
			while (--u);
			h %= 65521, c %= 65521;
		}
		return h | c << 16 | 0;
	}
	e.exports = t;
})), Ga = Oe(((r, e) => {
	function t() {
		for (var o, l = [], h = 0; h < 256; h++) {
			o = h;
			for (var c = 0; c < 8; c++) o = o & 1 ? 0xedb88320 ^ o >>> 1 : o >>> 1;
			l[h] = o;
		}
		return l;
	}
	var n = t();
	function i(o, l, h, c) {
		var u = n, v = c + h;
		o ^= -1;
		for (var g = c; g < v; g++) o = o >>> 8 ^ u[(o ^ l[g]) & 255];
		return o ^ -1;
	}
	e.exports = i;
})), Oi = Oe(((r, e) => {
	e.exports = {
		2: "need dictionary",
		1: "stream end",
		0: "",
		"-1": "file error",
		"-2": "stream error",
		"-3": "data error",
		"-4": "insufficient memory",
		"-5": "buffer error",
		"-6": "incompatible version"
	};
})), Ml = Oe(((r) => {
	var e = vr(), t = Il(), n = Ha(), i = Ga(), o = Oi(), l = 0, h = 1, c = 3, u = 4, v = 5, g = 0, m = 1, y = -2, k = -3, _ = -5, N = -1, T = 1, B = 2, C = 3, R = 4, U = 0, q = 2, j = 8, V = 9, P = 15, W = 8, Y = 286, Z = 30, X = 19, J = 2 * Y + 1, K = 15, L = 3, te = 258, oe = te + L + 1, be = 32, ke = 42, ve = 69, ge = 73, xe = 91, he = 103, ue = 113, de = 666, Q = 1, ie = 2, _e = 3, Se = 4, Ye = 3;
	function Ne(a, p) {
		return a.msg = o[p], p;
	}
	function fe(a) {
		return (a << 1) - (a > 4 ? 9 : 0);
	}
	function Re(a) {
		for (var p = a.length; --p >= 0;) a[p] = 0;
	}
	function Ve(a) {
		var p = a.state, A = p.pending;
		A > a.avail_out && (A = a.avail_out), A !== 0 && (e.arraySet(a.output, p.pending_buf, p.pending_out, A, a.next_out), a.next_out += A, p.pending_out += A, a.total_out += A, a.avail_out -= A, p.pending -= A, p.pending === 0 && (p.pending_out = 0));
	}
	function ce(a, p) {
		t._tr_flush_block(a, a.block_start >= 0 ? a.block_start : -1, a.strstart - a.block_start, p), a.block_start = a.strstart, Ve(a.strm);
	}
	function ee(a, p) {
		a.pending_buf[a.pending++] = p;
	}
	function Je(a, p) {
		a.pending_buf[a.pending++] = p >>> 8 & 255, a.pending_buf[a.pending++] = p & 255;
	}
	function ct(a, p, A, f) {
		var x = a.avail_in;
		return x > f && (x = f), x === 0 ? 0 : (a.avail_in -= x, e.arraySet(p, a.input, a.next_in, x, A), a.state.wrap === 1 ? a.adler = n(a.adler, p, x, A) : a.state.wrap === 2 && (a.adler = i(a.adler, p, x, A)), a.next_in += x, a.total_in += x, x);
	}
	function ut(a, p) {
		var A = a.max_chain_length, f = a.strstart, x, w, S = a.prev_length, H = a.nice_match, $ = a.strstart > a.w_size - oe ? a.strstart - (a.w_size - oe) : 0, M = a.window, rt = a.w_mask, Et = a.prev, se = a.strstart + te, ne = M[f + S - 1], ye = M[f + S];
		a.prev_length >= a.good_match && (A >>= 2), H > a.lookahead && (H = a.lookahead);
		do
			if (x = p, !(M[x + S] !== ye || M[x + S - 1] !== ne || M[x] !== M[f] || M[++x] !== M[f + 1])) {
				f += 2, x++;
				do;
				while (M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && f < se);
				if (w = te - (se - f), f = se - te, w > S) {
					if (a.match_start = p, S = w, w >= H) break;
					ne = M[f + S - 1], ye = M[f + S];
				}
			}
		while ((p = Et[p & rt]) > $ && --A !== 0);
		return S <= a.lookahead ? S : a.lookahead;
	}
	function We(a) {
		var p = a.w_size, A, f, x, w, S;
		do {
			if (w = a.window_size - a.lookahead - a.strstart, a.strstart >= p + (p - oe)) {
				e.arraySet(a.window, a.window, p, p, 0), a.match_start -= p, a.strstart -= p, a.block_start -= p, f = a.hash_size, A = f;
				do
					x = a.head[--A], a.head[A] = x >= p ? x - p : 0;
				while (--f);
				f = p, A = f;
				do
					x = a.prev[--A], a.prev[A] = x >= p ? x - p : 0;
				while (--f);
				w += p;
			}
			if (a.strm.avail_in === 0) break;
			if (f = ct(a.strm, a.window, a.strstart + a.lookahead, w), a.lookahead += f, a.lookahead + a.insert >= L) for (S = a.strstart - a.insert, a.ins_h = a.window[S], a.ins_h = (a.ins_h << a.hash_shift ^ a.window[S + 1]) & a.hash_mask; a.insert && (a.ins_h = (a.ins_h << a.hash_shift ^ a.window[S + L - 1]) & a.hash_mask, a.prev[S & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = S, S++, a.insert--, !(a.lookahead + a.insert < L)););
		} while (a.lookahead < oe && a.strm.avail_in !== 0);
	}
	function dt(a, p) {
		var A = 65535;
		for (A > a.pending_buf_size - 5 && (A = a.pending_buf_size - 5);;) {
			if (a.lookahead <= 1) {
				if (We(a), a.lookahead === 0 && p === l) return Q;
				if (a.lookahead === 0) break;
			}
			a.strstart += a.lookahead, a.lookahead = 0;
			var f = a.block_start + A;
			if ((a.strstart === 0 || a.strstart >= f) && (a.lookahead = a.strstart - f, a.strstart = f, ce(a, !1), a.strm.avail_out === 0) || a.strstart - a.block_start >= a.w_size - oe && (ce(a, !1), a.strm.avail_out === 0)) return Q;
		}
		return a.insert = 0, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : (a.strstart > a.block_start && (ce(a, !1), a.strm.avail_out), Q);
	}
	function ht(a, p) {
		for (var A, f;;) {
			if (a.lookahead < oe) {
				if (We(a), a.lookahead < oe && p === l) return Q;
				if (a.lookahead === 0) break;
			}
			if (A = 0, a.lookahead >= L && (a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + L - 1]) & a.hash_mask, A = a.prev[a.strstart & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = a.strstart), A !== 0 && a.strstart - A <= a.w_size - oe && (a.match_length = ut(a, A)), a.match_length >= L) if (f = t._tr_tally(a, a.strstart - a.match_start, a.match_length - L), a.lookahead -= a.match_length, a.match_length <= a.max_lazy_match && a.lookahead >= L) {
				a.match_length--;
				do
					a.strstart++, a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + L - 1]) & a.hash_mask, A = a.prev[a.strstart & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = a.strstart;
				while (--a.match_length !== 0);
				a.strstart++;
			} else a.strstart += a.match_length, a.match_length = 0, a.ins_h = a.window[a.strstart], a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + 1]) & a.hash_mask;
			else f = t._tr_tally(a, 0, a.window[a.strstart]), a.lookahead--, a.strstart++;
			if (f && (ce(a, !1), a.strm.avail_out === 0)) return Q;
		}
		return a.insert = a.strstart < L - 1 ? a.strstart : L - 1, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : a.last_lit && (ce(a, !1), a.strm.avail_out === 0) ? Q : ie;
	}
	function Qe(a, p) {
		for (var A, f, x;;) {
			if (a.lookahead < oe) {
				if (We(a), a.lookahead < oe && p === l) return Q;
				if (a.lookahead === 0) break;
			}
			if (A = 0, a.lookahead >= L && (a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + L - 1]) & a.hash_mask, A = a.prev[a.strstart & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = a.strstart), a.prev_length = a.match_length, a.prev_match = a.match_start, a.match_length = L - 1, A !== 0 && a.prev_length < a.max_lazy_match && a.strstart - A <= a.w_size - oe && (a.match_length = ut(a, A), a.match_length <= 5 && (a.strategy === T || a.match_length === L && a.strstart - a.match_start > 4096) && (a.match_length = L - 1)), a.prev_length >= L && a.match_length <= a.prev_length) {
				x = a.strstart + a.lookahead - L, f = t._tr_tally(a, a.strstart - 1 - a.prev_match, a.prev_length - L), a.lookahead -= a.prev_length - 1, a.prev_length -= 2;
				do
					++a.strstart <= x && (a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + L - 1]) & a.hash_mask, A = a.prev[a.strstart & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = a.strstart);
				while (--a.prev_length !== 0);
				if (a.match_available = 0, a.match_length = L - 1, a.strstart++, f && (ce(a, !1), a.strm.avail_out === 0)) return Q;
			} else if (a.match_available) {
				if (f = t._tr_tally(a, 0, a.window[a.strstart - 1]), f && ce(a, !1), a.strstart++, a.lookahead--, a.strm.avail_out === 0) return Q;
			} else a.match_available = 1, a.strstart++, a.lookahead--;
		}
		return a.match_available && (f = t._tr_tally(a, 0, a.window[a.strstart - 1]), a.match_available = 0), a.insert = a.strstart < L - 1 ? a.strstart : L - 1, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : a.last_lit && (ce(a, !1), a.strm.avail_out === 0) ? Q : ie;
	}
	function _t(a, p) {
		for (var A, f, x, w, S = a.window;;) {
			if (a.lookahead <= te) {
				if (We(a), a.lookahead <= te && p === l) return Q;
				if (a.lookahead === 0) break;
			}
			if (a.match_length = 0, a.lookahead >= L && a.strstart > 0 && (x = a.strstart - 1, f = S[x], f === S[++x] && f === S[++x] && f === S[++x])) {
				w = a.strstart + te;
				do;
				while (f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && x < w);
				a.match_length = te - (w - x), a.match_length > a.lookahead && (a.match_length = a.lookahead);
			}
			if (a.match_length >= L ? (A = t._tr_tally(a, 1, a.match_length - L), a.lookahead -= a.match_length, a.strstart += a.match_length, a.match_length = 0) : (A = t._tr_tally(a, 0, a.window[a.strstart]), a.lookahead--, a.strstart++), A && (ce(a, !1), a.strm.avail_out === 0)) return Q;
		}
		return a.insert = 0, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : a.last_lit && (ce(a, !1), a.strm.avail_out === 0) ? Q : ie;
	}
	function vt(a, p) {
		for (var A;;) {
			if (a.lookahead === 0 && (We(a), a.lookahead === 0)) {
				if (p === l) return Q;
				break;
			}
			if (a.match_length = 0, A = t._tr_tally(a, 0, a.window[a.strstart]), a.lookahead--, a.strstart++, A && (ce(a, !1), a.strm.avail_out === 0)) return Q;
		}
		return a.insert = 0, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : a.last_lit && (ce(a, !1), a.strm.avail_out === 0) ? Q : ie;
	}
	function Ee(a, p, A, f, x) {
		this.good_length = a, this.max_lazy = p, this.nice_length = A, this.max_chain = f, this.func = x;
	}
	var Ke = [
		new Ee(0, 0, 0, 0, dt),
		new Ee(4, 4, 8, 4, ht),
		new Ee(4, 5, 16, 8, ht),
		new Ee(4, 6, 32, 32, ht),
		new Ee(4, 4, 16, 16, Qe),
		new Ee(8, 16, 32, 32, Qe),
		new Ee(8, 16, 128, 128, Qe),
		new Ee(8, 32, 128, 256, Qe),
		new Ee(32, 128, 258, 1024, Qe),
		new Ee(32, 258, 258, 4096, Qe)
	];
	function xt(a) {
		a.window_size = 2 * a.w_size, Re(a.head), a.max_lazy_match = Ke[a.level].max_lazy, a.good_match = Ke[a.level].good_length, a.nice_match = Ke[a.level].nice_length, a.max_chain_length = Ke[a.level].max_chain, a.strstart = 0, a.block_start = 0, a.lookahead = 0, a.insert = 0, a.match_length = a.prev_length = L - 1, a.match_available = 0, a.ins_h = 0;
	}
	function gt() {
		this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = j, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new e.Buf16(J * 2), this.dyn_dtree = new e.Buf16((2 * Z + 1) * 2), this.bl_tree = new e.Buf16((2 * X + 1) * 2), Re(this.dyn_ltree), Re(this.dyn_dtree), Re(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new e.Buf16(K + 1), this.heap = new e.Buf16(2 * Y + 1), Re(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new e.Buf16(2 * Y + 1), Re(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
	}
	function bt(a) {
		var p;
		return !a || !a.state ? Ne(a, y) : (a.total_in = a.total_out = 0, a.data_type = q, p = a.state, p.pending = 0, p.pending_out = 0, p.wrap < 0 && (p.wrap = -p.wrap), p.status = p.wrap ? ke : ue, a.adler = p.wrap === 2 ? 0 : 1, p.last_flush = l, t._tr_init(p), g);
	}
	function d(a) {
		var p = bt(a);
		return p === g && xt(a.state), p;
	}
	function D(a, p) {
		return !a || !a.state || a.state.wrap !== 2 ? y : (a.state.gzhead = p, g);
	}
	function I(a, p, A, f, x, w) {
		if (!a) return y;
		var S = 1;
		if (p === N && (p = 6), f < 0 ? (S = 0, f = -f) : f > 15 && (S = 2, f -= 16), x < 1 || x > V || A !== j || f < 8 || f > 15 || p < 0 || p > 9 || w < 0 || w > R) return Ne(a, y);
		f === 8 && (f = 9);
		var H = new gt();
		return a.state = H, H.strm = a, H.wrap = S, H.gzhead = null, H.w_bits = f, H.w_size = 1 << H.w_bits, H.w_mask = H.w_size - 1, H.hash_bits = x + 7, H.hash_size = 1 << H.hash_bits, H.hash_mask = H.hash_size - 1, H.hash_shift = ~~((H.hash_bits + L - 1) / L), H.window = new e.Buf8(H.w_size * 2), H.head = new e.Buf16(H.hash_size), H.prev = new e.Buf16(H.w_size), H.lit_bufsize = 1 << x + 6, H.pending_buf_size = H.lit_bufsize * 4, H.pending_buf = new e.Buf8(H.pending_buf_size), H.d_buf = 1 * H.lit_bufsize, H.l_buf = 3 * H.lit_bufsize, H.level = p, H.strategy = w, H.method = A, d(a);
	}
	function b(a, p) {
		return I(a, p, j, P, W, U);
	}
	function F(a, p) {
		var A, f, x, w;
		if (!a || !a.state || p > v || p < 0) return a ? Ne(a, y) : y;
		if (f = a.state, !a.output || !a.input && a.avail_in !== 0 || f.status === de && p !== u) return Ne(a, a.avail_out === 0 ? _ : y);
		if (f.strm = a, A = f.last_flush, f.last_flush = p, f.status === ke) if (f.wrap === 2) a.adler = 0, ee(f, 31), ee(f, 139), ee(f, 8), f.gzhead ? (ee(f, (f.gzhead.text ? 1 : 0) + (f.gzhead.hcrc ? 2 : 0) + (f.gzhead.extra ? 4 : 0) + (f.gzhead.name ? 8 : 0) + (f.gzhead.comment ? 16 : 0)), ee(f, f.gzhead.time & 255), ee(f, f.gzhead.time >> 8 & 255), ee(f, f.gzhead.time >> 16 & 255), ee(f, f.gzhead.time >> 24 & 255), ee(f, f.level === 9 ? 2 : f.strategy >= B || f.level < 2 ? 4 : 0), ee(f, f.gzhead.os & 255), f.gzhead.extra && f.gzhead.extra.length && (ee(f, f.gzhead.extra.length & 255), ee(f, f.gzhead.extra.length >> 8 & 255)), f.gzhead.hcrc && (a.adler = i(a.adler, f.pending_buf, f.pending, 0)), f.gzindex = 0, f.status = ve) : (ee(f, 0), ee(f, 0), ee(f, 0), ee(f, 0), ee(f, 0), ee(f, f.level === 9 ? 2 : f.strategy >= B || f.level < 2 ? 4 : 0), ee(f, Ye), f.status = ue);
		else {
			var S = j + (f.w_bits - 8 << 4) << 8, H = -1;
			f.strategy >= B || f.level < 2 ? H = 0 : f.level < 6 ? H = 1 : f.level === 6 ? H = 2 : H = 3, S |= H << 6, f.strstart !== 0 && (S |= be), S += 31 - S % 31, f.status = ue, Je(f, S), f.strstart !== 0 && (Je(f, a.adler >>> 16), Je(f, a.adler & 65535)), a.adler = 1;
		}
		if (f.status === ve) if (f.gzhead.extra) {
			for (x = f.pending; f.gzindex < (f.gzhead.extra.length & 65535) && !(f.pending === f.pending_buf_size && (f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), Ve(a), x = f.pending, f.pending === f.pending_buf_size));) ee(f, f.gzhead.extra[f.gzindex] & 255), f.gzindex++;
			f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), f.gzindex === f.gzhead.extra.length && (f.gzindex = 0, f.status = ge);
		} else f.status = ge;
		if (f.status === ge) if (f.gzhead.name) {
			x = f.pending;
			do {
				if (f.pending === f.pending_buf_size && (f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), Ve(a), x = f.pending, f.pending === f.pending_buf_size)) {
					w = 1;
					break;
				}
				f.gzindex < f.gzhead.name.length ? w = f.gzhead.name.charCodeAt(f.gzindex++) & 255 : w = 0, ee(f, w);
			} while (w !== 0);
			f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), w === 0 && (f.gzindex = 0, f.status = xe);
		} else f.status = xe;
		if (f.status === xe) if (f.gzhead.comment) {
			x = f.pending;
			do {
				if (f.pending === f.pending_buf_size && (f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), Ve(a), x = f.pending, f.pending === f.pending_buf_size)) {
					w = 1;
					break;
				}
				f.gzindex < f.gzhead.comment.length ? w = f.gzhead.comment.charCodeAt(f.gzindex++) & 255 : w = 0, ee(f, w);
			} while (w !== 0);
			f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), w === 0 && (f.status = he);
		} else f.status = he;
		if (f.status === he && (f.gzhead.hcrc ? (f.pending + 2 > f.pending_buf_size && Ve(a), f.pending + 2 <= f.pending_buf_size && (ee(f, a.adler & 255), ee(f, a.adler >> 8 & 255), a.adler = 0, f.status = ue)) : f.status = ue), f.pending !== 0) {
			if (Ve(a), a.avail_out === 0) return f.last_flush = -1, g;
		} else if (a.avail_in === 0 && fe(p) <= fe(A) && p !== u) return Ne(a, _);
		if (f.status === de && a.avail_in !== 0) return Ne(a, _);
		if (a.avail_in !== 0 || f.lookahead !== 0 || p !== l && f.status !== de) {
			var $ = f.strategy === B ? vt(f, p) : f.strategy === C ? _t(f, p) : Ke[f.level].func(f, p);
			if (($ === _e || $ === Se) && (f.status = de), $ === Q || $ === _e) return a.avail_out === 0 && (f.last_flush = -1), g;
			if ($ === ie && (p === h ? t._tr_align(f) : p !== v && (t._tr_stored_block(f, 0, 0, !1), p === c && (Re(f.head), f.lookahead === 0 && (f.strstart = 0, f.block_start = 0, f.insert = 0))), Ve(a), a.avail_out === 0)) return f.last_flush = -1, g;
		}
		return p !== u ? g : f.wrap <= 0 ? m : (f.wrap === 2 ? (ee(f, a.adler & 255), ee(f, a.adler >> 8 & 255), ee(f, a.adler >> 16 & 255), ee(f, a.adler >> 24 & 255), ee(f, a.total_in & 255), ee(f, a.total_in >> 8 & 255), ee(f, a.total_in >> 16 & 255), ee(f, a.total_in >> 24 & 255)) : (Je(f, a.adler >>> 16), Je(f, a.adler & 65535)), Ve(a), f.wrap > 0 && (f.wrap = -f.wrap), f.pending !== 0 ? g : m);
	}
	function s(a) {
		var p;
		return !a || !a.state ? y : (p = a.state.status, p !== ke && p !== ve && p !== ge && p !== xe && p !== he && p !== ue && p !== de ? Ne(a, y) : (a.state = null, p === ue ? Ne(a, k) : g));
	}
	function E(a, p) {
		var A = p.length, f, x, w, S, H, $, M, rt;
		if (!a || !a.state || (f = a.state, S = f.wrap, S === 2 || S === 1 && f.status !== ke || f.lookahead)) return y;
		for (S === 1 && (a.adler = n(a.adler, p, A, 0)), f.wrap = 0, A >= f.w_size && (S === 0 && (Re(f.head), f.strstart = 0, f.block_start = 0, f.insert = 0), rt = new e.Buf8(f.w_size), e.arraySet(rt, p, A - f.w_size, f.w_size, 0), p = rt, A = f.w_size), H = a.avail_in, $ = a.next_in, M = a.input, a.avail_in = A, a.next_in = 0, a.input = p, We(f); f.lookahead >= L;) {
			x = f.strstart, w = f.lookahead - (L - 1);
			do
				f.ins_h = (f.ins_h << f.hash_shift ^ f.window[x + L - 1]) & f.hash_mask, f.prev[x & f.w_mask] = f.head[f.ins_h], f.head[f.ins_h] = x, x++;
			while (--w);
			f.strstart = x, f.lookahead = L - 1, We(f);
		}
		return f.strstart += f.lookahead, f.block_start = f.strstart, f.insert = f.lookahead, f.lookahead = 0, f.match_length = f.prev_length = L - 1, f.match_available = 0, a.next_in = $, a.input = M, a.avail_in = H, f.wrap = S, g;
	}
	r.deflateInit = b, r.deflateInit2 = I, r.deflateReset = d, r.deflateResetKeep = bt, r.deflateSetHeader = D, r.deflate = F, r.deflateEnd = s, r.deflateSetDictionary = E, r.deflateInfo = "pako deflate (from Nodeca project)";
})), Xa = Oe(((r) => {
	var e = vr(), t = !0, n = !0;
	try {
		String.fromCharCode.apply(null, [0]);
	} catch {
		t = !1;
	}
	try {
		String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1));
	} catch {
		n = !1;
	}
	for (var i = new e.Buf8(256), o = 0; o < 256; o++) i[o] = o >= 252 ? 6 : o >= 248 ? 5 : o >= 240 ? 4 : o >= 224 ? 3 : o >= 192 ? 2 : 1;
	i[254] = i[254] = 1, r.string2buf = function(h) {
		var c, u, v, g, m, y = h.length, k = 0;
		for (g = 0; g < y; g++) u = h.charCodeAt(g), (u & 64512) === 55296 && g + 1 < y && (v = h.charCodeAt(g + 1), (v & 64512) === 56320 && (u = 65536 + (u - 55296 << 10) + (v - 56320), g++)), k += u < 128 ? 1 : u < 2048 ? 2 : u < 65536 ? 3 : 4;
		for (c = new e.Buf8(k), m = 0, g = 0; m < k; g++) u = h.charCodeAt(g), (u & 64512) === 55296 && g + 1 < y && (v = h.charCodeAt(g + 1), (v & 64512) === 56320 && (u = 65536 + (u - 55296 << 10) + (v - 56320), g++)), u < 128 ? c[m++] = u : u < 2048 ? (c[m++] = 192 | u >>> 6, c[m++] = 128 | u & 63) : u < 65536 ? (c[m++] = 224 | u >>> 12, c[m++] = 128 | u >>> 6 & 63, c[m++] = 128 | u & 63) : (c[m++] = 240 | u >>> 18, c[m++] = 128 | u >>> 12 & 63, c[m++] = 128 | u >>> 6 & 63, c[m++] = 128 | u & 63);
		return c;
	};
	function l(h, c) {
		if (c < 65534 && (h.subarray && n || !h.subarray && t)) return String.fromCharCode.apply(null, e.shrinkBuf(h, c));
		for (var u = "", v = 0; v < c; v++) u += String.fromCharCode(h[v]);
		return u;
	}
	r.buf2binstring = function(h) {
		return l(h, h.length);
	}, r.binstring2buf = function(h) {
		for (var c = new e.Buf8(h.length), u = 0, v = c.length; u < v; u++) c[u] = h.charCodeAt(u);
		return c;
	}, r.buf2string = function(h, c) {
		var u, v, g, m, y = c || h.length, k = new Array(y * 2);
		for (v = 0, u = 0; u < y;) {
			if (g = h[u++], g < 128) {
				k[v++] = g;
				continue;
			}
			if (m = i[g], m > 4) {
				k[v++] = 65533, u += m - 1;
				continue;
			}
			for (g &= m === 2 ? 31 : m === 3 ? 15 : 7; m > 1 && u < y;) g = g << 6 | h[u++] & 63, m--;
			if (m > 1) {
				k[v++] = 65533;
				continue;
			}
			g < 65536 ? k[v++] = g : (g -= 65536, k[v++] = 55296 | g >> 10 & 1023, k[v++] = 56320 | g & 1023);
		}
		return l(k, v);
	}, r.utf8border = function(h, c) {
		var u;
		for (c = c || h.length, c > h.length && (c = h.length), u = c - 1; u >= 0 && (h[u] & 192) === 128;) u--;
		return u < 0 || u === 0 ? c : u + i[h[u]] > c ? u : c;
	};
})), Ya = Oe(((r, e) => {
	function t() {
		this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
	}
	e.exports = t;
})), Ul = Oe(((r) => {
	var e = Ml(), t = vr(), n = Xa(), i = Oi(), o = Ya(), l = Object.prototype.toString, h = 0, c = 4, u = 0, v = 1, g = 2, m = -1, y = 0, k = 8;
	function _(C) {
		if (!(this instanceof _)) return new _(C);
		this.options = t.assign({
			level: m,
			method: k,
			chunkSize: 16384,
			windowBits: 15,
			memLevel: 8,
			strategy: y,
			to: ""
		}, C || {});
		var R = this.options;
		R.raw && R.windowBits > 0 ? R.windowBits = -R.windowBits : R.gzip && R.windowBits > 0 && R.windowBits < 16 && (R.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new o(), this.strm.avail_out = 0;
		var U = e.deflateInit2(this.strm, R.level, R.method, R.windowBits, R.memLevel, R.strategy);
		if (U !== u) throw new Error(i[U]);
		if (R.header && e.deflateSetHeader(this.strm, R.header), R.dictionary) {
			var q;
			if (typeof R.dictionary == "string" ? q = n.string2buf(R.dictionary) : l.call(R.dictionary) === "[object ArrayBuffer]" ? q = new Uint8Array(R.dictionary) : q = R.dictionary, U = e.deflateSetDictionary(this.strm, q), U !== u) throw new Error(i[U]);
			this._dict_set = !0;
		}
	}
	_.prototype.push = function(C, R) {
		var U = this.strm, q = this.options.chunkSize, j, V;
		if (this.ended) return !1;
		V = R === ~~R ? R : R === !0 ? c : h, typeof C == "string" ? U.input = n.string2buf(C) : l.call(C) === "[object ArrayBuffer]" ? U.input = new Uint8Array(C) : U.input = C, U.next_in = 0, U.avail_in = U.input.length;
		do {
			if (U.avail_out === 0 && (U.output = new t.Buf8(q), U.next_out = 0, U.avail_out = q), j = e.deflate(U, V), j !== v && j !== u) return this.onEnd(j), this.ended = !0, !1;
			(U.avail_out === 0 || U.avail_in === 0 && (V === c || V === g)) && (this.options.to === "string" ? this.onData(n.buf2binstring(t.shrinkBuf(U.output, U.next_out))) : this.onData(t.shrinkBuf(U.output, U.next_out)));
		} while ((U.avail_in > 0 || U.avail_out === 0) && j !== v);
		return V === c ? (j = e.deflateEnd(this.strm), this.onEnd(j), this.ended = !0, j === u) : (V === g && (this.onEnd(u), U.avail_out = 0), !0);
	}, _.prototype.onData = function(C) {
		this.chunks.push(C);
	}, _.prototype.onEnd = function(C) {
		C === u && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = t.flattenChunks(this.chunks)), this.chunks = [], this.err = C, this.msg = this.strm.msg;
	};
	function N(C, R) {
		var U = new _(R);
		if (U.push(C, !0), U.err) throw U.msg || i[U.err];
		return U.result;
	}
	function T(C, R) {
		return R = R || {}, R.raw = !0, N(C, R);
	}
	function B(C, R) {
		return R = R || {}, R.gzip = !0, N(C, R);
	}
	r.Deflate = _, r.deflate = N, r.deflateRaw = T, r.gzip = B;
})), jl = Oe(((r, e) => {
	var t = 30, n = 12;
	e.exports = function(o, l) {
		var h = o.state, c = o.next_in, u, v, g, m, y, k, _, N, T, B, C, R, U, q, j, V, P, W, Y, Z, X, J = o.input, K;
		u = c + (o.avail_in - 5), v = o.next_out, K = o.output, g = v - (l - o.avail_out), m = v + (o.avail_out - 257), y = h.dmax, k = h.wsize, _ = h.whave, N = h.wnext, T = h.window, B = h.hold, C = h.bits, R = h.lencode, U = h.distcode, q = (1 << h.lenbits) - 1, j = (1 << h.distbits) - 1;
		e: do {
			C < 15 && (B += J[c++] << C, C += 8, B += J[c++] << C, C += 8), V = R[B & q];
			t: for (;;) {
				if (P = V >>> 24, B >>>= P, C -= P, P = V >>> 16 & 255, P === 0) K[v++] = V & 65535;
				else if (P & 16) {
					W = V & 65535, P &= 15, P && (C < P && (B += J[c++] << C, C += 8), W += B & (1 << P) - 1, B >>>= P, C -= P), C < 15 && (B += J[c++] << C, C += 8, B += J[c++] << C, C += 8), V = U[B & j];
					r: for (;;) {
						if (P = V >>> 24, B >>>= P, C -= P, P = V >>> 16 & 255, P & 16) {
							if (Y = V & 65535, P &= 15, C < P && (B += J[c++] << C, C += 8, C < P && (B += J[c++] << C, C += 8)), Y += B & (1 << P) - 1, Y > y) {
								o.msg = "invalid distance too far back", h.mode = t;
								break e;
							}
							if (B >>>= P, C -= P, P = v - g, Y > P) {
								if (P = Y - P, P > _ && h.sane) {
									o.msg = "invalid distance too far back", h.mode = t;
									break e;
								}
								if (Z = 0, X = T, N === 0) {
									if (Z += k - P, P < W) {
										W -= P;
										do
											K[v++] = T[Z++];
										while (--P);
										Z = v - Y, X = K;
									}
								} else if (N < P) {
									if (Z += k + N - P, P -= N, P < W) {
										W -= P;
										do
											K[v++] = T[Z++];
										while (--P);
										if (Z = 0, N < W) {
											P = N, W -= P;
											do
												K[v++] = T[Z++];
											while (--P);
											Z = v - Y, X = K;
										}
									}
								} else if (Z += N - P, P < W) {
									W -= P;
									do
										K[v++] = T[Z++];
									while (--P);
									Z = v - Y, X = K;
								}
								for (; W > 2;) K[v++] = X[Z++], K[v++] = X[Z++], K[v++] = X[Z++], W -= 3;
								W && (K[v++] = X[Z++], W > 1 && (K[v++] = X[Z++]));
							} else {
								Z = v - Y;
								do
									K[v++] = K[Z++], K[v++] = K[Z++], K[v++] = K[Z++], W -= 3;
								while (W > 2);
								W && (K[v++] = K[Z++], W > 1 && (K[v++] = K[Z++]));
							}
						} else if ((P & 64) === 0) {
							V = U[(V & 65535) + (B & (1 << P) - 1)];
							continue r;
						} else {
							o.msg = "invalid distance code", h.mode = t;
							break e;
						}
						break;
					}
				} else if ((P & 64) === 0) {
					V = R[(V & 65535) + (B & (1 << P) - 1)];
					continue t;
				} else if (P & 32) {
					h.mode = n;
					break e;
				} else {
					o.msg = "invalid literal/length code", h.mode = t;
					break e;
				}
				break;
			}
		} while (c < u && v < m);
		W = C >> 3, c -= W, C -= W << 3, B &= (1 << C) - 1, o.next_in = c, o.next_out = v, o.avail_in = c < u ? 5 + (u - c) : 5 - (c - u), o.avail_out = v < m ? 257 + (m - v) : 257 - (v - m), h.hold = B, h.bits = C;
	};
})), Ll = Oe(((r, e) => {
	var t = vr(), n = 15, i = 852, o = 592, l = 0, h = 1, c = 2, u = [
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		13,
		15,
		17,
		19,
		23,
		27,
		31,
		35,
		43,
		51,
		59,
		67,
		83,
		99,
		115,
		131,
		163,
		195,
		227,
		258,
		0,
		0
	], v = [
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		17,
		17,
		17,
		17,
		18,
		18,
		18,
		18,
		19,
		19,
		19,
		19,
		20,
		20,
		20,
		20,
		21,
		21,
		21,
		21,
		16,
		72,
		78
	], g = [
		1,
		2,
		3,
		4,
		5,
		7,
		9,
		13,
		17,
		25,
		33,
		49,
		65,
		97,
		129,
		193,
		257,
		385,
		513,
		769,
		1025,
		1537,
		2049,
		3073,
		4097,
		6145,
		8193,
		12289,
		16385,
		24577,
		0,
		0
	], m = [
		16,
		16,
		16,
		16,
		17,
		17,
		18,
		18,
		19,
		19,
		20,
		20,
		21,
		21,
		22,
		22,
		23,
		23,
		24,
		24,
		25,
		25,
		26,
		26,
		27,
		27,
		28,
		28,
		29,
		29,
		64,
		64
	];
	e.exports = function(k, _, N, T, B, C, R, U) {
		var q = U.bits, j = 0, V = 0, P = 0, W = 0, Y = 0, Z = 0, X = 0, J = 0, K = 0, L = 0, te, oe, be, ke, ve, ge = null, xe = 0, he, ue = new t.Buf16(n + 1), de = new t.Buf16(n + 1), Q = null, ie = 0, _e, Se, Ye;
		for (j = 0; j <= n; j++) ue[j] = 0;
		for (V = 0; V < T; V++) ue[_[N + V]]++;
		for (Y = q, W = n; W >= 1 && ue[W] === 0; W--);
		if (Y > W && (Y = W), W === 0) return B[C++] = 20971520, B[C++] = 20971520, U.bits = 1, 0;
		for (P = 1; P < W && ue[P] === 0; P++);
		for (Y < P && (Y = P), J = 1, j = 1; j <= n; j++) if (J <<= 1, J -= ue[j], J < 0) return -1;
		if (J > 0 && (k === l || W !== 1)) return -1;
		for (de[1] = 0, j = 1; j < n; j++) de[j + 1] = de[j] + ue[j];
		for (V = 0; V < T; V++) _[N + V] !== 0 && (R[de[_[N + V]]++] = V);
		if (k === l ? (ge = Q = R, he = 19) : k === h ? (ge = u, xe -= 257, Q = v, ie -= 257, he = 256) : (ge = g, Q = m, he = -1), L = 0, V = 0, j = P, ve = C, Z = Y, X = 0, be = -1, K = 1 << Y, ke = K - 1, k === h && K > i || k === c && K > o) return 1;
		for (;;) {
			_e = j - X, R[V] < he ? (Se = 0, Ye = R[V]) : R[V] > he ? (Se = Q[ie + R[V]], Ye = ge[xe + R[V]]) : (Se = 96, Ye = 0), te = 1 << j - X, oe = 1 << Z, P = oe;
			do
				oe -= te, B[ve + (L >> X) + oe] = _e << 24 | Se << 16 | Ye | 0;
			while (oe !== 0);
			for (te = 1 << j - 1; L & te;) te >>= 1;
			if (te !== 0 ? (L &= te - 1, L += te) : L = 0, V++, --ue[j] === 0) {
				if (j === W) break;
				j = _[N + R[V]];
			}
			if (j > Y && (L & ke) !== be) {
				for (X === 0 && (X = Y), ve += P, Z = j - X, J = 1 << Z; Z + X < W && (J -= ue[Z + X], !(J <= 0));) Z++, J <<= 1;
				if (K += 1 << Z, k === h && K > i || k === c && K > o) return 1;
				be = L & ke, B[be] = Y << 24 | Z << 16 | ve - C | 0;
			}
		}
		return L !== 0 && (B[ve + L] = j - X << 24 | 4194304), U.bits = Y, 0;
	};
})), Vl = Oe(((r) => {
	var e = vr(), t = Ha(), n = Ga(), i = jl(), o = Ll(), l = 0, h = 1, c = 2, u = 4, v = 5, g = 6, m = 0, y = 1, k = 2, _ = -2, N = -3, T = -4, B = -5, C = 8, R = 1, U = 2, q = 3, j = 4, V = 5, P = 6, W = 7, Y = 8, Z = 9, X = 10, J = 11, K = 12, L = 13, te = 14, oe = 15, be = 16, ke = 17, ve = 18, ge = 19, xe = 20, he = 21, ue = 22, de = 23, Q = 24, ie = 25, _e = 26, Se = 27, Ye = 28, Ne = 29, fe = 30, Re = 31, Ve = 32, ce = 852, ee = 592, Je = 15;
	function ct(b) {
		return (b >>> 24 & 255) + (b >>> 8 & 65280) + ((b & 65280) << 8) + ((b & 255) << 24);
	}
	function ut() {
		this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new e.Buf16(320), this.work = new e.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
	}
	function We(b) {
		var F;
		return !b || !b.state ? _ : (F = b.state, b.total_in = b.total_out = F.total = 0, b.msg = "", F.wrap && (b.adler = F.wrap & 1), F.mode = R, F.last = 0, F.havedict = 0, F.dmax = 32768, F.head = null, F.hold = 0, F.bits = 0, F.lencode = F.lendyn = new e.Buf32(ce), F.distcode = F.distdyn = new e.Buf32(ee), F.sane = 1, F.back = -1, m);
	}
	function dt(b) {
		var F;
		return !b || !b.state ? _ : (F = b.state, F.wsize = 0, F.whave = 0, F.wnext = 0, We(b));
	}
	function ht(b, F) {
		var s, E;
		return !b || !b.state || (E = b.state, F < 0 ? (s = 0, F = -F) : (s = (F >> 4) + 1, F < 48 && (F &= 15)), F && (F < 8 || F > 15)) ? _ : (E.window !== null && E.wbits !== F && (E.window = null), E.wrap = s, E.wbits = F, dt(b));
	}
	function Qe(b, F) {
		var s, E;
		return b ? (E = new ut(), b.state = E, E.window = null, s = ht(b, F), s !== m && (b.state = null), s) : _;
	}
	function _t(b) {
		return Qe(b, Je);
	}
	var vt = !0, Ee, Ke;
	function xt(b) {
		if (vt) {
			var F;
			for (Ee = new e.Buf32(512), Ke = new e.Buf32(32), F = 0; F < 144;) b.lens[F++] = 8;
			for (; F < 256;) b.lens[F++] = 9;
			for (; F < 280;) b.lens[F++] = 7;
			for (; F < 288;) b.lens[F++] = 8;
			for (o(h, b.lens, 0, 288, Ee, 0, b.work, { bits: 9 }), F = 0; F < 32;) b.lens[F++] = 5;
			o(c, b.lens, 0, 32, Ke, 0, b.work, { bits: 5 }), vt = !1;
		}
		b.lencode = Ee, b.lenbits = 9, b.distcode = Ke, b.distbits = 5;
	}
	function gt(b, F, s, E) {
		var a, p = b.state;
		return p.window === null && (p.wsize = 1 << p.wbits, p.wnext = 0, p.whave = 0, p.window = new e.Buf8(p.wsize)), E >= p.wsize ? (e.arraySet(p.window, F, s - p.wsize, p.wsize, 0), p.wnext = 0, p.whave = p.wsize) : (a = p.wsize - p.wnext, a > E && (a = E), e.arraySet(p.window, F, s - E, a, p.wnext), E -= a, E ? (e.arraySet(p.window, F, s - E, E, 0), p.wnext = E, p.whave = p.wsize) : (p.wnext += a, p.wnext === p.wsize && (p.wnext = 0), p.whave < p.wsize && (p.whave += a))), 0;
	}
	function bt(b, F) {
		var s, E, a, p, A, f, x, w, S, H, $, M, rt, Et, se = 0, ne, ye, qe, Ie, Rt, Pt, pe, Ze, Fe = new e.Buf8(4), ft, nt, ar = [
			16,
			17,
			18,
			0,
			8,
			7,
			9,
			6,
			10,
			5,
			11,
			4,
			12,
			3,
			13,
			2,
			14,
			1,
			15
		];
		if (!b || !b.state || !b.output || !b.input && b.avail_in !== 0) return _;
		s = b.state, s.mode === K && (s.mode = L), A = b.next_out, a = b.output, x = b.avail_out, p = b.next_in, E = b.input, f = b.avail_in, w = s.hold, S = s.bits, H = f, $ = x, Ze = m;
		e: for (;;) switch (s.mode) {
			case R:
				if (s.wrap === 0) {
					s.mode = L;
					break;
				}
				for (; S < 16;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if (s.wrap & 2 && w === 35615) {
					s.check = 0, Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, s.check = n(s.check, Fe, 2, 0), w = 0, S = 0, s.mode = U;
					break;
				}
				if (s.flags = 0, s.head && (s.head.done = !1), !(s.wrap & 1) || (((w & 255) << 8) + (w >> 8)) % 31) {
					b.msg = "incorrect header check", s.mode = fe;
					break;
				}
				if ((w & 15) !== C) {
					b.msg = "unknown compression method", s.mode = fe;
					break;
				}
				if (w >>>= 4, S -= 4, pe = (w & 15) + 8, s.wbits === 0) s.wbits = pe;
				else if (pe > s.wbits) {
					b.msg = "invalid window size", s.mode = fe;
					break;
				}
				s.dmax = 1 << pe, b.adler = s.check = 1, s.mode = w & 512 ? X : K, w = 0, S = 0;
				break;
			case U:
				for (; S < 16;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if (s.flags = w, (s.flags & 255) !== C) {
					b.msg = "unknown compression method", s.mode = fe;
					break;
				}
				if (s.flags & 57344) {
					b.msg = "unknown header flags set", s.mode = fe;
					break;
				}
				s.head && (s.head.text = w >> 8 & 1), s.flags & 512 && (Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, s.check = n(s.check, Fe, 2, 0)), w = 0, S = 0, s.mode = q;
			case q:
				for (; S < 32;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				s.head && (s.head.time = w), s.flags & 512 && (Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, Fe[2] = w >>> 16 & 255, Fe[3] = w >>> 24 & 255, s.check = n(s.check, Fe, 4, 0)), w = 0, S = 0, s.mode = j;
			case j:
				for (; S < 16;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				s.head && (s.head.xflags = w & 255, s.head.os = w >> 8), s.flags & 512 && (Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, s.check = n(s.check, Fe, 2, 0)), w = 0, S = 0, s.mode = V;
			case V:
				if (s.flags & 1024) {
					for (; S < 16;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					s.length = w, s.head && (s.head.extra_len = w), s.flags & 512 && (Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, s.check = n(s.check, Fe, 2, 0)), w = 0, S = 0;
				} else s.head && (s.head.extra = null);
				s.mode = P;
			case P:
				if (s.flags & 1024 && (M = s.length, M > f && (M = f), M && (s.head && (pe = s.head.extra_len - s.length, s.head.extra || (s.head.extra = new Array(s.head.extra_len)), e.arraySet(s.head.extra, E, p, M, pe)), s.flags & 512 && (s.check = n(s.check, E, M, p)), f -= M, p += M, s.length -= M), s.length)) break e;
				s.length = 0, s.mode = W;
			case W:
				if (s.flags & 2048) {
					if (f === 0) break e;
					M = 0;
					do
						pe = E[p + M++], s.head && pe && s.length < 65536 && (s.head.name += String.fromCharCode(pe));
					while (pe && M < f);
					if (s.flags & 512 && (s.check = n(s.check, E, M, p)), f -= M, p += M, pe) break e;
				} else s.head && (s.head.name = null);
				s.length = 0, s.mode = Y;
			case Y:
				if (s.flags & 4096) {
					if (f === 0) break e;
					M = 0;
					do
						pe = E[p + M++], s.head && pe && s.length < 65536 && (s.head.comment += String.fromCharCode(pe));
					while (pe && M < f);
					if (s.flags & 512 && (s.check = n(s.check, E, M, p)), f -= M, p += M, pe) break e;
				} else s.head && (s.head.comment = null);
				s.mode = Z;
			case Z:
				if (s.flags & 512) {
					for (; S < 16;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					if (w !== (s.check & 65535)) {
						b.msg = "header crc mismatch", s.mode = fe;
						break;
					}
					w = 0, S = 0;
				}
				s.head && (s.head.hcrc = s.flags >> 9 & 1, s.head.done = !0), b.adler = s.check = 0, s.mode = K;
				break;
			case X:
				for (; S < 32;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				b.adler = s.check = ct(w), w = 0, S = 0, s.mode = J;
			case J:
				if (s.havedict === 0) return b.next_out = A, b.avail_out = x, b.next_in = p, b.avail_in = f, s.hold = w, s.bits = S, k;
				b.adler = s.check = 1, s.mode = K;
			case K: if (F === v || F === g) break e;
			case L:
				if (s.last) {
					w >>>= S & 7, S -= S & 7, s.mode = Se;
					break;
				}
				for (; S < 3;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				switch (s.last = w & 1, w >>>= 1, S -= 1, w & 3) {
					case 0:
						s.mode = te;
						break;
					case 1:
						if (xt(s), s.mode = xe, F === g) {
							w >>>= 2, S -= 2;
							break e;
						}
						break;
					case 2:
						s.mode = ke;
						break;
					case 3: b.msg = "invalid block type", s.mode = fe;
				}
				w >>>= 2, S -= 2;
				break;
			case te:
				for (w >>>= S & 7, S -= S & 7; S < 32;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if ((w & 65535) !== (w >>> 16 ^ 65535)) {
					b.msg = "invalid stored block lengths", s.mode = fe;
					break;
				}
				if (s.length = w & 65535, w = 0, S = 0, s.mode = oe, F === g) break e;
			case oe: s.mode = be;
			case be:
				if (M = s.length, M) {
					if (M > f && (M = f), M > x && (M = x), M === 0) break e;
					e.arraySet(a, E, p, M, A), f -= M, p += M, x -= M, A += M, s.length -= M;
					break;
				}
				s.mode = K;
				break;
			case ke:
				for (; S < 14;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if (s.nlen = (w & 31) + 257, w >>>= 5, S -= 5, s.ndist = (w & 31) + 1, w >>>= 5, S -= 5, s.ncode = (w & 15) + 4, w >>>= 4, S -= 4, s.nlen > 286 || s.ndist > 30) {
					b.msg = "too many length or distance symbols", s.mode = fe;
					break;
				}
				s.have = 0, s.mode = ve;
			case ve:
				for (; s.have < s.ncode;) {
					for (; S < 3;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					s.lens[ar[s.have++]] = w & 7, w >>>= 3, S -= 3;
				}
				for (; s.have < 19;) s.lens[ar[s.have++]] = 0;
				if (s.lencode = s.lendyn, s.lenbits = 7, ft = { bits: s.lenbits }, Ze = o(l, s.lens, 0, 19, s.lencode, 0, s.work, ft), s.lenbits = ft.bits, Ze) {
					b.msg = "invalid code lengths set", s.mode = fe;
					break;
				}
				s.have = 0, s.mode = ge;
			case ge:
				for (; s.have < s.nlen + s.ndist;) {
					for (; se = s.lencode[w & (1 << s.lenbits) - 1], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(ne <= S);) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					if (qe < 16) w >>>= ne, S -= ne, s.lens[s.have++] = qe;
					else {
						if (qe === 16) {
							for (nt = ne + 2; S < nt;) {
								if (f === 0) break e;
								f--, w += E[p++] << S, S += 8;
							}
							if (w >>>= ne, S -= ne, s.have === 0) {
								b.msg = "invalid bit length repeat", s.mode = fe;
								break;
							}
							pe = s.lens[s.have - 1], M = 3 + (w & 3), w >>>= 2, S -= 2;
						} else if (qe === 17) {
							for (nt = ne + 3; S < nt;) {
								if (f === 0) break e;
								f--, w += E[p++] << S, S += 8;
							}
							w >>>= ne, S -= ne, pe = 0, M = 3 + (w & 7), w >>>= 3, S -= 3;
						} else {
							for (nt = ne + 7; S < nt;) {
								if (f === 0) break e;
								f--, w += E[p++] << S, S += 8;
							}
							w >>>= ne, S -= ne, pe = 0, M = 11 + (w & 127), w >>>= 7, S -= 7;
						}
						if (s.have + M > s.nlen + s.ndist) {
							b.msg = "invalid bit length repeat", s.mode = fe;
							break;
						}
						for (; M--;) s.lens[s.have++] = pe;
					}
				}
				if (s.mode === fe) break;
				if (s.lens[256] === 0) {
					b.msg = "invalid code -- missing end-of-block", s.mode = fe;
					break;
				}
				if (s.lenbits = 9, ft = { bits: s.lenbits }, Ze = o(h, s.lens, 0, s.nlen, s.lencode, 0, s.work, ft), s.lenbits = ft.bits, Ze) {
					b.msg = "invalid literal/lengths set", s.mode = fe;
					break;
				}
				if (s.distbits = 6, s.distcode = s.distdyn, ft = { bits: s.distbits }, Ze = o(c, s.lens, s.nlen, s.ndist, s.distcode, 0, s.work, ft), s.distbits = ft.bits, Ze) {
					b.msg = "invalid distances set", s.mode = fe;
					break;
				}
				if (s.mode = xe, F === g) break e;
			case xe: s.mode = he;
			case he:
				if (f >= 6 && x >= 258) {
					b.next_out = A, b.avail_out = x, b.next_in = p, b.avail_in = f, s.hold = w, s.bits = S, i(b, $), A = b.next_out, a = b.output, x = b.avail_out, p = b.next_in, E = b.input, f = b.avail_in, w = s.hold, S = s.bits, s.mode === K && (s.back = -1);
					break;
				}
				for (s.back = 0; se = s.lencode[w & (1 << s.lenbits) - 1], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(ne <= S);) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if (ye && (ye & 240) === 0) {
					for (Ie = ne, Rt = ye, Pt = qe; se = s.lencode[Pt + ((w & (1 << Ie + Rt) - 1) >> Ie)], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(Ie + ne <= S);) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					w >>>= Ie, S -= Ie, s.back += Ie;
				}
				if (w >>>= ne, S -= ne, s.back += ne, s.length = qe, ye === 0) {
					s.mode = _e;
					break;
				}
				if (ye & 32) {
					s.back = -1, s.mode = K;
					break;
				}
				if (ye & 64) {
					b.msg = "invalid literal/length code", s.mode = fe;
					break;
				}
				s.extra = ye & 15, s.mode = ue;
			case ue:
				if (s.extra) {
					for (nt = s.extra; S < nt;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					s.length += w & (1 << s.extra) - 1, w >>>= s.extra, S -= s.extra, s.back += s.extra;
				}
				s.was = s.length, s.mode = de;
			case de:
				for (; se = s.distcode[w & (1 << s.distbits) - 1], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(ne <= S);) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if ((ye & 240) === 0) {
					for (Ie = ne, Rt = ye, Pt = qe; se = s.distcode[Pt + ((w & (1 << Ie + Rt) - 1) >> Ie)], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(Ie + ne <= S);) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					w >>>= Ie, S -= Ie, s.back += Ie;
				}
				if (w >>>= ne, S -= ne, s.back += ne, ye & 64) {
					b.msg = "invalid distance code", s.mode = fe;
					break;
				}
				s.offset = qe, s.extra = ye & 15, s.mode = Q;
			case Q:
				if (s.extra) {
					for (nt = s.extra; S < nt;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					s.offset += w & (1 << s.extra) - 1, w >>>= s.extra, S -= s.extra, s.back += s.extra;
				}
				if (s.offset > s.dmax) {
					b.msg = "invalid distance too far back", s.mode = fe;
					break;
				}
				s.mode = ie;
			case ie:
				if (x === 0) break e;
				if (M = $ - x, s.offset > M) {
					if (M = s.offset - M, M > s.whave && s.sane) {
						b.msg = "invalid distance too far back", s.mode = fe;
						break;
					}
					M > s.wnext ? (M -= s.wnext, rt = s.wsize - M) : rt = s.wnext - M, M > s.length && (M = s.length), Et = s.window;
				} else Et = a, rt = A - s.offset, M = s.length;
				M > x && (M = x), x -= M, s.length -= M;
				do
					a[A++] = Et[rt++];
				while (--M);
				s.length === 0 && (s.mode = he);
				break;
			case _e:
				if (x === 0) break e;
				a[A++] = s.length, x--, s.mode = he;
				break;
			case Se:
				if (s.wrap) {
					for (; S < 32;) {
						if (f === 0) break e;
						f--, w |= E[p++] << S, S += 8;
					}
					if ($ -= x, b.total_out += $, s.total += $, $ && (b.adler = s.check = s.flags ? n(s.check, a, $, A - $) : t(s.check, a, $, A - $)), $ = x, (s.flags ? w : ct(w)) !== s.check) {
						b.msg = "incorrect data check", s.mode = fe;
						break;
					}
					w = 0, S = 0;
				}
				s.mode = Ye;
			case Ye:
				if (s.wrap && s.flags) {
					for (; S < 32;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					if (w !== (s.total & 0xffffffff)) {
						b.msg = "incorrect length check", s.mode = fe;
						break;
					}
					w = 0, S = 0;
				}
				s.mode = Ne;
			case Ne:
				Ze = y;
				break e;
			case fe:
				Ze = N;
				break e;
			case Re: return T;
			case Ve:
			default: return _;
		}
		return b.next_out = A, b.avail_out = x, b.next_in = p, b.avail_in = f, s.hold = w, s.bits = S, (s.wsize || $ !== b.avail_out && s.mode < fe && (s.mode < Se || F !== u)) && gt(b, b.output, b.next_out, $ - b.avail_out) ? (s.mode = Re, T) : (H -= b.avail_in, $ -= b.avail_out, b.total_in += H, b.total_out += $, s.total += $, s.wrap && $ && (b.adler = s.check = s.flags ? n(s.check, a, $, b.next_out - $) : t(s.check, a, $, b.next_out - $)), b.data_type = s.bits + (s.last ? 64 : 0) + (s.mode === K ? 128 : 0) + (s.mode === xe || s.mode === oe ? 256 : 0), (H === 0 && $ === 0 || F === u) && Ze === m && (Ze = B), Ze);
	}
	function d(b) {
		if (!b || !b.state) return _;
		var F = b.state;
		return F.window && (F.window = null), b.state = null, m;
	}
	function D(b, F) {
		var s;
		return !b || !b.state || (s = b.state, (s.wrap & 2) === 0) ? _ : (s.head = F, F.done = !1, m);
	}
	function I(b, F) {
		var s = F.length, E, a, p;
		return !b || !b.state || (E = b.state, E.wrap !== 0 && E.mode !== J) ? _ : E.mode === J && (a = 1, a = t(a, F, s, 0), a !== E.check) ? N : (p = gt(b, F, s, s), p ? (E.mode = Re, T) : (E.havedict = 1, m));
	}
	r.inflateReset = dt, r.inflateReset2 = ht, r.inflateResetKeep = We, r.inflateInit = _t, r.inflateInit2 = Qe, r.inflate = bt, r.inflateEnd = d, r.inflateGetHeader = D, r.inflateSetDictionary = I, r.inflateInfo = "pako inflate (from Nodeca project)";
})), Ja = Oe(((r, e) => {
	e.exports = {
		Z_NO_FLUSH: 0,
		Z_PARTIAL_FLUSH: 1,
		Z_SYNC_FLUSH: 2,
		Z_FULL_FLUSH: 3,
		Z_FINISH: 4,
		Z_BLOCK: 5,
		Z_TREES: 6,
		Z_OK: 0,
		Z_STREAM_END: 1,
		Z_NEED_DICT: 2,
		Z_ERRNO: -1,
		Z_STREAM_ERROR: -2,
		Z_DATA_ERROR: -3,
		Z_BUF_ERROR: -5,
		Z_NO_COMPRESSION: 0,
		Z_BEST_SPEED: 1,
		Z_BEST_COMPRESSION: 9,
		Z_DEFAULT_COMPRESSION: -1,
		Z_FILTERED: 1,
		Z_HUFFMAN_ONLY: 2,
		Z_RLE: 3,
		Z_FIXED: 4,
		Z_DEFAULT_STRATEGY: 0,
		Z_BINARY: 0,
		Z_TEXT: 1,
		Z_UNKNOWN: 2,
		Z_DEFLATED: 8
	};
})), Wl = Oe(((r, e) => {
	function t() {
		this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
	}
	e.exports = t;
})), ql = Oe(((r) => {
	var e = Vl(), t = vr(), n = Xa(), i = Ja(), o = Oi(), l = Ya(), h = Wl(), c = Object.prototype.toString;
	function u(m) {
		if (!(this instanceof u)) return new u(m);
		this.options = t.assign({
			chunkSize: 16384,
			windowBits: 0,
			to: ""
		}, m || {});
		var y = this.options;
		y.raw && y.windowBits >= 0 && y.windowBits < 16 && (y.windowBits = -y.windowBits, y.windowBits === 0 && (y.windowBits = -15)), y.windowBits >= 0 && y.windowBits < 16 && !(m && m.windowBits) && (y.windowBits += 32), y.windowBits > 15 && y.windowBits < 48 && !(y.windowBits & 15) && (y.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new l(), this.strm.avail_out = 0;
		var k = e.inflateInit2(this.strm, y.windowBits);
		if (k !== i.Z_OK) throw new Error(o[k]);
		if (this.header = new h(), e.inflateGetHeader(this.strm, this.header), y.dictionary && (typeof y.dictionary == "string" ? y.dictionary = n.string2buf(y.dictionary) : c.call(y.dictionary) === "[object ArrayBuffer]" && (y.dictionary = new Uint8Array(y.dictionary)), y.raw && (k = e.inflateSetDictionary(this.strm, y.dictionary), k !== i.Z_OK))) throw new Error(o[k]);
	}
	u.prototype.push = function(m, y) {
		var k = this.strm, _ = this.options.chunkSize, N = this.options.dictionary, T, B, C, R, U, q = !1;
		if (this.ended) return !1;
		B = y === ~~y ? y : y === !0 ? i.Z_FINISH : i.Z_NO_FLUSH, typeof m == "string" ? k.input = n.binstring2buf(m) : c.call(m) === "[object ArrayBuffer]" ? k.input = new Uint8Array(m) : k.input = m, k.next_in = 0, k.avail_in = k.input.length;
		do {
			if (k.avail_out === 0 && (k.output = new t.Buf8(_), k.next_out = 0, k.avail_out = _), T = e.inflate(k, i.Z_NO_FLUSH), T === i.Z_NEED_DICT && N && (T = e.inflateSetDictionary(this.strm, N)), T === i.Z_BUF_ERROR && q === !0 && (T = i.Z_OK, q = !1), T !== i.Z_STREAM_END && T !== i.Z_OK) return this.onEnd(T), this.ended = !0, !1;
			k.next_out && (k.avail_out === 0 || T === i.Z_STREAM_END || k.avail_in === 0 && (B === i.Z_FINISH || B === i.Z_SYNC_FLUSH)) && (this.options.to === "string" ? (C = n.utf8border(k.output, k.next_out), R = k.next_out - C, U = n.buf2string(k.output, C), k.next_out = R, k.avail_out = _ - R, R && t.arraySet(k.output, k.output, C, R, 0), this.onData(U)) : this.onData(t.shrinkBuf(k.output, k.next_out))), k.avail_in === 0 && k.avail_out === 0 && (q = !0);
		} while ((k.avail_in > 0 || k.avail_out === 0) && T !== i.Z_STREAM_END);
		return T === i.Z_STREAM_END && (B = i.Z_FINISH), B === i.Z_FINISH ? (T = e.inflateEnd(this.strm), this.onEnd(T), this.ended = !0, T === i.Z_OK) : (B === i.Z_SYNC_FLUSH && (this.onEnd(i.Z_OK), k.avail_out = 0), !0);
	}, u.prototype.onData = function(m) {
		this.chunks.push(m);
	}, u.prototype.onEnd = function(m) {
		m === i.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = t.flattenChunks(this.chunks)), this.chunks = [], this.err = m, this.msg = this.strm.msg;
	};
	function v(m, y) {
		var k = new u(y);
		if (k.push(m, !0), k.err) throw k.msg || o[k.err];
		return k.result;
	}
	function g(m, y) {
		return y = y || {}, y.raw = !0, v(m, y);
	}
	r.Inflate = u, r.inflate = v, r.inflateRaw = g, r.ungzip = v;
})), Zl = Ai(Oe(((r, e) => {
	var t = vr().assign, n = Ul(), i = ql(), o = Ja(), l = {};
	t(l, n, i, o), e.exports = l;
}))()), aa = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Zr = /* @__PURE__ */ new Uint8Array(256);
for (var yn = 0; yn < aa.length; yn++) Zr[aa.charCodeAt(yn)] = yn;
var Hl = function(r) {
	var e = r.length * .75, t = r.length, n, i = 0, o, l, h, c;
	r[r.length - 1] === "=" && (e--, r[r.length - 2] === "=" && e--);
	var u = new Uint8Array(e);
	for (n = 0; n < t; n += 4) o = Zr[r.charCodeAt(n)], l = Zr[r.charCodeAt(n + 1)], h = Zr[r.charCodeAt(n + 2)], c = Zr[r.charCodeAt(n + 3)], u[i++] = o << 2 | l >> 4, u[i++] = (l & 15) << 4 | h >> 2, u[i++] = (h & 3) << 6 | c & 63;
	return u;
}, Gl = function(r) {
	for (var e = "", t = 0; t < r.length; t++) e += String.fromCharCode(r[t]);
	return e;
}, Qa = function(r) {
	return Gl(Zl.default.inflate(Hl(r)));
}, Xl = function(r, e, t) {
	for (var n = "", i = 0, o = e - r.length; i < o; i++) n += t;
	return n + r;
}, Yl = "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", Jl = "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", Ql = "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", $l = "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", ef = JSON.parse("\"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\""), tf = JSON.parse("\"eJyNnVtzG0eyrf8KA0/7RMhzRIq6+U2+zMX2mJYsEuJMzANEtihsgYQMEITaO/Z/P41CV+bKlaug86JQf6uArsrKXNVX8H8m3y9vb7u7+8m3k4t/btazm+7o+PT0xcnRsxdPXzybPJr8dXl3/+vsthsa/L1bPHT386vZN98tF9dn7xfzPzbdrslmseAmR7smR9Bmdjtf9NxqEKbd/Objbve7Dwzb/7ifLeZXr+5uFkPLb45PBrL+6/xLd/3b/P7q4+Tb+9WmezT5/uNsNbu671a/d7vP/vjlvru77q7fLG9nd2Onv/tu+WXy7b+/OX5++uibk5MXj46Pj08fvXx28p9Hk/Oh8Woxv+t+W67n9/Pl3W5Xjx+D8Pbj/OrTXbdeT759OvCLbrUuzSaPH5/85fHjx8NOfl0OQ9gN5/vl5361G8XRf139n6Pjly+ePtr9+7z8+3L378vH5d/nR6+ul++7o9/79X13uz76x93VcvV5uZrdd9d/OTp6tVgcvdl9z/roTbfuVg8D9YDO10ezo/vV7Lq7na0+HS0/HP0yv1ve95+7b4ZGi6NXfzua3V3/3+XqaD58wXrzfj2/ns9W8279l6GzPw67up7f3fx+9bErc1B68vv98JHZ6rqqQ8PvZ5//Pk7J8+MXjybv6tbTJ8NcvFpf7QK9GsUfOtv+5uTx80eT3++v/z6dfHu8E4f/X+z+f/p4P1//7O5X86shoP/+n8n03eTbk+dDo1+Hrqw/z4Y4/u+jPX7y5Mked1+uFrNb46fDPBb+x2Y5xOv9wpSnT5/tlbvN7fvdRN3cZe16uVjMVsZfDBNT+OdudbXL/yo8PznZC7PbQVoP8THJOlx6UGY89/rzbNXdLboPLYk+VrsxW+++cf3JO/5iHO7nxWadu3A1lO0s7+Jj//ljd5ebD0OZL8VI1ovZ+mMO1p/dapnp8q7L8H4rWt5/XHWi7YflZiXo/EG0Xc+/CNg9dGJuuxBTT4f5nUirq+VieZfxurudR8lmYLGzgUS7PzazRcY3q24oZx/ms+PjmjTdulhNVV4+fzrOvci+Vxl9l9H3Gf3ge372fI9+zJ35q3+wpsLf8nf9PSfMP3KYf8of/Dnv8RcvvRryf+YP/pr7dZYH9Ftu9Tp/15v8wd9zv97mD57nD174rJ2OEz3Nrd5ldJn3+K+cfO+HxexTdx9sw0L+ftBinfLnoqdYKs7WV/P51Xx1tbnNs7bZ2fZ6WH+6vMfib6Ez9rFZHs/73Ooqt7rOrURxfsgfvMnoY+7yPKP/znv8lFt5CduScJv3eJfRMqPPouqz1QsLXOdI3Ofv2uQPPuRK2OZWwkl7R7vjnmL6uau7/IqJcPLicc3KVaP9oWy8ny+um0v99XIrzD2szh6x+3Kc5slxXCvuw+7AEH3Wx6zWjg+L5Wou+LprfMvVZjUs41cewJMnWDbreTl0TdGtRy26rG4280G5Xd7rI4edXL74K3IMvSXOh7lg4vhpOJSThwPXs5ubTqTtnuOhGB1w7OauW3Wi9odjodnNavYZTO1pzazhdKITPujhfT9bH4jwYXWljxVsAqI+nBSMnx8Oseef1/O1kIax3n9cbsKxYlr2Q3L7zK1mD6IeZlebe3XoUrz8w6L7krVGZd3OrlbqcOf9qlM7vl7ez65Cxbk0H2YSA2DKCuvQO9tdDyFVx6ibu5vZanO7mG3EbpY3w2HmJ/F1MxwHzMttyFkXXvlhz5PnI1uurj8Mx3nhwNCPUOIi6wcgkfsezmAPz57aHm4Hp9sscBe2sszEYnu9K/r1Wixgi7hjX3kityOSpRjUUJ/DKfGQ9+Ic4h9pSt0JYgb68h/zxpcmOan+dXH2/Ogo96AuF9fzhzkktH8k9swPmEVxeLcbHzo/9KG+EYN1OfeiMoGh5q/0/YVScdyeiBnVg38m9s5ngj7gZwFpJ37OMHgEnIScVCdWA33+5HkVx6seYlfkOr52xjzwUeq4/Ko64OXRytFoqn6kL4djp1Ktb4vGCuFMVgkZooe5Zk/0w9e499OX9dRz+Wd3dyMy903chZ/FqUF6chwskkOZ+4oXEjuabYz1isfq5z85chbVtx+XKzGqM9q7h4GqwE70qOBP6yJGYbNqoh14xPTiVi5wrDflKGcl+htT0KPY4tFWzQRvN4v7+edFL/rVKP+3cYCWSMPx1v18trief/iQ56pvW8OvcT+esCJZvDYOptmBVactXTXGe9eywVbG/BoD5Ish1T9efhuOGPAanJ0CrZafujs8ETJzXHU383U89PUSjZMNy3Gui3qosd4MVR3ORzzYdAxphdmIzLKV6v9qfOBfVOGnL+uxa7nSFa+DWZx/vP+Y4fdNA1wo37Kx3DdMpmuuji3hVevw4UBWxgD7+XKrNHjf5gqtGWktPa1ldN3ac65j2/fBwxJeMetxQbe4FwZ+H0zaPXG7POCIqWv2dbcbMZLGGr6Ux5leC3zwY1ef4hHOiyen4ONDAq+GRF7n7/ud8/W0Tv6isZD8fHD9/SVOnJ9K2H0dZYrJFtwyYpict2r8l9hti8MQtY+zBSwNtch3pyaxwn0u1BJgvhwPmzzVvjKBjVLoWgO6iWaKAxqnVc2qPhv5XR4gWgbLnltCXA820amMbSz531MnbOEitzk1O7+eXymj/SF+ERyYHTrc/ZUOa627jXl7czivD+7rVeM7XzVNOp4O2AzE73EjPnBA+WNruad9+yVieXZnB2TxSMC+7WAp0ASZXx7c02J5s5vvu6UI97Jtppu8jtUMGr6qUck3Bye3g5XcY95I3zu5jtvFnbt80Oye31ruftzs7kb+59Hk525199tsvtrdQ/735NXubvXk0Tenj//zaNzau0dA+35GNJo6wr8NW099a+8qAeHAUDgL33OWu4BLb+A2VYHu6z+g4DxBGUMW2P7qUED7wkH0Omy9HbZe+laNGaIwehfOQyzO6+gBhdEDh9EDraMHRKMHxUYPbKzrwIqdILkYtl7Y1nTYemZbl8PW8bFv1iEhg74D3gybT3yrfhBQiAVw+D6gNRaAKBagWCyAWSyAjbFw8hAyYRu0Pm7lEfW552MjLE1DVBzGqUidc6VWBcrVENWscVm4VT3L380lbFzVsYm5mE2iijauy9pkrm0TqMCNU5VX/jojqHdDVPTOVeVX9TxHlD3AuDICE7MbmESWYFz7gslsDiawQ5gQbaJi8IqKwDAqQtcwxtZhgvCPqoGJGKK6M67sxMR2ZbKxGNfuYjJbjAnsMyZEs6n4ISfkNrfqBWoEQrjQaAboQoaovo2TCzlnF6oKuJAhciHj0oWqepa/m13IuHIhE7MLmUQuZFy7kMnsQiaQCxknF6r8dUbgQobIhZwrF6rqeY4ou5Bx5UImZhcyiVzIuHYhk9mFTGAXMiG6UMXgQhWBC1WELmSMXcgE4UJVAxcyRMVnXLmQie3KZBcyrl3IZHYhE9iFTIguVPFDTshtbtUL1AiEcCEMDVpR5FTpUSRTIpGdKchgT5GTR0VRGlVoctbYH1tWFJVvxRbZvKJODhZFbWOxDXtZVMnQokiuFsTXDQ7+FjmZHInK6UKT88a8sOdFURlfbJHdL+pkgVHUPhjbsBlGlR0xqtEWgwbeGDgYZODoklFgq4yq8MvQAEwzcjKMKCr7jC2+4itspFHUbhrbsKVGlX01qtFcg/bQqItto33f4ofiJ1zXCXouUjIqlMhvg8RuCyJ4LVJyWpSkz0KDM7kf9liUlMOinv0VVXJXlLS3Ygt2VtTIV1EiVwXptaTgqEjJT4Ok3BQanMvYs5OipHwU9eyiqJKHoqQdFFuwf6LG7ola9E5QwDmBgm8CRddEzJ6JmnBMkMEvkVK1o6S8EvWDXsA+iZJ2SWzBHokaOyRq0R9BeZAZvpVte03bkRKuOI4eLdEQmYpxMkPn7IRVARs0RB5oXBpgVc/yd7P1GVe+Z2I2PZPI8YxruzOZvc4EMjrj5HKVv84I/M0QmZtz5WxVPc8RZU8zrgzNxOxmJpGVGdc+ZjKbmAnsYCZE+6oYvKsiMK6K0LWMsWWZIPyqamBWhqj+jCubMrFdmWxQxrU7mczWZAL7kgnRlCp+yAm5za16gRqBEC5U+4o25Iwq3AUyIhDYiUwCK3JGXuSCNCOTz8T3sx25oPzI1WxIrpEjuaAtyXX2JFfIlFwgVzLhtWDgS87ImEBQzmTyuYgve5MLypxcze7kGtmTC9qfXGeDcoUdypVoUcbBo4yBSRlDl3LINuWK8CkTwaicUYG6oKzK1QP1y2blgnYr19muXGG/ciUalvEHkatb0a5XrBUT4Vq1Y+hazsgIXCDXAoFdyyRwLWfkWi5I1zL5THw/u5YLyrVcza7lGrmWC9q1XGfXcoVcywVyLRNeCwau5YxcCwTlWiafi/iya7mgXMvV7FqukWu5oF3LdXYtV9i1XImuZRxcyxi4ljF0LYfsWq4I1zIRXMsZVagLyrVcPVC/7FouaNdynV3LFXYtV6JrGX8QuboV7XrFWjERrrUaf9HDd1cJmUDF5FeG2a1GAbyqEnKqiqVPjeJZ+l72qIqVQ1Ut+1NVyJ0q1t5UVXamysmXKiZXGvHrRMCRKiE/MqzcaBTPUwzZiSpWPlS17EJVIQ+qWDtQVdl/Kmf3qTx6z0jBeUYCvjMSdJ2K2HMqF44zSuA3lVBlVay8pmrNmmOfqVi7TFXZYypnh6k8+stIH1LWbVObPhM9euEqY66jrRiiwjVOxuKcnaUqYC2GyFuMS3Op6ln+brYX48pfTMwGYxI5jHFtMSazx5hAJmOcXKby1xmBzxgio3GunKaq5zmi7DXGldmYmN3GJLIb49pvTGbDMYEdx4RoORWD51QEplMRuo4xth0ThO9UDYzHENWecWU9JrYrk83HuHYfk9l+TGD/MSEaUMUPOSG3uVUvUCMQ2YW+G+iruBU/W1B1DEAipIXrPcRAFkRBKoziU1gITSG1fB3tquvYtyydHIXuAscEc1q7C4imHBQbCDAbCLBxIHvywxj3U9+KbvoDxh2Q8NYfKO5Ao6P+EOIOzLoLbOwukGibP4wl71vTsLUr9Oe+VUcHCLrsdP97bHVyd2T8yTVDo/9i+AxRDI1TII2raJqYQ2oSxdU4B9cEjrAJMcyGKdaVX2Q0zQhCb4jibzxPQpVoJipO01FeCIzTURFPR+U8HZXL6aiimI4q8XRUnqajCmk6qkDTUTFPx8gvMppmhNNREU9H5WI6RomnY8Q0HX8dZ+KFb9VdAarxBxRCDxw6BLQGHJDFGpiFGdgYYSA1uI524zzxrToCQHUEgMIIgMMIgNYRALIRALMRABtHAKSOwFGdrePHhmymRvbTOFUnvhUH+hNOFSAx0J9oqoDGgf4UpgoYDfQnmCogcaA/wUCd2DgdbeJWHuamMaaNHNMmj4kPyUARo92I0W7CaH+e7E95nvhWPC4qSBwEFZ4OggqNB0EFyQPJotDhUWH1fAZQPBbaoXLc8tS27FjIUT2BQRQOj5zj4RFQe000YDtqcuTHRs782MjYcjcC37JIO4qRdo6RdmqRdsSRdsUj7cwi7cgibWgT4r7J+aHOO36eqFOOnyfpbONnkdWgiPzg04ufJ3xmsSO9LVBlKy7RBaWFNryLH+qCBAoBqSoa1CQHhhpQjEjV4aJGHDmSqchIpXqLKiQ/CVSFpFJBsipqk5rkMuUGuWKpBRUvqVzHJHNJRxmqmwQqdFJVzVOTXP7UgJyAVG0K1Ij9gWSyClLJNaK6aSUSewmpXy8k4TDU4GAhNXyHGh0upORGJEdjiiJ4FAlkV6Qm5/plgtfwyla8fLdH4srdTtgd3o+XnXabUztG3W2VC1knvmklDgzr0nH8Bc1BOo2S4H6N55dJurzzy0Rd2fklv6PqiIJw8B1VUzEc+Abni4gwMPkNThZEiKrWilPQW2KfA8Fha7/1+EvMK4ggCRRHVlU0YxuMaVQgslHA+JLCUSZZxDq2aEVctDrcpG+FkuegXcBjg9FecQ4MUfSdq7hXFSNeGcS6IoyyMY6vCSKyVWvFNOgtsc+B4AgaT7EbjtPKCeZT34q3HAqKd4MKEjcgCk/3HgqNtx0KolsKhdHdhMLCjYRC6nrp6K2Z+RnOOaIw3S5chO+Zhq13Ycuv0JxN0sWZs4m6LrOj9dzXd2nnviOqFgPTYIjmwjhNiHE1KybmqTGJ5sc4T5IJPFMmxOkyTHOG6w6FgWevse6QepG/e5rRu4xgWtNCxDxPcJVolivmqQ4vU8F8R06THkWa+Siq6Y8tcg5EnRIhipwNUeWUiGrMi6hRcqT3OlX0OE0Ovdepmlw09jdt8HcNDvmjX2+UYs6koFM6BY1zCl5EgYxCSvmEEmUTSiqXUM+ZhCrlEUqcRahxDqEWMwgVyh96hy3HiXOn/Q5bbnAh9zOV9J2kkDHq1S4h5WwBlXIFFM6U+qYApIkhyhHjlCDGVXaYmFPDJMoL45wUJnBGmBDTwTDlAr7sQ2HgLGi87EPqRf7uaUbvMoJpT+/GMM8TXiWa7Yp5quO5Oc44KzTxLNP8s6zSgNvkbOAWlBQsc26wzinCeswUVilhSH7bjCmnT5JVFlGji+Z+p03lXVOBDGOFEo3lnG/UgtKOVM4+e7of8s4ZZZwLlGsuqCxzNeeXa5RZLnBOucLZ5ErMI+eUQeFFHo4IZ03rRR6WL8T3TwV7JxjkRX7fJQk5F0yjLDDO819PN2H6DdHsG6fJN67m3sQ89SbRzBvniTeB592EOO2GadbxGgSFgee8cQ2C1Iv83dOM3mUE050uSjDPk10lmuuKearrU2Mw1YZoqo3TVBtXU21inmqTaKqN81SbwFNtQpxqwzTV+OAnhYGnuvHgJ6kX+bunGb3LCKY6PSfJPE91lWiqK6ap/m2c5fHJhN9whpHV2UVGT9a5EB6tc+zP1jmDR+gcwjN0Du0hOkd1BoH5czJlK14xKyg+0ViQuKtSeLquVmi8f1IQ3Q8pjG6CFBbufBQS7yr+BvM2Xk3codigy4Oy+4iI9KA6OahwmxBwHmsnxtqJsS5Ditn9PkDika/C062cQuODXgXJh8OLQk9/FRYfCS8oPtv1G1bHGP3XE3zEtGzFR0wLEo+YFp4eMS00PmJakHzEtCj0iGlh9IhpYeER09eeRj6MOrQ9eTPZ382HrfhsTkHi2ZzC07M5hcZncwqSz+YUhZ7NKaxOEaD42NGb0Z9hq2Y+ouDKLpzHrTze88Z4z+V4z/N4eSJBEeM9p2eR3sBEOvFl5M0EHzJ8M64Url3GpfkNrQ8jrVcxYfYNUUiMq7iYmINjEkXIuA6TyRwrEyhBjFOW4HVoRpQvjevQpJ4L1IiVzCET27HibDJ+OFYpr0zg5DIhZli+1G4Icg2vq1Mrzjp1XX2U6oPEkHqGKJzGVThNzOE0icJpXIfTZA6nCZR6xin1Kn8rEKWec5V6VT0XqBErmXomtmPFqWf8cKxS6pnAqWdCTD18tJ0yBFIPH22nVpx66tH2KqXn2E6kwKE98BybbiLCrJ9j02oj5I3n2LTMqaqfY5Pq26bAyXvoeQfZ5rwpHIy5TurY5GsxTwke1f+fmOdkj3JK+ShT4qcHQWSWYhGk50DkJ1JBNJ8C2TcYpruc/b30rfoNgOoZE6AwKcBhD0Br+AFZOIFZDIGNgQNS89eRv6D6FksYkDjVeEvFCjSearwVZQkKnWq8xQIEFE81dmh3jvfCt+K7GgXFdzUKEu9qFJ7e1Sg0vqtREL2rURi9q1FYeFejkPiuxg5dLRc08nru6m12n3jmW3WUgKqxIMJRAodRIoVTV8B18IBs8MBs8M4+9p8/duWc68TYMoxqmWdr2ZiapZyaZZ4aPp0FRUyanc4CyjNkp7OOVnErD2QVvdyFdXc7z1O+CaW4yfaxaXjFRnrFJnsFP5IKinCRjXCRTXKRbZjwPm7lJO1z5uG7iC8JURDSu4jMVYTUu4gsUazyu4gscGz4XUTG5LV4/H5KiFxXH7+zmP03Hb8z106cj99ZIE9Ox+/EwcUMUa0YJ582rhzBxGwLJpE3GGcbMIEN3ITo4obJKPy1z4UKHZl6xV2uBbZ34+TxzoXRm9iuOWX5ppHvG2fzN4FXgCqkZaAKyxwMXhCMH8oBsTSY1MiBxiJhcitFeLkw3kgFXjgqXwnUGLpeR6oqFpMqwYpiqOGocm0xse2cvMoY10uNyS1jTYuOCdpYtznbeoEa5aRWo3Cgj2tSFDiOUeX1Kaoy1rGJiHhswHGPagpvlFOQo0yhjiKvZOlywKkUeFU7cDlANxErnL4coNXGate4HKBlXvn05QCpou1HgYs+qrwiRlV6YmwinDE2YH+MarLBKKf1Msq0akaRDTOo7GgkxnU0vkjXquW0pkaVV1ZS1foam3zNS+RaG1vwihvVtO5GOa2+Qc5rcHzJrhXOtB5H9esZqNbm2OBgBrbW6djocJqmNTuqBxMxrd9BXTWFg2FrrOihjVrXQwNc3aNwcG3SK31s8rXVJ636UW2s/bHR4SUqHwdE+dAStW3VQN8UDlpDPko4n+ATPed4PAAoPsdznlZ+4Ol64jmu8YDomZ3zsJoDC0/qnOO67aja6BMj9EMo9XoyjrXx6o1zGvWhV29czONvvHrjnCPRevXGhRiTxqs3xik66ZWVkTdeWSFOwTr0ygqJKmxfeWWFdArgwVdWSOVQHnhlhTQKqnx7Q0WQwyvf3giUQtt+eyNIKqwH394IKoX0wNsbQeNwNt/eCAqFUrzakGPFYcyvNjiiADZebXCuQtd+tcElClrr1QYXOFz61QbHFCh+JYBCwSFqvhKQFArY4VcCkqzC99VXAlILCuZXXglIOof24CsBSaVAN56F13HlsItn4YFRqFvPwoOgwnvgWXjQKKTNZ+FB4TA2noUHTqFLj45zVDhc9hPbEC5nFC4XKFwuqHC5msPlGoXLBQ6XKxwuV2K4nFO4TKBwGedwjb8cDMGqhEJVMQWqYhWmquUgVYVCVDEHqHIOT+UxOJVSaEZMgRkpheViDMkL34qnKxcYCkDibO+CQgA0ntddhKEDo2sIFzBkIPEkbYf8Z5nLVpy5guJZlgtncSumQkFivgtPc11onOeC5O8FF4Vmv7B6fgooTu8O7ab1mW/FU5aCaggAiesWhadTmkLj9YeC6KJDYXSlobBxxoDUETiKp7MXk/SI9g7FQXd5cuxKDSI9X52cr3AhBnCexk5MVkdlumN2ccWzc3dB5aVvxVPygsR5eOHp5LvQeMZdkDzNLgqdWxdWcwxQvJR7MclPbe9YvhCxo5sws5ucjZtG6m1k6m1y6vFlBFBEUm5EUm5CUk5H14Ot2Ospuh4gMZApuR7QOJBpcD1g1N0puB6QWEPTCT5wN0XvAiQe85qSdwGND3RNhXeBQo9uTdG7AMUH46ajd536VrwZMEXvAiRuCkzJu4DGy//T4F3A6Fdrp+BdQOK1/Cl41zEQvAo9Ha1r/yNlU7QuQPZ2CaD8C21Tsi6k+HaJ4/gTbdNgXcD87RJjZl0+1GVIuGUukmWjIpayIpa5Iti6QBG1YtYFKBcGXaidknP5vO2c69TGb84FKCaec0w8p5Z4jvhmkyueks48JZ3VlDTSh3rqc933qb4vR8Mbf6npEh0Pmb2RBiy+iAMCvokD2F7FAeZv3AD0V24A1nduANkbac521vfct+KLfJfJ+oCnd/su0foA0cSBYoMBVvMSUO22o5ktsJdofYDizeLLZH3A07HBJVofIDoCuAzWByxcR79E63NUS+gpkFv8ZebL0fte+FY8n7hE70OUzycuyfuQgvcBjqcZl8H7gNFpxuVodDAEczpk6tXMS/I6xPRq5qVwO5T4rc1L9Dtk9Ibm5ST/GPYlWZ7P1yY22oiBbloD3eiBbsRA2fdQUgN150MYX0+9tOv0YAbpJkQS2NP0bYikCndLNyKSkHwu34pICjleuhnBAnhfeseMuXJB9Y4ZS+SHrXfMWGZnTO+YMSePrByM0hC5pXGyTOPKN03M5mkSOahxtlET2EtNiIZqmFzVbzKFUuV7T1wDYHOGyGmNk906F55rYjZel7L7mkYWbJx92AQ24yosxaCTLZsgLctU4VumsXmZ0HAw05ONmcKmbQI7d7qTyILw8CptRPPk5iYcjI/yddNa8Wk5vOnN+GSvN4UMn275VSdU9/yUxs7fvOunGgj/V/f9lJZWAXnnT4m0Fqh7f0KDFQEpLQooqXUB9bw0oEqrA0p6gcAWvEagRssESrRSgASLBVJaL1CiJQMltWqgnhcOVGntQImXD9R4BUEtLiKo0DoSbgYHxxC3iUWBgWkjpTUFJVpWgiRWFtTz4hLUvL6gTEsMSrzKoMYLDWhLHZK03KAmHRUbCFNFmX0VtYa1YpPkrijyAoQar0HqUQGhiZUI1I3+UFqPUPtaANWqhPKBALbWJmxyKIB5hUIxLlJDOU38V0LKlv+uj6F4/8mF3d8k3P+Vh93WNmz5dZ6yFa/zFJSu81TXwx4Zom4Zl32rKnSwom1Gfe4B99d47vTYMey0Ieq0cdnpqkKnK9pm1OcecKeN506HZ5Wg55FT96MoxxCawEAC3zZ43+gfjyuKeXCQ7jA0pDQwlOSwoAEMCuhW0l72iYeDUh5MfcwHRmKIhmFcjqGqMICKthn1uQfcb+O50/bYB/TaGXXbBdlvk6HjxraC9aIf3HcXcuftIQzovDPqvAuy8+HP048dDX+enlkv+sGdl3+eftTGByWg65VQxyuW3Ya/ej12EP7qdSR92jd3V/zV61Gpv0AHvTVE3TUu+4t/JHfsHv6RXEJ97gH3Wf2R3L30fqAL23PZ8uMEQ6qXRfCDm4o24avp7+G9T8cawGXf6O/hvRcHFKDQjdD34fABWPi1ivdjpH2rj1t5DDmOVwP1QOy2PgXtk/oBkasx+LAV93WVgw9CvMV7NXbce9DHmbyijo+0Hgt8zAiGYEj2pqoLgWhExg9/EY0Nj22okzxKdWwzSvbia0YwVEOyh1VdCERDNX74i2io+L4kdZKHqt6XrNJwWrdYzGiwBnG4DnU/TV9IyIN25WtfxwM3pVddToN3JQ9/f3I0WX+eXe0+cjrScsKd/2zNSZYbWvzC4fRscm07LVtX+79dC8hN/Dr493UdqG/ZCB3h0PZ03APu2BDtvfKH/OltRr1A1CPjqVu7ihuDtN85Xko9MfIQPrANW1/CVh+3YkdSfe8pXacfO8IXdk8ifsif32b0JaNeIOqm9KK9RD8+MPaVX08/ifghf36b0ZeMeoGor9JMRkm8JlI7rN4SORHaQ+Prtg3+pcH7FufhtM6qRj1fiBtHJK7BnCTlQX7RVtIvkvaa0igaJ1NV9WtzPAhQeBQgPejv2mr8ReO+gXkoqOWx0Gsh4zj4rZCTiB/y57cZfcmoF4j6q84HR4lfDxg7m94OOCH+IL5iK9gXwXrFqMvyNHDU+Bn9sc/pEf0T4g/iK7aCfRGsV4z6LM/+9tqHCV4kr6SLW/GooKB6LRxR/gHjwtORw57in5R1HH/XuCD69eLC6NeLd2xpRzllKx4yFSROigpPJxqFxpOiguRJUVHopKiweOhVUHw69MMkXIKuiA6dnkQh0Jv9XB37xjhsIONMIYE4APYwIPRpAjrGBkgNAKA6R478pF1cXmheWqjtYKRG4nANxzE7zgM3LY3elRQCk2IcDFMwjFNE8mXgm8Zl4JuDl4EjhDDpH4HQYgzZgZ+A0C1S+No/AKEbxFA2fv5BqxTWqN60wsQhJlUFuv5JzRPfijbDf0hzTz+N7rR33E/oToCifTpPlv0J3QkQ3wNyxR3UmV1VcmR3yvYo/0qGFmgsh34lQzfJI2z8SoZW9bhbv5KhZYpG41cy9uoirM6LsAYv8uq7kOvuIp8HLfJJz6Jx0rNon/TEKwL49fkHIbRAu2r/IMTYoP79l21GvUD09ervz+6l2wle6SxbsdoKEot64akKC42LekFyUS8KLeqF0ZXOwsKVztsJ/tndWxwxIOjdnt5N6k1l24pHXXdpsMDTIdbdJNwwNiT/RsTdJN4eNkZHWXcTvBlcye7g9dS23B7FPRR99+QuPuEVEQWh9XxXFHM4xNNdkevAqGe7osAhyk92BQzByreS71K1M8+xw9+7OyZEsdO/d8dijl36vTvmOnb59+5Y4Njx790RhtjhJRcKBMdOXXKpUvpNoWMpcBwP/KaQbiJiqn9TSKuN+DZ+U0jLKdbyN4WkiHFPS4gMZZqD5hIyNqj3zmAODFH0jau4m5gjbhLF2riOsskcXxM4sibEmOL9xtOI+hwIjmD75uJygnfWlmEd3m35H25ahl0t816WegfoXYRgV3gR90ls1ecP8p7bDrdMVzgVh46kK5xPRPu+8T3cr688NwKHrtg1ebkSKXRLPvsRKHXp4LMfS7xqRwi6glftnsRWff4g96D9FAcdi2MvSIHOkAJ9IqVvfhv3kOXc0XC9kBl0LlwvfELtevFZ7sqBx0bqWQf2IR9MG4Ie4PE1fZD3r46vRwktiRDsviLYfTauZcO4lm3j+jzB84PP+FlA6aygXjBr3WGMekuM9xjpq0x94eqi+3Bfv3T//29On5laP3gdP2S43jMUmt/wjTjGMWrqpm9sEa89Bi3ERYxhFcNiuHZIafVqsNRCZ0WL3dw+E7juUGnxF0tJqzettRq6o1rkya+SF8oQpN2zHrgVJ6yg2ktE1jmA4/X3Z0aug27p4+jG6qFs2aUsR3T9ygR76d2/bBm38kDUlfPCU1EXGk+yC5In2UWhk+zCYvYWFK+c75BdOfew/REarMO419FcVphFiGx+EDZieV9v5ZSN0Mr5Q70wudobHmyEC7KraHcjtNvtPjRDNFHGKe2cc+7RvfwayYqvc0tORXum2uNiiJLSuIymPSFF6Vn5UqDG+GW2mphT1iTKW+M6eU3mDDaB0tg45TI/O8HT8Eduus6B4/w2TknunDPdlUMT5LltRCU+nDRQJveZxDoQ5wKjYs9zeEQMUTIYp2JwzsXAf6niWcTXuSUXQ+VQDIaoGIzLWKc/HkE7WArUGL8sBvW3I1iiYmj97QiWuRjS345gTsWQ/nYETcMfuek6B46LwTgVg3MuBlcOTZDnuxFVDHAFizK5zyQWg7h8VZVwUQVLIgqcGFHl8iA1FUnUqVSCeN36VCqbfL/uqRK4hA7er1NtUjmlG1xaOBhBXWDNG1y6ARfbwRtculEqPH2DS6tchEFNpRjUP1ofW7emIRVnVLlESU2FSvrX0wDqMnJZunwpVFZf3+JUzK3roHs9Xi+qYUKUH0j0gATYuAcILzXSKfC4Vf525/iinyF/1oc43SIP6oWdQlUyTWT3JyjHM3NDlhzE8UJAlOrZ+3ha/iKLo7LP32EOJ+5oZSsWeEHVbACJQi88VXehsaQLohItjO4nFhbuJxYS6/MBrPeFkZ1/PfGteNPxITkV8HQz8gE9CRAZESj+i2vOquUAquNwRD9dtoWhnRpxa95mP942THgrnXeb7Xbb9NitMNZtdtNtttAtDm0/kN0VZL/vULbirY2C4nN1e5RvdBSe7nHsaXquruB416MguqNRGN3M6MdaeeJbMa96rBVAItV6qhWgMdX6UCvA/Cf8nI21AiTmWJ9qpQ/z0Od56PM89I156OU89Hoe+jwPvZiHvjEPpQie2pYVgaNYBM6xCJxaETjiInDFi8CZFYEjKwJDVN91QcSsMkSpZZzyy7hKMhNzpplE6Wacc84ETjwTYvYZphTkyywUCkgHQ5SRxiktnYvcNDEnqEs5S02jVDXO+WoCJ224dvM0IkrfxrUbEnMi52s3xHVKi2s3JFBy52s3kXOaw006yHSklOwoUb6jpFIe9Zz1qFLio8S5jxqnP2qxAlChIsjvgohYQbohpWpAiQoiSKImUM9lEdRcGShTcaDE9YEalwhoUCVIqVBQUrWCei4XVKliUNJFgy24blCj0kGJqke8BjQmxZ8TeI75T8gBIOGJ5T95xgHzedafNL9Aw1PIf+JsAorPG/8JPs4kdppdPOHcfeHhSUkDYQdnTENK/j3yerLZZRLHZTiOy3Eel2lpXK6kcZkUx2WYxmWcxoUvSXWaxvEFKY4xSnmcQU9jjWoab5DjmINE4w4ajP0///v/AGoZ428=\""), rf = JSON.parse("\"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\""), nf = JSON.parse("\"eJyNnVtzG8mxrf+KAk/nRGh8eBWleZPnItsaj0ZXWNvhB5BsUdgE0TLAFgjt2P/9AI2uzJUrV7X8olB/q4CuyspaVX0p8H8mP7V3d83yfvLj5MPfu/Xspnl0enH05Nmjs6dHz84mjye/tsv732d3za7AX5rF1+Z+fjXb426xUHh2N19shTBt5jef92f5e3M97+525K/3s8X86vnyZrEre7Q7Xv86f2iu/5jfX32e/Hi/6prHk58+z1azq/tm9bbZf/aXh/tmed1cv2nvZsuhbn/+c/sw+fGfPxw/efL4h5OT88fHR0dHj5+dHv/r8eT9rvBqMV82f7Tr+f28XU5+/GEng/Du8/zqdtms15Mfz3f8Q7Na98UmR0cnf9p90e4kv7e7Juyb81P7Zbvat+LR/7n6v4+Onz09f7z/96L/99n+32dH/b8Xj55ft5fNo7fb9X1zt3701+VVu/rSrmb3zfWfHj16vlg8erP/nvWjN826WX3dUQvVo/n60ezR/Wp23dzNVreP2k+Pfpsv2/vtl+aHXaHFo+cvHs2W1/+vXT2a775g3V2u59fz2WrerP+0q+wvu1Ndz5c3b68+N30f9DV5e7/7yGx1XdRdwZ9mX/4ydMnF8dPHk3+Uo/OT08eT5+urfaBXg/hzY8c/nBxdPJ68vb/+y3QnPun/+2H336dPD7319+Z+Nb/ahfOf/zOZ/mPy48nFTvh9V5H1l9kuiv/7mHDzcLWY3Rk/PT8/8H937S5alwtTzs+fHJRld3e576abZdau28VitjL+dNctPf/SrK72SV6EJ08uDsLsbietd9Hxmp2cQA36/vbanZ4O3zdbNctF86km0cdKNWbr/Teub73iT8+GTy26dQ7O1W5szvIpPm+/fG6WufiuKfP2OvP1Yrb+nIP1rVm1mbbLJsP7jSh5/3nViLKf2m4l6PyrKLuePwjYfG1E3zYhpp4O86VIq6t20YoIrZu7eZSsBxZ7E0i0+Xc3W2R8s2p2g1k0899ds+6NpijHR8dDRs9E+j3P6M+GLkom/pTRz/mDvzg6Pj6gX/2DJQIv8nf9Jcfpr96yvV3u0d/yGV/m9v/mY69k69/zGX/P9XqVv/6PXOp1/q43+YNvcyTe5Q++zx/8YOjZ2dDT01zqHxl9zGf8rxzVy91cdtvcB99wcafFgcqfi6Zy9sRM5Wo+v5qvrrq73B/d3rXXu+kHxkgwuFAZ+9gso8ucElfCgMW4zQ36lEvdZPQ5V3me0X/net3mUouclyJawnWE730Rwz6b9CrXSzi8iH2XP/g1Z+8ml3rIaJvRN6jqmedXTISTJ0clK1eV8jEbzRn7bLyfL66bHJLDXH/dbkScw/TsU8F9v0zz5DguI+7Tfl2IRmuf2arJ49OiXc0FXzeVb7nqVrt5/MoDePzsGIbNet6vW1MTy7JFD6ubbr5T7tp7vXTYy/0Xf0em0Jee/TQXTCygdis5uR64nt3cqDntwHEtRiuOfd81qwbG/umFLYZmN6vZFz/b6XnJrN0FRAMZF1ypb+blbD0S4XF1pRcL1gFR7y8ZDrFZLOZf1vO1kHZtvf/cdmGxaG5f5v2Q3N5zq9lXUdnZVXcv8MHLPy2ah6xVRtbd7GrVihNfrhp14uv2fnYVRpxL811PYgDc0HAcemV3l3O7NbdYpHbLm9mqu1vMOnGa9ma3zrwVXzdbhcWT9ctdyFkXnvuyZ3fdOnz56vrTbqEXVoa+QomTrC9AIvczvIIzPDm3M9ztnK5b4CnsamMmprzr/aBfr8UEtogntpRqI7cVSdvksrvxubsi3uW9mGL+mrrUnSBmoE//MW98apKd6l8Xe89XR7kGZbq4nn+dQ0L7R2LNfMEsBodXO37IV3rqQzZFUgxssu4vvmiYQFPzV/r5wlBxXO+IGY0H/0ylhzr6gF8FpJP4NcPOI+Ai5KQ4sWroRXHwq3LTQ5yKXMfXhTEPvJU6Lr+rCvjwqOVoNFVf6cvm2KVU7duisUI4k1VChsxk89fsiTYU5/HsZxdDnRftt2Z5IzL3TTyFX8WNJmc3OkiE6MOrNpGsKm294rb69U+OnJ3m3ed2JVr1is7uYai4wVviZ2USo7DZaOKMtYjpya2/w7Hu+lXOStSXUtCiWONkq8UE77rF/fzLYivqRQ30JA8NPLsolyaz1f18trief/qU+2pbt4bf43k8YceS5ZfRNBuZdbJk6VQZnsuaDdYy5vcYIJ8M6Yvw/ttuxYA34ewSaNXeNku8EDJzXDU383Vc+voQjZ0N03EeF+Yc3W5Uh+sRD3ZlDbmqRKalyPi4rKTUf9EIP3tW1q79ra54I8zi/Mv95wx/SgZoZq586/R4aON9Zd5oqrNjbRZ8Xls+jGRlDLBfL9PQsFsRXClzhVqP1Kae2jS6rg3KPI7t3KPLEp4xy7qgWdyLGz73waTdEzftiCPW43vXiZZQzC1Ucp3pY4FC71eqcYXztNyw6H18l8CrXSKv8/e9Tfn67FnJV72ifTk6//4WO84vJeyxjjLFZAtuGTFMzmvT2W+x2haHXdQ+zxYwNZRBvr80oVvd1hdjLr+MyyZPte90YGUoNLUG3UQzxQYN3ap6VffdW7lAtAyWNT8rPXi9swn10KONXQRWqC2ti+XPzs3Or+dXymh/jl8EC7Ox5e7vsX+8upV+ezOe10p1b60soZ9XTTpeDlgPUJ3NiEcWlL/Upnt2CrtFLBtqC7K4ErBvGx0KlSrcj55p0d7s+3vZinC3dTPtslSG8u6rKiP5ZvyKFmZyj3klfZdyHrebO8u8aHbPr43xX7r948h/PZ68bFbLP2bz1f4h8j8nz/cPqyePfzg9+tfj4ejgHgEd6hnRYOoIX8Sjg6sEhA1D4VU8ylXAqTdw66pAD+M/oOA8QRlCFtjh7lBAh4GD6HU4erc7Oj7xwxK0wEL7QXm/Ozz3oxIAQCEAwCEAQEsAAFEAQLEAABuGdmC9oyD5sDu6sKNp0D7uG3jkh6VJyKDugLsQ1i4nQ1dJhk4mQ5eToasmQyeSobNYABti4eTr7ujMjjbhaBuPSosAQc0HOhTC0WmIQmKcxqlzHqxFeSEQDVvjcuwW9ZVAlVrKoWxi7kKTqB+N6840mXvUBBrjxmmgF/46IxzyxnjcuyAHf5HBAQyRDRhXXmBiNgSTyBWMa2swmf3BBDYJE6JTFAx2UdA0l0LjMMbuYYKwkKJ1ucPYTIyP5aSwFZMqOVkxGJNrOZmsxoToNwWD6RS0yWgrEHmQ8WxEgx+gERmicBonI3LORlSUFwKRERmXRlTUVwJVaimNyMTc6SZRpxvXnW4yd7oJZETGyYgKf50RGpExNiIXpBEVGYzIEBmRcWVEJmYjMomMyLg2IpPZiExgIzIhGlHBYEQFTXMpNCJjbEQmCCMqWpc7jI3I+FhOCiMyqZKTFSMyuZaTyYhMiEZUMBhRQZuMtgKRERnPRoShQTeKnAIbRfIlEtmcgvyixsmmoii9KhR5VeNjDZHWFUvkXIk6JUwUddbEMpw6USVPiyIZWxBfVzhaXBTY50iVZhfKgONFTrYXReV9sUQ2wKiTC0ZRW2Esw34YVTbFqEZnDBrYY+DTSnk0yiiwW0ZVWGYo0FVSgc0zit8dGsJGoz42NCqGGsuMDo1krVGN/ho0MNnANxW+rXHy3Chm43WCtouUOgQlstwgseGC+EJTMluUpNVCgVea1qsuTRb1nEeoUhahpHMIS3AGoUbWihIZK0ivJUVTRcyWGjRpqFAC7BQpmSlKykpRz0aKKtkoStpEsQRbKGpsoKhF+wQFzBPoVJZF40TMtomaME2QO9nNbJgofSfJhVmiWk/yilFiiZEkTyaJWrRIUMAggW4k3WpK1ohSNsah9eiKhijkxskPnbMZFuWFQGSDxqUHFvWVQJVaSuszMaeESZQPxnUymMyZYAJ5nXEyusJfZ4QWZ4z9zQVpbkUGZzNEtmZceZqJ2dBMIjczrq3MZPYxE9jETIgOVjDYV0HTXAqNyxi7lgnCsorW5Q5jszI+lpPCpkyq5GTFoEyu5WSyJhOiLxUMplTQJqOtQORFxrMRlbqiEzmjgLpAXgQCm5FJLxQjO3JB+pHJrxSrVVZakqu5/12jBHBBZ4DrnAKukC+5QMZkwmvB0JocsjeBIs3JdHAnZ2RPLih/cjUblGvkUC5oi3KdPcoVNilXoksZB5syNhXl0KgcslO5IqzKxE50IZuVC6PpKuzKtVq6VgzL9Wq6JstyJXqWcTAtYxvBtoqRb7mQjatUDI3LGQXXBTIuENi4THqhGBmXC9K4TH6lWK2y0rhczZngGmWCCzoTXOdMcIWMywUyLhNeC4bG5ZCNCxRpXKaDcTkj43JBGZer2bhcI+NyQRuX62xcrrBxuRKNyzgYl7GpKIfG5ZCNyxVhXCZ2ogvZuFwYTVdhXK7V0rViXK5X0zUZlyvRuIyDcRnbCLZVjIzLhWxcq+GHPrwKhVBgCybLMsyGNQgvMiGzKlha1SC+ykRXT5pU0XKfF4V6vGDd30Xl3i6crKlgMqYBv04ETakgtiTj0pAGFeyoEDKjgpUVFS0bUVHIhgrWJlRUtqDC2YAKj/YzUDCfgUxTGTSegth2ChemM0hd6h42nIJHEk+YTVF04lWMpqiVxEsmU3i0mIGCwQxkk8g2E7KWgrOxDOmOzmKIQmicvMU5m0tRXghE9mJc+ktRXwlUqaW0GBNzV5tEfW1cd7bJ3NsmkM8YJ6Mp/HVGaDXG2GtckGZTZHAbQ2Q3xpXfmJgNxyRyHOPackxmzzGBTceE6DoFg+0UNM2l0HiMsfOYIKynaF3uMDYf42M5KezHpEpOVgzI5FpOJgsyIXpQwWBCBW0y2gpEPmQ8GdGfh9w89iPvDEMhfsBD9xgtUQNEAQPFYgXMwgRsiJCTw+96Pf7hxMjw010F/QSFTo1YoQGVV+KoZMFcfBj+XLzgVLxYc/qACfSRn3fouXVPfxQ7s0fFxQGFPgKeurynpY8AWU8As54ANvQEkGKpjtwLfh5swLW9Azzzo9I6QFBlpyWA/rUWuQGVToDwGaIYGqdAGlfRNDGH1CSKq3EOrgkcYRNimA1TrAv/kMMwzaUg9IYo/sZzJ3Du0/lSd/T7CGN3FMTdUTh3R+GyO4oouqNI3B2Fp+4oQuqOIlB3FMzdMfAPOQzTXAq7oyDujsJFdwwSd8eAqTt+HXriqR+VUwEq8QcUQg8cKgS0BByQxRqYhRnYEGEgJbiOZrag6I/iCqpHpQWAxHqq52kp1dO4iuoRrZB6RoujnoV1UU9KCxyV3jp25CuM/iguYnoUV/4HlJc0PU+rmQO1bX8Bx/VNj2jt0jNatuxZG49yndtKBVtZwTbXpJWLrF4RdWzjcr9HcaX/K44JiP5qPy7P7cicyVGJPqKw2D8IfxtG2GH18TccYYBKfgIKkQIOkQJaIgXI4gHM+gzYkJ9ASogczeJRbsEst2BWacFMtmCWWzATLZiJFsxSC2a5BXGl9be8xNqjLnyky83sKm3qZJu63Ca+SABFtLYTre1Ca19ODtfh534U7a9Hwut6nryup9HreiQvFnuFXLBnZdQBipb3cvC3Mz+Kc/9L9DdEecZ/Sf6GFPwNcJz+XwZ/A0aT/svB3+Ao17mtVLCVFWxzTdjfQBF1NH8DFNceLyd4Tfxyki6HX6asBp5c+eUkXf++FFkNCrnyy0m+4H054WvdPdmGbNnmrN7m7A0GjOOCBPoyUtVooSLfPTWNIVL1cKJCPLJIpkFGKo23qEJ6kEAZTSoNSFZF6lORPAq4QB6xVIKGDKk8RkjmIR3ltiqMhkWOeSryvYazE5CqTYEKjbedrYJUco2ogoGQQF5CqrIVKpIdhgqQ2ZCqfYcKsQWRzG5EcjSmKG5rI4ztitRkH79NhhvLx35o95SRxdvJrnyIh/vLygs76u+unvmh3csDhjftHMcffc2S8SfGtxas3zAQgFKf/xb2VB8T4zjU9lST/EEwCEvYcXxGjAMkdxyTVgtV0DleuEuXYsGRU7t0B6nca8HwGePwuSDDh7eOmEH48N5RaWm6eZQEEb6i1cIXdA5fEbc5Fhw+4yJ8YXCGIEYlhZJkHdBQ6ENVweAGIYQ4KinQUVbhDiWqQc+lUuiTEcpopm6oGuFQYJimQjcY4w5wQYa+yB8Eg3AXhIE2xiE2QQS3aLWwBp0DWsRtjgUH0XgK327JC3cb+qN4EdujeK3eI3Fd2/N0XdvTeF3bI7p67RldvfYsXL32JF6rvxr6/syP4rLzVe5vFz7YjPpq6GOPyz92R0/s6KP1/yvsZkDQdKflNoKf0m4jDKj4NHSDIeoL49QhxlWvmJi7xiTqH+PcSSZwT5kQu8sw9RnO3xQG7r3K7E0q9CPO3acRQY/idH5BiPpWTeYkUS+nx34DD3snob8jp06PIvV8FFX3xxI5B6JOiRBFzoaockpENeZF1Cg50k5uFT1Ok7F93KoIJEzatnwqOKRO2s58oTglUXUzs9IpnYLGOQWbziCjkFI+oUTZhJLKJdRzJqFKeYQSZxFqnEOoxQxChfKHtqzmOHHu1Des5gKQN7Rj8zRRyBnax3mRKeVLZRdnVilXQOFMKVuCIE0MUY4YpwQxrrLDxJwaJlFeGOekMIEzwoSYDoYpF3BjH4WBs6CyrY9U6H/c8nYaEfQ87oK7IER9rvbAkUS9XTB3dbzNgT3OCnU8y9T/LKs04DI5G7gEJQXLnBusc4qwHjOFVUoYkt9VY8rpk2SVRVQIkokUyClSILVIgQxjhRKN5ZxvVILSjlTOPtvDA3nnjDLOBco1F1SWuZrzyzXKLBc4p1zhbHIl5pFzyqCwY48jwllT26/HMmRK2MJ2SgyyI2xru2BGGSE3tbFGWWCc+79cbkL3G6LeN06db1z1vYm5602injfOHW8C97sJsdsNU6/jbQgKA/d55SYEqdDjeAviNCLob7wrcUGIelvdkyCJ+rpg7urySih0tSHqauPU1cZVV5uYu9ok6mrj3NUmcFebELvaMHU1vthNYeCurrzWTSp0Nb7yfBoRdDW+BX1BiLpavQNNEnV1wdTVfwy9PLyS/gf2MLLSu8jii78g4D0xwPbqLzB/wxegv+ILsLzjC6j0ILBZaJm9oQIovkXYI/HkrufpcV1P4zO6HtEzt57RQ8aehfcEexIfuP0B/Xb81FBjmdQfxYdKPSoJiig/vu55euh0oPDEFXB8ft0jeh7dM3rfbc/aeJTr3FYq2MoKtrkm/DgUFFFHe/AJKD4d/wNHxxD91xN8A74/im/A90i8Ad/z9AZ8T+Mb8D2Sb8D3Cr0B3zN6A75n4Q34N5PDWw8nfhRdu0fCmHuePLmn0Y57JN9h6hXy6J6V+AOKDvxmMN9TP4qvNr7JluvCextEb7CXAIlR/oZ6CWgc5W9EL4FC4/9N6CVgYfy/CXPEmzA9vBmmAdc+xhH0hsx/oOUWJfS+IUoB4yoPTMzJYBJlhHGdFiZzbphACWKcsgRvMp8Sonyp3GQmFTLHEKWPcZVDJuZEMomyybhOKZM5r0zg5DIhZli+j25omgPxMZfirFM3zQepPFmF1DNEqWdcpZ6JOfVMotQzrlPPZE49Eyj1jFPq4QP2U0KUepXH66RC6hmi1DOuUs/EnHomUeoZ16lnMqeeCZx6JsTUwxcIKEOmORAfcylOPfX2QJHS+34nUuA0HHnfTxcRKanf99NqJT0r7/tpmVNVv+8nVUxb/UZDRZUpHMpgIkeB0zmqMqljEZHasQAneFQraR4LpWSPckr5KFPipxc9ZJZOa6H8WPtEGhDVtzwOBd5OeB/k20naB/mWn3US5uK8zYtwKp62OCYhfSQ0iz8WRProLr/xWrY/pGvZntG1bM/UtWwv5GvZHtO1bM/4WraHfC3bw3gt2yO6ln03GNmZH8WR9C5ZFvA0Zt6hOQGSo+NdsCFg8d3Rd2g4jmaxETPRA3YN/sRRrQNmugNmogP8Mhy+V8V/luNvF+L+0at2AT78DpIRPkdVaERr7eI8sEpzG93ccH2OvITBq92IKDQqCp+3Xz43fb2889pYpBXNaWtVb3XVW9FTfOmOkqi+XbtjudxhfvHuxVZ0KBq0Ev1De7hAWTd385wZXSzUidN0tbh1Om6diBu/6IySiFunur3Lyb+Jh1s6FI3BV86G8+EG61Iy7bBOAnux3mOdVBGytMs6Ccmf8z7rpFCw0k5rFsCz09UPc+Xe6uqHJfLx2tUPy+zo6eqHOXl74TPR7OTyJpDVGx/tX2X6ptX6N9m/CdXu5YnAOJmLr3rCwOfFEH+NqmWaIUxgG3JhLFRqwnBNzBom0tRhvBbGPIkUJc0kRWhF4TSnmDDaTjW7mFZLido8Y3qtrWnGMaGSGWnuKcJKsVoI0lTkgpyPiiwmpSJ1oniankwY7QI1UZlW64LalGV6rQvy5GVKZdRuBNsqVmu+mtXCBUeY26KSvjPKaZ6Lso57LKOiH0ukPohynv+ingMedQ57VNOMmG7KnEmBZ8eRmzK6iJgp9U0ZrVZmzcpNGS3zDKpvykh1Vg1ZnlOjzDNrVP+DjJKzbCwxnlF5xo3ydxIqzb5RZael+wLR7eRNA/3F9fbkuTnKyZ1J/n7I5WxNJdScHYvwzB3V8U4Rs3jQ81we5Lb6wTyvR/k/iI6c42OJ8YSszvex1HiE8twf5dG8zOuAIK/qynj48sqAZL0+CIXUKiEU6KofzSuGKP8HnStXD7HEeOdWVxKx1HjnilVF1Ec9aVNVtnVlPHR5zfF+WGic+VGcI9/jggKQmCvf08IBaJwV34cFAjC69/0eFgJA4hT3fsKvH72fpDePypMBbGvaIcWcWq13SLGY2592SDHnSOQdUizEmKQdUsQpOpWdReHxCMZJ7yySIkVsZGeRLJFjp3cWSZGjWNlZJNUYT72zSIkU2bFNNvBoCYOrNtkIiQJb3WQj9BxUtclGSBxQuclGaDGYapNNliiQ9R0o5QEcxjDtQGFO0dM7UFjMcUs7UJhzxPIOFBZirNIOFOIUpcrOjfe8PaGuUMBqOzcqsgrfyM6NSgkKZnXnRkXn0FZ2blRUCvTolgVWOexhy0JiFOq8ZSEJKrxyy0LSKKRiy0JSOIxpy0LiFLrKG/7OOVz2xw6eK0bhcoHC5YIKl6s5XK5RuFzgcLnC4XIlhss5hcsECpdxDtfwA+7PM6FQFUyBKliFqWg5SEWhEBXMASqcw1N4DE6hFJoBU2AGSmH5MITkqR+VcACKvyX6IYUBePot0Q/YfED0W6IfQrOBhd8S/YDNdfQitOdF7LkexSsuF17Fo5gKPRL93fPU1z2N/dwjecuqV6j3exZvTvUodu8e+W/E9kdxu0GPSggAhYYAT5sSeloaAsiqC8x6DNjQY0BKCxyVK9szIOU20HlBsZObnJh2jweRTsxGJma4fwM452sj8rUR+Wp3ZBy18Sg3o63UuZV1bnPl+E4KKKLadssEUB5TcG/EOgTvSXjPdaFnu5yNXSX1Opl6XU49vpkAikjKTiRlF5JyOrjeuR/F17Wm6HqAxC6IKbke0LgLYhpcDxjtx5iC6wGJ2x+mE3x1coreBUi8JDkl7wIaX4ecCu8ChV58nKJ3AYqvOE4nuOdnit4FKNr3NHkX8GTCU/QuQGS10+BdwMIEO0XvclSc6qmRvX7qR6VNgOI7m9NkVMDT7wNN2agAx1/amwajAkY/lzdFo/KGtaFAm5uhfgl6SkYFNFdO/xL0NBgVsPhL0FM0KkdmVN4fXSjQ5YaoXzmckiMBzQ3RP2I4DY4ETMQ//kbhnmzDONnm8bxN4/bjYGTDD2V9RCdDZg80gcW7wCDgrV/Adr8XmD+kBOg3bQGWO7WA7Bmks72lPT23I5sqHcWp0jlOlU5tqnTEU6UrPlU6s6nSkU2Vhvply5k1wh8FAosLso/J1LBs/pWyj2hryGj6+xh8DQuW+AOy+Dsrk/sTIMOyzAvRZxrRXH/4hqzS3ka3Nz5bAy7i0Ig4NCoO/MBsz+ZhOM3juOsRbVb+OHglfEcrgtDWGtzqBreiYekZGUg++ADa4zBgoqN9decMV3eeAF0coZ2wl65mJZ22kk5YSXpeBJJymU65TEcugw8tEuOGpMcWSZDNVA8uksYNzo8ukpLaxw8vEmc/xe2Fg1ml7YXMlb2q7YUskdHWtheyzJabthcyJ/MtHB3KGA9JE8iLjcvxaqoYtKbxyDWBfcmEZE6mkFMbjxfRxmnE8jMr/hpVy+TgJrCNuzAWKmXorglXN7EWx+TvJlTjmJy+CGD3hsjzjbPxF6EV35umABNGg6UmA9Nq8ahNC6bX4pXmBxN4kkhPOVkQ00WRcM4wVvNbPXuYOmKraR4xoTKZmF613TytmEK2S48jFeYWqweSSpMBqTySVDKHRT6UVGJqvHgsqSSeeUCDyQcpzT8oqSkI9TwLoUoTEUp6LsISPB2hRjMSSjQpgYQOjJitAjWanVCSRoIFhJegzHaCGjsGaslkUaT5CiWassLz6mAc4km2+L5K1dP0hRrPYEH7TjjVPBZkMZWhPhLuNKGhNhbuNK2BBjMbUprcUOL5DbRWnyPNcqh9L6BqrkN5JGC1GQ+LpAsiFHniQ43nPvX6hNDEDAgqToKIR2YFPRVigXHnTxMiapU5EYuMTQ55ZkQxTg77ncJfLav2R5tw5D+X3h/F+3M9SvfhimXi9xa0yWibP8inMZ7PNVgwnqugTUbb/EE+l/F8rvDOE5ww8E2Fbyvfw+ePYq4EdCVUAehG0q38Bj45SvnU5SUcOG9Bm4y2+YN8OuP5XPYuBZzM2Eawrfgsn8+FfEJ7GwFOaGwj2FZ8lk/oQj4h/M37k0A2iWzTp/hE4m/eDwr+WeuTiDYZbfMH+VTqz1ofpMsdvdxbix3FFxv2ZGHn7I/ihNej+PwfhPjM6nKS3pC4nOCfGLxEBwcknrRdkl8DjU/aLoU7g0JP2i6DFwMLP5x4GTrncoJPFy4x/oBSXa9wOXZeyG3Qb1Vkr9JdiPOAb3NJ/T1pz+Z5wLe5ZOV70i9blG8y4VaV1t92mPIn6y+zq30Izwfaf3H+OyJHWSYtRypeeBv6aqMijrT90UPQtkGj3uaBNlDdaYa5Pjghn8Zv2OQvfciltrkUV1TN0YOkU8Mw17ZwqC3uRKQvfciltrkU11btTCySeuu5VE2+9axErLxeHkT+UCm/rZRPDaotGwZdXbads8ItorXGafqqjTzBgyy7lWW5HZUVSFH9Mi41A6TUDtCwIYA3+iQPuvRWl06NQS23ht91Hmqb3nUmDi3Iyy9DD7nUNpfiGqsV2SClt16HauW3XlmACoslnLMHUW4rynGl5bJu0NLLp0Pl8sunLECtxTrQ2YMotxXluNZybXjQPk0O96NO/SguwnpU7j4BEu9K9Dwt1Xoa35XoEb0R0TN6I6Jn4Y2InsS3PT5BxJ3sxsOiWa/7mx9PC4wfanJD6Y2cA9INzW/kHGh6I6fHuf38Rk7PRPvbeJTrrF6/6bmsYJtrol+/6RVRR3r9pke5Q+gvcn/KS6AnURjoYdW0v77ot1n6kd0fcWQ38QDFLZQHoVxmrwSirzVO3+1cnUDsD5UCnay2O1Sr4sTxb8yJPy+n/7Lc7TASTvwo+sUtjgRE+XLmlkYCUhgJgONVzm0YCcDoWuZ2GAlwlOvcVirYygq2uSY8EkARdWzjVeItjoQB5V3rWqC2VPasV1TR6PqO9UqB3FeV/epa5ejU9qtLua0Ko2GRvV3fjK4LjDarkg61nehapiSpbEQ/qHeT4QaxH0XP6JH4qfKe411gp/Gnynskf6q8V+inyntGP1Xes/BT5XeDDR1WNXdoQ4Cwdj1dhsYuc2OXlcYuZWOXubHLamOXorFL0dhlamy8T7gMTV/mpvNScaDhkfhRRBSEygNxEnM48uNw4jow4mE4CRyi9Cg8YggWXuJTIDhs6hJ/kMKvIh1FRLGr/CYSiTl2+ReRiOvY5d9DYoFjl34OKWKIXfgxpBgIjp264VCk/FsRR0rgOI79UoQsImJa+Z0IqVbiW/mVCC2nWOsfiVAixj3/RIQKZeqD6g9EDAXKrW3oA0MUfeMq7ibmiJtEsTauo2wyx9cEjqwJMab5ccAS7/1TIDiC6t7/QdqtF+hu/57QDfp2OLF/ZBOO/FqpDavoNq+iW7mKLosTrkq6MUocKoU3Rgk95PNsBaKK1h9etvJW45nQuN7pVuNQ03SrUfGHSgW2NU4N+s4TSljfcZvUrcYsQXvoVmOmD/K0W02pHaMPO1u+OXcWMdcfb84N1cSbc4Qe8nm2AlGF649L29Hd/Kxy3UmGJpCyqSoP1aps6wo1j+XcysrG+zbfgmQB2hRuQTJ7ECfbKkZ1H3myXC42+jt65+cRla9hbhsaicddjSTCqVmy/Y3EfZMjCb7TkYSy3ZGw7XmM/DKjK4EqYSiPCjMvj/2SMiTGs4ivc8nrXcNn95mLajSV6jWV6jVjvdTUeyn+sTDSKj3Y1HqwqfXgp4xEh95UMjDeAmP1c0ZzgSrxnI/FbV6P27wSm3ktNvNabP47I1HqdjQGC4EqDV6Mf5H9ZbXI7zISbVxWzrmsJO1ytC7LyvhuBaqcuB3r3bbeu22ld9OfqSO51vltJaxtpYlfBCrTDNnMv3PRlUCVAK0qPbMa7RkRsXXlBOvKCdZVO12Pnlqh0Q90AlXq2o1lS1fPlq6SLXxdxXItW7qaVXR6ItwvNC7ivL/JyN+XN7TNpWyRwRyaT9K3XKNvlQh/q2TDNzEL6b99apiXXXiReRy/YZMRrLnya2ht5TW0tv4a2heo6Ol5If7wy9A2fIRO8EV/9/AttXeHol4Ty+tIh8dt9FWmnrm6aD7dly89/P+H8wtTywf7Vc5RxrbSyVqopvjKlf6YW5jQLK+UFu0hl1hX8MgJ1yMnRGtT6nerM/TFYZithlX8sR/F20IrXLsDEjeJVrRiBxpvDa3COh0Y3fFZweociL0wb2h4Ke4UwGGwnBvZLdoOg3QFyzUg2B7A3hyAQ2uAlMYAKm1xFA9CRzlfhINUz0XtY4PXOdmtqU7sYBkOhm8FMuQbEjwP8CH4Tr5g3M2SPPCwT8HL7b7zzA/CuZx32JwuhaLTXdapLutSl9HsCULuyy735TBXOviKzduGg6HmQLyKAyx31GAoGqLxaJwGpXE1Mk3Mw9MkGqPGeaCawKPVhDhkDdO49RubmBx8u/M8Yh/GRmJiGBbZYVpKEVNinhimnDBOiQGvGDNR47aIi0x0o+ToNzFaQMHuA4UsM4mOYDjagmPhDSZGg7Db1KmD2SoKz35RFDcHI8o54KEnhaLTUVVGIp54sqJTRftKetzJvJJI0Wbg3j6FZptJdB1xy35Qwt9qIkTWk/5SE3NlPfIPNZFE1pP/TBMLbD3przQRJuuhP9J0yjRYT8FuPUZiPhkW+WRayidTYj4ZpowxThkDuxKYKNMo4iIT3ShpPSZG6ynYraeQZSbRegxH63EsrMfEaD32Mn7qYLYe8beR6BPuLkaU9cA7AxSKTkdVWY94YYAVnSraetLbAswriRStB14VoNBsM4nWI94TKEp4eo0GFAW2oaiyGUVVWlIsIowpFmB7imoyqSgnq4oyGVYU2baCSplKWrSwIIKRRU45GkWVqbFEzteoU9ZGkbMzqpyjQa1yaVmhyKLGx0KhrTAWIUMMIthi4MsaJ4uMIhklicouYxEyzSB+qaRXMtCgChsNOvhl5NJS+VUiGVK21/qLRLrEd1KXDXfsLSJdZjS9kwWrV4ik9rUS4m2NkzXXXh866HlrldhSVd5kGD7C129DobTqJw7foPfWrdPkTRy/obLhci3+lHhS8Hukp5ZP6BEhVfhOHxu0hXM42v/NXCbxbqBjcauviB8Smdr910L2fz7+WSRlpiUMM2RUyo3e4Q7uaRYH5XBf+OswzR/M5ivO7YDKhA4ovoPtHF+8dmpvWzvyt6ed+evizso+Zif26rShkghPrU1Rb3Kb/N16QLpNjWxTfHXecW5qI5raiKa28SjXua1UsJUVbHNN0nvtrog6+hvsjnLs6fd2N2XdeG5H8f2+TVghOorLQufpLcBNWAA68lWfM1/qOSvrOye2qDNUEuqJtckXfRtMKEBxG88mJRTwtL7dcEIBjmvdTUgoYLSq3QwJBUe5zm2lgq2sYJtrkn6GxxVRR//RHUdxQb3BhDoE/2GC2/ceMPiA4va9hxR84Ol52wMHH3DcNPcQgg+Mtu9ti6v6kY1mR+aqjsTOli27qtO4h2UbXdUZbcLZoqs6iRtStji9HhmKBZrcKNqytM226lw2SuxI2gZbdSTayhuOtsVW/SjXWe0n2rKtOs010duFttFWncWNQdtgq4Z8+TJEHx9InBCiNqUHEsxVg9UDCZao6fmBBAvcHfxAgjHFIS1dKRaiKOekcUpM5yOxECnqUs5T0ypxShlrQi1OrUCVBsosNrHeEM5n4zqpTa61hdPbeKVvU6LDK9OQ60gpAihRxqOk4oN6DhGqFCWUOBKocceiFscAKhQq9bsaOVj6AzweUKIhEaTxYImBEdQ8NlCuxzKNENRGYtlqWm+7HC2ojzaQxwxKethgiZE28uBBqZ4UPIS+lfXquR3FNfi3sF4FlNfg33i9ChTXq47j0vxbXK86o6X5t7Je9aNc57ZSwVZWsM01SetVV0Qdfb3qKF4rfMOZiBHVP81EiYvGqZkoSbkf0kzEnFubZyISWoEqDZS9pGYiliqVrXRanolYoO5LM9HAy/0qhaiJxqkPnYumm5ib7lLuQ9MoLMa53SZwHxahFajSQNmHJtYbwn1oXPehybW2cB8apz7EX0GqYWpq0Kg/oyZCEQrkcEQ5923QKWRB47gEkfsZxbaCR4Ig+zwUGG8o933QdP+HImNt5TwIGuTCv/73/wO+9kRf\""), af = JSON.parse("\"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\""), of = JSON.parse("\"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\""), lf = JSON.parse("\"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\""), hf = {
	Courier: $l,
	"Courier-Bold": Yl,
	"Courier-Oblique": Ql,
	"Courier-BoldOblique": Jl,
	Helvetica: nf,
	"Helvetica-Bold": ef,
	"Helvetica-Oblique": rf,
	"Helvetica-BoldOblique": tf,
	"Times-Roman": JSON.parse("\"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\""),
	"Times-Bold": af,
	"Times-Italic": lf,
	"Times-BoldItalic": of,
	Symbol: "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",
	ZapfDingbats: "eJxtmNtu20YQhl+F4FULyMGeD7pz3AY1ChtG7NpFA18w1NomIlECSRcxgrx7SVk7+wOdG8H5OJydf2Z2d5gf9cV+t0v9VK/r+6vXsXlOlbHe28paq229qj/t++m62aXZ4J/m8PRb1z9/baZxefK63Z6eXN5dVMvTCh83u277xr/6kLrnl2XNq7TpXnczuZyabdee98/b2VzM/x4/dd/T5qab2pd6PQ2vaVVfvDRD005puE3Lu7eH1HbN9hTjx4/77/X6y5lcnUmjVzHIVVDicVX/1W/SsO36dLMfu6nb9/X6TAoBD+5euvZbn8axXtuZ36dhPJrVQqgPQoh5hev91LWLkIv94W1Ygq9+aX+tZAx2tfz64284/sblN/rqfLP/mqrbt3FKu7G67Nv9cNgPzZQ2H6rz7bb6vLgZq89pTMO/M/xfEqturJpqSM/d7GJIm2oamk3aNcO3av80O5xh3yyKmm1193ZIT02bqovTKjP+MAf++7zsZvZ3276kYyWWXB0z99S18/PbafPHQ71W4fjn/fxnFO+ZvkrT0LVzTr78qB/+nk38bHM9exgP8zr1z9U7jt6840YW5uSJKcZOCaBBnKgm5mU8MVNYyMwWFvO7Ukagkmgg6sDWQ5yFFqjzUrLEaQ3BEmiwNsMSaZS0vgWfOkPHWQowNeTUc0kumnxZvsgPxlGai6VTGUqAVCTQ6QkWnc77DKEiLktSUBJKqHIQZ86d8gCpHYoiEzMsb1ubYy8vW50DChB5ZhGqrijD0EqUIeiaEHIfCg5Kpuu0ApiToaGPSY0uaQsyr65L2oKi1yFt1PLaQ3lzfXTgXodGoJYzglndSLDMPg1sTPJpQJHJigw0QrGERqD9YhyTOgONQDUyuF1zaxuokc/BW2ztXCMrGZ9WMW1oQZHIXWNBkSCfRZEL5BMUiZw6CzVSFCfUSGZFNjIldoKDkonTKQiJIGzWmFd3BizJJ9SINoLDriOfUCOZS+zg+KGD1qGiLNMLxtJD1/ns00ON6EzyUCM6vbxhoBKaqbG3DFQCNiL1iHccBPV0DHhQH/JW8EW90dkyFKGywCJU0WkVSvSGeiSUODWFFD0HYdPQVoiRgfPMA+/nnRgiAyNYSjpWNQcNSMrtFCUH4ZIRpSCWocFCSuhCEY6hoUClc0WC52BJlCYYLQdhN+hygRRRlo5BKRRLS6oihSqh+ZzzRGG1Mo4Iz1LoP0qsxDGFzk0JE42ji0jCPejomJKCuwil4m5CiRMEUMVSzVLDUstSx1Juc0oVWMpqY295qVltmtWmWW2a1aZZbZrVplltmtWmWW2G1WZYbYbVZlhthtVmWG2G1WZYbYbVZlhtltVmWW2W1WZZbZbVZlltltVmWW2W1QYjQCh7E2aAQHeGhCFgPoNoy8KNb2wxBhmGKBxoUZXlLGsLI6AsftEDHV0wIURVbANLcTKlGGBIKPOAxCmhePCKUwFzAmpDFRQvjA9R06Hq8TONvshgKDCuRAZTXigUxjxNFfKRo3CLhnIJBMFRvMZpqpNBMlQJzGT5WFQMVQI/AikPMIhEU1aDjqJvQwmjSHB05cC9jbYwc5UtAHNLhDw41ha+lEqF4JaH3gmB61SYcqInxTDmQK8v08vjqv4zDf1N0w3Lf4A8/vwPpfK11w=="
}, rn;
(function(r) {
	r.Courier = "Courier", r.CourierBold = "Courier-Bold", r.CourierOblique = "Courier-Oblique", r.CourierBoldOblique = "Courier-BoldOblique", r.Helvetica = "Helvetica", r.HelveticaBold = "Helvetica-Bold", r.HelveticaOblique = "Helvetica-Oblique", r.HelveticaBoldOblique = "Helvetica-BoldOblique", r.TimesRoman = "Times-Roman", r.TimesRomanBold = "Times-Bold", r.TimesRomanItalic = "Times-Italic", r.TimesRomanBoldItalic = "Times-BoldItalic", r.Symbol = "Symbol", r.ZapfDingbats = "ZapfDingbats";
})(rn || (rn = {}));
var oa = {}, cf = (function() {
	function r() {
		var e = this;
		this.getWidthOfGlyph = function(t) {
			return e.CharWidths[t];
		}, this.getXAxisKerningForPair = function(t, n) {
			return (e.KernPairXAmounts[t] || {})[n];
		};
	}
	return r.load = function(e) {
		var t = oa[e];
		if (t) return t;
		var n = Qa(hf[e]), i = Object.assign(new r(), JSON.parse(n));
		return i.CharWidths = i.CharMetrics.reduce(function(o, l) {
			return o[l.N] = l.WX, o;
		}, {}), i.KernPairXAmounts = i.KernPairs.reduce(function(o, l) {
			var h = l[0], c = l[1], u = l[2];
			return o[h] || (o[h] = {}), o[h][c] = u, o;
		}, {}), oa[e] = i, i;
	}, r;
})(), vf = Qa("eJztWsuy48iN/Ret74KZfHtX47meqfGjPHaXx4/wgpJ4JbooUU1JVXXb0f9u4JwESF13R7TD29koIpFi8gCJBHDA/Pvm+nraTuPmZ3/f5HHzs7/k8WlzvXS7fvPXp02eqyR/2vRfd2N3gqhUUfm0Od9P236+DoczxLWK66fNpZ93/fkGWaOy5mnTnUR67c57lRaZSItM/tnN/XnsX/DfIqg0JOk8HI4UK4BCAFzG+xWCQgXF02Y3nU4dJJVKKrx5mPgKBVMImOvYXY+QKJRCoHzXzxMErQrap810hqaloioF1e0L5kvFUwqe23Hu+Q+1TinWeZnuMwSKrRRsL8Nn/kOxlYLtOnzFWE1Viqmu/eceVioVaylYe1OwVKilQD0PCYgiLRtVcJz4kEItW13mNLi0UsCVAB77KyxTKeJKEPff3rsREkVcCeLD3He3HqArBV0J6G/v/fU2cK1WH23l0e3c7T71N9uUVv/c5i73bWlVs1Y0u5/3srO7aQb2EPUB+eUTva0TYgG5mGbbzZSUkJTpn75ygF4PThhq1SMGMds4HYZdN54n/rdWc8rv02bfH9I2hbqGsKbPnIYzHSc0qmTIxI6nuwpiAIQmU8F4Gy7jK8RwntAI1v3wedj39FmFECp508s4zUOyGmwpKrwbL8eOIlVU//Yf/S1J9C212Pa/uuSwbVDYlWzxf/aj/UtfWgm258t1GG1X1BVawfdnX0xdoRbjPCdBVGs1svo3R/tPVD1r2YL3k0kUfC04f9ldLkmk0NVwv+pO232SKXa126/vHAO5wPxNGivsRsZ/HDhWzLVg/iBuOSfMUTGrTX+b/qSIG0H8u+NEl1J4jcD7/XBI9kDcUYN/0/FNCDuNAP64skYOeLrykUsjElWC9+cmAEAB9NtrEijCplaE/YHvKuC5Iup8zxBAWtFrayakC2QC8uCbhggSskx9zXYNQSRkeuZWQBFKQowabNIfS/qeqOgSOFTINcC4DKcnE70H2zqElJAJ3k++dwgrIRPA47J5iCwr724RWELINFBTAAWiCL7SOogrIQj6abWBOH8hCPoL/4a4EoJgn9MWIq40lcY52cJAGbCHMgkpA3g9t7e0sRWgB1HnvjJYRez6yrSTlYJvRZmdCQhe80Pa24roNYL75uLo10WyKYHVeFLjYnImilM0qPDOJOKWNGlFCJsIrw/qsNv7OPY3SnNYSQ9DP46DLHylvGCcEFU08Nz6JIVx9Chd+93ENNhEWroSuC8SAi0WNznNpqH9+c5k1RQ0nIbi9/LnTzdmoKZAaAwaib/0g0Ti29wxG8gUgLey/O8eHmmqt4eiKTNYo416LPrLkcIWa2u06eZ5+mLBXCaoTp4m7pckBm41P8Qe0mUG6DUCYWY/fTmnCQbwkCa2043vrhA2gqakncwM3aGfe9GAj1Vw9qiuzPW2o4Or4PcxhmUu4atwAGKMy8wCscJhiDFfJh1lhY2K6mo250DrTJXOC82EUgVIkTMmOd0moqC5Dd24H15e0hRKJS0Cvg7Xm9RKgz9ErdWrTpfb6zV5Wx2ytwlDZLplUQ/8Ye72Qyq5RI5kqY4t6fe0iHOItdCYbo8zKOi0vLjvjrdjZ2IYRAPUZZ72910SI7vEiL9LaHSvrZFkipKOf02y8gc9vEbmKHQjRP95uH6ShZI9c9pao41otTPLICMETXSC5jLNupbP8bxo2Dy/DOfh9prk8BKNk935MPIo1jiKUSNQqiVSVSozBWYan5nmNMGz1+r6AleO8KJJwXdk2H8XwgVVP31AticBhdvqIZPwNPcvqWhqah74iIB6GsYuvbdGeYFS93yY775hPNh6giUlzNNXr/eaJmNYKrnLKznOt4ZsEQ6f5ZCfWVvJFK2Xs5BcP8ND23r5uJqDyaPmM90Oscl9a87aIC3HLCxz+uOzNFgOhA+P4XRq8hPTjP3Xhzn4oiYIm1svybSpOX03zDuJX4kqyAx3rrKZdZ3XNMggGh9lsUt/Fm+7m+1bGCxqOttPN/fOFiExKh+xnb1d0gz8qiiXmS0r5YxLaaULN/TaOsu4WEgTS3Fd1TCvlsvj9F1/PvQpPzHAZqiN9yZEntcyaDfet0mGOKLl5LGX6EMhU5ZGkf3QnVIWqvJA5FoG7KbLK1BcBcyLTfNYZGr7g8ar+WEWm63VgmSefX/q5k+r6Rplrdo/Heb+q00gKzcWUiVy3pY5RkGL7kept7/zSRS8Uc+Kw+nOV5ukqeu1KqtZ2Ds2a6yrWZghX/NS7q3OwQZ5WM0tgGCBPK7muPM6B2fP8wditayKMKG5YzW7rIvzkJcPs8vKOBGaRJxo+boMocrFfe407G0SJlJS7pO+KOrwqKkAcw4lp28Xi28vU7AM2Lfz9gUITKM8fJlcnoRtlJIvkwsSRtD2kXkuC8M2ytbX08vSME4ZHqd9cTQgojL5hXr60uhDxDJfTy7WQ3kXy2I9q+t+L7V+d3nZD+fDtrtdf7iZ8gPUNhVNSLOdFKmrqgg5UGR5ktUWkERW4ETnYSnQpK5PsqU2k3I5yZbCTGhJki0lmbJ2ypxOd8rYKXM23Slnp6yxclZkVZK1li1EVlMWmY0yyJokC5bIRdYm6sDCW/9X54knZEYnurpKJCEzNtHVdYqTmdGJrm6SiJRMsdWJmTS1MYWuSZwAHg3D5dSJO6tnpqPiNXIHapSQHkL9WNCyDwEZymTtQzyGcfx/rQVukWUP4RgGS29oG5RieEMSVKm67GISoHZUs0g6TKImlZMdbde2cDMFUCZBSBWevKlNIlRrBNQkEVpt0CXUSYTWGvzG1q5TldeFIklgFfiMvQ6tNXgMtk5IM+qSAjbJSpOh4wdUtYnQYgOqxkRosgFVayK02SJsYCJ02tRw9HkVodUG00UTodcG4+UmQrdN0dPhVYR2m8KPBhX1t/bkumgaofzWplwXDT2Oo9K2Lhp6dogUvT+HBpGC98fQxlDs/lSVCr/OVGZ7CGY3lXEIKyD3fylyrQS63P4VjTl0uRkGJxB+l5th2CBS5LkZhg0iRZ6bYdgPUqC5aYMEh8CSmzrsCinU3PRBKkNYyQ0qTgSiSmFQcSAQVAqDimSFmFIYVPaKFGphUNktUqiFQUVaUvLVFbaHSEZK47vC0LNfpOgLQ8+OkaIvDD2SjZbOXWHokWBQgJeGHkmlwaEz9EglKHFKQ48og8qmNPQgJEp0u9LQg4mAjJeGnm0rRV8aeratFH1p6EE8tBnQlYYebSutwLrS0KNrhRZYZegRbpV3dpWhR8tKSU9XGXr2rJTsdJXBTz0ruLjhT00rVaAyBVLTSjWoTIPUs1IVKlOBbSulAV1lOrBzpZS2q0wJNq8yhH7TovIOb1cb5tSXUny14Ut9KUYQUyS1phRgbaDZmEIiFrKThCnpIMMYGrZh0JBo7M01e+H65sZeUpPp6ZsbX4+dcH1xa1YgxYsIAWYF9rXBI1p/L9tiiL6ZmYGtrYpZybaz8caUCA1iA4iIPcEN0ZAQIuq70g2ZPCOQ7R+yE5riIjTojfMRESbsge1zHMhgsSlk5PR4u0WnQDraMOdEE7JTj7dbhAqpw4K3W4wKGZv3eHtempBkA+nHQldgrwXHM1jwCgj0pB7BwlcIbI7BnhbAAmsvHNJgISyw+MIxDRbEAqsvHNRgYSyw/GqZSE0j1l84rMFCWWABhuMaLJgFVmA4sMHCWUi8CRpZQAvkSzizwUJaIE/CoQ0W1ALpEU5tsLDGDzqg6yI0jaKzfxGaRuRBOLjBglsgAcpYHZhG5D04usECXCDdQd0WLMQFshwc6GBBLqQOETSyMBdIa3DMgwW6QD6Dcx4s1AXyDpSRYmoTsrpmzWKQyDJw0GWjTci2GCBZIAtkFDj+wSJZIJPA+Q8WygIJRCQkw8meFCJAsGAWCu8BiNAsjzTAXkKwEBfYg2IQqM3y7EFFauT/ZAcUGlk0DAU7nyzETPeSHBIa1aZmSe4IjWpTsyRphEa1qVmSTFMjU7Mki4ZGreEsSZ+hUWO6s7+bc4/8cdJlaNSYQdjTRbEbM3+c5BgaWTgOSA7stkSLiqFiCwbgLUiHinQX4C1Kh4pEl+BN94oEl+DNdBWJLcH74yS0AG8RPeCjRmRZ3JiR0ZWKrItbW7MmZWVlbG+vSVWxHY2tyW+lJTUy0yEVgdTKmmYlNplKagSDCMFlTIaH8GmVMWkpIj6sMsQv+Ae3UmUIX3AP6q0yRC94x/IOBC84B4+VyhC7yHTIELQRhGgM32hchmAM14hMRCpEMIZrNC6DJvAMWkxl0ASOQYOpDJqACrX+EmgCX9EQ8f3T5stwlggXf/otCfss8O19uvX7LfqmP3Z1AiRPP2JPY2pA/vTbFIhHqhFedB2s0/2v3bIAG1z14yH8CVcvwJFFoePr5cgbDv9/G+Pfvo2BUIP6ix0r8EO9ZYARuKFeMMAIvFA/gWMESqifiTACG9QrBTpCBFGK9wuMQKz0UgJGoH+C7L8xAvPTL40Y4au7gPkfjEAB9SYBRmB/eokAIxA/vT6AETifXh7ACHRPrwroqAFX0i/5GIEmCZb/xQj8Tu8LYARqp5cFMAKr03sCGIHQ6SUBjMDlBMsfMLIP//+HERicXlzACORNsPxJR2iW4I4FRj92EQa8TTuGInY3/vHrMSBwuoPX3TDot4c7osKPXJtBm0XLvsPc0XfRZkHNhxE4nLZsMQJ902/jDOQIkriXkAL7JhEyNh1ZemtZ98IxCZvebeCYZE3AHjkmUdMPGRyTpAm6v3FMgqY3EjgmOdPPZhyTmOlFBIwZxHEPgWNeJ9BbBxyz+af9c45J2PRMcEyyph8EOSZP03PMMTmaXjLgmN0+vWLAMfBpFfeZY7838AVjNilxLYJj4NOy7ZVjUju9zcHxv3/FiVcKULCpf9yGcb9qEOPL/6pp7GyO2cU+S7N2AaOzDMHKBXxO4/goyYBiZ3S7+yxxf0fNKud0r31a0gnddp4+9WfTpHJOt/r4yfIlfVDq5z7dgWABg8amf4SBnLxZQ9A0718keFqMZSGDNurhPoxjf5r84LGeQY/77d0vb3QvyYc1DTrd9nWo56movd196uyqy792faz2prfkJHyAHPiBONTe+kZ2ephrlhb4Ll0HSRfRNOLxqk5onB1LWu4kCPAGRmicIDOZ6j67Ro0T5V2/F6t1lDpTlkz6iMTpspj/JI53H83+jZNmt/+ybY2TZ1lRctmcUldonEDLxLEbGV5aZ9AwRnqAJmydSFu6c2dunU6/8yDIL5Og0+8W67VOp98xsL6kr1H8FglO/W45Uq1z6ncPXto6rX432zlpnVW/e6bAGfXPV0aOmXPqZwcbM+fUzw42Zs6pnx/BxsyJ9fMaV8ycW79fre3c+v1qbefW79+u7QT7/ePazrGf+UE7Zk6wf+Mmi8EJ9ocFQnCC/WGBEJxgf3gDgddNNIp/WC3Mb12i24cHXIEfkcs3FzGDM/UPnnJjcKb+cQXOmfrHFThn6h/fgItO1z8+4IjO2P+0LBOdsX9znHgBKUYn7Id+Pkklvh3TCgtpX9DFhbSvll1I+1t0C3NfTBcX5v4IeSHv5sYxX7g7H86dt+/Wbpw7c+8XsLkz934Bmztz79+AzZ2+9w+4cmfww2ptZ/DDam1n8MPbtZ3GDw9rs9ui3KZPblw4tz8vJiuc208LhMK5/bRAKJzbT28gFE7wp9XCTvCnR1zO8ZeLw7Fwjj8tTlw4x78v0Ern+PcFWukc//4GWulE//6AonSu/7paxrn+zZ2YnRclRK/rBXJsCAjxh2cKEAWVJ02ku/wOoFv2+12XkmnODwHgW4uQGVbZ0uM7mAJ1b/68/JlpUMnWdy5MF6/Vd5eL19YYSPd6FqPwBkNQo/h2NQxdQQ3bn/dpCxrGrqCW7U8rKZl/mfi0Xytk3Am66ZhYbg4y+KAVslDwbXdNL2d5qU5hnYBlTZaa6hs2t1qWdaeeTptcLco+hl5R7w4H5uOGcQbtEkpT18GusOI2xT9dYcVJf7zCSjmbD+Iud2s1NPRb9E+0UICmizb8ZK/+5JOLOulSqwaw5VJr2vB8dSFn89fvv/8H0oq1dA=="), si = JSON.parse(vf), ui = (function() {
	function r(e, t) {
		var n = this;
		this.canEncodeUnicodeCodePoint = function(i) {
			return i in n.unicodeMappings;
		}, this.encodeUnicodeCodePoint = function(i) {
			var o = n.unicodeMappings[i];
			if (!o) {
				var l = String.fromCharCode(i), h = "0x" + Xl(i.toString(16), 4, "0"), c = n.name + " cannot encode \"" + l + "\" (" + h + ")";
				throw new Error(c);
			}
			return {
				code: o[0],
				name: o[1]
			};
		}, this.name = e, this.supportedCodePoints = Object.keys(t).map(Number).sort(function(i, o) {
			return i - o;
		}), this.unicodeMappings = t;
	}
	return r;
})(), mn = {
	Symbol: new ui("Symbol", si.symbol),
	ZapfDingbats: new ui("ZapfDingbats", si.zapfdingbats),
	WinAnsi: new ui("WinAnsi", si.win1252)
}, Gn = function(r) {
	return Object.keys(r).map(function(e) {
		return r[e];
	});
}, pf = Gn(rn), la = function(r) {
	return pf.includes(r);
}, wn = function(r, e) {
	return r.x === e.x && r.y === e.y && r.width === e.width && r.height === e.height;
}, mt = function(r) {
	return "`" + r + "`";
}, gf = function(r) {
	return "'" + r + "'";
}, fa = function(r) {
	var e = typeof r;
	return e === "string" ? gf(r) : e === "undefined" ? mt(r) : r;
}, bf = function(r, e, t) {
	for (var n = new Array(t.length), i = 0, o = t.length; i < o; i++) {
		var l = t[i];
		n[i] = fa(l);
	}
	var h = n.join(" or ");
	return mt(e) + " must be one of " + h + ", but was actually " + fa(r);
}, fr = function(r, e, t) {
	Array.isArray(t) || (t = Gn(t));
	for (var n = 0, i = t.length; n < i; n++) if (r === t[n]) return;
	throw new TypeError(bf(r, e, t));
}, Ut = function(r, e, t) {
	Array.isArray(t) || (t = Gn(t)), fr(r, e, t.concat(void 0));
}, yf = function(r, e, t) {
	Array.isArray(t) || (t = Gn(t));
	for (var n = 0, i = r.length; n < i; n++) fr(r[n], e, t);
}, mf = function(r) {
	return r === null ? "null" : r === void 0 ? "undefined" : typeof r == "string" ? "string" : isNaN(r) ? "NaN" : typeof r == "number" ? "number" : typeof r == "boolean" ? "boolean" : typeof r == "symbol" ? "symbol" : typeof r == "bigint" ? "bigint" : r.constructor && r.constructor.name ? r.constructor.name : r.name ? r.name : r.constructor ? String(r.constructor) : String(r);
}, wf = function(r, e) {
	return e === "null" ? r === null : e === "undefined" ? r === void 0 : e === "string" ? typeof r == "string" : e === "number" ? typeof r == "number" && !isNaN(r) : e === "boolean" ? typeof r == "boolean" : e === "symbol" ? typeof r == "symbol" : e === "bigint" ? typeof r == "bigint" : e === Date ? r instanceof Date : e === Array ? r instanceof Array : e === Uint8Array ? r instanceof Uint8Array : e === ArrayBuffer ? r instanceof ArrayBuffer : e === Function ? r instanceof Function : r instanceof e[0];
}, Sf = function(r, e, t) {
	for (var n = new Array(t.length), i = 0, o = t.length; i < o; i++) {
		var l = t[i];
		l === "null" && (n[i] = mt("null")), l === "undefined" && (n[i] = mt("undefined")), l === "string" ? n[i] = mt("string") : l === "number" ? n[i] = mt("number") : l === "boolean" ? n[i] = mt("boolean") : l === "symbol" ? n[i] = mt("symbol") : l === "bigint" ? n[i] = mt("bigint") : l === Array ? n[i] = mt("Array") : l === Uint8Array ? n[i] = mt("Uint8Array") : l === ArrayBuffer ? n[i] = mt("ArrayBuffer") : n[i] = mt(l[1]);
	}
	var h = n.join(" or ");
	return mt(e) + " must be of type " + h + ", but was actually of type " + mt(mf(r));
}, G = function(r, e, t) {
	for (var n = 0, i = t.length; n < i; n++) if (wf(r, t[n])) return;
	throw new TypeError(Sf(r, e, t));
}, ae = function(r, e, t) {
	G(r, e, t.concat("undefined"));
}, $a = function(r, e, t) {
	for (var n = 0, i = r.length; n < i; n++) G(r[n], e, t);
}, Bt = function(r, e, t, n) {
	if (G(r, e, ["number"]), G(t, "min", ["number"]), G(n, "max", ["number"]), n = Math.max(t, n), r < t || r > n) throw new Error(mt(e) + " must be at least " + t + " and at most " + n + ", but was actually " + r);
}, Gt = function(r, e, t, n) {
	G(r, e, ["number", "undefined"]), typeof r == "number" && Bt(r, e, t, n);
}, eo = function(r, e, t) {
	if (G(r, e, ["number"]), r % t !== 0) throw new Error(mt(e) + " must be a multiple of " + t + ", but was actually " + r);
}, kf = function(r, e) {
	if (!Number.isInteger(r)) throw new Error(mt(e) + " must be an integer, but was actually " + r);
}, Xn = function(r, e) {
	if (![1, 0].includes(Math.sign(r))) throw new Error(mt(e) + " must be a positive number or 0, but was actually " + r);
}, Be = /* @__PURE__ */ new Uint16Array(256);
for (var Sn = 0; Sn < 256; Sn++) Be[Sn] = Sn;
Be[22] = Pe("");
Be[24] = Pe("˘");
Be[25] = Pe("ˇ");
Be[26] = Pe("ˆ");
Be[27] = Pe("˙");
Be[28] = Pe("˝");
Be[29] = Pe("˛");
Be[30] = Pe("˚");
Be[31] = Pe("˜");
Be[127] = Pe("�");
Be[128] = Pe("•");
Be[129] = Pe("†");
Be[130] = Pe("‡");
Be[131] = Pe("…");
Be[132] = Pe("—");
Be[133] = Pe("–");
Be[134] = Pe("ƒ");
Be[135] = Pe("⁄");
Be[136] = Pe("‹");
Be[137] = Pe("›");
Be[138] = Pe("−");
Be[139] = Pe("‰");
Be[140] = Pe("„");
Be[141] = Pe("“");
Be[142] = Pe("”");
Be[143] = Pe("‘");
Be[144] = Pe("’");
Be[145] = Pe("‚");
Be[146] = Pe("™");
Be[147] = Pe("ﬁ");
Be[148] = Pe("ﬂ");
Be[149] = Pe("Ł");
Be[150] = Pe("Œ");
Be[151] = Pe("Š");
Be[152] = Pe("Ÿ");
Be[153] = Pe("Ž");
Be[154] = Pe("ı");
Be[155] = Pe("ł");
Be[156] = Pe("œ");
Be[157] = Pe("š");
Be[158] = Pe("ž");
Be[159] = Pe("�");
Be[160] = Pe("€");
Be[173] = Pe("�");
var to = function(r) {
	for (var e = new Array(r.length), t = 0, n = r.length; t < n; t++) e[t] = Be[r[t]];
	return String.fromCodePoint.apply(String, e);
}, tr = (function() {
	function r(e) {
		this.populate = e, this.value = void 0;
	}
	return r.prototype.getValue = function() {
		return this.value;
	}, r.prototype.access = function() {
		return this.value || (this.value = this.populate()), this.value;
	}, r.prototype.invalidate = function() {
		this.value = void 0;
	}, r.populatedBy = function(e) {
		return new r(e);
	}, r;
})(), Vt = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = this, o = "Method " + t + "." + n + "() not implemented";
		return i = r.call(this, o) || this, i;
	}
	return e;
})(Error), Ri = (function(r) {
	le(e, r);
	function e(t) {
		var n = this, i = "Cannot construct " + t + " - it has a private constructor";
		return n = r.call(this, i) || this, n;
	}
	return e;
})(Error), Bn = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = this, o = function(h) {
			var c, u;
			return (c = h?.name) !== null && c !== void 0 ? c : (u = h?.constructor) === null || u === void 0 ? void 0 : u.name;
		}, l = "Expected instance of " + (Array.isArray(t) ? t.map(o) : [o(t)]).join(" or ") + ", " + ("but got instance of " + (n && o(n)));
		return i = r.call(this, l) || this, i;
	}
	return e;
})(Error), Ff = (function(r) {
	le(e, r);
	function e(t) {
		var n = this, i = t + " stream encoding not supported";
		return n = r.call(this, i) || this, n;
	}
	return e;
})(Error), Pi = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = this, o = "Cannot call " + t + "." + n + "() more than once";
		return i = r.call(this, o) || this, i;
	}
	return e;
})(Error);
(function(r) {
	le(e, r);
	function e(t) {
		var n = this, i = "Missing catalog (ref=" + t + ")";
		return n = r.call(this, i) || this, n;
	}
	return e;
})(Error);
var _f = (function(r) {
	le(e, r);
	function e() {
		var t = this;
		return t = r.call(this, "Can't embed page with missing Contents") || this, t;
	}
	return e;
})(Error), xf = (function(r) {
	le(e, r);
	function e(t) {
		var n, i, o, l = this, h = "Unrecognized stream type: " + ((o = (i = (n = t?.contructor) === null || n === void 0 ? void 0 : n.name) !== null && i !== void 0 ? i : t?.name) !== null && o !== void 0 ? o : t);
		return l = r.call(this, h) || this, l;
	}
	return e;
})(Error), Ef = (function(r) {
	le(e, r);
	function e() {
		var t = this;
		return t = r.call(this, "Found mismatched contexts while embedding pages. All pages in the array passed to `PDFDocument.embedPages()` must be from the same document.") || this, t;
	}
	return e;
})(Error), Cf = (function(r) {
	le(e, r);
	function e(t) {
		var n = this, i = "Attempted to convert PDFArray with " + t + " elements to rectangle, but must have exactly 4 elements.";
		return n = r.call(this, i) || this, n;
	}
	return e;
})(Error), ro = (function(r) {
	le(e, r);
	function e(t) {
		var n = this, i = "Attempted to convert \"" + t + "\" to a date, but it does not match the PDF date string format.";
		return n = r.call(this, i) || this, n;
	}
	return e;
})(Error), sa = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = this, o = "Invalid targetIndex specified: targetIndex=" + t + " must be less than Count=" + n;
		return i = r.call(this, o) || this, i;
	}
	return e;
})(Error), ua = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = this, o = "Failed to " + n + " at targetIndex=" + t + " due to corrupt page tree: It is likely that one or more 'Count' entries are invalid";
		return i = r.call(this, o) || this, i;
	}
	return e;
})(Error), Nn = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o = this, l = "index should be at least " + n + " and at most " + i + ", but was actually " + t;
		return o = r.call(this, l) || this, o;
	}
	return e;
})(Error), zi = (function(r) {
	le(e, r);
	function e() {
		var t = this;
		return t = r.call(this, "Attempted to set invalid field value") || this, t;
	}
	return e;
})(Error), Tf = (function(r) {
	le(e, r);
	function e() {
		var t = this;
		return t = r.call(this, "Attempted to select multiple values for single-select field") || this, t;
	}
	return e;
})(Error), Af = (function(r) {
	le(e, r);
	function e(t) {
		var n = this, i = "No /DA (default appearance) entry found for field: " + t;
		return n = r.call(this, i) || this, n;
	}
	return e;
})(Error), Df = (function(r) {
	le(e, r);
	function e(t) {
		var n = this, i = "No Tf operator found for DA of field: " + t;
		return n = r.call(this, i) || this, n;
	}
	return e;
})(Error), ha = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = this, o = "Failed to parse number " + ("(line:" + t.line + " col:" + t.column + " offset=" + t.offset + "): \"" + n + "\"");
		return i = r.call(this, o) || this, i;
	}
	return e;
})(Error), pr = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = this, o = "Failed to parse PDF document " + ("(line:" + t.line + " col:" + t.column + " offset=" + t.offset + "): " + n);
		return i = r.call(this, o) || this, i;
	}
	return e;
})(Error), Of = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o = this, l = "Expected next byte to be " + n + " but it was actually " + i;
		return o = r.call(this, t, l) || this, o;
	}
	return e;
})(pr), Rf = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = this, o = "Failed to parse PDF object starting with the following byte: " + n;
		return i = r.call(this, t, o) || this, i;
	}
	return e;
})(pr), Pf = (function(r) {
	le(e, r);
	function e(t) {
		var n = this;
		return n = r.call(this, t, "Failed to parse invalid PDF object") || this, n;
	}
	return e;
})(pr), zf = (function(r) {
	le(e, r);
	function e(t) {
		var n = this;
		return n = r.call(this, t, "Failed to parse PDF stream") || this, n;
	}
	return e;
})(pr), Bf = (function(r) {
	le(e, r);
	function e(t) {
		var n = this;
		return n = r.call(this, t, "Failed to parse PDF literal string due to unbalanced parenthesis") || this, n;
	}
	return e;
})(pr), Nf = (function(r) {
	le(e, r);
	function e(t) {
		var n = this;
		return n = r.call(this, t, "Parser stalled") || this, n;
	}
	return e;
})(pr), If = (function(r) {
	le(e, r);
	function e(t) {
		var n = this;
		return n = r.call(this, t, "No PDF header found") || this, n;
	}
	return e;
})(pr), Mf = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = this, o = "Did not find expected keyword '" + ja(n) + "'";
		return i = r.call(this, t, o) || this, i;
	}
	return e;
})(pr), bi;
(function(r) {
	r[r.Null = 0] = "Null", r[r.Backspace = 8] = "Backspace", r[r.Tab = 9] = "Tab", r[r.Newline = 10] = "Newline", r[r.FormFeed = 12] = "FormFeed", r[r.CarriageReturn = 13] = "CarriageReturn", r[r.Space = 32] = "Space", r[r.ExclamationPoint = 33] = "ExclamationPoint", r[r.Hash = 35] = "Hash", r[r.Percent = 37] = "Percent", r[r.LeftParen = 40] = "LeftParen", r[r.RightParen = 41] = "RightParen", r[r.Plus = 43] = "Plus", r[r.Minus = 45] = "Minus", r[r.Dash = 45] = "Dash", r[r.Period = 46] = "Period", r[r.ForwardSlash = 47] = "ForwardSlash", r[r.Zero = 48] = "Zero", r[r.One = 49] = "One", r[r.Two = 50] = "Two", r[r.Three = 51] = "Three", r[r.Four = 52] = "Four", r[r.Five = 53] = "Five", r[r.Six = 54] = "Six", r[r.Seven = 55] = "Seven", r[r.Eight = 56] = "Eight", r[r.Nine = 57] = "Nine", r[r.LessThan = 60] = "LessThan", r[r.GreaterThan = 62] = "GreaterThan", r[r.A = 65] = "A", r[r.D = 68] = "D", r[r.E = 69] = "E", r[r.F = 70] = "F", r[r.O = 79] = "O", r[r.P = 80] = "P", r[r.R = 82] = "R", r[r.LeftSquareBracket = 91] = "LeftSquareBracket", r[r.BackSlash = 92] = "BackSlash", r[r.RightSquareBracket = 93] = "RightSquareBracket", r[r.a = 97] = "a", r[r.b = 98] = "b", r[r.d = 100] = "d", r[r.e = 101] = "e", r[r.f = 102] = "f", r[r.i = 105] = "i", r[r.j = 106] = "j", r[r.l = 108] = "l", r[r.m = 109] = "m", r[r.n = 110] = "n", r[r.o = 111] = "o", r[r.r = 114] = "r", r[r.s = 115] = "s", r[r.t = 116] = "t", r[r.u = 117] = "u", r[r.x = 120] = "x", r[r.LeftCurly = 123] = "LeftCurly", r[r.RightCurly = 125] = "RightCurly", r[r.Tilde = 126] = "Tilde";
})(bi || (bi = {}));
var z = bi, gr = Oe(((r) => {
	var e = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
	function t(o, l) {
		return Object.prototype.hasOwnProperty.call(o, l);
	}
	r.assign = function(o) {
		for (var l = Array.prototype.slice.call(arguments, 1); l.length;) {
			var h = l.shift();
			if (h) {
				if (typeof h != "object") throw new TypeError(h + "must be non-object");
				for (var c in h) t(h, c) && (o[c] = h[c]);
			}
		}
		return o;
	}, r.shrinkBuf = function(o, l) {
		return o.length === l ? o : o.subarray ? o.subarray(0, l) : (o.length = l, o);
	};
	var n = {
		arraySet: function(o, l, h, c, u) {
			if (l.subarray && o.subarray) {
				o.set(l.subarray(h, h + c), u);
				return;
			}
			for (var v = 0; v < c; v++) o[u + v] = l[h + v];
		},
		flattenChunks: function(o) {
			var l, h, c = 0, u, v, g;
			for (l = 0, h = o.length; l < h; l++) c += o[l].length;
			for (g = new Uint8Array(c), u = 0, l = 0, h = o.length; l < h; l++) v = o[l], g.set(v, u), u += v.length;
			return g;
		}
	}, i = {
		arraySet: function(o, l, h, c, u) {
			for (var v = 0; v < c; v++) o[u + v] = l[h + v];
		},
		flattenChunks: function(o) {
			return [].concat.apply([], o);
		}
	};
	r.setTyped = function(o) {
		o ? (r.Buf8 = Uint8Array, r.Buf16 = Uint16Array, r.Buf32 = Int32Array, r.assign(r, n)) : (r.Buf8 = Array, r.Buf16 = Array, r.Buf32 = Array, r.assign(r, i));
	}, r.setTyped(e);
})), Uf = Oe(((r) => {
	var e = gr(), t = 4, n = 0, i = 1, o = 2;
	function l(d) {
		for (var D = d.length; --D >= 0;) d[D] = 0;
	}
	var h = 0, c = 1, u = 2, v = 3, g = 258, m = 29, y = 256, k = y + 1 + m, _ = 30, N = 19, T = 2 * k + 1, B = 15, C = 16, R = 7, U = 256, q = 16, j = 17, V = 18, P = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		3,
		3,
		3,
		3,
		4,
		4,
		4,
		4,
		5,
		5,
		5,
		5,
		0
	], W = [
		0,
		0,
		0,
		0,
		1,
		1,
		2,
		2,
		3,
		3,
		4,
		4,
		5,
		5,
		6,
		6,
		7,
		7,
		8,
		8,
		9,
		9,
		10,
		10,
		11,
		11,
		12,
		12,
		13,
		13
	], Y = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		2,
		3,
		7
	], Z = [
		16,
		17,
		18,
		0,
		8,
		7,
		9,
		6,
		10,
		5,
		11,
		4,
		12,
		3,
		13,
		2,
		14,
		1,
		15
	], X = 512, J = new Array((k + 2) * 2);
	l(J);
	var K = new Array(_ * 2);
	l(K);
	var L = new Array(X);
	l(L);
	var te = new Array(g - v + 1);
	l(te);
	var oe = new Array(m);
	l(oe);
	var be = new Array(_);
	l(be);
	function ke(d, D, I, b, F) {
		this.static_tree = d, this.extra_bits = D, this.extra_base = I, this.elems = b, this.max_length = F, this.has_stree = d && d.length;
	}
	var ve, ge, xe;
	function he(d, D) {
		this.dyn_tree = d, this.max_code = 0, this.stat_desc = D;
	}
	function ue(d) {
		return d < 256 ? L[d] : L[256 + (d >>> 7)];
	}
	function de(d, D) {
		d.pending_buf[d.pending++] = D & 255, d.pending_buf[d.pending++] = D >>> 8 & 255;
	}
	function Q(d, D, I) {
		d.bi_valid > C - I ? (d.bi_buf |= D << d.bi_valid & 65535, de(d, d.bi_buf), d.bi_buf = D >> C - d.bi_valid, d.bi_valid += I - C) : (d.bi_buf |= D << d.bi_valid & 65535, d.bi_valid += I);
	}
	function ie(d, D, I) {
		Q(d, I[D * 2], I[D * 2 + 1]);
	}
	function _e(d, D) {
		var I = 0;
		do
			I |= d & 1, d >>>= 1, I <<= 1;
		while (--D > 0);
		return I >>> 1;
	}
	function Se(d) {
		d.bi_valid === 16 ? (de(d, d.bi_buf), d.bi_buf = 0, d.bi_valid = 0) : d.bi_valid >= 8 && (d.pending_buf[d.pending++] = d.bi_buf & 255, d.bi_buf >>= 8, d.bi_valid -= 8);
	}
	function Ye(d, D) {
		var I = D.dyn_tree, b = D.max_code, F = D.stat_desc.static_tree, s = D.stat_desc.has_stree, E = D.stat_desc.extra_bits, a = D.stat_desc.extra_base, p = D.stat_desc.max_length, A, f, x, w, S, H, $ = 0;
		for (w = 0; w <= B; w++) d.bl_count[w] = 0;
		for (I[d.heap[d.heap_max] * 2 + 1] = 0, A = d.heap_max + 1; A < T; A++) f = d.heap[A], w = I[I[f * 2 + 1] * 2 + 1] + 1, w > p && (w = p, $++), I[f * 2 + 1] = w, !(f > b) && (d.bl_count[w]++, S = 0, f >= a && (S = E[f - a]), H = I[f * 2], d.opt_len += H * (w + S), s && (d.static_len += H * (F[f * 2 + 1] + S)));
		if ($ !== 0) {
			do {
				for (w = p - 1; d.bl_count[w] === 0;) w--;
				d.bl_count[w]--, d.bl_count[w + 1] += 2, d.bl_count[p]--, $ -= 2;
			} while ($ > 0);
			for (w = p; w !== 0; w--) for (f = d.bl_count[w]; f !== 0;) x = d.heap[--A], !(x > b) && (I[x * 2 + 1] !== w && (d.opt_len += (w - I[x * 2 + 1]) * I[x * 2], I[x * 2 + 1] = w), f--);
		}
	}
	function Ne(d, D, I) {
		var b = new Array(B + 1), F = 0, s = 1, E;
		for (; s <= B; s++) b[s] = F = F + I[s - 1] << 1;
		for (E = 0; E <= D; E++) {
			var a = d[E * 2 + 1];
			a !== 0 && (d[E * 2] = _e(b[a]++, a));
		}
	}
	function fe() {
		var d, D, I, b, F, s = new Array(B + 1);
		for (I = 0, b = 0; b < m - 1; b++) for (oe[b] = I, d = 0; d < 1 << P[b]; d++) te[I++] = b;
		for (te[I - 1] = b, F = 0, b = 0; b < 16; b++) for (be[b] = F, d = 0; d < 1 << W[b]; d++) L[F++] = b;
		for (F >>= 7; b < _; b++) for (be[b] = F << 7, d = 0; d < 1 << W[b] - 7; d++) L[256 + F++] = b;
		for (D = 0; D <= B; D++) s[D] = 0;
		for (d = 0; d <= 143;) J[d * 2 + 1] = 8, d++, s[8]++;
		for (; d <= 255;) J[d * 2 + 1] = 9, d++, s[9]++;
		for (; d <= 279;) J[d * 2 + 1] = 7, d++, s[7]++;
		for (; d <= 287;) J[d * 2 + 1] = 8, d++, s[8]++;
		for (Ne(J, k + 1, s), d = 0; d < _; d++) K[d * 2 + 1] = 5, K[d * 2] = _e(d, 5);
		ve = new ke(J, P, y + 1, k, B), ge = new ke(K, W, 0, _, B), xe = new ke(new Array(0), Y, 0, N, R);
	}
	function Re(d) {
		for (var D = 0; D < k; D++) d.dyn_ltree[D * 2] = 0;
		for (D = 0; D < _; D++) d.dyn_dtree[D * 2] = 0;
		for (D = 0; D < N; D++) d.bl_tree[D * 2] = 0;
		d.dyn_ltree[U * 2] = 1, d.opt_len = d.static_len = 0, d.last_lit = d.matches = 0;
	}
	function Ve(d) {
		d.bi_valid > 8 ? de(d, d.bi_buf) : d.bi_valid > 0 && (d.pending_buf[d.pending++] = d.bi_buf), d.bi_buf = 0, d.bi_valid = 0;
	}
	function ce(d, D, I, b) {
		Ve(d), b && (de(d, I), de(d, ~I)), e.arraySet(d.pending_buf, d.window, D, I, d.pending), d.pending += I;
	}
	function ee(d, D, I, b) {
		var F = D * 2, s = I * 2;
		return d[F] < d[s] || d[F] === d[s] && b[D] <= b[I];
	}
	function Je(d, D, I) {
		for (var b = d.heap[I], F = I << 1; F <= d.heap_len && (F < d.heap_len && ee(D, d.heap[F + 1], d.heap[F], d.depth) && F++, !ee(D, b, d.heap[F], d.depth));) d.heap[I] = d.heap[F], I = F, F <<= 1;
		d.heap[I] = b;
	}
	function ct(d, D, I) {
		var b, F, s = 0, E, a;
		if (d.last_lit !== 0) do
			b = d.pending_buf[d.d_buf + s * 2] << 8 | d.pending_buf[d.d_buf + s * 2 + 1], F = d.pending_buf[d.l_buf + s], s++, b === 0 ? ie(d, F, D) : (E = te[F], ie(d, E + y + 1, D), a = P[E], a !== 0 && (F -= oe[E], Q(d, F, a)), b--, E = ue(b), ie(d, E, I), a = W[E], a !== 0 && (b -= be[E], Q(d, b, a)));
		while (s < d.last_lit);
		ie(d, U, D);
	}
	function ut(d, D) {
		var I = D.dyn_tree, b = D.stat_desc.static_tree, F = D.stat_desc.has_stree, s = D.stat_desc.elems, E, a, p = -1, A;
		for (d.heap_len = 0, d.heap_max = T, E = 0; E < s; E++) I[E * 2] !== 0 ? (d.heap[++d.heap_len] = p = E, d.depth[E] = 0) : I[E * 2 + 1] = 0;
		for (; d.heap_len < 2;) A = d.heap[++d.heap_len] = p < 2 ? ++p : 0, I[A * 2] = 1, d.depth[A] = 0, d.opt_len--, F && (d.static_len -= b[A * 2 + 1]);
		for (D.max_code = p, E = d.heap_len >> 1; E >= 1; E--) Je(d, I, E);
		A = s;
		do
			E = d.heap[1], d.heap[1] = d.heap[d.heap_len--], Je(d, I, 1), a = d.heap[1], d.heap[--d.heap_max] = E, d.heap[--d.heap_max] = a, I[A * 2] = I[E * 2] + I[a * 2], d.depth[A] = (d.depth[E] >= d.depth[a] ? d.depth[E] : d.depth[a]) + 1, I[E * 2 + 1] = I[a * 2 + 1] = A, d.heap[1] = A++, Je(d, I, 1);
		while (d.heap_len >= 2);
		d.heap[--d.heap_max] = d.heap[1], Ye(d, D), Ne(I, p, d.bl_count);
	}
	function We(d, D, I) {
		var b, F = -1, s, E = D[1], a = 0, p = 7, A = 4;
		for (E === 0 && (p = 138, A = 3), D[(I + 1) * 2 + 1] = 65535, b = 0; b <= I; b++) s = E, E = D[(b + 1) * 2 + 1], !(++a < p && s === E) && (a < A ? d.bl_tree[s * 2] += a : s !== 0 ? (s !== F && d.bl_tree[s * 2]++, d.bl_tree[q * 2]++) : a <= 10 ? d.bl_tree[j * 2]++ : d.bl_tree[V * 2]++, a = 0, F = s, E === 0 ? (p = 138, A = 3) : s === E ? (p = 6, A = 3) : (p = 7, A = 4));
	}
	function dt(d, D, I) {
		var b, F = -1, s, E = D[1], a = 0, p = 7, A = 4;
		for (E === 0 && (p = 138, A = 3), b = 0; b <= I; b++) if (s = E, E = D[(b + 1) * 2 + 1], !(++a < p && s === E)) {
			if (a < A) do
				ie(d, s, d.bl_tree);
			while (--a !== 0);
			else s !== 0 ? (s !== F && (ie(d, s, d.bl_tree), a--), ie(d, q, d.bl_tree), Q(d, a - 3, 2)) : a <= 10 ? (ie(d, j, d.bl_tree), Q(d, a - 3, 3)) : (ie(d, V, d.bl_tree), Q(d, a - 11, 7));
			a = 0, F = s, E === 0 ? (p = 138, A = 3) : s === E ? (p = 6, A = 3) : (p = 7, A = 4);
		}
	}
	function ht(d) {
		var D;
		for (We(d, d.dyn_ltree, d.l_desc.max_code), We(d, d.dyn_dtree, d.d_desc.max_code), ut(d, d.bl_desc), D = N - 1; D >= 3 && d.bl_tree[Z[D] * 2 + 1] === 0; D--);
		return d.opt_len += 3 * (D + 1) + 5 + 5 + 4, D;
	}
	function Qe(d, D, I, b) {
		var F;
		for (Q(d, D - 257, 5), Q(d, I - 1, 5), Q(d, b - 4, 4), F = 0; F < b; F++) Q(d, d.bl_tree[Z[F] * 2 + 1], 3);
		dt(d, d.dyn_ltree, D - 1), dt(d, d.dyn_dtree, I - 1);
	}
	function _t(d) {
		for (var D = 0xf3ffc07f, I = 0; I <= 31; I++, D >>>= 1) if (D & 1 && d.dyn_ltree[I * 2] !== 0) return n;
		if (d.dyn_ltree[18] !== 0 || d.dyn_ltree[20] !== 0 || d.dyn_ltree[26] !== 0) return i;
		for (I = 32; I < y; I++) if (d.dyn_ltree[I * 2] !== 0) return i;
		return n;
	}
	var vt = !1;
	function Ee(d) {
		vt || (fe(), vt = !0), d.l_desc = new he(d.dyn_ltree, ve), d.d_desc = new he(d.dyn_dtree, ge), d.bl_desc = new he(d.bl_tree, xe), d.bi_buf = 0, d.bi_valid = 0, Re(d);
	}
	function Ke(d, D, I, b) {
		Q(d, (h << 1) + (b ? 1 : 0), 3), ce(d, D, I, !0);
	}
	function xt(d) {
		Q(d, c << 1, 3), ie(d, U, J), Se(d);
	}
	function gt(d, D, I, b) {
		var F, s, E = 0;
		d.level > 0 ? (d.strm.data_type === o && (d.strm.data_type = _t(d)), ut(d, d.l_desc), ut(d, d.d_desc), E = ht(d), F = d.opt_len + 3 + 7 >>> 3, s = d.static_len + 3 + 7 >>> 3, s <= F && (F = s)) : F = s = I + 5, I + 4 <= F && D !== -1 ? Ke(d, D, I, b) : d.strategy === t || s === F ? (Q(d, (c << 1) + (b ? 1 : 0), 3), ct(d, J, K)) : (Q(d, (u << 1) + (b ? 1 : 0), 3), Qe(d, d.l_desc.max_code + 1, d.d_desc.max_code + 1, E + 1), ct(d, d.dyn_ltree, d.dyn_dtree)), Re(d), b && Ve(d);
	}
	function bt(d, D, I) {
		return d.pending_buf[d.d_buf + d.last_lit * 2] = D >>> 8 & 255, d.pending_buf[d.d_buf + d.last_lit * 2 + 1] = D & 255, d.pending_buf[d.l_buf + d.last_lit] = I & 255, d.last_lit++, D === 0 ? d.dyn_ltree[I * 2]++ : (d.matches++, D--, d.dyn_ltree[(te[I] + y + 1) * 2]++, d.dyn_dtree[ue(D) * 2]++), d.last_lit === d.lit_bufsize - 1;
	}
	r._tr_init = Ee, r._tr_stored_block = Ke, r._tr_flush_block = gt, r._tr_tally = bt, r._tr_align = xt;
})), no = Oe(((r, e) => {
	function t(n, i, o, l) {
		for (var h = n & 65535 | 0, c = n >>> 16 & 65535 | 0, u = 0; o !== 0;) {
			u = o > 2e3 ? 2e3 : o, o -= u;
			do
				h = h + i[l++] | 0, c = c + h | 0;
			while (--u);
			h %= 65521, c %= 65521;
		}
		return h | c << 16 | 0;
	}
	e.exports = t;
})), io = Oe(((r, e) => {
	function t() {
		for (var o, l = [], h = 0; h < 256; h++) {
			o = h;
			for (var c = 0; c < 8; c++) o = o & 1 ? 0xedb88320 ^ o >>> 1 : o >>> 1;
			l[h] = o;
		}
		return l;
	}
	var n = t();
	function i(o, l, h, c) {
		var u = n, v = c + h;
		o ^= -1;
		for (var g = c; g < v; g++) o = o >>> 8 ^ u[(o ^ l[g]) & 255];
		return o ^ -1;
	}
	e.exports = i;
})), Bi = Oe(((r, e) => {
	e.exports = {
		2: "need dictionary",
		1: "stream end",
		0: "",
		"-1": "file error",
		"-2": "stream error",
		"-3": "data error",
		"-4": "insufficient memory",
		"-5": "buffer error",
		"-6": "incompatible version"
	};
})), jf = Oe(((r) => {
	var e = gr(), t = Uf(), n = no(), i = io(), o = Bi(), l = 0, h = 1, c = 3, u = 4, v = 5, g = 0, m = 1, y = -2, k = -3, _ = -5, N = -1, T = 1, B = 2, C = 3, R = 4, U = 0, q = 2, j = 8, V = 9, P = 15, W = 8, Y = 286, Z = 30, X = 19, J = 2 * Y + 1, K = 15, L = 3, te = 258, oe = te + L + 1, be = 32, ke = 42, ve = 69, ge = 73, xe = 91, he = 103, ue = 113, de = 666, Q = 1, ie = 2, _e = 3, Se = 4, Ye = 3;
	function Ne(a, p) {
		return a.msg = o[p], p;
	}
	function fe(a) {
		return (a << 1) - (a > 4 ? 9 : 0);
	}
	function Re(a) {
		for (var p = a.length; --p >= 0;) a[p] = 0;
	}
	function Ve(a) {
		var p = a.state, A = p.pending;
		A > a.avail_out && (A = a.avail_out), A !== 0 && (e.arraySet(a.output, p.pending_buf, p.pending_out, A, a.next_out), a.next_out += A, p.pending_out += A, a.total_out += A, a.avail_out -= A, p.pending -= A, p.pending === 0 && (p.pending_out = 0));
	}
	function ce(a, p) {
		t._tr_flush_block(a, a.block_start >= 0 ? a.block_start : -1, a.strstart - a.block_start, p), a.block_start = a.strstart, Ve(a.strm);
	}
	function ee(a, p) {
		a.pending_buf[a.pending++] = p;
	}
	function Je(a, p) {
		a.pending_buf[a.pending++] = p >>> 8 & 255, a.pending_buf[a.pending++] = p & 255;
	}
	function ct(a, p, A, f) {
		var x = a.avail_in;
		return x > f && (x = f), x === 0 ? 0 : (a.avail_in -= x, e.arraySet(p, a.input, a.next_in, x, A), a.state.wrap === 1 ? a.adler = n(a.adler, p, x, A) : a.state.wrap === 2 && (a.adler = i(a.adler, p, x, A)), a.next_in += x, a.total_in += x, x);
	}
	function ut(a, p) {
		var A = a.max_chain_length, f = a.strstart, x, w, S = a.prev_length, H = a.nice_match, $ = a.strstart > a.w_size - oe ? a.strstart - (a.w_size - oe) : 0, M = a.window, rt = a.w_mask, Et = a.prev, se = a.strstart + te, ne = M[f + S - 1], ye = M[f + S];
		a.prev_length >= a.good_match && (A >>= 2), H > a.lookahead && (H = a.lookahead);
		do
			if (x = p, !(M[x + S] !== ye || M[x + S - 1] !== ne || M[x] !== M[f] || M[++x] !== M[f + 1])) {
				f += 2, x++;
				do;
				while (M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && f < se);
				if (w = te - (se - f), f = se - te, w > S) {
					if (a.match_start = p, S = w, w >= H) break;
					ne = M[f + S - 1], ye = M[f + S];
				}
			}
		while ((p = Et[p & rt]) > $ && --A !== 0);
		return S <= a.lookahead ? S : a.lookahead;
	}
	function We(a) {
		var p = a.w_size, A, f, x, w, S;
		do {
			if (w = a.window_size - a.lookahead - a.strstart, a.strstart >= p + (p - oe)) {
				e.arraySet(a.window, a.window, p, p, 0), a.match_start -= p, a.strstart -= p, a.block_start -= p, f = a.hash_size, A = f;
				do
					x = a.head[--A], a.head[A] = x >= p ? x - p : 0;
				while (--f);
				f = p, A = f;
				do
					x = a.prev[--A], a.prev[A] = x >= p ? x - p : 0;
				while (--f);
				w += p;
			}
			if (a.strm.avail_in === 0) break;
			if (f = ct(a.strm, a.window, a.strstart + a.lookahead, w), a.lookahead += f, a.lookahead + a.insert >= L) for (S = a.strstart - a.insert, a.ins_h = a.window[S], a.ins_h = (a.ins_h << a.hash_shift ^ a.window[S + 1]) & a.hash_mask; a.insert && (a.ins_h = (a.ins_h << a.hash_shift ^ a.window[S + L - 1]) & a.hash_mask, a.prev[S & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = S, S++, a.insert--, !(a.lookahead + a.insert < L)););
		} while (a.lookahead < oe && a.strm.avail_in !== 0);
	}
	function dt(a, p) {
		var A = 65535;
		for (A > a.pending_buf_size - 5 && (A = a.pending_buf_size - 5);;) {
			if (a.lookahead <= 1) {
				if (We(a), a.lookahead === 0 && p === l) return Q;
				if (a.lookahead === 0) break;
			}
			a.strstart += a.lookahead, a.lookahead = 0;
			var f = a.block_start + A;
			if ((a.strstart === 0 || a.strstart >= f) && (a.lookahead = a.strstart - f, a.strstart = f, ce(a, !1), a.strm.avail_out === 0) || a.strstart - a.block_start >= a.w_size - oe && (ce(a, !1), a.strm.avail_out === 0)) return Q;
		}
		return a.insert = 0, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : (a.strstart > a.block_start && (ce(a, !1), a.strm.avail_out), Q);
	}
	function ht(a, p) {
		for (var A, f;;) {
			if (a.lookahead < oe) {
				if (We(a), a.lookahead < oe && p === l) return Q;
				if (a.lookahead === 0) break;
			}
			if (A = 0, a.lookahead >= L && (a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + L - 1]) & a.hash_mask, A = a.prev[a.strstart & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = a.strstart), A !== 0 && a.strstart - A <= a.w_size - oe && (a.match_length = ut(a, A)), a.match_length >= L) if (f = t._tr_tally(a, a.strstart - a.match_start, a.match_length - L), a.lookahead -= a.match_length, a.match_length <= a.max_lazy_match && a.lookahead >= L) {
				a.match_length--;
				do
					a.strstart++, a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + L - 1]) & a.hash_mask, A = a.prev[a.strstart & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = a.strstart;
				while (--a.match_length !== 0);
				a.strstart++;
			} else a.strstart += a.match_length, a.match_length = 0, a.ins_h = a.window[a.strstart], a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + 1]) & a.hash_mask;
			else f = t._tr_tally(a, 0, a.window[a.strstart]), a.lookahead--, a.strstart++;
			if (f && (ce(a, !1), a.strm.avail_out === 0)) return Q;
		}
		return a.insert = a.strstart < L - 1 ? a.strstart : L - 1, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : a.last_lit && (ce(a, !1), a.strm.avail_out === 0) ? Q : ie;
	}
	function Qe(a, p) {
		for (var A, f, x;;) {
			if (a.lookahead < oe) {
				if (We(a), a.lookahead < oe && p === l) return Q;
				if (a.lookahead === 0) break;
			}
			if (A = 0, a.lookahead >= L && (a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + L - 1]) & a.hash_mask, A = a.prev[a.strstart & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = a.strstart), a.prev_length = a.match_length, a.prev_match = a.match_start, a.match_length = L - 1, A !== 0 && a.prev_length < a.max_lazy_match && a.strstart - A <= a.w_size - oe && (a.match_length = ut(a, A), a.match_length <= 5 && (a.strategy === T || a.match_length === L && a.strstart - a.match_start > 4096) && (a.match_length = L - 1)), a.prev_length >= L && a.match_length <= a.prev_length) {
				x = a.strstart + a.lookahead - L, f = t._tr_tally(a, a.strstart - 1 - a.prev_match, a.prev_length - L), a.lookahead -= a.prev_length - 1, a.prev_length -= 2;
				do
					++a.strstart <= x && (a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + L - 1]) & a.hash_mask, A = a.prev[a.strstart & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = a.strstart);
				while (--a.prev_length !== 0);
				if (a.match_available = 0, a.match_length = L - 1, a.strstart++, f && (ce(a, !1), a.strm.avail_out === 0)) return Q;
			} else if (a.match_available) {
				if (f = t._tr_tally(a, 0, a.window[a.strstart - 1]), f && ce(a, !1), a.strstart++, a.lookahead--, a.strm.avail_out === 0) return Q;
			} else a.match_available = 1, a.strstart++, a.lookahead--;
		}
		return a.match_available && (f = t._tr_tally(a, 0, a.window[a.strstart - 1]), a.match_available = 0), a.insert = a.strstart < L - 1 ? a.strstart : L - 1, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : a.last_lit && (ce(a, !1), a.strm.avail_out === 0) ? Q : ie;
	}
	function _t(a, p) {
		for (var A, f, x, w, S = a.window;;) {
			if (a.lookahead <= te) {
				if (We(a), a.lookahead <= te && p === l) return Q;
				if (a.lookahead === 0) break;
			}
			if (a.match_length = 0, a.lookahead >= L && a.strstart > 0 && (x = a.strstart - 1, f = S[x], f === S[++x] && f === S[++x] && f === S[++x])) {
				w = a.strstart + te;
				do;
				while (f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && x < w);
				a.match_length = te - (w - x), a.match_length > a.lookahead && (a.match_length = a.lookahead);
			}
			if (a.match_length >= L ? (A = t._tr_tally(a, 1, a.match_length - L), a.lookahead -= a.match_length, a.strstart += a.match_length, a.match_length = 0) : (A = t._tr_tally(a, 0, a.window[a.strstart]), a.lookahead--, a.strstart++), A && (ce(a, !1), a.strm.avail_out === 0)) return Q;
		}
		return a.insert = 0, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : a.last_lit && (ce(a, !1), a.strm.avail_out === 0) ? Q : ie;
	}
	function vt(a, p) {
		for (var A;;) {
			if (a.lookahead === 0 && (We(a), a.lookahead === 0)) {
				if (p === l) return Q;
				break;
			}
			if (a.match_length = 0, A = t._tr_tally(a, 0, a.window[a.strstart]), a.lookahead--, a.strstart++, A && (ce(a, !1), a.strm.avail_out === 0)) return Q;
		}
		return a.insert = 0, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : a.last_lit && (ce(a, !1), a.strm.avail_out === 0) ? Q : ie;
	}
	function Ee(a, p, A, f, x) {
		this.good_length = a, this.max_lazy = p, this.nice_length = A, this.max_chain = f, this.func = x;
	}
	var Ke = [
		new Ee(0, 0, 0, 0, dt),
		new Ee(4, 4, 8, 4, ht),
		new Ee(4, 5, 16, 8, ht),
		new Ee(4, 6, 32, 32, ht),
		new Ee(4, 4, 16, 16, Qe),
		new Ee(8, 16, 32, 32, Qe),
		new Ee(8, 16, 128, 128, Qe),
		new Ee(8, 32, 128, 256, Qe),
		new Ee(32, 128, 258, 1024, Qe),
		new Ee(32, 258, 258, 4096, Qe)
	];
	function xt(a) {
		a.window_size = 2 * a.w_size, Re(a.head), a.max_lazy_match = Ke[a.level].max_lazy, a.good_match = Ke[a.level].good_length, a.nice_match = Ke[a.level].nice_length, a.max_chain_length = Ke[a.level].max_chain, a.strstart = 0, a.block_start = 0, a.lookahead = 0, a.insert = 0, a.match_length = a.prev_length = L - 1, a.match_available = 0, a.ins_h = 0;
	}
	function gt() {
		this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = j, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new e.Buf16(J * 2), this.dyn_dtree = new e.Buf16((2 * Z + 1) * 2), this.bl_tree = new e.Buf16((2 * X + 1) * 2), Re(this.dyn_ltree), Re(this.dyn_dtree), Re(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new e.Buf16(K + 1), this.heap = new e.Buf16(2 * Y + 1), Re(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new e.Buf16(2 * Y + 1), Re(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
	}
	function bt(a) {
		var p;
		return !a || !a.state ? Ne(a, y) : (a.total_in = a.total_out = 0, a.data_type = q, p = a.state, p.pending = 0, p.pending_out = 0, p.wrap < 0 && (p.wrap = -p.wrap), p.status = p.wrap ? ke : ue, a.adler = p.wrap === 2 ? 0 : 1, p.last_flush = l, t._tr_init(p), g);
	}
	function d(a) {
		var p = bt(a);
		return p === g && xt(a.state), p;
	}
	function D(a, p) {
		return !a || !a.state || a.state.wrap !== 2 ? y : (a.state.gzhead = p, g);
	}
	function I(a, p, A, f, x, w) {
		if (!a) return y;
		var S = 1;
		if (p === N && (p = 6), f < 0 ? (S = 0, f = -f) : f > 15 && (S = 2, f -= 16), x < 1 || x > V || A !== j || f < 8 || f > 15 || p < 0 || p > 9 || w < 0 || w > R) return Ne(a, y);
		f === 8 && (f = 9);
		var H = new gt();
		return a.state = H, H.strm = a, H.wrap = S, H.gzhead = null, H.w_bits = f, H.w_size = 1 << H.w_bits, H.w_mask = H.w_size - 1, H.hash_bits = x + 7, H.hash_size = 1 << H.hash_bits, H.hash_mask = H.hash_size - 1, H.hash_shift = ~~((H.hash_bits + L - 1) / L), H.window = new e.Buf8(H.w_size * 2), H.head = new e.Buf16(H.hash_size), H.prev = new e.Buf16(H.w_size), H.lit_bufsize = 1 << x + 6, H.pending_buf_size = H.lit_bufsize * 4, H.pending_buf = new e.Buf8(H.pending_buf_size), H.d_buf = 1 * H.lit_bufsize, H.l_buf = 3 * H.lit_bufsize, H.level = p, H.strategy = w, H.method = A, d(a);
	}
	function b(a, p) {
		return I(a, p, j, P, W, U);
	}
	function F(a, p) {
		var A, f, x, w;
		if (!a || !a.state || p > v || p < 0) return a ? Ne(a, y) : y;
		if (f = a.state, !a.output || !a.input && a.avail_in !== 0 || f.status === de && p !== u) return Ne(a, a.avail_out === 0 ? _ : y);
		if (f.strm = a, A = f.last_flush, f.last_flush = p, f.status === ke) if (f.wrap === 2) a.adler = 0, ee(f, 31), ee(f, 139), ee(f, 8), f.gzhead ? (ee(f, (f.gzhead.text ? 1 : 0) + (f.gzhead.hcrc ? 2 : 0) + (f.gzhead.extra ? 4 : 0) + (f.gzhead.name ? 8 : 0) + (f.gzhead.comment ? 16 : 0)), ee(f, f.gzhead.time & 255), ee(f, f.gzhead.time >> 8 & 255), ee(f, f.gzhead.time >> 16 & 255), ee(f, f.gzhead.time >> 24 & 255), ee(f, f.level === 9 ? 2 : f.strategy >= B || f.level < 2 ? 4 : 0), ee(f, f.gzhead.os & 255), f.gzhead.extra && f.gzhead.extra.length && (ee(f, f.gzhead.extra.length & 255), ee(f, f.gzhead.extra.length >> 8 & 255)), f.gzhead.hcrc && (a.adler = i(a.adler, f.pending_buf, f.pending, 0)), f.gzindex = 0, f.status = ve) : (ee(f, 0), ee(f, 0), ee(f, 0), ee(f, 0), ee(f, 0), ee(f, f.level === 9 ? 2 : f.strategy >= B || f.level < 2 ? 4 : 0), ee(f, Ye), f.status = ue);
		else {
			var S = j + (f.w_bits - 8 << 4) << 8, H = -1;
			f.strategy >= B || f.level < 2 ? H = 0 : f.level < 6 ? H = 1 : f.level === 6 ? H = 2 : H = 3, S |= H << 6, f.strstart !== 0 && (S |= be), S += 31 - S % 31, f.status = ue, Je(f, S), f.strstart !== 0 && (Je(f, a.adler >>> 16), Je(f, a.adler & 65535)), a.adler = 1;
		}
		if (f.status === ve) if (f.gzhead.extra) {
			for (x = f.pending; f.gzindex < (f.gzhead.extra.length & 65535) && !(f.pending === f.pending_buf_size && (f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), Ve(a), x = f.pending, f.pending === f.pending_buf_size));) ee(f, f.gzhead.extra[f.gzindex] & 255), f.gzindex++;
			f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), f.gzindex === f.gzhead.extra.length && (f.gzindex = 0, f.status = ge);
		} else f.status = ge;
		if (f.status === ge) if (f.gzhead.name) {
			x = f.pending;
			do {
				if (f.pending === f.pending_buf_size && (f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), Ve(a), x = f.pending, f.pending === f.pending_buf_size)) {
					w = 1;
					break;
				}
				f.gzindex < f.gzhead.name.length ? w = f.gzhead.name.charCodeAt(f.gzindex++) & 255 : w = 0, ee(f, w);
			} while (w !== 0);
			f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), w === 0 && (f.gzindex = 0, f.status = xe);
		} else f.status = xe;
		if (f.status === xe) if (f.gzhead.comment) {
			x = f.pending;
			do {
				if (f.pending === f.pending_buf_size && (f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), Ve(a), x = f.pending, f.pending === f.pending_buf_size)) {
					w = 1;
					break;
				}
				f.gzindex < f.gzhead.comment.length ? w = f.gzhead.comment.charCodeAt(f.gzindex++) & 255 : w = 0, ee(f, w);
			} while (w !== 0);
			f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), w === 0 && (f.status = he);
		} else f.status = he;
		if (f.status === he && (f.gzhead.hcrc ? (f.pending + 2 > f.pending_buf_size && Ve(a), f.pending + 2 <= f.pending_buf_size && (ee(f, a.adler & 255), ee(f, a.adler >> 8 & 255), a.adler = 0, f.status = ue)) : f.status = ue), f.pending !== 0) {
			if (Ve(a), a.avail_out === 0) return f.last_flush = -1, g;
		} else if (a.avail_in === 0 && fe(p) <= fe(A) && p !== u) return Ne(a, _);
		if (f.status === de && a.avail_in !== 0) return Ne(a, _);
		if (a.avail_in !== 0 || f.lookahead !== 0 || p !== l && f.status !== de) {
			var $ = f.strategy === B ? vt(f, p) : f.strategy === C ? _t(f, p) : Ke[f.level].func(f, p);
			if (($ === _e || $ === Se) && (f.status = de), $ === Q || $ === _e) return a.avail_out === 0 && (f.last_flush = -1), g;
			if ($ === ie && (p === h ? t._tr_align(f) : p !== v && (t._tr_stored_block(f, 0, 0, !1), p === c && (Re(f.head), f.lookahead === 0 && (f.strstart = 0, f.block_start = 0, f.insert = 0))), Ve(a), a.avail_out === 0)) return f.last_flush = -1, g;
		}
		return p !== u ? g : f.wrap <= 0 ? m : (f.wrap === 2 ? (ee(f, a.adler & 255), ee(f, a.adler >> 8 & 255), ee(f, a.adler >> 16 & 255), ee(f, a.adler >> 24 & 255), ee(f, a.total_in & 255), ee(f, a.total_in >> 8 & 255), ee(f, a.total_in >> 16 & 255), ee(f, a.total_in >> 24 & 255)) : (Je(f, a.adler >>> 16), Je(f, a.adler & 65535)), Ve(a), f.wrap > 0 && (f.wrap = -f.wrap), f.pending !== 0 ? g : m);
	}
	function s(a) {
		var p;
		return !a || !a.state ? y : (p = a.state.status, p !== ke && p !== ve && p !== ge && p !== xe && p !== he && p !== ue && p !== de ? Ne(a, y) : (a.state = null, p === ue ? Ne(a, k) : g));
	}
	function E(a, p) {
		var A = p.length, f, x, w, S, H, $, M, rt;
		if (!a || !a.state || (f = a.state, S = f.wrap, S === 2 || S === 1 && f.status !== ke || f.lookahead)) return y;
		for (S === 1 && (a.adler = n(a.adler, p, A, 0)), f.wrap = 0, A >= f.w_size && (S === 0 && (Re(f.head), f.strstart = 0, f.block_start = 0, f.insert = 0), rt = new e.Buf8(f.w_size), e.arraySet(rt, p, A - f.w_size, f.w_size, 0), p = rt, A = f.w_size), H = a.avail_in, $ = a.next_in, M = a.input, a.avail_in = A, a.next_in = 0, a.input = p, We(f); f.lookahead >= L;) {
			x = f.strstart, w = f.lookahead - (L - 1);
			do
				f.ins_h = (f.ins_h << f.hash_shift ^ f.window[x + L - 1]) & f.hash_mask, f.prev[x & f.w_mask] = f.head[f.ins_h], f.head[f.ins_h] = x, x++;
			while (--w);
			f.strstart = x, f.lookahead = L - 1, We(f);
		}
		return f.strstart += f.lookahead, f.block_start = f.strstart, f.insert = f.lookahead, f.lookahead = 0, f.match_length = f.prev_length = L - 1, f.match_available = 0, a.next_in = $, a.input = M, a.avail_in = H, f.wrap = S, g;
	}
	r.deflateInit = b, r.deflateInit2 = I, r.deflateReset = d, r.deflateResetKeep = bt, r.deflateSetHeader = D, r.deflate = F, r.deflateEnd = s, r.deflateSetDictionary = E, r.deflateInfo = "pako deflate (from Nodeca project)";
})), ao = Oe(((r) => {
	var e = gr(), t = !0, n = !0;
	try {
		String.fromCharCode.apply(null, [0]);
	} catch {
		t = !1;
	}
	try {
		String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1));
	} catch {
		n = !1;
	}
	for (var i = new e.Buf8(256), o = 0; o < 256; o++) i[o] = o >= 252 ? 6 : o >= 248 ? 5 : o >= 240 ? 4 : o >= 224 ? 3 : o >= 192 ? 2 : 1;
	i[254] = i[254] = 1, r.string2buf = function(h) {
		var c, u, v, g, m, y = h.length, k = 0;
		for (g = 0; g < y; g++) u = h.charCodeAt(g), (u & 64512) === 55296 && g + 1 < y && (v = h.charCodeAt(g + 1), (v & 64512) === 56320 && (u = 65536 + (u - 55296 << 10) + (v - 56320), g++)), k += u < 128 ? 1 : u < 2048 ? 2 : u < 65536 ? 3 : 4;
		for (c = new e.Buf8(k), m = 0, g = 0; m < k; g++) u = h.charCodeAt(g), (u & 64512) === 55296 && g + 1 < y && (v = h.charCodeAt(g + 1), (v & 64512) === 56320 && (u = 65536 + (u - 55296 << 10) + (v - 56320), g++)), u < 128 ? c[m++] = u : u < 2048 ? (c[m++] = 192 | u >>> 6, c[m++] = 128 | u & 63) : u < 65536 ? (c[m++] = 224 | u >>> 12, c[m++] = 128 | u >>> 6 & 63, c[m++] = 128 | u & 63) : (c[m++] = 240 | u >>> 18, c[m++] = 128 | u >>> 12 & 63, c[m++] = 128 | u >>> 6 & 63, c[m++] = 128 | u & 63);
		return c;
	};
	function l(h, c) {
		if (c < 65534 && (h.subarray && n || !h.subarray && t)) return String.fromCharCode.apply(null, e.shrinkBuf(h, c));
		for (var u = "", v = 0; v < c; v++) u += String.fromCharCode(h[v]);
		return u;
	}
	r.buf2binstring = function(h) {
		return l(h, h.length);
	}, r.binstring2buf = function(h) {
		for (var c = new e.Buf8(h.length), u = 0, v = c.length; u < v; u++) c[u] = h.charCodeAt(u);
		return c;
	}, r.buf2string = function(h, c) {
		var u, v, g, m, y = c || h.length, k = new Array(y * 2);
		for (v = 0, u = 0; u < y;) {
			if (g = h[u++], g < 128) {
				k[v++] = g;
				continue;
			}
			if (m = i[g], m > 4) {
				k[v++] = 65533, u += m - 1;
				continue;
			}
			for (g &= m === 2 ? 31 : m === 3 ? 15 : 7; m > 1 && u < y;) g = g << 6 | h[u++] & 63, m--;
			if (m > 1) {
				k[v++] = 65533;
				continue;
			}
			g < 65536 ? k[v++] = g : (g -= 65536, k[v++] = 55296 | g >> 10 & 1023, k[v++] = 56320 | g & 1023);
		}
		return l(k, v);
	}, r.utf8border = function(h, c) {
		var u;
		for (c = c || h.length, c > h.length && (c = h.length), u = c - 1; u >= 0 && (h[u] & 192) === 128;) u--;
		return u < 0 || u === 0 ? c : u + i[h[u]] > c ? u : c;
	};
})), oo = Oe(((r, e) => {
	function t() {
		this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
	}
	e.exports = t;
})), Lf = Oe(((r) => {
	var e = jf(), t = gr(), n = ao(), i = Bi(), o = oo(), l = Object.prototype.toString, h = 0, c = 4, u = 0, v = 1, g = 2, m = -1, y = 0, k = 8;
	function _(C) {
		if (!(this instanceof _)) return new _(C);
		this.options = t.assign({
			level: m,
			method: k,
			chunkSize: 16384,
			windowBits: 15,
			memLevel: 8,
			strategy: y,
			to: ""
		}, C || {});
		var R = this.options;
		R.raw && R.windowBits > 0 ? R.windowBits = -R.windowBits : R.gzip && R.windowBits > 0 && R.windowBits < 16 && (R.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new o(), this.strm.avail_out = 0;
		var U = e.deflateInit2(this.strm, R.level, R.method, R.windowBits, R.memLevel, R.strategy);
		if (U !== u) throw new Error(i[U]);
		if (R.header && e.deflateSetHeader(this.strm, R.header), R.dictionary) {
			var q;
			if (typeof R.dictionary == "string" ? q = n.string2buf(R.dictionary) : l.call(R.dictionary) === "[object ArrayBuffer]" ? q = new Uint8Array(R.dictionary) : q = R.dictionary, U = e.deflateSetDictionary(this.strm, q), U !== u) throw new Error(i[U]);
			this._dict_set = !0;
		}
	}
	_.prototype.push = function(C, R) {
		var U = this.strm, q = this.options.chunkSize, j, V;
		if (this.ended) return !1;
		V = R === ~~R ? R : R === !0 ? c : h, typeof C == "string" ? U.input = n.string2buf(C) : l.call(C) === "[object ArrayBuffer]" ? U.input = new Uint8Array(C) : U.input = C, U.next_in = 0, U.avail_in = U.input.length;
		do {
			if (U.avail_out === 0 && (U.output = new t.Buf8(q), U.next_out = 0, U.avail_out = q), j = e.deflate(U, V), j !== v && j !== u) return this.onEnd(j), this.ended = !0, !1;
			(U.avail_out === 0 || U.avail_in === 0 && (V === c || V === g)) && (this.options.to === "string" ? this.onData(n.buf2binstring(t.shrinkBuf(U.output, U.next_out))) : this.onData(t.shrinkBuf(U.output, U.next_out)));
		} while ((U.avail_in > 0 || U.avail_out === 0) && j !== v);
		return V === c ? (j = e.deflateEnd(this.strm), this.onEnd(j), this.ended = !0, j === u) : (V === g && (this.onEnd(u), U.avail_out = 0), !0);
	}, _.prototype.onData = function(C) {
		this.chunks.push(C);
	}, _.prototype.onEnd = function(C) {
		C === u && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = t.flattenChunks(this.chunks)), this.chunks = [], this.err = C, this.msg = this.strm.msg;
	};
	function N(C, R) {
		var U = new _(R);
		if (U.push(C, !0), U.err) throw U.msg || i[U.err];
		return U.result;
	}
	function T(C, R) {
		return R = R || {}, R.raw = !0, N(C, R);
	}
	function B(C, R) {
		return R = R || {}, R.gzip = !0, N(C, R);
	}
	r.Deflate = _, r.deflate = N, r.deflateRaw = T, r.gzip = B;
})), Vf = Oe(((r, e) => {
	var t = 30, n = 12;
	e.exports = function(o, l) {
		var h = o.state, c = o.next_in, u, v, g, m, y, k, _, N, T, B, C, R, U, q, j, V, P, W, Y, Z, X, J = o.input, K;
		u = c + (o.avail_in - 5), v = o.next_out, K = o.output, g = v - (l - o.avail_out), m = v + (o.avail_out - 257), y = h.dmax, k = h.wsize, _ = h.whave, N = h.wnext, T = h.window, B = h.hold, C = h.bits, R = h.lencode, U = h.distcode, q = (1 << h.lenbits) - 1, j = (1 << h.distbits) - 1;
		e: do {
			C < 15 && (B += J[c++] << C, C += 8, B += J[c++] << C, C += 8), V = R[B & q];
			t: for (;;) {
				if (P = V >>> 24, B >>>= P, C -= P, P = V >>> 16 & 255, P === 0) K[v++] = V & 65535;
				else if (P & 16) {
					W = V & 65535, P &= 15, P && (C < P && (B += J[c++] << C, C += 8), W += B & (1 << P) - 1, B >>>= P, C -= P), C < 15 && (B += J[c++] << C, C += 8, B += J[c++] << C, C += 8), V = U[B & j];
					r: for (;;) {
						if (P = V >>> 24, B >>>= P, C -= P, P = V >>> 16 & 255, P & 16) {
							if (Y = V & 65535, P &= 15, C < P && (B += J[c++] << C, C += 8, C < P && (B += J[c++] << C, C += 8)), Y += B & (1 << P) - 1, Y > y) {
								o.msg = "invalid distance too far back", h.mode = t;
								break e;
							}
							if (B >>>= P, C -= P, P = v - g, Y > P) {
								if (P = Y - P, P > _ && h.sane) {
									o.msg = "invalid distance too far back", h.mode = t;
									break e;
								}
								if (Z = 0, X = T, N === 0) {
									if (Z += k - P, P < W) {
										W -= P;
										do
											K[v++] = T[Z++];
										while (--P);
										Z = v - Y, X = K;
									}
								} else if (N < P) {
									if (Z += k + N - P, P -= N, P < W) {
										W -= P;
										do
											K[v++] = T[Z++];
										while (--P);
										if (Z = 0, N < W) {
											P = N, W -= P;
											do
												K[v++] = T[Z++];
											while (--P);
											Z = v - Y, X = K;
										}
									}
								} else if (Z += N - P, P < W) {
									W -= P;
									do
										K[v++] = T[Z++];
									while (--P);
									Z = v - Y, X = K;
								}
								for (; W > 2;) K[v++] = X[Z++], K[v++] = X[Z++], K[v++] = X[Z++], W -= 3;
								W && (K[v++] = X[Z++], W > 1 && (K[v++] = X[Z++]));
							} else {
								Z = v - Y;
								do
									K[v++] = K[Z++], K[v++] = K[Z++], K[v++] = K[Z++], W -= 3;
								while (W > 2);
								W && (K[v++] = K[Z++], W > 1 && (K[v++] = K[Z++]));
							}
						} else if ((P & 64) === 0) {
							V = U[(V & 65535) + (B & (1 << P) - 1)];
							continue r;
						} else {
							o.msg = "invalid distance code", h.mode = t;
							break e;
						}
						break;
					}
				} else if ((P & 64) === 0) {
					V = R[(V & 65535) + (B & (1 << P) - 1)];
					continue t;
				} else if (P & 32) {
					h.mode = n;
					break e;
				} else {
					o.msg = "invalid literal/length code", h.mode = t;
					break e;
				}
				break;
			}
		} while (c < u && v < m);
		W = C >> 3, c -= W, C -= W << 3, B &= (1 << C) - 1, o.next_in = c, o.next_out = v, o.avail_in = c < u ? 5 + (u - c) : 5 - (c - u), o.avail_out = v < m ? 257 + (m - v) : 257 - (v - m), h.hold = B, h.bits = C;
	};
})), Wf = Oe(((r, e) => {
	var t = gr(), n = 15, i = 852, o = 592, l = 0, h = 1, c = 2, u = [
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		13,
		15,
		17,
		19,
		23,
		27,
		31,
		35,
		43,
		51,
		59,
		67,
		83,
		99,
		115,
		131,
		163,
		195,
		227,
		258,
		0,
		0
	], v = [
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		17,
		17,
		17,
		17,
		18,
		18,
		18,
		18,
		19,
		19,
		19,
		19,
		20,
		20,
		20,
		20,
		21,
		21,
		21,
		21,
		16,
		72,
		78
	], g = [
		1,
		2,
		3,
		4,
		5,
		7,
		9,
		13,
		17,
		25,
		33,
		49,
		65,
		97,
		129,
		193,
		257,
		385,
		513,
		769,
		1025,
		1537,
		2049,
		3073,
		4097,
		6145,
		8193,
		12289,
		16385,
		24577,
		0,
		0
	], m = [
		16,
		16,
		16,
		16,
		17,
		17,
		18,
		18,
		19,
		19,
		20,
		20,
		21,
		21,
		22,
		22,
		23,
		23,
		24,
		24,
		25,
		25,
		26,
		26,
		27,
		27,
		28,
		28,
		29,
		29,
		64,
		64
	];
	e.exports = function(k, _, N, T, B, C, R, U) {
		var q = U.bits, j = 0, V = 0, P = 0, W = 0, Y = 0, Z = 0, X = 0, J = 0, K = 0, L = 0, te, oe, be, ke, ve, ge = null, xe = 0, he, ue = new t.Buf16(n + 1), de = new t.Buf16(n + 1), Q = null, ie = 0, _e, Se, Ye;
		for (j = 0; j <= n; j++) ue[j] = 0;
		for (V = 0; V < T; V++) ue[_[N + V]]++;
		for (Y = q, W = n; W >= 1 && ue[W] === 0; W--);
		if (Y > W && (Y = W), W === 0) return B[C++] = 20971520, B[C++] = 20971520, U.bits = 1, 0;
		for (P = 1; P < W && ue[P] === 0; P++);
		for (Y < P && (Y = P), J = 1, j = 1; j <= n; j++) if (J <<= 1, J -= ue[j], J < 0) return -1;
		if (J > 0 && (k === l || W !== 1)) return -1;
		for (de[1] = 0, j = 1; j < n; j++) de[j + 1] = de[j] + ue[j];
		for (V = 0; V < T; V++) _[N + V] !== 0 && (R[de[_[N + V]]++] = V);
		if (k === l ? (ge = Q = R, he = 19) : k === h ? (ge = u, xe -= 257, Q = v, ie -= 257, he = 256) : (ge = g, Q = m, he = -1), L = 0, V = 0, j = P, ve = C, Z = Y, X = 0, be = -1, K = 1 << Y, ke = K - 1, k === h && K > i || k === c && K > o) return 1;
		for (;;) {
			_e = j - X, R[V] < he ? (Se = 0, Ye = R[V]) : R[V] > he ? (Se = Q[ie + R[V]], Ye = ge[xe + R[V]]) : (Se = 96, Ye = 0), te = 1 << j - X, oe = 1 << Z, P = oe;
			do
				oe -= te, B[ve + (L >> X) + oe] = _e << 24 | Se << 16 | Ye | 0;
			while (oe !== 0);
			for (te = 1 << j - 1; L & te;) te >>= 1;
			if (te !== 0 ? (L &= te - 1, L += te) : L = 0, V++, --ue[j] === 0) {
				if (j === W) break;
				j = _[N + R[V]];
			}
			if (j > Y && (L & ke) !== be) {
				for (X === 0 && (X = Y), ve += P, Z = j - X, J = 1 << Z; Z + X < W && (J -= ue[Z + X], !(J <= 0));) Z++, J <<= 1;
				if (K += 1 << Z, k === h && K > i || k === c && K > o) return 1;
				be = L & ke, B[be] = Y << 24 | Z << 16 | ve - C | 0;
			}
		}
		return L !== 0 && (B[ve + L] = j - X << 24 | 4194304), U.bits = Y, 0;
	};
})), qf = Oe(((r) => {
	var e = gr(), t = no(), n = io(), i = Vf(), o = Wf(), l = 0, h = 1, c = 2, u = 4, v = 5, g = 6, m = 0, y = 1, k = 2, _ = -2, N = -3, T = -4, B = -5, C = 8, R = 1, U = 2, q = 3, j = 4, V = 5, P = 6, W = 7, Y = 8, Z = 9, X = 10, J = 11, K = 12, L = 13, te = 14, oe = 15, be = 16, ke = 17, ve = 18, ge = 19, xe = 20, he = 21, ue = 22, de = 23, Q = 24, ie = 25, _e = 26, Se = 27, Ye = 28, Ne = 29, fe = 30, Re = 31, Ve = 32, ce = 852, ee = 592, Je = 15;
	function ct(b) {
		return (b >>> 24 & 255) + (b >>> 8 & 65280) + ((b & 65280) << 8) + ((b & 255) << 24);
	}
	function ut() {
		this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new e.Buf16(320), this.work = new e.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
	}
	function We(b) {
		var F;
		return !b || !b.state ? _ : (F = b.state, b.total_in = b.total_out = F.total = 0, b.msg = "", F.wrap && (b.adler = F.wrap & 1), F.mode = R, F.last = 0, F.havedict = 0, F.dmax = 32768, F.head = null, F.hold = 0, F.bits = 0, F.lencode = F.lendyn = new e.Buf32(ce), F.distcode = F.distdyn = new e.Buf32(ee), F.sane = 1, F.back = -1, m);
	}
	function dt(b) {
		var F;
		return !b || !b.state ? _ : (F = b.state, F.wsize = 0, F.whave = 0, F.wnext = 0, We(b));
	}
	function ht(b, F) {
		var s, E;
		return !b || !b.state || (E = b.state, F < 0 ? (s = 0, F = -F) : (s = (F >> 4) + 1, F < 48 && (F &= 15)), F && (F < 8 || F > 15)) ? _ : (E.window !== null && E.wbits !== F && (E.window = null), E.wrap = s, E.wbits = F, dt(b));
	}
	function Qe(b, F) {
		var s, E;
		return b ? (E = new ut(), b.state = E, E.window = null, s = ht(b, F), s !== m && (b.state = null), s) : _;
	}
	function _t(b) {
		return Qe(b, Je);
	}
	var vt = !0, Ee, Ke;
	function xt(b) {
		if (vt) {
			var F;
			for (Ee = new e.Buf32(512), Ke = new e.Buf32(32), F = 0; F < 144;) b.lens[F++] = 8;
			for (; F < 256;) b.lens[F++] = 9;
			for (; F < 280;) b.lens[F++] = 7;
			for (; F < 288;) b.lens[F++] = 8;
			for (o(h, b.lens, 0, 288, Ee, 0, b.work, { bits: 9 }), F = 0; F < 32;) b.lens[F++] = 5;
			o(c, b.lens, 0, 32, Ke, 0, b.work, { bits: 5 }), vt = !1;
		}
		b.lencode = Ee, b.lenbits = 9, b.distcode = Ke, b.distbits = 5;
	}
	function gt(b, F, s, E) {
		var a, p = b.state;
		return p.window === null && (p.wsize = 1 << p.wbits, p.wnext = 0, p.whave = 0, p.window = new e.Buf8(p.wsize)), E >= p.wsize ? (e.arraySet(p.window, F, s - p.wsize, p.wsize, 0), p.wnext = 0, p.whave = p.wsize) : (a = p.wsize - p.wnext, a > E && (a = E), e.arraySet(p.window, F, s - E, a, p.wnext), E -= a, E ? (e.arraySet(p.window, F, s - E, E, 0), p.wnext = E, p.whave = p.wsize) : (p.wnext += a, p.wnext === p.wsize && (p.wnext = 0), p.whave < p.wsize && (p.whave += a))), 0;
	}
	function bt(b, F) {
		var s, E, a, p, A, f, x, w, S, H, $, M, rt, Et, se = 0, ne, ye, qe, Ie, Rt, Pt, pe, Ze, Fe = new e.Buf8(4), ft, nt, ar = [
			16,
			17,
			18,
			0,
			8,
			7,
			9,
			6,
			10,
			5,
			11,
			4,
			12,
			3,
			13,
			2,
			14,
			1,
			15
		];
		if (!b || !b.state || !b.output || !b.input && b.avail_in !== 0) return _;
		s = b.state, s.mode === K && (s.mode = L), A = b.next_out, a = b.output, x = b.avail_out, p = b.next_in, E = b.input, f = b.avail_in, w = s.hold, S = s.bits, H = f, $ = x, Ze = m;
		e: for (;;) switch (s.mode) {
			case R:
				if (s.wrap === 0) {
					s.mode = L;
					break;
				}
				for (; S < 16;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if (s.wrap & 2 && w === 35615) {
					s.check = 0, Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, s.check = n(s.check, Fe, 2, 0), w = 0, S = 0, s.mode = U;
					break;
				}
				if (s.flags = 0, s.head && (s.head.done = !1), !(s.wrap & 1) || (((w & 255) << 8) + (w >> 8)) % 31) {
					b.msg = "incorrect header check", s.mode = fe;
					break;
				}
				if ((w & 15) !== C) {
					b.msg = "unknown compression method", s.mode = fe;
					break;
				}
				if (w >>>= 4, S -= 4, pe = (w & 15) + 8, s.wbits === 0) s.wbits = pe;
				else if (pe > s.wbits) {
					b.msg = "invalid window size", s.mode = fe;
					break;
				}
				s.dmax = 1 << pe, b.adler = s.check = 1, s.mode = w & 512 ? X : K, w = 0, S = 0;
				break;
			case U:
				for (; S < 16;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if (s.flags = w, (s.flags & 255) !== C) {
					b.msg = "unknown compression method", s.mode = fe;
					break;
				}
				if (s.flags & 57344) {
					b.msg = "unknown header flags set", s.mode = fe;
					break;
				}
				s.head && (s.head.text = w >> 8 & 1), s.flags & 512 && (Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, s.check = n(s.check, Fe, 2, 0)), w = 0, S = 0, s.mode = q;
			case q:
				for (; S < 32;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				s.head && (s.head.time = w), s.flags & 512 && (Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, Fe[2] = w >>> 16 & 255, Fe[3] = w >>> 24 & 255, s.check = n(s.check, Fe, 4, 0)), w = 0, S = 0, s.mode = j;
			case j:
				for (; S < 16;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				s.head && (s.head.xflags = w & 255, s.head.os = w >> 8), s.flags & 512 && (Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, s.check = n(s.check, Fe, 2, 0)), w = 0, S = 0, s.mode = V;
			case V:
				if (s.flags & 1024) {
					for (; S < 16;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					s.length = w, s.head && (s.head.extra_len = w), s.flags & 512 && (Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, s.check = n(s.check, Fe, 2, 0)), w = 0, S = 0;
				} else s.head && (s.head.extra = null);
				s.mode = P;
			case P:
				if (s.flags & 1024 && (M = s.length, M > f && (M = f), M && (s.head && (pe = s.head.extra_len - s.length, s.head.extra || (s.head.extra = new Array(s.head.extra_len)), e.arraySet(s.head.extra, E, p, M, pe)), s.flags & 512 && (s.check = n(s.check, E, M, p)), f -= M, p += M, s.length -= M), s.length)) break e;
				s.length = 0, s.mode = W;
			case W:
				if (s.flags & 2048) {
					if (f === 0) break e;
					M = 0;
					do
						pe = E[p + M++], s.head && pe && s.length < 65536 && (s.head.name += String.fromCharCode(pe));
					while (pe && M < f);
					if (s.flags & 512 && (s.check = n(s.check, E, M, p)), f -= M, p += M, pe) break e;
				} else s.head && (s.head.name = null);
				s.length = 0, s.mode = Y;
			case Y:
				if (s.flags & 4096) {
					if (f === 0) break e;
					M = 0;
					do
						pe = E[p + M++], s.head && pe && s.length < 65536 && (s.head.comment += String.fromCharCode(pe));
					while (pe && M < f);
					if (s.flags & 512 && (s.check = n(s.check, E, M, p)), f -= M, p += M, pe) break e;
				} else s.head && (s.head.comment = null);
				s.mode = Z;
			case Z:
				if (s.flags & 512) {
					for (; S < 16;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					if (w !== (s.check & 65535)) {
						b.msg = "header crc mismatch", s.mode = fe;
						break;
					}
					w = 0, S = 0;
				}
				s.head && (s.head.hcrc = s.flags >> 9 & 1, s.head.done = !0), b.adler = s.check = 0, s.mode = K;
				break;
			case X:
				for (; S < 32;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				b.adler = s.check = ct(w), w = 0, S = 0, s.mode = J;
			case J:
				if (s.havedict === 0) return b.next_out = A, b.avail_out = x, b.next_in = p, b.avail_in = f, s.hold = w, s.bits = S, k;
				b.adler = s.check = 1, s.mode = K;
			case K: if (F === v || F === g) break e;
			case L:
				if (s.last) {
					w >>>= S & 7, S -= S & 7, s.mode = Se;
					break;
				}
				for (; S < 3;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				switch (s.last = w & 1, w >>>= 1, S -= 1, w & 3) {
					case 0:
						s.mode = te;
						break;
					case 1:
						if (xt(s), s.mode = xe, F === g) {
							w >>>= 2, S -= 2;
							break e;
						}
						break;
					case 2:
						s.mode = ke;
						break;
					case 3: b.msg = "invalid block type", s.mode = fe;
				}
				w >>>= 2, S -= 2;
				break;
			case te:
				for (w >>>= S & 7, S -= S & 7; S < 32;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if ((w & 65535) !== (w >>> 16 ^ 65535)) {
					b.msg = "invalid stored block lengths", s.mode = fe;
					break;
				}
				if (s.length = w & 65535, w = 0, S = 0, s.mode = oe, F === g) break e;
			case oe: s.mode = be;
			case be:
				if (M = s.length, M) {
					if (M > f && (M = f), M > x && (M = x), M === 0) break e;
					e.arraySet(a, E, p, M, A), f -= M, p += M, x -= M, A += M, s.length -= M;
					break;
				}
				s.mode = K;
				break;
			case ke:
				for (; S < 14;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if (s.nlen = (w & 31) + 257, w >>>= 5, S -= 5, s.ndist = (w & 31) + 1, w >>>= 5, S -= 5, s.ncode = (w & 15) + 4, w >>>= 4, S -= 4, s.nlen > 286 || s.ndist > 30) {
					b.msg = "too many length or distance symbols", s.mode = fe;
					break;
				}
				s.have = 0, s.mode = ve;
			case ve:
				for (; s.have < s.ncode;) {
					for (; S < 3;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					s.lens[ar[s.have++]] = w & 7, w >>>= 3, S -= 3;
				}
				for (; s.have < 19;) s.lens[ar[s.have++]] = 0;
				if (s.lencode = s.lendyn, s.lenbits = 7, ft = { bits: s.lenbits }, Ze = o(l, s.lens, 0, 19, s.lencode, 0, s.work, ft), s.lenbits = ft.bits, Ze) {
					b.msg = "invalid code lengths set", s.mode = fe;
					break;
				}
				s.have = 0, s.mode = ge;
			case ge:
				for (; s.have < s.nlen + s.ndist;) {
					for (; se = s.lencode[w & (1 << s.lenbits) - 1], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(ne <= S);) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					if (qe < 16) w >>>= ne, S -= ne, s.lens[s.have++] = qe;
					else {
						if (qe === 16) {
							for (nt = ne + 2; S < nt;) {
								if (f === 0) break e;
								f--, w += E[p++] << S, S += 8;
							}
							if (w >>>= ne, S -= ne, s.have === 0) {
								b.msg = "invalid bit length repeat", s.mode = fe;
								break;
							}
							pe = s.lens[s.have - 1], M = 3 + (w & 3), w >>>= 2, S -= 2;
						} else if (qe === 17) {
							for (nt = ne + 3; S < nt;) {
								if (f === 0) break e;
								f--, w += E[p++] << S, S += 8;
							}
							w >>>= ne, S -= ne, pe = 0, M = 3 + (w & 7), w >>>= 3, S -= 3;
						} else {
							for (nt = ne + 7; S < nt;) {
								if (f === 0) break e;
								f--, w += E[p++] << S, S += 8;
							}
							w >>>= ne, S -= ne, pe = 0, M = 11 + (w & 127), w >>>= 7, S -= 7;
						}
						if (s.have + M > s.nlen + s.ndist) {
							b.msg = "invalid bit length repeat", s.mode = fe;
							break;
						}
						for (; M--;) s.lens[s.have++] = pe;
					}
				}
				if (s.mode === fe) break;
				if (s.lens[256] === 0) {
					b.msg = "invalid code -- missing end-of-block", s.mode = fe;
					break;
				}
				if (s.lenbits = 9, ft = { bits: s.lenbits }, Ze = o(h, s.lens, 0, s.nlen, s.lencode, 0, s.work, ft), s.lenbits = ft.bits, Ze) {
					b.msg = "invalid literal/lengths set", s.mode = fe;
					break;
				}
				if (s.distbits = 6, s.distcode = s.distdyn, ft = { bits: s.distbits }, Ze = o(c, s.lens, s.nlen, s.ndist, s.distcode, 0, s.work, ft), s.distbits = ft.bits, Ze) {
					b.msg = "invalid distances set", s.mode = fe;
					break;
				}
				if (s.mode = xe, F === g) break e;
			case xe: s.mode = he;
			case he:
				if (f >= 6 && x >= 258) {
					b.next_out = A, b.avail_out = x, b.next_in = p, b.avail_in = f, s.hold = w, s.bits = S, i(b, $), A = b.next_out, a = b.output, x = b.avail_out, p = b.next_in, E = b.input, f = b.avail_in, w = s.hold, S = s.bits, s.mode === K && (s.back = -1);
					break;
				}
				for (s.back = 0; se = s.lencode[w & (1 << s.lenbits) - 1], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(ne <= S);) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if (ye && (ye & 240) === 0) {
					for (Ie = ne, Rt = ye, Pt = qe; se = s.lencode[Pt + ((w & (1 << Ie + Rt) - 1) >> Ie)], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(Ie + ne <= S);) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					w >>>= Ie, S -= Ie, s.back += Ie;
				}
				if (w >>>= ne, S -= ne, s.back += ne, s.length = qe, ye === 0) {
					s.mode = _e;
					break;
				}
				if (ye & 32) {
					s.back = -1, s.mode = K;
					break;
				}
				if (ye & 64) {
					b.msg = "invalid literal/length code", s.mode = fe;
					break;
				}
				s.extra = ye & 15, s.mode = ue;
			case ue:
				if (s.extra) {
					for (nt = s.extra; S < nt;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					s.length += w & (1 << s.extra) - 1, w >>>= s.extra, S -= s.extra, s.back += s.extra;
				}
				s.was = s.length, s.mode = de;
			case de:
				for (; se = s.distcode[w & (1 << s.distbits) - 1], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(ne <= S);) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if ((ye & 240) === 0) {
					for (Ie = ne, Rt = ye, Pt = qe; se = s.distcode[Pt + ((w & (1 << Ie + Rt) - 1) >> Ie)], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(Ie + ne <= S);) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					w >>>= Ie, S -= Ie, s.back += Ie;
				}
				if (w >>>= ne, S -= ne, s.back += ne, ye & 64) {
					b.msg = "invalid distance code", s.mode = fe;
					break;
				}
				s.offset = qe, s.extra = ye & 15, s.mode = Q;
			case Q:
				if (s.extra) {
					for (nt = s.extra; S < nt;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					s.offset += w & (1 << s.extra) - 1, w >>>= s.extra, S -= s.extra, s.back += s.extra;
				}
				if (s.offset > s.dmax) {
					b.msg = "invalid distance too far back", s.mode = fe;
					break;
				}
				s.mode = ie;
			case ie:
				if (x === 0) break e;
				if (M = $ - x, s.offset > M) {
					if (M = s.offset - M, M > s.whave && s.sane) {
						b.msg = "invalid distance too far back", s.mode = fe;
						break;
					}
					M > s.wnext ? (M -= s.wnext, rt = s.wsize - M) : rt = s.wnext - M, M > s.length && (M = s.length), Et = s.window;
				} else Et = a, rt = A - s.offset, M = s.length;
				M > x && (M = x), x -= M, s.length -= M;
				do
					a[A++] = Et[rt++];
				while (--M);
				s.length === 0 && (s.mode = he);
				break;
			case _e:
				if (x === 0) break e;
				a[A++] = s.length, x--, s.mode = he;
				break;
			case Se:
				if (s.wrap) {
					for (; S < 32;) {
						if (f === 0) break e;
						f--, w |= E[p++] << S, S += 8;
					}
					if ($ -= x, b.total_out += $, s.total += $, $ && (b.adler = s.check = s.flags ? n(s.check, a, $, A - $) : t(s.check, a, $, A - $)), $ = x, (s.flags ? w : ct(w)) !== s.check) {
						b.msg = "incorrect data check", s.mode = fe;
						break;
					}
					w = 0, S = 0;
				}
				s.mode = Ye;
			case Ye:
				if (s.wrap && s.flags) {
					for (; S < 32;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					if (w !== (s.total & 0xffffffff)) {
						b.msg = "incorrect length check", s.mode = fe;
						break;
					}
					w = 0, S = 0;
				}
				s.mode = Ne;
			case Ne:
				Ze = y;
				break e;
			case fe:
				Ze = N;
				break e;
			case Re: return T;
			case Ve:
			default: return _;
		}
		return b.next_out = A, b.avail_out = x, b.next_in = p, b.avail_in = f, s.hold = w, s.bits = S, (s.wsize || $ !== b.avail_out && s.mode < fe && (s.mode < Se || F !== u)) && gt(b, b.output, b.next_out, $ - b.avail_out) ? (s.mode = Re, T) : (H -= b.avail_in, $ -= b.avail_out, b.total_in += H, b.total_out += $, s.total += $, s.wrap && $ && (b.adler = s.check = s.flags ? n(s.check, a, $, b.next_out - $) : t(s.check, a, $, b.next_out - $)), b.data_type = s.bits + (s.last ? 64 : 0) + (s.mode === K ? 128 : 0) + (s.mode === xe || s.mode === oe ? 256 : 0), (H === 0 && $ === 0 || F === u) && Ze === m && (Ze = B), Ze);
	}
	function d(b) {
		if (!b || !b.state) return _;
		var F = b.state;
		return F.window && (F.window = null), b.state = null, m;
	}
	function D(b, F) {
		var s;
		return !b || !b.state || (s = b.state, (s.wrap & 2) === 0) ? _ : (s.head = F, F.done = !1, m);
	}
	function I(b, F) {
		var s = F.length, E, a, p;
		return !b || !b.state || (E = b.state, E.wrap !== 0 && E.mode !== J) ? _ : E.mode === J && (a = 1, a = t(a, F, s, 0), a !== E.check) ? N : (p = gt(b, F, s, s), p ? (E.mode = Re, T) : (E.havedict = 1, m));
	}
	r.inflateReset = dt, r.inflateReset2 = ht, r.inflateResetKeep = We, r.inflateInit = _t, r.inflateInit2 = Qe, r.inflate = bt, r.inflateEnd = d, r.inflateGetHeader = D, r.inflateSetDictionary = I, r.inflateInfo = "pako inflate (from Nodeca project)";
})), lo = Oe(((r, e) => {
	e.exports = {
		Z_NO_FLUSH: 0,
		Z_PARTIAL_FLUSH: 1,
		Z_SYNC_FLUSH: 2,
		Z_FULL_FLUSH: 3,
		Z_FINISH: 4,
		Z_BLOCK: 5,
		Z_TREES: 6,
		Z_OK: 0,
		Z_STREAM_END: 1,
		Z_NEED_DICT: 2,
		Z_ERRNO: -1,
		Z_STREAM_ERROR: -2,
		Z_DATA_ERROR: -3,
		Z_BUF_ERROR: -5,
		Z_NO_COMPRESSION: 0,
		Z_BEST_SPEED: 1,
		Z_BEST_COMPRESSION: 9,
		Z_DEFAULT_COMPRESSION: -1,
		Z_FILTERED: 1,
		Z_HUFFMAN_ONLY: 2,
		Z_RLE: 3,
		Z_FIXED: 4,
		Z_DEFAULT_STRATEGY: 0,
		Z_BINARY: 0,
		Z_TEXT: 1,
		Z_UNKNOWN: 2,
		Z_DEFLATED: 8
	};
})), Kf = Oe(((r, e) => {
	function t() {
		this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
	}
	e.exports = t;
})), Zf = Oe(((r) => {
	var e = qf(), t = gr(), n = ao(), i = lo(), o = Bi(), l = oo(), h = Kf(), c = Object.prototype.toString;
	function u(m) {
		if (!(this instanceof u)) return new u(m);
		this.options = t.assign({
			chunkSize: 16384,
			windowBits: 0,
			to: ""
		}, m || {});
		var y = this.options;
		y.raw && y.windowBits >= 0 && y.windowBits < 16 && (y.windowBits = -y.windowBits, y.windowBits === 0 && (y.windowBits = -15)), y.windowBits >= 0 && y.windowBits < 16 && !(m && m.windowBits) && (y.windowBits += 32), y.windowBits > 15 && y.windowBits < 48 && !(y.windowBits & 15) && (y.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new l(), this.strm.avail_out = 0;
		var k = e.inflateInit2(this.strm, y.windowBits);
		if (k !== i.Z_OK) throw new Error(o[k]);
		if (this.header = new h(), e.inflateGetHeader(this.strm, this.header), y.dictionary && (typeof y.dictionary == "string" ? y.dictionary = n.string2buf(y.dictionary) : c.call(y.dictionary) === "[object ArrayBuffer]" && (y.dictionary = new Uint8Array(y.dictionary)), y.raw && (k = e.inflateSetDictionary(this.strm, y.dictionary), k !== i.Z_OK))) throw new Error(o[k]);
	}
	u.prototype.push = function(m, y) {
		var k = this.strm, _ = this.options.chunkSize, N = this.options.dictionary, T, B, C, R, U, q = !1;
		if (this.ended) return !1;
		B = y === ~~y ? y : y === !0 ? i.Z_FINISH : i.Z_NO_FLUSH, typeof m == "string" ? k.input = n.binstring2buf(m) : c.call(m) === "[object ArrayBuffer]" ? k.input = new Uint8Array(m) : k.input = m, k.next_in = 0, k.avail_in = k.input.length;
		do {
			if (k.avail_out === 0 && (k.output = new t.Buf8(_), k.next_out = 0, k.avail_out = _), T = e.inflate(k, i.Z_NO_FLUSH), T === i.Z_NEED_DICT && N && (T = e.inflateSetDictionary(this.strm, N)), T === i.Z_BUF_ERROR && q === !0 && (T = i.Z_OK, q = !1), T !== i.Z_STREAM_END && T !== i.Z_OK) return this.onEnd(T), this.ended = !0, !1;
			k.next_out && (k.avail_out === 0 || T === i.Z_STREAM_END || k.avail_in === 0 && (B === i.Z_FINISH || B === i.Z_SYNC_FLUSH)) && (this.options.to === "string" ? (C = n.utf8border(k.output, k.next_out), R = k.next_out - C, U = n.buf2string(k.output, C), k.next_out = R, k.avail_out = _ - R, R && t.arraySet(k.output, k.output, C, R, 0), this.onData(U)) : this.onData(t.shrinkBuf(k.output, k.next_out))), k.avail_in === 0 && k.avail_out === 0 && (q = !0);
		} while ((k.avail_in > 0 || k.avail_out === 0) && T !== i.Z_STREAM_END);
		return T === i.Z_STREAM_END && (B = i.Z_FINISH), B === i.Z_FINISH ? (T = e.inflateEnd(this.strm), this.onEnd(T), this.ended = !0, T === i.Z_OK) : (B === i.Z_SYNC_FLUSH && (this.onEnd(i.Z_OK), k.avail_out = 0), !0);
	}, u.prototype.onData = function(m) {
		this.chunks.push(m);
	}, u.prototype.onEnd = function(m) {
		m === i.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = t.flattenChunks(this.chunks)), this.chunks = [], this.err = m, this.msg = this.strm.msg;
	};
	function v(m, y) {
		var k = new u(y);
		if (k.push(m, !0), k.err) throw k.msg || o[k.err];
		return k.result;
	}
	function g(m, y) {
		return y = y || {}, y.raw = !0, v(m, y);
	}
	r.Inflate = u, r.inflate = v, r.inflateRaw = g, r.ungzip = v;
})), fo = Ai(Oe(((r, e) => {
	var t = gr().assign, n = Lf(), i = Zf(), o = lo(), l = {};
	t(l, n, i, o), e.exports = l;
}))()), Yn = (function() {
	function r(e, t) {
		this.major = String(e), this.minor = String(t);
	}
	return r.prototype.toString = function() {
		var e = er(129);
		return "%PDF-" + this.major + "." + this.minor + `
%` + e + e + e + e;
	}, r.prototype.sizeInBytes = function() {
		return 12 + this.major.length + this.minor.length;
	}, r.prototype.copyBytesInto = function(e, t) {
		var n = t;
		return e[t++] = z.Percent, e[t++] = z.P, e[t++] = z.D, e[t++] = z.F, e[t++] = z.Dash, t += Ct(this.major, e, t), e[t++] = z.Period, t += Ct(this.minor, e, t), e[t++] = z.Newline, e[t++] = z.Percent, e[t++] = 129, e[t++] = 129, e[t++] = 129, e[t++] = 129, t - n;
	}, r.forVersion = function(e, t) {
		return new r(e, t);
	}, r;
})(), Dt = (function() {
	function r() {}
	return r.prototype.clone = function(e) {
		throw new Vt(this.constructor.name, "clone");
	}, r.prototype.toString = function() {
		throw new Vt(this.constructor.name, "toString");
	}, r.prototype.sizeInBytes = function() {
		throw new Vt(this.constructor.name, "sizeInBytes");
	}, r.prototype.copyBytesInto = function(e, t) {
		throw new Vt(this.constructor.name, "copyBytesInto");
	}, r;
})(), Ae = (function(r) {
	le(e, r);
	function e(t) {
		var n = r.call(this) || this;
		return n.numberValue = t, n.stringValue = Nl(t), n;
	}
	return e.prototype.asNumber = function() {
		return this.numberValue;
	}, e.prototype.value = function() {
		return this.numberValue;
	}, e.prototype.clone = function() {
		return e.of(this.numberValue);
	}, e.prototype.toString = function() {
		return this.stringValue;
	}, e.prototype.sizeInBytes = function() {
		return this.stringValue.length;
	}, e.prototype.copyBytesInto = function(t, n) {
		return n += Ct(this.stringValue, t, n), this.stringValue.length;
	}, e.of = function(t) {
		return new e(t);
	}, e;
})(Dt), tt = (function(r) {
	le(e, r);
	function e(t) {
		var n = r.call(this) || this;
		return n.array = [], n.context = t, n;
	}
	return e.prototype.size = function() {
		return this.array.length;
	}, e.prototype.push = function(t) {
		this.array.push(t);
	}, e.prototype.insert = function(t, n) {
		this.array.splice(t, 0, n);
	}, e.prototype.indexOf = function(t) {
		var n = this.array.indexOf(t);
		return n === -1 ? void 0 : n;
	}, e.prototype.remove = function(t) {
		this.array.splice(t, 1);
	}, e.prototype.set = function(t, n) {
		this.array[t] = n;
	}, e.prototype.get = function(t) {
		return this.array[t];
	}, e.prototype.lookupMaybe = function(t) {
		for (var n, i = [], o = 1; o < arguments.length; o++) i[o - 1] = arguments[o];
		return (n = this.context).lookupMaybe.apply(n, $e([this.get(t)], i));
	}, e.prototype.lookup = function(t) {
		for (var n, i = [], o = 1; o < arguments.length; o++) i[o - 1] = arguments[o];
		return (n = this.context).lookup.apply(n, $e([this.get(t)], i));
	}, e.prototype.asRectangle = function() {
		if (this.size() !== 4) throw new Cf(this.size());
		var t = this.lookup(0, Ae).asNumber(), n = this.lookup(1, Ae).asNumber(), i = this.lookup(2, Ae).asNumber(), o = this.lookup(3, Ae).asNumber();
		return {
			x: t,
			y: n,
			width: i - t,
			height: o - n
		};
	}, e.prototype.asArray = function() {
		return this.array.slice();
	}, e.prototype.clone = function(t) {
		for (var n = e.withContext(t || this.context), i = 0, o = this.size(); i < o; i++) n.push(this.array[i]);
		return n;
	}, e.prototype.toString = function() {
		for (var t = "[ ", n = 0, i = this.size(); n < i; n++) t += this.get(n).toString(), t += " ";
		return t += "]", t;
	}, e.prototype.sizeInBytes = function() {
		for (var t = 3, n = 0, i = this.size(); n < i; n++) t += this.get(n).sizeInBytes() + 1;
		return t;
	}, e.prototype.copyBytesInto = function(t, n) {
		var i = n;
		t[n++] = z.LeftSquareBracket, t[n++] = z.Space;
		for (var o = 0, l = this.size(); o < l; o++) n += this.get(o).copyBytesInto(t, n), t[n++] = z.Space;
		return t[n++] = z.RightSquareBracket, n - i;
	}, e.prototype.scalePDFNumbers = function(t, n) {
		for (var i = 0, o = this.size(); i < o; i++) {
			var l = this.lookup(i);
			if (l instanceof Ae) {
				var h = i % 2 === 0 ? t : n;
				this.set(i, Ae.of(l.asNumber() * h));
			}
		}
	}, e.withContext = function(t) {
		return new e(t);
	}, e;
})(Dt), hi = {}, nn = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = this;
		if (t !== hi) throw new Ri("PDFBool");
		return i = r.call(this) || this, i.value = n, i;
	}
	return e.prototype.asBoolean = function() {
		return this.value;
	}, e.prototype.clone = function() {
		return this;
	}, e.prototype.toString = function() {
		return String(this.value);
	}, e.prototype.sizeInBytes = function() {
		return this.value ? 4 : 5;
	}, e.prototype.copyBytesInto = function(t, n) {
		return this.value ? (t[n++] = z.t, t[n++] = z.r, t[n++] = z.u, t[n++] = z.e, 4) : (t[n++] = z.f, t[n++] = z.a, t[n++] = z.l, t[n++] = z.s, t[n++] = z.e, 5);
	}, e.True = new e(hi, !0), e.False = new e(hi, !1), e;
})(Dt), Ht = /* @__PURE__ */ new Uint8Array(256);
Ht[z.LeftParen] = 1;
Ht[z.RightParen] = 1;
Ht[z.LessThan] = 1;
Ht[z.GreaterThan] = 1;
Ht[z.LeftSquareBracket] = 1;
Ht[z.RightSquareBracket] = 1;
Ht[z.LeftCurly] = 1;
Ht[z.RightCurly] = 1;
Ht[z.ForwardSlash] = 1;
Ht[z.Percent] = 1;
var nr = /* @__PURE__ */ new Uint8Array(256);
nr[z.Null] = 1;
nr[z.Tab] = 1;
nr[z.Newline] = 1;
nr[z.FormFeed] = 1;
nr[z.CarriageReturn] = 1;
nr[z.Space] = 1;
var Ni = /* @__PURE__ */ new Uint8Array(256);
for (var jr = 0, Gf = 256; jr < Gf; jr++) Ni[jr] = nr[jr] || Ht[jr] ? 1 : 0;
Ni[z.Hash] = 1;
var Xf = function(r) {
	return r.replace(/#([\dABCDEF]{2})/g, function(e, t) {
		return gl(t);
	});
}, Yf = function(r) {
	return r >= z.ExclamationPoint && r <= z.Tilde && !Ni[r];
}, ca = {}, da = /* @__PURE__ */ new Map(), O = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = this;
		if (t !== ca) throw new Ri("PDFName");
		i = r.call(this) || this;
		for (var o = "/", l = 0, h = n.length; l < h; l++) {
			var c = n[l], u = Pe(c);
			o += Yf(u) ? c : "#" + Hn(u);
		}
		return i.encodedName = o, i;
	}
	return e.prototype.asBytes = function() {
		for (var t = [], n = "", i = !1, o = function(g) {
			g !== void 0 && t.push(g), i = !1;
		}, l = 1, h = this.encodedName.length; l < h; l++) {
			var c = this.encodedName[l], u = Pe(c), v = this.encodedName[l + 1];
			i ? u >= z.Zero && u <= z.Nine || u >= z.a && u <= z.f || u >= z.A && u <= z.F ? (n += c, (n.length === 2 || !(v >= "0" && v <= "9" || v >= "a" && v <= "f" || v >= "A" && v <= "F")) && (o(parseInt(n, 16)), n = "")) : o(u) : u === z.Hash ? i = !0 : o(u);
		}
		return new Uint8Array(t);
	}, e.prototype.decodeText = function() {
		var t = this.asBytes();
		return String.fromCharCode.apply(String, Array.from(t));
	}, e.prototype.asString = function() {
		return this.encodedName;
	}, e.prototype.value = function() {
		return this.encodedName;
	}, e.prototype.clone = function() {
		return this;
	}, e.prototype.toString = function() {
		return this.encodedName;
	}, e.prototype.sizeInBytes = function() {
		return this.encodedName.length;
	}, e.prototype.copyBytesInto = function(t, n) {
		return n += Ct(this.encodedName, t, n), this.encodedName.length;
	}, e.of = function(t) {
		var n = Xf(t), i = da.get(n);
		return i || (i = new e(ca, n), da.set(n, i)), i;
	}, e.Length = e.of("Length"), e.FlateDecode = e.of("FlateDecode"), e.Resources = e.of("Resources"), e.Font = e.of("Font"), e.XObject = e.of("XObject"), e.ExtGState = e.of("ExtGState"), e.Contents = e.of("Contents"), e.Type = e.of("Type"), e.Parent = e.of("Parent"), e.MediaBox = e.of("MediaBox"), e.Page = e.of("Page"), e.Annots = e.of("Annots"), e.TrimBox = e.of("TrimBox"), e.ArtBox = e.of("ArtBox"), e.BleedBox = e.of("BleedBox"), e.CropBox = e.of("CropBox"), e.Rotate = e.of("Rotate"), e.Title = e.of("Title"), e.Author = e.of("Author"), e.Subject = e.of("Subject"), e.Creator = e.of("Creator"), e.Keywords = e.of("Keywords"), e.Producer = e.of("Producer"), e.CreationDate = e.of("CreationDate"), e.ModDate = e.of("ModDate"), e;
})(Dt), zt = new ((function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.prototype.asNull = function() {
		return null;
	}, e.prototype.clone = function() {
		return this;
	}, e.prototype.toString = function() {
		return "null";
	}, e.prototype.sizeInBytes = function() {
		return 4;
	}, e.prototype.copyBytesInto = function(t, n) {
		return t[n++] = z.n, t[n++] = z.u, t[n++] = z.l, t[n++] = z.l, 4;
	}, e;
})(Dt))(), Me = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = r.call(this) || this;
		return i.dict = t, i.context = n, i;
	}
	return e.prototype.keys = function() {
		return Array.from(this.dict.keys());
	}, e.prototype.values = function() {
		return Array.from(this.dict.values());
	}, e.prototype.entries = function() {
		return Array.from(this.dict.entries());
	}, e.prototype.set = function(t, n) {
		this.dict.set(t, n);
	}, e.prototype.get = function(t, n) {
		n === void 0 && (n = !1);
		var i = this.dict.get(t);
		if (!(i === zt && !n)) return i;
	}, e.prototype.has = function(t) {
		var n = this.dict.get(t);
		return n !== void 0 && n !== zt;
	}, e.prototype.lookupMaybe = function(t) {
		for (var n, i = [], o = 1; o < arguments.length; o++) i[o - 1] = arguments[o];
		var l = i.includes(zt), h = (n = this.context).lookupMaybe.apply(n, $e([this.get(t, l)], i));
		if (!(h === zt && !l)) return h;
	}, e.prototype.lookup = function(t) {
		for (var n, i = [], o = 1; o < arguments.length; o++) i[o - 1] = arguments[o];
		var l = i.includes(zt), h = (n = this.context).lookup.apply(n, $e([this.get(t, l)], i));
		if (!(h === zt && !l)) return h;
	}, e.prototype.delete = function(t) {
		return this.dict.delete(t);
	}, e.prototype.asMap = function() {
		return new Map(this.dict);
	}, e.prototype.uniqueKey = function(t) {
		t === void 0 && (t = "");
		for (var n = this.keys(), i = O.of(this.context.addRandomSuffix(t, 10)); n.includes(i);) i = O.of(this.context.addRandomSuffix(t, 10));
		return i;
	}, e.prototype.clone = function(t) {
		for (var n = e.withContext(t || this.context), i = this.entries(), o = 0, l = i.length; o < l; o++) {
			var h = i[o], c = h[0], u = h[1];
			n.set(c, u);
		}
		return n;
	}, e.prototype.toString = function() {
		for (var t = `<<
`, n = this.entries(), i = 0, o = n.length; i < o; i++) {
			var l = n[i], h = l[0], c = l[1];
			t += h.toString() + " " + c.toString() + `
`;
		}
		return t += ">>", t;
	}, e.prototype.sizeInBytes = function() {
		for (var t = 5, n = this.entries(), i = 0, o = n.length; i < o; i++) {
			var l = n[i], h = l[0], c = l[1];
			t += h.sizeInBytes() + c.sizeInBytes() + 2;
		}
		return t;
	}, e.prototype.copyBytesInto = function(t, n) {
		var i = n;
		t[n++] = z.LessThan, t[n++] = z.LessThan, t[n++] = z.Newline;
		for (var o = this.entries(), l = 0, h = o.length; l < h; l++) {
			var c = o[l], u = c[0], v = c[1];
			n += u.copyBytesInto(t, n), t[n++] = z.Space, n += v.copyBytesInto(t, n), t[n++] = z.Newline;
		}
		return t[n++] = z.GreaterThan, t[n++] = z.GreaterThan, n - i;
	}, e.withContext = function(t) {
		return new e(/* @__PURE__ */ new Map(), t);
	}, e.fromMapWithContext = function(t, n) {
		return new e(t, n);
	}, e;
})(Dt), It = (function(r) {
	le(e, r);
	function e(t) {
		var n = r.call(this) || this;
		return n.dict = t, n;
	}
	return e.prototype.clone = function(t) {
		throw new Vt(this.constructor.name, "clone");
	}, e.prototype.getContentsString = function() {
		throw new Vt(this.constructor.name, "getContentsString");
	}, e.prototype.getContents = function() {
		throw new Vt(this.constructor.name, "getContents");
	}, e.prototype.getContentsSize = function() {
		throw new Vt(this.constructor.name, "getContentsSize");
	}, e.prototype.updateDict = function() {
		var t = this.getContentsSize();
		this.dict.set(O.Length, Ae.of(t));
	}, e.prototype.sizeInBytes = function() {
		return this.updateDict(), this.dict.sizeInBytes() + this.getContentsSize() + 18;
	}, e.prototype.toString = function() {
		this.updateDict();
		var t = this.dict.toString();
		return t += `
stream
`, t += this.getContentsString(), t += `
endstream`, t;
	}, e.prototype.copyBytesInto = function(t, n) {
		this.updateDict();
		var i = n;
		n += this.dict.copyBytesInto(t, n), t[n++] = z.Newline, t[n++] = z.s, t[n++] = z.t, t[n++] = z.r, t[n++] = z.e, t[n++] = z.a, t[n++] = z.m, t[n++] = z.Newline;
		for (var o = this.getContents(), l = 0, h = o.length; l < h; l++) t[n++] = o[l];
		return t[n++] = z.Newline, t[n++] = z.e, t[n++] = z.n, t[n++] = z.d, t[n++] = z.s, t[n++] = z.t, t[n++] = z.r, t[n++] = z.e, t[n++] = z.a, t[n++] = z.m, n - i;
	}, e;
})(Dt), an = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = r.call(this, t) || this;
		return i.contents = n, i;
	}
	return e.prototype.asUint8Array = function() {
		return this.contents.slice();
	}, e.prototype.clone = function(t) {
		return e.of(this.dict.clone(t), this.contents.slice());
	}, e.prototype.getContentsString = function() {
		return ja(this.contents);
	}, e.prototype.getContents = function() {
		return this.contents;
	}, e.prototype.getContentsSize = function() {
		return this.contents.length;
	}, e.of = function(t, n) {
		return new e(t, n);
	}, e;
})(It), va = {}, pa = /* @__PURE__ */ new Map(), lt = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o = this;
		if (t !== va) throw new Ri("PDFRef");
		return o = r.call(this) || this, o.objectNumber = n, o.generationNumber = i, o.tag = n + " " + i + " R", o;
	}
	return e.prototype.clone = function() {
		return this;
	}, e.prototype.toString = function() {
		return this.tag;
	}, e.prototype.sizeInBytes = function() {
		return this.tag.length;
	}, e.prototype.copyBytesInto = function(t, n) {
		return n += Ct(this.tag, t, n), this.tag.length;
	}, e.of = function(t, n) {
		n === void 0 && (n = 0);
		var i = t + " " + n + " R", o = pa.get(i);
		return o || (o = new e(va, t, n), pa.set(i, o)), o;
	}, e;
})(Dt), Xe = (function() {
	function r(e, t) {
		this.name = e, this.args = t || [];
	}
	return r.prototype.clone = function(e) {
		for (var t = new Array(this.args.length), n = 0, i = t.length; n < i; n++) {
			var o = this.args[n];
			t[n] = o instanceof Dt ? o.clone(e) : o;
		}
		return r.of(this.name, t);
	}, r.prototype.toString = function() {
		for (var e = "", t = 0, n = this.args.length; t < n; t++) e += String(this.args[t]) + " ";
		return e += this.name, e;
	}, r.prototype.sizeInBytes = function() {
		for (var e = 0, t = 0, n = this.args.length; t < n; t++) {
			var i = this.args[t];
			e += (i instanceof Dt ? i.sizeInBytes() : i.length) + 1;
		}
		return e += this.name.length, e;
	}, r.prototype.copyBytesInto = function(e, t) {
		for (var n = t, i = 0, o = this.args.length; i < o; i++) {
			var l = this.args[i];
			l instanceof Dt ? t += l.copyBytesInto(e, t) : t += Ct(l, e, t), e[t++] = z.Space;
		}
		return t += Ct(this.name, e, t), t - n;
	}, r.of = function(e, t) {
		return new r(e, t);
	}, r;
})(), yi;
(function(r) {
	r.NonStrokingColor = "sc", r.NonStrokingColorN = "scn", r.NonStrokingColorRgb = "rg", r.NonStrokingColorGray = "g", r.NonStrokingColorCmyk = "k", r.NonStrokingColorspace = "cs", r.StrokingColor = "SC", r.StrokingColorN = "SCN", r.StrokingColorRgb = "RG", r.StrokingColorGray = "G", r.StrokingColorCmyk = "K", r.StrokingColorspace = "CS", r.BeginMarkedContentSequence = "BDC", r.BeginMarkedContent = "BMC", r.EndMarkedContent = "EMC", r.MarkedContentPointWithProps = "DP", r.MarkedContentPoint = "MP", r.DrawObject = "Do", r.ConcatTransformationMatrix = "cm", r.PopGraphicsState = "Q", r.PushGraphicsState = "q", r.SetFlatness = "i", r.SetGraphicsStateParams = "gs", r.SetLineCapStyle = "J", r.SetLineDashPattern = "d", r.SetLineJoinStyle = "j", r.SetLineMiterLimit = "M", r.SetLineWidth = "w", r.SetTextMatrix = "Tm", r.SetRenderingIntent = "ri", r.AppendRectangle = "re", r.BeginInlineImage = "BI", r.BeginInlineImageData = "ID", r.EndInlineImage = "EI", r.ClipEvenOdd = "W*", r.ClipNonZero = "W", r.CloseAndStroke = "s", r.CloseFillEvenOddAndStroke = "b*", r.CloseFillNonZeroAndStroke = "b", r.ClosePath = "h", r.AppendBezierCurve = "c", r.CurveToReplicateFinalPoint = "y", r.CurveToReplicateInitialPoint = "v", r.EndPath = "n", r.FillEvenOddAndStroke = "B*", r.FillEvenOdd = "f*", r.FillNonZeroAndStroke = "B", r.FillNonZero = "f", r.LegacyFillNonZero = "F", r.LineTo = "l", r.MoveTo = "m", r.ShadingFill = "sh", r.StrokePath = "S", r.BeginText = "BT", r.EndText = "ET", r.MoveText = "Td", r.MoveTextSetLeading = "TD", r.NextLine = "T*", r.SetCharacterSpacing = "Tc", r.SetFontAndSize = "Tf", r.SetTextHorizontalScaling = "Tz", r.SetTextLineHeight = "TL", r.SetTextRenderingMode = "Tr", r.SetTextRise = "Ts", r.SetWordSpacing = "Tw", r.ShowText = "Tj", r.ShowTextAdjusted = "TJ", r.ShowTextLine = "'", r.ShowTextLineAndSpace = "\"", r.Type3D0 = "d0", r.Type3D1 = "d1", r.BeginCompatibilitySection = "BX", r.EndCompatibilitySection = "EX";
})(yi || (yi = {}));
var et = yi, Ii = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = r.call(this, t) || this;
		return i.computeContents = function() {
			var o = i.getUnencodedContents();
			return i.encode ? fo.default.deflate(o) : o;
		}, i.encode = n, n && t.set(O.of("Filter"), O.of("FlateDecode")), i.contentsCache = tr.populatedBy(i.computeContents), i;
	}
	return e.prototype.getContents = function() {
		return this.contentsCache.access();
	}, e.prototype.getContentsSize = function() {
		return this.contentsCache.access().length;
	}, e.prototype.getUnencodedContents = function() {
		throw new Vt(this.constructor.name, "getUnencodedContents");
	}, e;
})(It), Jr = (function(r) {
	le(e, r);
	function e(t, n, i) {
		i === void 0 && (i = !0);
		var o = r.call(this, t, i) || this;
		return o.operators = n, o;
	}
	return e.prototype.push = function() {
		for (var t, n = [], i = 0; i < arguments.length; i++) n[i] = arguments[i];
		(t = this.operators).push.apply(t, n);
	}, e.prototype.clone = function(t) {
		for (var n = new Array(this.operators.length), i = 0, o = this.operators.length; i < o; i++) n[i] = this.operators[i].clone(t);
		var l = this, h = l.dict, c = l.encode;
		return e.of(h.clone(t), n, c);
	}, e.prototype.getContentsString = function() {
		for (var t = "", n = 0, i = this.operators.length; n < i; n++) t += this.operators[n] + `
`;
		return t;
	}, e.prototype.getUnencodedContents = function() {
		for (var t = new Uint8Array(this.getUnencodedContentsSize()), n = 0, i = 0, o = this.operators.length; i < o; i++) n += this.operators[i].copyBytesInto(t, n), t[n++] = z.Newline;
		return t;
	}, e.prototype.getUnencodedContentsSize = function() {
		for (var t = 0, n = 0, i = this.operators.length; n < i; n++) t += this.operators[n].sizeInBytes() + 1;
		return t;
	}, e.of = function(t, n, i) {
		return i === void 0 && (i = !0), new e(t, n, i);
	}, e;
})(Ii), Qf = (function() {
	function r(e) {
		this.seed = e;
	}
	return r.prototype.nextInt = function() {
		var e = Math.sin(this.seed++) * 1e4;
		return e - Math.floor(e);
	}, r.withSeed = function(e) {
		return new r(e);
	}, r;
})(), $f = function(r, e) {
	var t = r[0], n = e[0];
	return t.objectNumber - n.objectNumber;
}, mi = (function() {
	function r() {
		this.largestObjectNumber = 0, this.header = Yn.forVersion(1, 7), this.trailerInfo = {}, this.indirectObjects = /* @__PURE__ */ new Map(), this.rng = Qf.withSeed(1);
	}
	return r.prototype.assign = function(e, t) {
		this.indirectObjects.set(e, t), e.objectNumber > this.largestObjectNumber && (this.largestObjectNumber = e.objectNumber);
	}, r.prototype.nextRef = function() {
		return this.largestObjectNumber += 1, lt.of(this.largestObjectNumber);
	}, r.prototype.register = function(e) {
		var t = this.nextRef();
		return this.assign(t, e), t;
	}, r.prototype.delete = function(e) {
		return this.indirectObjects.delete(e);
	}, r.prototype.lookupMaybe = function(e) {
		for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
		var i = t.includes(zt), o = e instanceof lt ? this.indirectObjects.get(e) : e;
		if (!(!o || o === zt && !i)) {
			for (var l = 0, h = t.length; l < h; l++) {
				var c = t[l];
				if (c === zt) {
					if (o === zt) return o;
				} else if (o instanceof c) return o;
			}
			throw new Bn(t, o);
		}
	}, r.prototype.lookup = function(e) {
		for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
		var i = e instanceof lt ? this.indirectObjects.get(e) : e;
		if (t.length === 0) return i;
		for (var o = 0, l = t.length; o < l; o++) {
			var h = t[o];
			if (h === zt) {
				if (i === zt) return i;
			} else if (i instanceof h) return i;
		}
		throw new Bn(t, i);
	}, r.prototype.getObjectRef = function(e) {
		for (var t = Array.from(this.indirectObjects.entries()), n = 0, i = t.length; n < i; n++) {
			var o = t[n], l = o[0];
			if (o[1] === e) return l;
		}
	}, r.prototype.enumerateIndirectObjects = function() {
		return Array.from(this.indirectObjects.entries()).sort($f);
	}, r.prototype.obj = function(e) {
		if (e instanceof Dt) return e;
		if (e == null) return zt;
		if (typeof e == "string") return O.of(e);
		if (typeof e == "number") return Ae.of(e);
		if (typeof e == "boolean") return e ? nn.True : nn.False;
		if (Array.isArray(e)) {
			for (var t = tt.withContext(this), n = 0, i = e.length; n < i; n++) t.push(this.obj(e[n]));
			return t;
		} else {
			for (var o = Me.withContext(this), l = Object.keys(e), n = 0, i = l.length; n < i; n++) {
				var h = l[n], c = e[h];
				c !== void 0 && o.set(O.of(h), this.obj(c));
			}
			return o;
		}
	}, r.prototype.stream = function(e, t) {
		return t === void 0 && (t = {}), an.of(this.obj(t), gi(e));
	}, r.prototype.flateStream = function(e, t) {
		return t === void 0 && (t = {}), this.stream(fo.default.deflate(gi(e)), ze(ze({}, t), { Filter: "FlateDecode" }));
	}, r.prototype.contentStream = function(e, t) {
		return t === void 0 && (t = {}), Jr.of(this.obj(t), e);
	}, r.prototype.formXObject = function(e, t) {
		return t === void 0 && (t = {}), this.contentStream(e, ze(ze({
			BBox: this.obj([
				0,
				0,
				0,
				0
			]),
			Matrix: this.obj([
				1,
				0,
				0,
				1,
				0,
				0
			])
		}, t), {
			Type: "XObject",
			Subtype: "Form"
		}));
	}, r.prototype.getPushGraphicsStateContentStream = function() {
		if (this.pushGraphicsStateContentStreamRef) return this.pushGraphicsStateContentStreamRef;
		var e = this.obj({}), t = Xe.of(et.PushGraphicsState), n = Jr.of(e, [t]);
		return this.pushGraphicsStateContentStreamRef = this.register(n), this.pushGraphicsStateContentStreamRef;
	}, r.prototype.getPopGraphicsStateContentStream = function() {
		if (this.popGraphicsStateContentStreamRef) return this.popGraphicsStateContentStreamRef;
		var e = this.obj({}), t = Xe.of(et.PopGraphicsState), n = Jr.of(e, [t]);
		return this.popGraphicsStateContentStreamRef = this.register(n), this.popGraphicsStateContentStreamRef;
	}, r.prototype.addRandomSuffix = function(e, t) {
		return t === void 0 && (t = 4), e + "-" + Math.floor(this.rng.nextInt() * Math.pow(10, t));
	}, r.create = function() {
		return new r();
	}, r;
})(), rr = (function(r) {
	le(e, r);
	function e(t, n, i) {
		i === void 0 && (i = !0);
		var o = r.call(this, t, n) || this;
		return o.normalized = !1, o.autoNormalizeCTM = i, o;
	}
	return e.prototype.clone = function(t) {
		for (var n = e.fromMapWithContext(/* @__PURE__ */ new Map(), t || this.context, this.autoNormalizeCTM), i = this.entries(), o = 0, l = i.length; o < l; o++) {
			var h = i[o], c = h[0], u = h[1];
			n.set(c, u);
		}
		return n;
	}, e.prototype.Parent = function() {
		return this.lookupMaybe(O.Parent, Me);
	}, e.prototype.Contents = function() {
		return this.lookup(O.of("Contents"));
	}, e.prototype.Annots = function() {
		return this.lookupMaybe(O.Annots, tt);
	}, e.prototype.BleedBox = function() {
		return this.lookupMaybe(O.BleedBox, tt);
	}, e.prototype.TrimBox = function() {
		return this.lookupMaybe(O.TrimBox, tt);
	}, e.prototype.ArtBox = function() {
		return this.lookupMaybe(O.ArtBox, tt);
	}, e.prototype.Resources = function() {
		var t = this.getInheritableAttribute(O.Resources);
		return this.context.lookupMaybe(t, Me);
	}, e.prototype.MediaBox = function() {
		var t = this.getInheritableAttribute(O.MediaBox);
		return this.context.lookup(t, tt);
	}, e.prototype.CropBox = function() {
		var t = this.getInheritableAttribute(O.CropBox);
		return this.context.lookupMaybe(t, tt);
	}, e.prototype.Rotate = function() {
		var t = this.getInheritableAttribute(O.Rotate);
		return this.context.lookupMaybe(t, Ae);
	}, e.prototype.getInheritableAttribute = function(t) {
		var n;
		return this.ascend(function(i) {
			n || (n = i.get(t));
		}), n;
	}, e.prototype.setParent = function(t) {
		this.set(O.Parent, t);
	}, e.prototype.addContentStream = function(t) {
		var n = this.normalizedEntries().Contents || this.context.obj([]);
		this.set(O.Contents, n), n.push(t);
	}, e.prototype.wrapContentStreams = function(t, n) {
		var i = this.Contents();
		return i instanceof tt ? (i.insert(0, t), i.push(n), !0) : !1;
	}, e.prototype.addAnnot = function(t) {
		this.normalizedEntries().Annots.push(t);
	}, e.prototype.removeAnnot = function(t) {
		var n = this.normalizedEntries().Annots, i = n.indexOf(t);
		i !== void 0 && n.remove(i);
	}, e.prototype.setFontDictionary = function(t, n) {
		this.normalizedEntries().Font.set(t, n);
	}, e.prototype.newFontDictionaryKey = function(t) {
		return this.normalizedEntries().Font.uniqueKey(t);
	}, e.prototype.newFontDictionary = function(t, n) {
		var i = this.newFontDictionaryKey(t);
		return this.setFontDictionary(i, n), i;
	}, e.prototype.setXObject = function(t, n) {
		this.normalizedEntries().XObject.set(t, n);
	}, e.prototype.newXObjectKey = function(t) {
		return this.normalizedEntries().XObject.uniqueKey(t);
	}, e.prototype.newXObject = function(t, n) {
		var i = this.newXObjectKey(t);
		return this.setXObject(i, n), i;
	}, e.prototype.setExtGState = function(t, n) {
		this.normalizedEntries().ExtGState.set(t, n);
	}, e.prototype.newExtGStateKey = function(t) {
		return this.normalizedEntries().ExtGState.uniqueKey(t);
	}, e.prototype.newExtGState = function(t, n) {
		var i = this.newExtGStateKey(t);
		return this.setExtGState(i, n), i;
	}, e.prototype.ascend = function(t) {
		t(this);
		var n = this.Parent();
		n && n.ascend(t);
	}, e.prototype.normalize = function() {
		if (!this.normalized) {
			var t = this.context, n = this.get(O.Contents);
			this.context.lookup(n) instanceof It && this.set(O.Contents, t.obj([n])), this.autoNormalizeCTM && this.wrapContentStreams(this.context.getPushGraphicsStateContentStream(), this.context.getPopGraphicsStateContentStream());
			var i = this.getInheritableAttribute(O.Resources), o = t.lookupMaybe(i, Me) || t.obj({});
			this.set(O.Resources, o);
			var l = o.lookupMaybe(O.Font, Me) || t.obj({});
			o.set(O.Font, l);
			var h = o.lookupMaybe(O.XObject, Me) || t.obj({});
			o.set(O.XObject, h);
			var c = o.lookupMaybe(O.ExtGState, Me) || t.obj({});
			o.set(O.ExtGState, c);
			var u = this.Annots() || t.obj([]);
			this.set(O.Annots, u), this.normalized = !0;
		}
	}, e.prototype.normalizedEntries = function() {
		this.normalize();
		var t = this.Annots(), n = this.Resources();
		return {
			Annots: t,
			Resources: n,
			Contents: this.Contents(),
			Font: n.lookup(O.Font, Me),
			XObject: n.lookup(O.XObject, Me),
			ExtGState: n.lookup(O.ExtGState, Me)
		};
	}, e.InheritableEntries = [
		"Resources",
		"MediaBox",
		"CropBox",
		"Rotate"
	], e.withContextAndParent = function(t, n) {
		var i = /* @__PURE__ */ new Map();
		return i.set(O.Type, O.Page), i.set(O.Parent, n), i.set(O.Resources, t.obj({})), i.set(O.MediaBox, t.obj([
			0,
			0,
			612,
			792
		])), new e(i, t, !1);
	}, e.fromMapWithContext = function(t, n, i) {
		return i === void 0 && (i = !0), new e(t, n, i);
	}, e;
})(Me), ga = (function() {
	function r(e, t) {
		var n = this;
		this.traversedObjects = /* @__PURE__ */ new Map(), this.copy = function(i) {
			return i instanceof rr ? n.copyPDFPage(i) : i instanceof Me ? n.copyPDFDict(i) : i instanceof tt ? n.copyPDFArray(i) : i instanceof It ? n.copyPDFStream(i) : i instanceof lt ? n.copyPDFIndirectObject(i) : i.clone();
		}, this.copyPDFPage = function(i) {
			for (var o = i.clone(), l = rr.InheritableEntries, h = 0, c = l.length; h < c; h++) {
				var u = O.of(l[h]), v = o.getInheritableAttribute(u);
				!o.get(u) && v && o.set(u, v);
			}
			return o.delete(O.of("Parent")), n.copyPDFDict(o);
		}, this.copyPDFDict = function(i) {
			if (n.traversedObjects.has(i)) return n.traversedObjects.get(i);
			var o = i.clone(n.dest);
			n.traversedObjects.set(i, o);
			for (var l = i.entries(), h = 0, c = l.length; h < c; h++) {
				var u = l[h], v = u[0], g = u[1];
				o.set(v, n.copy(g));
			}
			return o;
		}, this.copyPDFArray = function(i) {
			if (n.traversedObjects.has(i)) return n.traversedObjects.get(i);
			var o = i.clone(n.dest);
			n.traversedObjects.set(i, o);
			for (var l = 0, h = i.size(); l < h; l++) {
				var c = i.get(l);
				o.set(l, n.copy(c));
			}
			return o;
		}, this.copyPDFStream = function(i) {
			if (n.traversedObjects.has(i)) return n.traversedObjects.get(i);
			var o = i.clone(n.dest);
			n.traversedObjects.set(i, o);
			for (var l = i.dict.entries(), h = 0, c = l.length; h < c; h++) {
				var u = l[h], v = u[0], g = u[1];
				o.dict.set(v, n.copy(g));
			}
			return o;
		}, this.copyPDFIndirectObject = function(i) {
			if (!n.traversedObjects.has(i)) {
				var o = n.dest.nextRef();
				n.traversedObjects.set(i, o);
				var l = n.src.lookup(i);
				if (l) {
					var h = n.copy(l);
					n.dest.assign(o, h);
				}
			}
			return n.traversedObjects.get(i);
		}, this.src = e, this.dest = t;
	}
	return r.for = function(e, t) {
		return new r(e, t);
	}, r;
})(), so = (function() {
	function r(e) {
		this.subsections = e ? [[e]] : [], this.chunkIdx = 0, this.chunkLength = e ? 1 : 0;
	}
	return r.prototype.addEntry = function(e, t) {
		this.append({
			ref: e,
			offset: t,
			deleted: !1
		});
	}, r.prototype.addDeletedEntry = function(e, t) {
		this.append({
			ref: e,
			offset: t,
			deleted: !0
		});
	}, r.prototype.toString = function() {
		for (var e = `xref
`, t = 0, n = this.subsections.length; t < n; t++) {
			var i = this.subsections[t];
			e += i[0].ref.objectNumber + " " + i.length + `
`;
			for (var o = 0, l = i.length; o < l; o++) {
				var h = i[o];
				e += Yt(String(h.offset), 10, "0"), e += " ", e += Yt(String(h.ref.generationNumber), 5, "0"), e += " ", e += h.deleted ? "f" : "n", e += ` 
`;
			}
		}
		return e;
	}, r.prototype.sizeInBytes = function() {
		for (var e = 5, t = 0, n = this.subsections.length; t < n; t++) {
			var i = this.subsections[t], o = i.length, l = i[0];
			e += 2, e += String(l.ref.objectNumber).length, e += String(o).length, e += 20 * o;
		}
		return e;
	}, r.prototype.copyBytesInto = function(e, t) {
		var n = t;
		return e[t++] = z.x, e[t++] = z.r, e[t++] = z.e, e[t++] = z.f, e[t++] = z.Newline, t += this.copySubsectionsIntoBuffer(this.subsections, e, t), t - n;
	}, r.prototype.copySubsectionsIntoBuffer = function(e, t, n) {
		for (var i = n, o = e.length, l = 0; l < o; l++) {
			var h = this.subsections[l], c = String(h[0].ref.objectNumber);
			n += Ct(c, t, n), t[n++] = z.Space;
			var u = String(h.length);
			n += Ct(u, t, n), t[n++] = z.Newline, n += this.copyEntriesIntoBuffer(h, t, n);
		}
		return n - i;
	}, r.prototype.copyEntriesIntoBuffer = function(e, t, n) {
		for (var i = e.length, o = 0; o < i; o++) {
			var l = e[o], h = Yt(String(l.offset), 10, "0");
			n += Ct(h, t, n), t[n++] = z.Space;
			var c = Yt(String(l.ref.generationNumber), 5, "0");
			n += Ct(c, t, n), t[n++] = z.Space, t[n++] = l.deleted ? z.f : z.n, t[n++] = z.Space, t[n++] = z.Newline;
		}
		return 20 * i;
	}, r.prototype.append = function(e) {
		if (this.chunkLength === 0) {
			this.subsections.push([e]), this.chunkIdx = 0, this.chunkLength = 1;
			return;
		}
		var t = this.subsections[this.chunkIdx], n = t[this.chunkLength - 1];
		e.ref.objectNumber - n.ref.objectNumber > 1 ? (this.subsections.push([e]), this.chunkIdx += 1, this.chunkLength = 1) : (t.push(e), this.chunkLength += 1);
	}, r.create = function() {
		return new r({
			ref: lt.of(0, 65535),
			offset: 0,
			deleted: !0
		});
	}, r.createEmpty = function() {
		return new r();
	}, r;
})(), Mi = (function() {
	function r(e) {
		this.lastXRefOffset = String(e);
	}
	return r.prototype.toString = function() {
		return `startxref
` + this.lastXRefOffset + `
%%EOF`;
	}, r.prototype.sizeInBytes = function() {
		return 16 + this.lastXRefOffset.length;
	}, r.prototype.copyBytesInto = function(e, t) {
		var n = t;
		return e[t++] = z.s, e[t++] = z.t, e[t++] = z.a, e[t++] = z.r, e[t++] = z.t, e[t++] = z.x, e[t++] = z.r, e[t++] = z.e, e[t++] = z.f, e[t++] = z.Newline, t += Ct(this.lastXRefOffset, e, t), e[t++] = z.Newline, e[t++] = z.Percent, e[t++] = z.Percent, e[t++] = z.E, e[t++] = z.O, e[t++] = z.F, t - n;
	}, r.forLastCrossRefSectionOffset = function(e) {
		return new r(e);
	}, r;
})(), es = (function() {
	function r(e) {
		this.dict = e;
	}
	return r.prototype.toString = function() {
		return `trailer
` + this.dict.toString();
	}, r.prototype.sizeInBytes = function() {
		return 8 + this.dict.sizeInBytes();
	}, r.prototype.copyBytesInto = function(e, t) {
		var n = t;
		return e[t++] = z.t, e[t++] = z.r, e[t++] = z.a, e[t++] = z.i, e[t++] = z.l, e[t++] = z.e, e[t++] = z.r, e[t++] = z.Newline, t += this.dict.copyBytesInto(e, t), t - n;
	}, r.of = function(e) {
		return new r(e);
	}, r;
})(), uo = (function(r) {
	le(e, r);
	function e(t, n, i) {
		i === void 0 && (i = !0);
		var o = r.call(this, t.obj({}), i) || this;
		return o.objects = n, o.offsets = o.computeObjectOffsets(), o.offsetsString = o.computeOffsetsString(), o.dict.set(O.of("Type"), O.of("ObjStm")), o.dict.set(O.of("N"), Ae.of(o.objects.length)), o.dict.set(O.of("First"), Ae.of(o.offsetsString.length)), o;
	}
	return e.prototype.getObjectsCount = function() {
		return this.objects.length;
	}, e.prototype.clone = function(t) {
		return e.withContextAndObjects(t || this.dict.context, this.objects.slice(), this.encode);
	}, e.prototype.getContentsString = function() {
		for (var t = this.offsetsString, n = 0, i = this.objects.length; n < i; n++) {
			var o = this.objects[n][1];
			t += o + `
`;
		}
		return t;
	}, e.prototype.getUnencodedContents = function() {
		for (var t = new Uint8Array(this.getUnencodedContentsSize()), n = Ct(this.offsetsString, t, 0), i = 0, o = this.objects.length; i < o; i++) {
			var l = this.objects[i][1];
			n += l.copyBytesInto(t, n), t[n++] = z.Newline;
		}
		return t;
	}, e.prototype.getUnencodedContentsSize = function() {
		return this.offsetsString.length + zn(this.offsets)[1] + zn(this.objects)[1].sizeInBytes() + 1;
	}, e.prototype.computeOffsetsString = function() {
		for (var t = "", n = 0, i = this.offsets.length; n < i; n++) {
			var o = this.offsets[n], l = o[0], h = o[1];
			t += l + " " + h + " ";
		}
		return t;
	}, e.prototype.computeObjectOffsets = function() {
		for (var t = 0, n = new Array(this.objects.length), i = 0, o = this.objects.length; i < o; i++) {
			var l = this.objects[i], h = l[0], c = l[1];
			n[i] = [h.objectNumber, t], t += c.sizeInBytes() + 1;
		}
		return n;
	}, e.withContextAndObjects = function(t, n, i) {
		return i === void 0 && (i = !0), new e(t, n, i);
	}, e;
})(Ii), ho = (function() {
	function r(e, t) {
		var n = this;
		this.parsedObjects = 0, this.shouldWaitForTick = function(i) {
			return n.parsedObjects += i, n.parsedObjects % n.objectsPerTick === 0;
		}, this.context = e, this.objectsPerTick = t;
	}
	return r.prototype.serializeToBuffer = function() {
		return Ue(this, void 0, void 0, function() {
			var e, t, n, i, o, l, h, c, u, v, g, m, y, k, _, N, T;
			return je(this, function(B) {
				switch (B.label) {
					case 0: return [4, this.computeBufferSize()];
					case 1: e = B.sent(), t = e.size, n = e.header, i = e.indirectObjects, o = e.xref, l = e.trailerDict, h = e.trailer, c = 0, u = new Uint8Array(t), c += n.copyBytesInto(u, c), u[c++] = z.Newline, u[c++] = z.Newline, v = 0, g = i.length, B.label = 2;
					case 2: return v < g ? (m = i[v], y = m[0], k = m[1], _ = String(y.objectNumber), c += Ct(_, u, c), u[c++] = z.Space, N = String(y.generationNumber), c += Ct(N, u, c), u[c++] = z.Space, u[c++] = z.o, u[c++] = z.b, u[c++] = z.j, u[c++] = z.Newline, c += k.copyBytesInto(u, c), u[c++] = z.Newline, u[c++] = z.e, u[c++] = z.n, u[c++] = z.d, u[c++] = z.o, u[c++] = z.b, u[c++] = z.j, u[c++] = z.Newline, u[c++] = z.Newline, T = k instanceof uo ? k.getObjectsCount() : 1, this.shouldWaitForTick(T) ? [4, Rr()] : [3, 4]) : [3, 5];
					case 3: B.sent(), B.label = 4;
					case 4: return v++, [3, 2];
					case 5: return o && (c += o.copyBytesInto(u, c), u[c++] = z.Newline), l && (c += l.copyBytesInto(u, c), u[c++] = z.Newline, u[c++] = z.Newline), c += h.copyBytesInto(u, c), [2, u];
				}
			});
		});
	}, r.prototype.computeIndirectObjectSize = function(e) {
		var t = e[0], n = e[1];
		return t.sizeInBytes() + 3 + (n.sizeInBytes() + 9);
	}, r.prototype.createTrailerDict = function() {
		return this.context.obj({
			Size: this.context.largestObjectNumber + 1,
			Root: this.context.trailerInfo.Root,
			Encrypt: this.context.trailerInfo.Encrypt,
			Info: this.context.trailerInfo.Info,
			ID: this.context.trailerInfo.ID
		});
	}, r.prototype.computeBufferSize = function() {
		return Ue(this, void 0, void 0, function() {
			var e, t, n, i, o, l, h, c, u, v, g;
			return je(this, function(m) {
				switch (m.label) {
					case 0: e = Yn.forVersion(1, 7), t = e.sizeInBytes() + 2, n = so.create(), i = this.context.enumerateIndirectObjects(), o = 0, l = i.length, m.label = 1;
					case 1: return o < l ? (h = i[o], c = h[0], n.addEntry(c, t), t += this.computeIndirectObjectSize(h), this.shouldWaitForTick(1) ? [4, Rr()] : [3, 3]) : [3, 4];
					case 2: m.sent(), m.label = 3;
					case 3: return o++, [3, 1];
					case 4: return u = t, t += n.sizeInBytes() + 1, v = es.of(this.createTrailerDict()), t += v.sizeInBytes() + 2, g = Mi.forLastCrossRefSectionOffset(u), t += g.sizeInBytes(), [2, {
						size: t,
						header: e,
						indirectObjects: i,
						xref: n,
						trailerDict: v,
						trailer: g
					}];
				}
			});
		});
	}, r.forContext = function(e, t) {
		return new r(e, t);
	}, r;
})(), co = (function(r) {
	le(e, r);
	function e(t) {
		var n = r.call(this) || this;
		return n.data = t, n;
	}
	return e.prototype.clone = function() {
		return e.of(this.data.slice());
	}, e.prototype.toString = function() {
		return "PDFInvalidObject(" + this.data.length + " bytes)";
	}, e.prototype.sizeInBytes = function() {
		return this.data.length;
	}, e.prototype.copyBytesInto = function(t, n) {
		for (var i = this.data.length, o = 0; o < i; o++) t[n++] = this.data[o];
		return i;
	}, e.of = function(t) {
		return new e(t);
	}, e;
})(Dt), lr;
(function(r) {
	r[r.Deleted = 0] = "Deleted", r[r.Uncompressed = 1] = "Uncompressed", r[r.Compressed = 2] = "Compressed";
})(lr || (lr = {}));
var ts = (function(r) {
	le(e, r);
	function e(t, n, i) {
		i === void 0 && (i = !0);
		var o = r.call(this, t, i) || this;
		return o.computeIndex = function() {
			for (var l = [], h = 0, c = 0, u = o.entries.length; c < u; c++) {
				var v = o.entries[c], g = o.entries[c - 1];
				c === 0 ? l.push(v.ref.objectNumber) : v.ref.objectNumber - g.ref.objectNumber > 1 && (l.push(h), l.push(v.ref.objectNumber), h = 0), h += 1;
			}
			return l.push(h), l;
		}, o.computeEntryTuples = function() {
			for (var l = new Array(o.entries.length), h = 0, c = o.entries.length; h < c; h++) {
				var u = o.entries[h];
				if (u.type === lr.Deleted) {
					var v = u.type, g = u.nextFreeObjectNumber, m = u.ref;
					l[h] = [
						v,
						g,
						m.generationNumber
					];
				}
				if (u.type === lr.Uncompressed) {
					var v = u.type, y = u.offset, m = u.ref;
					l[h] = [
						v,
						y,
						m.generationNumber
					];
				}
				if (u.type === lr.Compressed) {
					var v = u.type, k = u.objectStreamRef, _ = u.index;
					l[h] = [
						v,
						k.objectNumber,
						_
					];
				}
			}
			return l;
		}, o.computeMaxEntryByteWidths = function() {
			for (var l = o.entryTuplesCache.access(), h = [
				0,
				0,
				0
			], c = 0, u = l.length; c < u; c++) {
				var v = l[c], g = v[0], m = v[1], y = v[2], k = Tn(g), _ = Tn(m), N = Tn(y);
				k > h[0] && (h[0] = k), _ > h[1] && (h[1] = _), N > h[2] && (h[2] = N);
			}
			return h;
		}, o.entries = n || [], o.entryTuplesCache = tr.populatedBy(o.computeEntryTuples), o.maxByteWidthsCache = tr.populatedBy(o.computeMaxEntryByteWidths), o.indexCache = tr.populatedBy(o.computeIndex), t.set(O.of("Type"), O.of("XRef")), o;
	}
	return e.prototype.addDeletedEntry = function(t, n) {
		var i = lr.Deleted;
		this.entries.push({
			type: i,
			ref: t,
			nextFreeObjectNumber: n
		}), this.entryTuplesCache.invalidate(), this.maxByteWidthsCache.invalidate(), this.indexCache.invalidate(), this.contentsCache.invalidate();
	}, e.prototype.addUncompressedEntry = function(t, n) {
		var i = lr.Uncompressed;
		this.entries.push({
			type: i,
			ref: t,
			offset: n
		}), this.entryTuplesCache.invalidate(), this.maxByteWidthsCache.invalidate(), this.indexCache.invalidate(), this.contentsCache.invalidate();
	}, e.prototype.addCompressedEntry = function(t, n, i) {
		var o = lr.Compressed;
		this.entries.push({
			type: o,
			ref: t,
			objectStreamRef: n,
			index: i
		}), this.entryTuplesCache.invalidate(), this.maxByteWidthsCache.invalidate(), this.indexCache.invalidate(), this.contentsCache.invalidate();
	}, e.prototype.clone = function(t) {
		var n = this, i = n.dict, o = n.entries, l = n.encode;
		return e.of(i.clone(t), o.slice(), l);
	}, e.prototype.getContentsString = function() {
		for (var t = this.entryTuplesCache.access(), n = this.maxByteWidthsCache.access(), i = "", o = 0, l = t.length; o < l; o++) {
			for (var h = t[o], c = h[0], u = h[1], v = h[2], g = xr(Er(c)), m = xr(Er(u)), y = xr(Er(v)), k = n[0] - 1; k >= 0; k--) i += (g[k] || 0).toString(2);
			for (var k = n[1] - 1; k >= 0; k--) i += (m[k] || 0).toString(2);
			for (var k = n[2] - 1; k >= 0; k--) i += (y[k] || 0).toString(2);
		}
		return i;
	}, e.prototype.getUnencodedContents = function() {
		for (var t = this.entryTuplesCache.access(), n = this.maxByteWidthsCache.access(), i = new Uint8Array(this.getUnencodedContentsSize()), o = 0, l = 0, h = t.length; l < h; l++) {
			for (var c = t[l], u = c[0], v = c[1], g = c[2], m = xr(Er(u)), y = xr(Er(v)), k = xr(Er(g)), _ = n[0] - 1; _ >= 0; _--) i[o++] = m[_] || 0;
			for (var _ = n[1] - 1; _ >= 0; _--) i[o++] = y[_] || 0;
			for (var _ = n[2] - 1; _ >= 0; _--) i[o++] = k[_] || 0;
		}
		return i;
	}, e.prototype.getUnencodedContentsSize = function() {
		return Cl(this.maxByteWidthsCache.access()) * this.entries.length;
	}, e.prototype.updateDict = function() {
		r.prototype.updateDict.call(this);
		var t = this.maxByteWidthsCache.access(), n = this.indexCache.access(), i = this.dict.context;
		this.dict.set(O.of("W"), i.obj(t)), this.dict.set(O.of("Index"), i.obj(n));
	}, e.create = function(t, n) {
		n === void 0 && (n = !0);
		var i = new e(t, [], n);
		return i.addDeletedEntry(lt.of(0, 65535), 0), i;
	}, e.of = function(t, n, i) {
		return i === void 0 && (i = !0), new e(t, n, i);
	}, e;
})(Ii), rs = (function(r) {
	le(e, r);
	function e(t, n, i, o) {
		var l = r.call(this, t, n) || this;
		return l.encodeStreams = i, l.objectsPerStream = o, l;
	}
	return e.prototype.computeBufferSize = function() {
		return Ue(this, void 0, void 0, function() {
			var t, n, i, o, l, h, c, u, k, _, v, T, g, m, N, y, k, _, N, T, B, C, R, U;
			return je(this, function(q) {
				switch (q.label) {
					case 0: t = this.context.largestObjectNumber + 1, n = Yn.forVersion(1, 7), i = n.sizeInBytes() + 2, o = ts.create(this.createTrailerDict(), this.encodeStreams), l = [], h = [], c = [], u = this.context.enumerateIndirectObjects(), k = 0, _ = u.length, q.label = 1;
					case 1: return k < _ ? (v = u[k], T = v[0], g = v[1], m = T === this.context.trailerInfo.Encrypt || g instanceof It || g instanceof co || T.generationNumber !== 0, m ? (l.push(v), o.addUncompressedEntry(T, i), i += this.computeIndirectObjectSize(v), this.shouldWaitForTick(1) ? [4, Rr()] : [3, 3]) : [3, 4]) : [3, 6];
					case 2: q.sent(), q.label = 3;
					case 3: return [3, 5];
					case 4: N = zn(h), y = zn(c), (!N || N.length % this.objectsPerStream === 0) && (N = [], h.push(N), y = lt.of(t++), c.push(y)), o.addCompressedEntry(T, y, N.length), N.push(v), q.label = 5;
					case 5: return k++, [3, 1];
					case 6: k = 0, _ = h.length, q.label = 7;
					case 7: return k < _ ? (N = h[k], T = c[k], B = uo.withContextAndObjects(this.context, N, this.encodeStreams), o.addUncompressedEntry(T, i), i += this.computeIndirectObjectSize([T, B]), l.push([T, B]), this.shouldWaitForTick(N.length) ? [4, Rr()] : [3, 9]) : [3, 10];
					case 8: q.sent(), q.label = 9;
					case 9: return k++, [3, 7];
					case 10: return C = lt.of(t++), o.dict.set(O.of("Size"), Ae.of(t)), o.addUncompressedEntry(C, i), R = i, i += this.computeIndirectObjectSize([C, o]), l.push([C, o]), U = Mi.forLastCrossRefSectionOffset(R), i += U.sizeInBytes(), [2, {
						size: i,
						header: n,
						indirectObjects: l,
						trailer: U
					}];
				}
			});
		});
	}, e.forContext = function(t, n, i, o) {
		return i === void 0 && (i = !0), o === void 0 && (o = 50), new e(t, n, i, o);
	}, e;
})(ho), Te = (function(r) {
	le(e, r);
	function e(t) {
		var n = r.call(this) || this;
		return n.value = t, n;
	}
	return e.prototype.asBytes = function() {
		for (var t = this.value + (this.value.length % 2 === 1 ? "0" : ""), n = t.length, i = new Uint8Array(t.length / 2), o = 0, l = 0; o < n;) {
			var h = parseInt(t.substring(o, o + 2), 16);
			i[l] = h, o += 2, l += 1;
		}
		return i;
	}, e.prototype.decodeText = function() {
		var t = this.asBytes();
		return Za(t) ? Wa(t) : to(t);
	}, e.prototype.decodeDate = function() {
		var t = this.decodeText(), n = Ua(t);
		if (!n) throw new ro(t);
		return n;
	}, e.prototype.asString = function() {
		return this.value;
	}, e.prototype.clone = function() {
		return e.of(this.value);
	}, e.prototype.toString = function() {
		return "<" + this.value + ">";
	}, e.prototype.sizeInBytes = function() {
		return this.value.length + 2;
	}, e.prototype.copyBytesInto = function(t, n) {
		return t[n++] = z.LessThan, n += Ct(this.value, t, n), t[n++] = z.GreaterThan, this.value.length + 2;
	}, e.of = function(t) {
		return new e(t);
	}, e.fromText = function(t) {
		for (var n = Ol(t), i = "", o = 0, l = n.length; o < l; o++) i += un(n[o], 4);
		return new e(i);
	}, e;
})(Dt), In = (function() {
	function r(e, t) {
		this.encoding = e === rn.ZapfDingbats ? mn.ZapfDingbats : e === rn.Symbol ? mn.Symbol : mn.WinAnsi, this.font = cf.load(e), this.fontName = this.font.FontName, this.customName = t;
	}
	return r.prototype.encodeText = function(e) {
		for (var t = this.encodeTextAsGlyphs(e), n = new Array(t.length), i = 0, o = t.length; i < o; i++) n[i] = Hn(t[i].code);
		return Te.of(n.join(""));
	}, r.prototype.widthOfTextAtSize = function(e, t) {
		for (var n = this.encodeTextAsGlyphs(e), i = 0, o = 0, l = n.length; o < l; o++) {
			var h = n[o].name, c = (n[o + 1] || {}).name, u = this.font.getXAxisKerningForPair(h, c) || 0;
			i += this.widthOfGlyph(h) + u;
		}
		var v = t / 1e3;
		return i * v;
	}, r.prototype.heightOfFontAtSize = function(e, t) {
		t === void 0 && (t = {});
		var n = t.descender, i = n === void 0 ? !0 : n, o = this.font, l = o.Ascender, h = o.Descender, c = o.FontBBox, u = (l || c[3]) - (h || c[1]);
		return i || (u += h || 0), u / 1e3 * e;
	}, r.prototype.sizeOfFontAtHeight = function(e) {
		var t = this.font, n = t.Ascender, i = t.Descender, o = t.FontBBox, l = n || o[3], h = i || o[1];
		return 1e3 * e / (l - h);
	}, r.prototype.embedIntoContext = function(e, t) {
		var n = e.obj({
			Type: "Font",
			Subtype: "Type1",
			BaseFont: this.customName || this.fontName,
			Encoding: this.encoding === mn.WinAnsi ? "WinAnsiEncoding" : void 0
		});
		return t ? (e.assign(t, n), t) : e.register(n);
	}, r.prototype.widthOfGlyph = function(e) {
		return this.font.getWidthOfGlyph(e) || 250;
	}, r.prototype.encodeTextAsGlyphs = function(e) {
		for (var t = Array.from(e), n = new Array(t.length), i = 0, o = t.length; i < o; i++) {
			var l = pl(t[i]);
			n[i] = this.encoding.encodeUnicodeCodePoint(l);
		}
		return n;
	}, r.for = function(e, t) {
		return new r(e, t);
	}, r;
})(), ns = function(r, e) {
	for (var t = new Array(r.length), n = 0, i = r.length; n < i; n++) {
		var o = r[n], l = ba(An(e(o))), h = ba.apply(void 0, o.codePoints.map(as));
		t[n] = [l, h];
	}
	return is(t);
}, is = function(r) {
	return `/CIDInit /ProcSet findresource begin
12 dict begin
begincmap
/CIDSystemInfo <<
  /Registry (Adobe)
  /Ordering (UCS)
  /Supplement 0
>> def
/CMapName /Adobe-Identity-UCS def
/CMapType 2 def
1 begincodespacerange
<0000><ffff>
endcodespacerange
` + r.length + ` beginbfchar
` + r.map(function(e) {
		var t = e[0], n = e[1];
		return t + " " + n;
	}).join(`
`) + `
endbfchar
endcmap
CMapName currentdict /CMap defineresource pop
end
end`;
}, ba = function() {
	for (var r = [], e = 0; e < arguments.length; e++) r[e] = arguments[e];
	return "<" + r.join("") + ">";
}, An = function(r) {
	return un(r, 4);
}, as = function(r) {
	if (Rl(r)) return An(r);
	if (Pl(r)) {
		var e = La(r), t = Va(r);
		return "" + An(e) + An(t);
	}
	var n = "0x" + Hn(r) + " is not a valid UTF-8 or UTF-16 codepoint.";
	throw new Error(n);
}, os = function(r) {
	var e = 0, t = function(n) {
		e |= 1 << n - 1;
	};
	return r.fixedPitch && t(1), r.serif && t(2), r.symbolic && t(3), r.script && t(4), r.nonsymbolic && t(6), r.italic && t(7), r.allCap && t(17), r.smallCap && t(18), r.forceBold && t(19), e;
}, ls = function(r) {
	var e = r["OS/2"] ? r["OS/2"].sFamilyClass : 0;
	return os({
		fixedPitch: r.post.isFixedPitch,
		serif: 1 <= e && e <= 7,
		symbolic: !0,
		script: e === 10,
		italic: r.head.macStyle.italic
	});
}, ot = (function(r) {
	le(e, r);
	function e(t) {
		var n = r.call(this) || this;
		return n.value = t, n;
	}
	return e.prototype.asBytes = function() {
		for (var t = [], n = "", i = !1, o = function(g) {
			g !== void 0 && t.push(g), i = !1;
		}, l = 0, h = this.value.length; l < h; l++) {
			var c = this.value[l], u = Pe(c), v = this.value[l + 1];
			i ? u === z.Newline || u === z.CarriageReturn ? o() : u === z.n ? o(z.Newline) : u === z.r ? o(z.CarriageReturn) : u === z.t ? o(z.Tab) : u === z.b ? o(z.Backspace) : u === z.f ? o(z.FormFeed) : u === z.LeftParen ? o(z.LeftParen) : u === z.RightParen ? o(z.RightParen) : u === z.Backspace ? o(z.BackSlash) : u >= z.Zero && u <= z.Seven ? (n += c, (n.length === 3 || !(v >= "0" && v <= "7")) && (o(parseInt(n, 8)), n = "")) : o(u) : u === z.BackSlash ? i = !0 : o(u);
		}
		return new Uint8Array(t);
	}, e.prototype.decodeText = function() {
		var t = this.asBytes();
		return Za(t) ? Wa(t) : to(t);
	}, e.prototype.decodeDate = function() {
		var t = this.decodeText(), n = Ua(t);
		if (!n) throw new ro(t);
		return n;
	}, e.prototype.asString = function() {
		return this.value;
	}, e.prototype.clone = function() {
		return e.of(this.value);
	}, e.prototype.toString = function() {
		return "(" + this.value + ")";
	}, e.prototype.sizeInBytes = function() {
		return this.value.length + 2;
	}, e.prototype.copyBytesInto = function(t, n) {
		return t[n++] = z.LeftParen, n += Ct(this.value, t, n), t[n++] = z.RightParen, this.value.length + 2;
	}, e.of = function(t) {
		return new e(t);
	}, e.fromDate = function(t) {
		var n = Yt(String(t.getUTCFullYear()), 4, "0"), i = Yt(String(t.getUTCMonth() + 1), 2, "0"), o = Yt(String(t.getUTCDate()), 2, "0"), l = Yt(String(t.getUTCHours()), 2, "0"), h = Yt(String(t.getUTCMinutes()), 2, "0"), c = Yt(String(t.getUTCSeconds()), 2, "0");
		return new e("D:" + n + i + o + l + h + c + "Z");
	}, e;
})(Dt), Ui = (function() {
	function r(e, t, n, i) {
		var o = this;
		this.allGlyphsInFontSortedById = function() {
			for (var l = new Array(o.font.characterSet.length), h = 0, c = l.length; h < c; h++) {
				var u = o.font.characterSet[h];
				l[h] = o.font.glyphForCodePoint(u);
			}
			return El(l.sort(xl), function(v) {
				return v.id;
			});
		}, this.font = e, this.scale = 1e3 / this.font.unitsPerEm, this.fontData = t, this.fontName = this.font.postscriptName || "Font", this.customName = n, this.fontFeatures = i, this.baseFontName = "", this.glyphCache = tr.populatedBy(this.allGlyphsInFontSortedById);
	}
	return r.for = function(e, t, n, i) {
		return Ue(this, void 0, void 0, function() {
			var o;
			return je(this, function(l) {
				switch (l.label) {
					case 0: return [4, e.create(t)];
					case 1: return o = l.sent(), [2, new r(o, t, n, i)];
				}
			});
		});
	}, r.prototype.encodeText = function(e) {
		for (var t = this.font.layout(e, this.fontFeatures).glyphs, n = new Array(t.length), i = 0, o = t.length; i < o; i++) n[i] = un(t[i].id, 4);
		return Te.of(n.join(""));
	}, r.prototype.widthOfTextAtSize = function(e, t) {
		for (var n = this.font.layout(e, this.fontFeatures).glyphs, i = 0, o = 0, l = n.length; o < l; o++) i += n[o].advanceWidth * this.scale;
		var h = t / 1e3;
		return i * h;
	}, r.prototype.heightOfFontAtSize = function(e, t) {
		t === void 0 && (t = {});
		var n = t.descender, i = n === void 0 ? !0 : n, o = this.font, l = o.ascent, h = o.descent, c = o.bbox, u = (l || c.maxY) * this.scale - (h || c.minY) * this.scale;
		return i || (u -= Math.abs(h) || 0), u / 1e3 * e;
	}, r.prototype.sizeOfFontAtHeight = function(e) {
		var t = this.font, n = t.ascent, i = t.descent, o = t.bbox, l = (n || o.maxY) * this.scale, h = (i || o.minY) * this.scale;
		return 1e3 * e / (l - h);
	}, r.prototype.embedIntoContext = function(e, t) {
		return this.baseFontName = this.customName || e.addRandomSuffix(this.fontName), this.embedFontDict(e, t);
	}, r.prototype.embedFontDict = function(e, t) {
		return Ue(this, void 0, void 0, function() {
			var n, i, o;
			return je(this, function(l) {
				switch (l.label) {
					case 0: return [4, this.embedCIDFontDict(e)];
					case 1: return n = l.sent(), i = this.embedUnicodeCmap(e), o = e.obj({
						Type: "Font",
						Subtype: "Type0",
						BaseFont: this.baseFontName,
						Encoding: "Identity-H",
						DescendantFonts: [n],
						ToUnicode: i
					}), t ? (e.assign(t, o), [2, t]) : [2, e.register(o)];
				}
			});
		});
	}, r.prototype.isCFF = function() {
		return this.font.cff;
	}, r.prototype.embedCIDFontDict = function(e) {
		return Ue(this, void 0, void 0, function() {
			var t, n;
			return je(this, function(i) {
				switch (i.label) {
					case 0: return [4, this.embedFontDescriptor(e)];
					case 1: return t = i.sent(), n = e.obj({
						Type: "Font",
						Subtype: this.isCFF() ? "CIDFontType0" : "CIDFontType2",
						CIDToGIDMap: "Identity",
						BaseFont: this.baseFontName,
						CIDSystemInfo: {
							Registry: ot.of("Adobe"),
							Ordering: ot.of("Identity"),
							Supplement: 0
						},
						FontDescriptor: t,
						W: this.computeWidths()
					}), [2, e.register(n)];
				}
			});
		});
	}, r.prototype.embedFontDescriptor = function(e) {
		return Ue(this, void 0, void 0, function() {
			var t, n, i, o, l, h, c, u, v, g, m, y, k, _, N;
			return je(this, function(T) {
				switch (T.label) {
					case 0: return [4, this.embedFontStream(e)];
					case 1: return t = T.sent(), n = this.scale, i = this.font, o = i.italicAngle, l = i.ascent, h = i.descent, c = i.capHeight, u = i.xHeight, v = this.font.bbox, g = v.minX, m = v.minY, y = v.maxX, k = v.maxY, _ = e.obj((N = {
						Type: "FontDescriptor",
						FontName: this.baseFontName,
						Flags: ls(this.font),
						FontBBox: [
							g * n,
							m * n,
							y * n,
							k * n
						],
						ItalicAngle: o,
						Ascent: l * n,
						Descent: h * n,
						CapHeight: (c || l) * n,
						XHeight: (u || 0) * n,
						StemV: 0
					}, N[this.isCFF() ? "FontFile3" : "FontFile2"] = t, N)), [2, e.register(_)];
				}
			});
		});
	}, r.prototype.serializeFont = function() {
		return Ue(this, void 0, void 0, function() {
			return je(this, function(e) {
				return [2, this.fontData];
			});
		});
	}, r.prototype.embedFontStream = function(e) {
		return Ue(this, void 0, void 0, function() {
			var t, n, i;
			return je(this, function(o) {
				switch (o.label) {
					case 0: return i = (n = e).flateStream, [4, this.serializeFont()];
					case 1: return t = i.apply(n, [o.sent(), { Subtype: this.isCFF() ? "CIDFontType0C" : void 0 }]), [2, e.register(t)];
				}
			});
		});
	}, r.prototype.embedUnicodeCmap = function(e) {
		var t = ns(this.glyphCache.access(), this.glyphId.bind(this)), n = e.flateStream(t);
		return e.register(n);
	}, r.prototype.glyphId = function(e) {
		return e ? e.id : -1;
	}, r.prototype.computeWidths = function() {
		for (var e = this.glyphCache.access(), t = [], n = [], i = 0, o = e.length; i < o; i++) {
			var l = e[i], h = e[i - 1], c = this.glyphId(l), u = this.glyphId(h);
			i === 0 ? t.push(c) : c - u !== 1 && (t.push(n), t.push(c), n = []), n.push(l.advanceWidth * this.scale);
		}
		return t.push(n), t;
	}, r;
})(), fs = (function(r) {
	le(e, r);
	function e(t, n, i, o) {
		var l = r.call(this, t, n, i, o) || this;
		return l.subset = l.font.createSubset(), l.glyphs = [], l.glyphCache = tr.populatedBy(function() {
			return l.glyphs;
		}), l.glyphIdMap = /* @__PURE__ */ new Map(), l;
	}
	return e.for = function(t, n, i, o) {
		return Ue(this, void 0, void 0, function() {
			var l;
			return je(this, function(h) {
				switch (h.label) {
					case 0: return [4, t.create(n)];
					case 1: return l = h.sent(), [2, new e(l, n, i, o)];
				}
			});
		});
	}, e.prototype.encodeText = function(t) {
		for (var n = this.font.layout(t, this.fontFeatures).glyphs, i = new Array(n.length), o = 0, l = n.length; o < l; o++) {
			var h = n[o], c = this.subset.includeGlyph(h);
			this.glyphs[c - 1] = h, this.glyphIdMap.set(h.id, c), i[o] = un(c, 4);
		}
		return this.glyphCache.invalidate(), Te.of(i.join(""));
	}, e.prototype.isCFF = function() {
		return this.subset.cff;
	}, e.prototype.glyphId = function(t) {
		return t ? this.glyphIdMap.get(t.id) : -1;
	}, e.prototype.serializeFont = function() {
		var t = this;
		return new Promise(function(n, i) {
			var o = [];
			t.subset.encodeStream().on("data", function(l) {
				return o.push(l);
			}).on("end", function() {
				return n(_l(o));
			}).on("error", function(l) {
				return i(l);
			});
		});
	}, e;
})(Ui), wi;
(function(r) {
	r.Source = "Source", r.Data = "Data", r.Alternative = "Alternative", r.Supplement = "Supplement", r.EncryptedPayload = "EncryptedPayload", r.FormData = "EncryptedPayload", r.Schema = "Schema", r.Unspecified = "Unspecified";
})(wi || (wi = {}));
var ss = (function() {
	function r(e, t, n) {
		n === void 0 && (n = {}), this.fileData = e, this.fileName = t, this.options = n;
	}
	return r.for = function(e, t, n) {
		return n === void 0 && (n = {}), new r(e, t, n);
	}, r.prototype.embedIntoContext = function(e, t) {
		return Ue(this, void 0, void 0, function() {
			var n, i, o, l, h, c, u, v, g;
			return je(this, function(m) {
				return n = this.options, i = n.mimeType, o = n.description, l = n.creationDate, h = n.modificationDate, c = n.afRelationship, u = e.flateStream(this.fileData, {
					Type: "EmbeddedFile",
					Subtype: i ?? void 0,
					Params: {
						Size: this.fileData.length,
						CreationDate: l ? ot.fromDate(l) : void 0,
						ModDate: h ? ot.fromDate(h) : void 0
					}
				}), v = e.register(u), g = e.obj({
					Type: "Filespec",
					F: ot.of(this.fileName),
					UF: Te.fromText(this.fileName),
					EF: { F: v },
					Desc: o ? Te.fromText(o) : void 0,
					AFRelationship: c ?? void 0
				}), t ? (e.assign(t, g), [2, t]) : [2, e.register(g)];
			});
		});
	}, r;
})(), ya = [
	65472,
	65473,
	65474,
	65475,
	65477,
	65478,
	65479,
	65480,
	65481,
	65482,
	65483,
	65484,
	65485,
	65486,
	65487
], Or;
(function(r) {
	r.DeviceGray = "DeviceGray", r.DeviceRGB = "DeviceRGB", r.DeviceCMYK = "DeviceCMYK";
})(Or || (Or = {}));
var us = {
	1: Or.DeviceGray,
	3: Or.DeviceRGB,
	4: Or.DeviceCMYK
}, vo = (function() {
	function r(e, t, n, i, o) {
		this.imageData = e, this.bitsPerComponent = t, this.width = n, this.height = i, this.colorSpace = o;
	}
	return r.for = function(e) {
		return Ue(this, void 0, void 0, function() {
			var t, n, i, o, l, h, c, u, v, g;
			return je(this, function(m) {
				if (t = new DataView(e.buffer), n = t.getUint16(0), n !== 65496) throw new Error("SOI not found in JPEG");
				for (i = 2; i < t.byteLength && (o = t.getUint16(i), i += 2, !ya.includes(o));) i += t.getUint16(i);
				if (!ya.includes(o)) throw new Error("Invalid JPEG");
				if (i += 2, l = t.getUint8(i++), h = t.getUint16(i), i += 2, c = t.getUint16(i), i += 2, u = t.getUint8(i++), v = us[u], !v) throw new Error("Unknown JPEG channel.");
				return g = v, [2, new r(e, l, c, h, g)];
			});
		});
	}, r.prototype.embedIntoContext = function(e, t) {
		return Ue(this, void 0, void 0, function() {
			var n;
			return je(this, function(i) {
				return n = e.stream(this.imageData, {
					Type: "XObject",
					Subtype: "Image",
					BitsPerComponent: this.bitsPerComponent,
					Width: this.width,
					Height: this.height,
					ColorSpace: this.colorSpace,
					Filter: "DCTDecode",
					Decode: this.colorSpace === Or.DeviceCMYK ? [
						1,
						0,
						1,
						0,
						1,
						0,
						1,
						0
					] : void 0
				}), t ? (e.assign(t, n), [2, t]) : [2, e.register(n)];
			});
		});
	}, r;
})(), br = Oe(((r) => {
	var e = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
	function t(o, l) {
		return Object.prototype.hasOwnProperty.call(o, l);
	}
	r.assign = function(o) {
		for (var l = Array.prototype.slice.call(arguments, 1); l.length;) {
			var h = l.shift();
			if (h) {
				if (typeof h != "object") throw new TypeError(h + "must be non-object");
				for (var c in h) t(h, c) && (o[c] = h[c]);
			}
		}
		return o;
	}, r.shrinkBuf = function(o, l) {
		return o.length === l ? o : o.subarray ? o.subarray(0, l) : (o.length = l, o);
	};
	var n = {
		arraySet: function(o, l, h, c, u) {
			if (l.subarray && o.subarray) {
				o.set(l.subarray(h, h + c), u);
				return;
			}
			for (var v = 0; v < c; v++) o[u + v] = l[h + v];
		},
		flattenChunks: function(o) {
			var l, h, c = 0, u, v, g;
			for (l = 0, h = o.length; l < h; l++) c += o[l].length;
			for (g = new Uint8Array(c), u = 0, l = 0, h = o.length; l < h; l++) v = o[l], g.set(v, u), u += v.length;
			return g;
		}
	}, i = {
		arraySet: function(o, l, h, c, u) {
			for (var v = 0; v < c; v++) o[u + v] = l[h + v];
		},
		flattenChunks: function(o) {
			return [].concat.apply([], o);
		}
	};
	r.setTyped = function(o) {
		o ? (r.Buf8 = Uint8Array, r.Buf16 = Uint16Array, r.Buf32 = Int32Array, r.assign(r, n)) : (r.Buf8 = Array, r.Buf16 = Array, r.Buf32 = Array, r.assign(r, i));
	}, r.setTyped(e);
})), hs = Oe(((r) => {
	var e = br(), t = 4, n = 0, i = 1, o = 2;
	function l(d) {
		for (var D = d.length; --D >= 0;) d[D] = 0;
	}
	var h = 0, c = 1, u = 2, v = 3, g = 258, m = 29, y = 256, k = y + 1 + m, _ = 30, N = 19, T = 2 * k + 1, B = 15, C = 16, R = 7, U = 256, q = 16, j = 17, V = 18, P = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		3,
		3,
		3,
		3,
		4,
		4,
		4,
		4,
		5,
		5,
		5,
		5,
		0
	], W = [
		0,
		0,
		0,
		0,
		1,
		1,
		2,
		2,
		3,
		3,
		4,
		4,
		5,
		5,
		6,
		6,
		7,
		7,
		8,
		8,
		9,
		9,
		10,
		10,
		11,
		11,
		12,
		12,
		13,
		13
	], Y = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		2,
		3,
		7
	], Z = [
		16,
		17,
		18,
		0,
		8,
		7,
		9,
		6,
		10,
		5,
		11,
		4,
		12,
		3,
		13,
		2,
		14,
		1,
		15
	], X = 512, J = new Array((k + 2) * 2);
	l(J);
	var K = new Array(_ * 2);
	l(K);
	var L = new Array(X);
	l(L);
	var te = new Array(g - v + 1);
	l(te);
	var oe = new Array(m);
	l(oe);
	var be = new Array(_);
	l(be);
	function ke(d, D, I, b, F) {
		this.static_tree = d, this.extra_bits = D, this.extra_base = I, this.elems = b, this.max_length = F, this.has_stree = d && d.length;
	}
	var ve, ge, xe;
	function he(d, D) {
		this.dyn_tree = d, this.max_code = 0, this.stat_desc = D;
	}
	function ue(d) {
		return d < 256 ? L[d] : L[256 + (d >>> 7)];
	}
	function de(d, D) {
		d.pending_buf[d.pending++] = D & 255, d.pending_buf[d.pending++] = D >>> 8 & 255;
	}
	function Q(d, D, I) {
		d.bi_valid > C - I ? (d.bi_buf |= D << d.bi_valid & 65535, de(d, d.bi_buf), d.bi_buf = D >> C - d.bi_valid, d.bi_valid += I - C) : (d.bi_buf |= D << d.bi_valid & 65535, d.bi_valid += I);
	}
	function ie(d, D, I) {
		Q(d, I[D * 2], I[D * 2 + 1]);
	}
	function _e(d, D) {
		var I = 0;
		do
			I |= d & 1, d >>>= 1, I <<= 1;
		while (--D > 0);
		return I >>> 1;
	}
	function Se(d) {
		d.bi_valid === 16 ? (de(d, d.bi_buf), d.bi_buf = 0, d.bi_valid = 0) : d.bi_valid >= 8 && (d.pending_buf[d.pending++] = d.bi_buf & 255, d.bi_buf >>= 8, d.bi_valid -= 8);
	}
	function Ye(d, D) {
		var I = D.dyn_tree, b = D.max_code, F = D.stat_desc.static_tree, s = D.stat_desc.has_stree, E = D.stat_desc.extra_bits, a = D.stat_desc.extra_base, p = D.stat_desc.max_length, A, f, x, w, S, H, $ = 0;
		for (w = 0; w <= B; w++) d.bl_count[w] = 0;
		for (I[d.heap[d.heap_max] * 2 + 1] = 0, A = d.heap_max + 1; A < T; A++) f = d.heap[A], w = I[I[f * 2 + 1] * 2 + 1] + 1, w > p && (w = p, $++), I[f * 2 + 1] = w, !(f > b) && (d.bl_count[w]++, S = 0, f >= a && (S = E[f - a]), H = I[f * 2], d.opt_len += H * (w + S), s && (d.static_len += H * (F[f * 2 + 1] + S)));
		if ($ !== 0) {
			do {
				for (w = p - 1; d.bl_count[w] === 0;) w--;
				d.bl_count[w]--, d.bl_count[w + 1] += 2, d.bl_count[p]--, $ -= 2;
			} while ($ > 0);
			for (w = p; w !== 0; w--) for (f = d.bl_count[w]; f !== 0;) x = d.heap[--A], !(x > b) && (I[x * 2 + 1] !== w && (d.opt_len += (w - I[x * 2 + 1]) * I[x * 2], I[x * 2 + 1] = w), f--);
		}
	}
	function Ne(d, D, I) {
		var b = new Array(B + 1), F = 0, s = 1, E;
		for (; s <= B; s++) b[s] = F = F + I[s - 1] << 1;
		for (E = 0; E <= D; E++) {
			var a = d[E * 2 + 1];
			a !== 0 && (d[E * 2] = _e(b[a]++, a));
		}
	}
	function fe() {
		var d, D, I, b, F, s = new Array(B + 1);
		for (I = 0, b = 0; b < m - 1; b++) for (oe[b] = I, d = 0; d < 1 << P[b]; d++) te[I++] = b;
		for (te[I - 1] = b, F = 0, b = 0; b < 16; b++) for (be[b] = F, d = 0; d < 1 << W[b]; d++) L[F++] = b;
		for (F >>= 7; b < _; b++) for (be[b] = F << 7, d = 0; d < 1 << W[b] - 7; d++) L[256 + F++] = b;
		for (D = 0; D <= B; D++) s[D] = 0;
		for (d = 0; d <= 143;) J[d * 2 + 1] = 8, d++, s[8]++;
		for (; d <= 255;) J[d * 2 + 1] = 9, d++, s[9]++;
		for (; d <= 279;) J[d * 2 + 1] = 7, d++, s[7]++;
		for (; d <= 287;) J[d * 2 + 1] = 8, d++, s[8]++;
		for (Ne(J, k + 1, s), d = 0; d < _; d++) K[d * 2 + 1] = 5, K[d * 2] = _e(d, 5);
		ve = new ke(J, P, y + 1, k, B), ge = new ke(K, W, 0, _, B), xe = new ke(new Array(0), Y, 0, N, R);
	}
	function Re(d) {
		for (var D = 0; D < k; D++) d.dyn_ltree[D * 2] = 0;
		for (D = 0; D < _; D++) d.dyn_dtree[D * 2] = 0;
		for (D = 0; D < N; D++) d.bl_tree[D * 2] = 0;
		d.dyn_ltree[U * 2] = 1, d.opt_len = d.static_len = 0, d.last_lit = d.matches = 0;
	}
	function Ve(d) {
		d.bi_valid > 8 ? de(d, d.bi_buf) : d.bi_valid > 0 && (d.pending_buf[d.pending++] = d.bi_buf), d.bi_buf = 0, d.bi_valid = 0;
	}
	function ce(d, D, I, b) {
		Ve(d), b && (de(d, I), de(d, ~I)), e.arraySet(d.pending_buf, d.window, D, I, d.pending), d.pending += I;
	}
	function ee(d, D, I, b) {
		var F = D * 2, s = I * 2;
		return d[F] < d[s] || d[F] === d[s] && b[D] <= b[I];
	}
	function Je(d, D, I) {
		for (var b = d.heap[I], F = I << 1; F <= d.heap_len && (F < d.heap_len && ee(D, d.heap[F + 1], d.heap[F], d.depth) && F++, !ee(D, b, d.heap[F], d.depth));) d.heap[I] = d.heap[F], I = F, F <<= 1;
		d.heap[I] = b;
	}
	function ct(d, D, I) {
		var b, F, s = 0, E, a;
		if (d.last_lit !== 0) do
			b = d.pending_buf[d.d_buf + s * 2] << 8 | d.pending_buf[d.d_buf + s * 2 + 1], F = d.pending_buf[d.l_buf + s], s++, b === 0 ? ie(d, F, D) : (E = te[F], ie(d, E + y + 1, D), a = P[E], a !== 0 && (F -= oe[E], Q(d, F, a)), b--, E = ue(b), ie(d, E, I), a = W[E], a !== 0 && (b -= be[E], Q(d, b, a)));
		while (s < d.last_lit);
		ie(d, U, D);
	}
	function ut(d, D) {
		var I = D.dyn_tree, b = D.stat_desc.static_tree, F = D.stat_desc.has_stree, s = D.stat_desc.elems, E, a, p = -1, A;
		for (d.heap_len = 0, d.heap_max = T, E = 0; E < s; E++) I[E * 2] !== 0 ? (d.heap[++d.heap_len] = p = E, d.depth[E] = 0) : I[E * 2 + 1] = 0;
		for (; d.heap_len < 2;) A = d.heap[++d.heap_len] = p < 2 ? ++p : 0, I[A * 2] = 1, d.depth[A] = 0, d.opt_len--, F && (d.static_len -= b[A * 2 + 1]);
		for (D.max_code = p, E = d.heap_len >> 1; E >= 1; E--) Je(d, I, E);
		A = s;
		do
			E = d.heap[1], d.heap[1] = d.heap[d.heap_len--], Je(d, I, 1), a = d.heap[1], d.heap[--d.heap_max] = E, d.heap[--d.heap_max] = a, I[A * 2] = I[E * 2] + I[a * 2], d.depth[A] = (d.depth[E] >= d.depth[a] ? d.depth[E] : d.depth[a]) + 1, I[E * 2 + 1] = I[a * 2 + 1] = A, d.heap[1] = A++, Je(d, I, 1);
		while (d.heap_len >= 2);
		d.heap[--d.heap_max] = d.heap[1], Ye(d, D), Ne(I, p, d.bl_count);
	}
	function We(d, D, I) {
		var b, F = -1, s, E = D[1], a = 0, p = 7, A = 4;
		for (E === 0 && (p = 138, A = 3), D[(I + 1) * 2 + 1] = 65535, b = 0; b <= I; b++) s = E, E = D[(b + 1) * 2 + 1], !(++a < p && s === E) && (a < A ? d.bl_tree[s * 2] += a : s !== 0 ? (s !== F && d.bl_tree[s * 2]++, d.bl_tree[q * 2]++) : a <= 10 ? d.bl_tree[j * 2]++ : d.bl_tree[V * 2]++, a = 0, F = s, E === 0 ? (p = 138, A = 3) : s === E ? (p = 6, A = 3) : (p = 7, A = 4));
	}
	function dt(d, D, I) {
		var b, F = -1, s, E = D[1], a = 0, p = 7, A = 4;
		for (E === 0 && (p = 138, A = 3), b = 0; b <= I; b++) if (s = E, E = D[(b + 1) * 2 + 1], !(++a < p && s === E)) {
			if (a < A) do
				ie(d, s, d.bl_tree);
			while (--a !== 0);
			else s !== 0 ? (s !== F && (ie(d, s, d.bl_tree), a--), ie(d, q, d.bl_tree), Q(d, a - 3, 2)) : a <= 10 ? (ie(d, j, d.bl_tree), Q(d, a - 3, 3)) : (ie(d, V, d.bl_tree), Q(d, a - 11, 7));
			a = 0, F = s, E === 0 ? (p = 138, A = 3) : s === E ? (p = 6, A = 3) : (p = 7, A = 4);
		}
	}
	function ht(d) {
		var D;
		for (We(d, d.dyn_ltree, d.l_desc.max_code), We(d, d.dyn_dtree, d.d_desc.max_code), ut(d, d.bl_desc), D = N - 1; D >= 3 && d.bl_tree[Z[D] * 2 + 1] === 0; D--);
		return d.opt_len += 3 * (D + 1) + 5 + 5 + 4, D;
	}
	function Qe(d, D, I, b) {
		var F;
		for (Q(d, D - 257, 5), Q(d, I - 1, 5), Q(d, b - 4, 4), F = 0; F < b; F++) Q(d, d.bl_tree[Z[F] * 2 + 1], 3);
		dt(d, d.dyn_ltree, D - 1), dt(d, d.dyn_dtree, I - 1);
	}
	function _t(d) {
		for (var D = 0xf3ffc07f, I = 0; I <= 31; I++, D >>>= 1) if (D & 1 && d.dyn_ltree[I * 2] !== 0) return n;
		if (d.dyn_ltree[18] !== 0 || d.dyn_ltree[20] !== 0 || d.dyn_ltree[26] !== 0) return i;
		for (I = 32; I < y; I++) if (d.dyn_ltree[I * 2] !== 0) return i;
		return n;
	}
	var vt = !1;
	function Ee(d) {
		vt || (fe(), vt = !0), d.l_desc = new he(d.dyn_ltree, ve), d.d_desc = new he(d.dyn_dtree, ge), d.bl_desc = new he(d.bl_tree, xe), d.bi_buf = 0, d.bi_valid = 0, Re(d);
	}
	function Ke(d, D, I, b) {
		Q(d, (h << 1) + (b ? 1 : 0), 3), ce(d, D, I, !0);
	}
	function xt(d) {
		Q(d, c << 1, 3), ie(d, U, J), Se(d);
	}
	function gt(d, D, I, b) {
		var F, s, E = 0;
		d.level > 0 ? (d.strm.data_type === o && (d.strm.data_type = _t(d)), ut(d, d.l_desc), ut(d, d.d_desc), E = ht(d), F = d.opt_len + 3 + 7 >>> 3, s = d.static_len + 3 + 7 >>> 3, s <= F && (F = s)) : F = s = I + 5, I + 4 <= F && D !== -1 ? Ke(d, D, I, b) : d.strategy === t || s === F ? (Q(d, (c << 1) + (b ? 1 : 0), 3), ct(d, J, K)) : (Q(d, (u << 1) + (b ? 1 : 0), 3), Qe(d, d.l_desc.max_code + 1, d.d_desc.max_code + 1, E + 1), ct(d, d.dyn_ltree, d.dyn_dtree)), Re(d), b && Ve(d);
	}
	function bt(d, D, I) {
		return d.pending_buf[d.d_buf + d.last_lit * 2] = D >>> 8 & 255, d.pending_buf[d.d_buf + d.last_lit * 2 + 1] = D & 255, d.pending_buf[d.l_buf + d.last_lit] = I & 255, d.last_lit++, D === 0 ? d.dyn_ltree[I * 2]++ : (d.matches++, D--, d.dyn_ltree[(te[I] + y + 1) * 2]++, d.dyn_dtree[ue(D) * 2]++), d.last_lit === d.lit_bufsize - 1;
	}
	r._tr_init = Ee, r._tr_stored_block = Ke, r._tr_flush_block = gt, r._tr_tally = bt, r._tr_align = xt;
})), po = Oe(((r, e) => {
	function t(n, i, o, l) {
		for (var h = n & 65535 | 0, c = n >>> 16 & 65535 | 0, u = 0; o !== 0;) {
			u = o > 2e3 ? 2e3 : o, o -= u;
			do
				h = h + i[l++] | 0, c = c + h | 0;
			while (--u);
			h %= 65521, c %= 65521;
		}
		return h | c << 16 | 0;
	}
	e.exports = t;
})), go = Oe(((r, e) => {
	function t() {
		for (var o, l = [], h = 0; h < 256; h++) {
			o = h;
			for (var c = 0; c < 8; c++) o = o & 1 ? 0xedb88320 ^ o >>> 1 : o >>> 1;
			l[h] = o;
		}
		return l;
	}
	var n = t();
	function i(o, l, h, c) {
		var u = n, v = c + h;
		o ^= -1;
		for (var g = c; g < v; g++) o = o >>> 8 ^ u[(o ^ l[g]) & 255];
		return o ^ -1;
	}
	e.exports = i;
})), ji = Oe(((r, e) => {
	e.exports = {
		2: "need dictionary",
		1: "stream end",
		0: "",
		"-1": "file error",
		"-2": "stream error",
		"-3": "data error",
		"-4": "insufficient memory",
		"-5": "buffer error",
		"-6": "incompatible version"
	};
})), cs = Oe(((r) => {
	var e = br(), t = hs(), n = po(), i = go(), o = ji(), l = 0, h = 1, c = 3, u = 4, v = 5, g = 0, m = 1, y = -2, k = -3, _ = -5, N = -1, T = 1, B = 2, C = 3, R = 4, U = 0, q = 2, j = 8, V = 9, P = 15, W = 8, Y = 286, Z = 30, X = 19, J = 2 * Y + 1, K = 15, L = 3, te = 258, oe = te + L + 1, be = 32, ke = 42, ve = 69, ge = 73, xe = 91, he = 103, ue = 113, de = 666, Q = 1, ie = 2, _e = 3, Se = 4, Ye = 3;
	function Ne(a, p) {
		return a.msg = o[p], p;
	}
	function fe(a) {
		return (a << 1) - (a > 4 ? 9 : 0);
	}
	function Re(a) {
		for (var p = a.length; --p >= 0;) a[p] = 0;
	}
	function Ve(a) {
		var p = a.state, A = p.pending;
		A > a.avail_out && (A = a.avail_out), A !== 0 && (e.arraySet(a.output, p.pending_buf, p.pending_out, A, a.next_out), a.next_out += A, p.pending_out += A, a.total_out += A, a.avail_out -= A, p.pending -= A, p.pending === 0 && (p.pending_out = 0));
	}
	function ce(a, p) {
		t._tr_flush_block(a, a.block_start >= 0 ? a.block_start : -1, a.strstart - a.block_start, p), a.block_start = a.strstart, Ve(a.strm);
	}
	function ee(a, p) {
		a.pending_buf[a.pending++] = p;
	}
	function Je(a, p) {
		a.pending_buf[a.pending++] = p >>> 8 & 255, a.pending_buf[a.pending++] = p & 255;
	}
	function ct(a, p, A, f) {
		var x = a.avail_in;
		return x > f && (x = f), x === 0 ? 0 : (a.avail_in -= x, e.arraySet(p, a.input, a.next_in, x, A), a.state.wrap === 1 ? a.adler = n(a.adler, p, x, A) : a.state.wrap === 2 && (a.adler = i(a.adler, p, x, A)), a.next_in += x, a.total_in += x, x);
	}
	function ut(a, p) {
		var A = a.max_chain_length, f = a.strstart, x, w, S = a.prev_length, H = a.nice_match, $ = a.strstart > a.w_size - oe ? a.strstart - (a.w_size - oe) : 0, M = a.window, rt = a.w_mask, Et = a.prev, se = a.strstart + te, ne = M[f + S - 1], ye = M[f + S];
		a.prev_length >= a.good_match && (A >>= 2), H > a.lookahead && (H = a.lookahead);
		do
			if (x = p, !(M[x + S] !== ye || M[x + S - 1] !== ne || M[x] !== M[f] || M[++x] !== M[f + 1])) {
				f += 2, x++;
				do;
				while (M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && M[++f] === M[++x] && f < se);
				if (w = te - (se - f), f = se - te, w > S) {
					if (a.match_start = p, S = w, w >= H) break;
					ne = M[f + S - 1], ye = M[f + S];
				}
			}
		while ((p = Et[p & rt]) > $ && --A !== 0);
		return S <= a.lookahead ? S : a.lookahead;
	}
	function We(a) {
		var p = a.w_size, A, f, x, w, S;
		do {
			if (w = a.window_size - a.lookahead - a.strstart, a.strstart >= p + (p - oe)) {
				e.arraySet(a.window, a.window, p, p, 0), a.match_start -= p, a.strstart -= p, a.block_start -= p, f = a.hash_size, A = f;
				do
					x = a.head[--A], a.head[A] = x >= p ? x - p : 0;
				while (--f);
				f = p, A = f;
				do
					x = a.prev[--A], a.prev[A] = x >= p ? x - p : 0;
				while (--f);
				w += p;
			}
			if (a.strm.avail_in === 0) break;
			if (f = ct(a.strm, a.window, a.strstart + a.lookahead, w), a.lookahead += f, a.lookahead + a.insert >= L) for (S = a.strstart - a.insert, a.ins_h = a.window[S], a.ins_h = (a.ins_h << a.hash_shift ^ a.window[S + 1]) & a.hash_mask; a.insert && (a.ins_h = (a.ins_h << a.hash_shift ^ a.window[S + L - 1]) & a.hash_mask, a.prev[S & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = S, S++, a.insert--, !(a.lookahead + a.insert < L)););
		} while (a.lookahead < oe && a.strm.avail_in !== 0);
	}
	function dt(a, p) {
		var A = 65535;
		for (A > a.pending_buf_size - 5 && (A = a.pending_buf_size - 5);;) {
			if (a.lookahead <= 1) {
				if (We(a), a.lookahead === 0 && p === l) return Q;
				if (a.lookahead === 0) break;
			}
			a.strstart += a.lookahead, a.lookahead = 0;
			var f = a.block_start + A;
			if ((a.strstart === 0 || a.strstart >= f) && (a.lookahead = a.strstart - f, a.strstart = f, ce(a, !1), a.strm.avail_out === 0) || a.strstart - a.block_start >= a.w_size - oe && (ce(a, !1), a.strm.avail_out === 0)) return Q;
		}
		return a.insert = 0, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : (a.strstart > a.block_start && (ce(a, !1), a.strm.avail_out), Q);
	}
	function ht(a, p) {
		for (var A, f;;) {
			if (a.lookahead < oe) {
				if (We(a), a.lookahead < oe && p === l) return Q;
				if (a.lookahead === 0) break;
			}
			if (A = 0, a.lookahead >= L && (a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + L - 1]) & a.hash_mask, A = a.prev[a.strstart & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = a.strstart), A !== 0 && a.strstart - A <= a.w_size - oe && (a.match_length = ut(a, A)), a.match_length >= L) if (f = t._tr_tally(a, a.strstart - a.match_start, a.match_length - L), a.lookahead -= a.match_length, a.match_length <= a.max_lazy_match && a.lookahead >= L) {
				a.match_length--;
				do
					a.strstart++, a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + L - 1]) & a.hash_mask, A = a.prev[a.strstart & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = a.strstart;
				while (--a.match_length !== 0);
				a.strstart++;
			} else a.strstart += a.match_length, a.match_length = 0, a.ins_h = a.window[a.strstart], a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + 1]) & a.hash_mask;
			else f = t._tr_tally(a, 0, a.window[a.strstart]), a.lookahead--, a.strstart++;
			if (f && (ce(a, !1), a.strm.avail_out === 0)) return Q;
		}
		return a.insert = a.strstart < L - 1 ? a.strstart : L - 1, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : a.last_lit && (ce(a, !1), a.strm.avail_out === 0) ? Q : ie;
	}
	function Qe(a, p) {
		for (var A, f, x;;) {
			if (a.lookahead < oe) {
				if (We(a), a.lookahead < oe && p === l) return Q;
				if (a.lookahead === 0) break;
			}
			if (A = 0, a.lookahead >= L && (a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + L - 1]) & a.hash_mask, A = a.prev[a.strstart & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = a.strstart), a.prev_length = a.match_length, a.prev_match = a.match_start, a.match_length = L - 1, A !== 0 && a.prev_length < a.max_lazy_match && a.strstart - A <= a.w_size - oe && (a.match_length = ut(a, A), a.match_length <= 5 && (a.strategy === T || a.match_length === L && a.strstart - a.match_start > 4096) && (a.match_length = L - 1)), a.prev_length >= L && a.match_length <= a.prev_length) {
				x = a.strstart + a.lookahead - L, f = t._tr_tally(a, a.strstart - 1 - a.prev_match, a.prev_length - L), a.lookahead -= a.prev_length - 1, a.prev_length -= 2;
				do
					++a.strstart <= x && (a.ins_h = (a.ins_h << a.hash_shift ^ a.window[a.strstart + L - 1]) & a.hash_mask, A = a.prev[a.strstart & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = a.strstart);
				while (--a.prev_length !== 0);
				if (a.match_available = 0, a.match_length = L - 1, a.strstart++, f && (ce(a, !1), a.strm.avail_out === 0)) return Q;
			} else if (a.match_available) {
				if (f = t._tr_tally(a, 0, a.window[a.strstart - 1]), f && ce(a, !1), a.strstart++, a.lookahead--, a.strm.avail_out === 0) return Q;
			} else a.match_available = 1, a.strstart++, a.lookahead--;
		}
		return a.match_available && (f = t._tr_tally(a, 0, a.window[a.strstart - 1]), a.match_available = 0), a.insert = a.strstart < L - 1 ? a.strstart : L - 1, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : a.last_lit && (ce(a, !1), a.strm.avail_out === 0) ? Q : ie;
	}
	function _t(a, p) {
		for (var A, f, x, w, S = a.window;;) {
			if (a.lookahead <= te) {
				if (We(a), a.lookahead <= te && p === l) return Q;
				if (a.lookahead === 0) break;
			}
			if (a.match_length = 0, a.lookahead >= L && a.strstart > 0 && (x = a.strstart - 1, f = S[x], f === S[++x] && f === S[++x] && f === S[++x])) {
				w = a.strstart + te;
				do;
				while (f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && f === S[++x] && x < w);
				a.match_length = te - (w - x), a.match_length > a.lookahead && (a.match_length = a.lookahead);
			}
			if (a.match_length >= L ? (A = t._tr_tally(a, 1, a.match_length - L), a.lookahead -= a.match_length, a.strstart += a.match_length, a.match_length = 0) : (A = t._tr_tally(a, 0, a.window[a.strstart]), a.lookahead--, a.strstart++), A && (ce(a, !1), a.strm.avail_out === 0)) return Q;
		}
		return a.insert = 0, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : a.last_lit && (ce(a, !1), a.strm.avail_out === 0) ? Q : ie;
	}
	function vt(a, p) {
		for (var A;;) {
			if (a.lookahead === 0 && (We(a), a.lookahead === 0)) {
				if (p === l) return Q;
				break;
			}
			if (a.match_length = 0, A = t._tr_tally(a, 0, a.window[a.strstart]), a.lookahead--, a.strstart++, A && (ce(a, !1), a.strm.avail_out === 0)) return Q;
		}
		return a.insert = 0, p === u ? (ce(a, !0), a.strm.avail_out === 0 ? _e : Se) : a.last_lit && (ce(a, !1), a.strm.avail_out === 0) ? Q : ie;
	}
	function Ee(a, p, A, f, x) {
		this.good_length = a, this.max_lazy = p, this.nice_length = A, this.max_chain = f, this.func = x;
	}
	var Ke = [
		new Ee(0, 0, 0, 0, dt),
		new Ee(4, 4, 8, 4, ht),
		new Ee(4, 5, 16, 8, ht),
		new Ee(4, 6, 32, 32, ht),
		new Ee(4, 4, 16, 16, Qe),
		new Ee(8, 16, 32, 32, Qe),
		new Ee(8, 16, 128, 128, Qe),
		new Ee(8, 32, 128, 256, Qe),
		new Ee(32, 128, 258, 1024, Qe),
		new Ee(32, 258, 258, 4096, Qe)
	];
	function xt(a) {
		a.window_size = 2 * a.w_size, Re(a.head), a.max_lazy_match = Ke[a.level].max_lazy, a.good_match = Ke[a.level].good_length, a.nice_match = Ke[a.level].nice_length, a.max_chain_length = Ke[a.level].max_chain, a.strstart = 0, a.block_start = 0, a.lookahead = 0, a.insert = 0, a.match_length = a.prev_length = L - 1, a.match_available = 0, a.ins_h = 0;
	}
	function gt() {
		this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = j, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new e.Buf16(J * 2), this.dyn_dtree = new e.Buf16((2 * Z + 1) * 2), this.bl_tree = new e.Buf16((2 * X + 1) * 2), Re(this.dyn_ltree), Re(this.dyn_dtree), Re(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new e.Buf16(K + 1), this.heap = new e.Buf16(2 * Y + 1), Re(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new e.Buf16(2 * Y + 1), Re(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
	}
	function bt(a) {
		var p;
		return !a || !a.state ? Ne(a, y) : (a.total_in = a.total_out = 0, a.data_type = q, p = a.state, p.pending = 0, p.pending_out = 0, p.wrap < 0 && (p.wrap = -p.wrap), p.status = p.wrap ? ke : ue, a.adler = p.wrap === 2 ? 0 : 1, p.last_flush = l, t._tr_init(p), g);
	}
	function d(a) {
		var p = bt(a);
		return p === g && xt(a.state), p;
	}
	function D(a, p) {
		return !a || !a.state || a.state.wrap !== 2 ? y : (a.state.gzhead = p, g);
	}
	function I(a, p, A, f, x, w) {
		if (!a) return y;
		var S = 1;
		if (p === N && (p = 6), f < 0 ? (S = 0, f = -f) : f > 15 && (S = 2, f -= 16), x < 1 || x > V || A !== j || f < 8 || f > 15 || p < 0 || p > 9 || w < 0 || w > R) return Ne(a, y);
		f === 8 && (f = 9);
		var H = new gt();
		return a.state = H, H.strm = a, H.wrap = S, H.gzhead = null, H.w_bits = f, H.w_size = 1 << H.w_bits, H.w_mask = H.w_size - 1, H.hash_bits = x + 7, H.hash_size = 1 << H.hash_bits, H.hash_mask = H.hash_size - 1, H.hash_shift = ~~((H.hash_bits + L - 1) / L), H.window = new e.Buf8(H.w_size * 2), H.head = new e.Buf16(H.hash_size), H.prev = new e.Buf16(H.w_size), H.lit_bufsize = 1 << x + 6, H.pending_buf_size = H.lit_bufsize * 4, H.pending_buf = new e.Buf8(H.pending_buf_size), H.d_buf = 1 * H.lit_bufsize, H.l_buf = 3 * H.lit_bufsize, H.level = p, H.strategy = w, H.method = A, d(a);
	}
	function b(a, p) {
		return I(a, p, j, P, W, U);
	}
	function F(a, p) {
		var A, f, x, w;
		if (!a || !a.state || p > v || p < 0) return a ? Ne(a, y) : y;
		if (f = a.state, !a.output || !a.input && a.avail_in !== 0 || f.status === de && p !== u) return Ne(a, a.avail_out === 0 ? _ : y);
		if (f.strm = a, A = f.last_flush, f.last_flush = p, f.status === ke) if (f.wrap === 2) a.adler = 0, ee(f, 31), ee(f, 139), ee(f, 8), f.gzhead ? (ee(f, (f.gzhead.text ? 1 : 0) + (f.gzhead.hcrc ? 2 : 0) + (f.gzhead.extra ? 4 : 0) + (f.gzhead.name ? 8 : 0) + (f.gzhead.comment ? 16 : 0)), ee(f, f.gzhead.time & 255), ee(f, f.gzhead.time >> 8 & 255), ee(f, f.gzhead.time >> 16 & 255), ee(f, f.gzhead.time >> 24 & 255), ee(f, f.level === 9 ? 2 : f.strategy >= B || f.level < 2 ? 4 : 0), ee(f, f.gzhead.os & 255), f.gzhead.extra && f.gzhead.extra.length && (ee(f, f.gzhead.extra.length & 255), ee(f, f.gzhead.extra.length >> 8 & 255)), f.gzhead.hcrc && (a.adler = i(a.adler, f.pending_buf, f.pending, 0)), f.gzindex = 0, f.status = ve) : (ee(f, 0), ee(f, 0), ee(f, 0), ee(f, 0), ee(f, 0), ee(f, f.level === 9 ? 2 : f.strategy >= B || f.level < 2 ? 4 : 0), ee(f, Ye), f.status = ue);
		else {
			var S = j + (f.w_bits - 8 << 4) << 8, H = -1;
			f.strategy >= B || f.level < 2 ? H = 0 : f.level < 6 ? H = 1 : f.level === 6 ? H = 2 : H = 3, S |= H << 6, f.strstart !== 0 && (S |= be), S += 31 - S % 31, f.status = ue, Je(f, S), f.strstart !== 0 && (Je(f, a.adler >>> 16), Je(f, a.adler & 65535)), a.adler = 1;
		}
		if (f.status === ve) if (f.gzhead.extra) {
			for (x = f.pending; f.gzindex < (f.gzhead.extra.length & 65535) && !(f.pending === f.pending_buf_size && (f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), Ve(a), x = f.pending, f.pending === f.pending_buf_size));) ee(f, f.gzhead.extra[f.gzindex] & 255), f.gzindex++;
			f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), f.gzindex === f.gzhead.extra.length && (f.gzindex = 0, f.status = ge);
		} else f.status = ge;
		if (f.status === ge) if (f.gzhead.name) {
			x = f.pending;
			do {
				if (f.pending === f.pending_buf_size && (f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), Ve(a), x = f.pending, f.pending === f.pending_buf_size)) {
					w = 1;
					break;
				}
				f.gzindex < f.gzhead.name.length ? w = f.gzhead.name.charCodeAt(f.gzindex++) & 255 : w = 0, ee(f, w);
			} while (w !== 0);
			f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), w === 0 && (f.gzindex = 0, f.status = xe);
		} else f.status = xe;
		if (f.status === xe) if (f.gzhead.comment) {
			x = f.pending;
			do {
				if (f.pending === f.pending_buf_size && (f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), Ve(a), x = f.pending, f.pending === f.pending_buf_size)) {
					w = 1;
					break;
				}
				f.gzindex < f.gzhead.comment.length ? w = f.gzhead.comment.charCodeAt(f.gzindex++) & 255 : w = 0, ee(f, w);
			} while (w !== 0);
			f.gzhead.hcrc && f.pending > x && (a.adler = i(a.adler, f.pending_buf, f.pending - x, x)), w === 0 && (f.status = he);
		} else f.status = he;
		if (f.status === he && (f.gzhead.hcrc ? (f.pending + 2 > f.pending_buf_size && Ve(a), f.pending + 2 <= f.pending_buf_size && (ee(f, a.adler & 255), ee(f, a.adler >> 8 & 255), a.adler = 0, f.status = ue)) : f.status = ue), f.pending !== 0) {
			if (Ve(a), a.avail_out === 0) return f.last_flush = -1, g;
		} else if (a.avail_in === 0 && fe(p) <= fe(A) && p !== u) return Ne(a, _);
		if (f.status === de && a.avail_in !== 0) return Ne(a, _);
		if (a.avail_in !== 0 || f.lookahead !== 0 || p !== l && f.status !== de) {
			var $ = f.strategy === B ? vt(f, p) : f.strategy === C ? _t(f, p) : Ke[f.level].func(f, p);
			if (($ === _e || $ === Se) && (f.status = de), $ === Q || $ === _e) return a.avail_out === 0 && (f.last_flush = -1), g;
			if ($ === ie && (p === h ? t._tr_align(f) : p !== v && (t._tr_stored_block(f, 0, 0, !1), p === c && (Re(f.head), f.lookahead === 0 && (f.strstart = 0, f.block_start = 0, f.insert = 0))), Ve(a), a.avail_out === 0)) return f.last_flush = -1, g;
		}
		return p !== u ? g : f.wrap <= 0 ? m : (f.wrap === 2 ? (ee(f, a.adler & 255), ee(f, a.adler >> 8 & 255), ee(f, a.adler >> 16 & 255), ee(f, a.adler >> 24 & 255), ee(f, a.total_in & 255), ee(f, a.total_in >> 8 & 255), ee(f, a.total_in >> 16 & 255), ee(f, a.total_in >> 24 & 255)) : (Je(f, a.adler >>> 16), Je(f, a.adler & 65535)), Ve(a), f.wrap > 0 && (f.wrap = -f.wrap), f.pending !== 0 ? g : m);
	}
	function s(a) {
		var p;
		return !a || !a.state ? y : (p = a.state.status, p !== ke && p !== ve && p !== ge && p !== xe && p !== he && p !== ue && p !== de ? Ne(a, y) : (a.state = null, p === ue ? Ne(a, k) : g));
	}
	function E(a, p) {
		var A = p.length, f, x, w, S, H, $, M, rt;
		if (!a || !a.state || (f = a.state, S = f.wrap, S === 2 || S === 1 && f.status !== ke || f.lookahead)) return y;
		for (S === 1 && (a.adler = n(a.adler, p, A, 0)), f.wrap = 0, A >= f.w_size && (S === 0 && (Re(f.head), f.strstart = 0, f.block_start = 0, f.insert = 0), rt = new e.Buf8(f.w_size), e.arraySet(rt, p, A - f.w_size, f.w_size, 0), p = rt, A = f.w_size), H = a.avail_in, $ = a.next_in, M = a.input, a.avail_in = A, a.next_in = 0, a.input = p, We(f); f.lookahead >= L;) {
			x = f.strstart, w = f.lookahead - (L - 1);
			do
				f.ins_h = (f.ins_h << f.hash_shift ^ f.window[x + L - 1]) & f.hash_mask, f.prev[x & f.w_mask] = f.head[f.ins_h], f.head[f.ins_h] = x, x++;
			while (--w);
			f.strstart = x, f.lookahead = L - 1, We(f);
		}
		return f.strstart += f.lookahead, f.block_start = f.strstart, f.insert = f.lookahead, f.lookahead = 0, f.match_length = f.prev_length = L - 1, f.match_available = 0, a.next_in = $, a.input = M, a.avail_in = H, f.wrap = S, g;
	}
	r.deflateInit = b, r.deflateInit2 = I, r.deflateReset = d, r.deflateResetKeep = bt, r.deflateSetHeader = D, r.deflate = F, r.deflateEnd = s, r.deflateSetDictionary = E, r.deflateInfo = "pako deflate (from Nodeca project)";
})), bo = Oe(((r) => {
	var e = br(), t = !0, n = !0;
	try {
		String.fromCharCode.apply(null, [0]);
	} catch {
		t = !1;
	}
	try {
		String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1));
	} catch {
		n = !1;
	}
	for (var i = new e.Buf8(256), o = 0; o < 256; o++) i[o] = o >= 252 ? 6 : o >= 248 ? 5 : o >= 240 ? 4 : o >= 224 ? 3 : o >= 192 ? 2 : 1;
	i[254] = i[254] = 1, r.string2buf = function(h) {
		var c, u, v, g, m, y = h.length, k = 0;
		for (g = 0; g < y; g++) u = h.charCodeAt(g), (u & 64512) === 55296 && g + 1 < y && (v = h.charCodeAt(g + 1), (v & 64512) === 56320 && (u = 65536 + (u - 55296 << 10) + (v - 56320), g++)), k += u < 128 ? 1 : u < 2048 ? 2 : u < 65536 ? 3 : 4;
		for (c = new e.Buf8(k), m = 0, g = 0; m < k; g++) u = h.charCodeAt(g), (u & 64512) === 55296 && g + 1 < y && (v = h.charCodeAt(g + 1), (v & 64512) === 56320 && (u = 65536 + (u - 55296 << 10) + (v - 56320), g++)), u < 128 ? c[m++] = u : u < 2048 ? (c[m++] = 192 | u >>> 6, c[m++] = 128 | u & 63) : u < 65536 ? (c[m++] = 224 | u >>> 12, c[m++] = 128 | u >>> 6 & 63, c[m++] = 128 | u & 63) : (c[m++] = 240 | u >>> 18, c[m++] = 128 | u >>> 12 & 63, c[m++] = 128 | u >>> 6 & 63, c[m++] = 128 | u & 63);
		return c;
	};
	function l(h, c) {
		if (c < 65534 && (h.subarray && n || !h.subarray && t)) return String.fromCharCode.apply(null, e.shrinkBuf(h, c));
		for (var u = "", v = 0; v < c; v++) u += String.fromCharCode(h[v]);
		return u;
	}
	r.buf2binstring = function(h) {
		return l(h, h.length);
	}, r.binstring2buf = function(h) {
		for (var c = new e.Buf8(h.length), u = 0, v = c.length; u < v; u++) c[u] = h.charCodeAt(u);
		return c;
	}, r.buf2string = function(h, c) {
		var u, v, g, m, y = c || h.length, k = new Array(y * 2);
		for (v = 0, u = 0; u < y;) {
			if (g = h[u++], g < 128) {
				k[v++] = g;
				continue;
			}
			if (m = i[g], m > 4) {
				k[v++] = 65533, u += m - 1;
				continue;
			}
			for (g &= m === 2 ? 31 : m === 3 ? 15 : 7; m > 1 && u < y;) g = g << 6 | h[u++] & 63, m--;
			if (m > 1) {
				k[v++] = 65533;
				continue;
			}
			g < 65536 ? k[v++] = g : (g -= 65536, k[v++] = 55296 | g >> 10 & 1023, k[v++] = 56320 | g & 1023);
		}
		return l(k, v);
	}, r.utf8border = function(h, c) {
		var u;
		for (c = c || h.length, c > h.length && (c = h.length), u = c - 1; u >= 0 && (h[u] & 192) === 128;) u--;
		return u < 0 || u === 0 ? c : u + i[h[u]] > c ? u : c;
	};
})), yo = Oe(((r, e) => {
	function t() {
		this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
	}
	e.exports = t;
})), ds = Oe(((r) => {
	var e = cs(), t = br(), n = bo(), i = ji(), o = yo(), l = Object.prototype.toString, h = 0, c = 4, u = 0, v = 1, g = 2, m = -1, y = 0, k = 8;
	function _(C) {
		if (!(this instanceof _)) return new _(C);
		this.options = t.assign({
			level: m,
			method: k,
			chunkSize: 16384,
			windowBits: 15,
			memLevel: 8,
			strategy: y,
			to: ""
		}, C || {});
		var R = this.options;
		R.raw && R.windowBits > 0 ? R.windowBits = -R.windowBits : R.gzip && R.windowBits > 0 && R.windowBits < 16 && (R.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new o(), this.strm.avail_out = 0;
		var U = e.deflateInit2(this.strm, R.level, R.method, R.windowBits, R.memLevel, R.strategy);
		if (U !== u) throw new Error(i[U]);
		if (R.header && e.deflateSetHeader(this.strm, R.header), R.dictionary) {
			var q;
			if (typeof R.dictionary == "string" ? q = n.string2buf(R.dictionary) : l.call(R.dictionary) === "[object ArrayBuffer]" ? q = new Uint8Array(R.dictionary) : q = R.dictionary, U = e.deflateSetDictionary(this.strm, q), U !== u) throw new Error(i[U]);
			this._dict_set = !0;
		}
	}
	_.prototype.push = function(C, R) {
		var U = this.strm, q = this.options.chunkSize, j, V;
		if (this.ended) return !1;
		V = R === ~~R ? R : R === !0 ? c : h, typeof C == "string" ? U.input = n.string2buf(C) : l.call(C) === "[object ArrayBuffer]" ? U.input = new Uint8Array(C) : U.input = C, U.next_in = 0, U.avail_in = U.input.length;
		do {
			if (U.avail_out === 0 && (U.output = new t.Buf8(q), U.next_out = 0, U.avail_out = q), j = e.deflate(U, V), j !== v && j !== u) return this.onEnd(j), this.ended = !0, !1;
			(U.avail_out === 0 || U.avail_in === 0 && (V === c || V === g)) && (this.options.to === "string" ? this.onData(n.buf2binstring(t.shrinkBuf(U.output, U.next_out))) : this.onData(t.shrinkBuf(U.output, U.next_out)));
		} while ((U.avail_in > 0 || U.avail_out === 0) && j !== v);
		return V === c ? (j = e.deflateEnd(this.strm), this.onEnd(j), this.ended = !0, j === u) : (V === g && (this.onEnd(u), U.avail_out = 0), !0);
	}, _.prototype.onData = function(C) {
		this.chunks.push(C);
	}, _.prototype.onEnd = function(C) {
		C === u && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = t.flattenChunks(this.chunks)), this.chunks = [], this.err = C, this.msg = this.strm.msg;
	};
	function N(C, R) {
		var U = new _(R);
		if (U.push(C, !0), U.err) throw U.msg || i[U.err];
		return U.result;
	}
	function T(C, R) {
		return R = R || {}, R.raw = !0, N(C, R);
	}
	function B(C, R) {
		return R = R || {}, R.gzip = !0, N(C, R);
	}
	r.Deflate = _, r.deflate = N, r.deflateRaw = T, r.gzip = B;
})), vs = Oe(((r, e) => {
	var t = 30, n = 12;
	e.exports = function(o, l) {
		var h = o.state, c = o.next_in, u, v, g, m, y, k, _, N, T, B, C, R, U, q, j, V, P, W, Y, Z, X, J = o.input, K;
		u = c + (o.avail_in - 5), v = o.next_out, K = o.output, g = v - (l - o.avail_out), m = v + (o.avail_out - 257), y = h.dmax, k = h.wsize, _ = h.whave, N = h.wnext, T = h.window, B = h.hold, C = h.bits, R = h.lencode, U = h.distcode, q = (1 << h.lenbits) - 1, j = (1 << h.distbits) - 1;
		e: do {
			C < 15 && (B += J[c++] << C, C += 8, B += J[c++] << C, C += 8), V = R[B & q];
			t: for (;;) {
				if (P = V >>> 24, B >>>= P, C -= P, P = V >>> 16 & 255, P === 0) K[v++] = V & 65535;
				else if (P & 16) {
					W = V & 65535, P &= 15, P && (C < P && (B += J[c++] << C, C += 8), W += B & (1 << P) - 1, B >>>= P, C -= P), C < 15 && (B += J[c++] << C, C += 8, B += J[c++] << C, C += 8), V = U[B & j];
					r: for (;;) {
						if (P = V >>> 24, B >>>= P, C -= P, P = V >>> 16 & 255, P & 16) {
							if (Y = V & 65535, P &= 15, C < P && (B += J[c++] << C, C += 8, C < P && (B += J[c++] << C, C += 8)), Y += B & (1 << P) - 1, Y > y) {
								o.msg = "invalid distance too far back", h.mode = t;
								break e;
							}
							if (B >>>= P, C -= P, P = v - g, Y > P) {
								if (P = Y - P, P > _ && h.sane) {
									o.msg = "invalid distance too far back", h.mode = t;
									break e;
								}
								if (Z = 0, X = T, N === 0) {
									if (Z += k - P, P < W) {
										W -= P;
										do
											K[v++] = T[Z++];
										while (--P);
										Z = v - Y, X = K;
									}
								} else if (N < P) {
									if (Z += k + N - P, P -= N, P < W) {
										W -= P;
										do
											K[v++] = T[Z++];
										while (--P);
										if (Z = 0, N < W) {
											P = N, W -= P;
											do
												K[v++] = T[Z++];
											while (--P);
											Z = v - Y, X = K;
										}
									}
								} else if (Z += N - P, P < W) {
									W -= P;
									do
										K[v++] = T[Z++];
									while (--P);
									Z = v - Y, X = K;
								}
								for (; W > 2;) K[v++] = X[Z++], K[v++] = X[Z++], K[v++] = X[Z++], W -= 3;
								W && (K[v++] = X[Z++], W > 1 && (K[v++] = X[Z++]));
							} else {
								Z = v - Y;
								do
									K[v++] = K[Z++], K[v++] = K[Z++], K[v++] = K[Z++], W -= 3;
								while (W > 2);
								W && (K[v++] = K[Z++], W > 1 && (K[v++] = K[Z++]));
							}
						} else if ((P & 64) === 0) {
							V = U[(V & 65535) + (B & (1 << P) - 1)];
							continue r;
						} else {
							o.msg = "invalid distance code", h.mode = t;
							break e;
						}
						break;
					}
				} else if ((P & 64) === 0) {
					V = R[(V & 65535) + (B & (1 << P) - 1)];
					continue t;
				} else if (P & 32) {
					h.mode = n;
					break e;
				} else {
					o.msg = "invalid literal/length code", h.mode = t;
					break e;
				}
				break;
			}
		} while (c < u && v < m);
		W = C >> 3, c -= W, C -= W << 3, B &= (1 << C) - 1, o.next_in = c, o.next_out = v, o.avail_in = c < u ? 5 + (u - c) : 5 - (c - u), o.avail_out = v < m ? 257 + (m - v) : 257 - (v - m), h.hold = B, h.bits = C;
	};
})), ps = Oe(((r, e) => {
	var t = br(), n = 15, i = 852, o = 592, l = 0, h = 1, c = 2, u = [
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		13,
		15,
		17,
		19,
		23,
		27,
		31,
		35,
		43,
		51,
		59,
		67,
		83,
		99,
		115,
		131,
		163,
		195,
		227,
		258,
		0,
		0
	], v = [
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		17,
		17,
		17,
		17,
		18,
		18,
		18,
		18,
		19,
		19,
		19,
		19,
		20,
		20,
		20,
		20,
		21,
		21,
		21,
		21,
		16,
		72,
		78
	], g = [
		1,
		2,
		3,
		4,
		5,
		7,
		9,
		13,
		17,
		25,
		33,
		49,
		65,
		97,
		129,
		193,
		257,
		385,
		513,
		769,
		1025,
		1537,
		2049,
		3073,
		4097,
		6145,
		8193,
		12289,
		16385,
		24577,
		0,
		0
	], m = [
		16,
		16,
		16,
		16,
		17,
		17,
		18,
		18,
		19,
		19,
		20,
		20,
		21,
		21,
		22,
		22,
		23,
		23,
		24,
		24,
		25,
		25,
		26,
		26,
		27,
		27,
		28,
		28,
		29,
		29,
		64,
		64
	];
	e.exports = function(k, _, N, T, B, C, R, U) {
		var q = U.bits, j = 0, V = 0, P = 0, W = 0, Y = 0, Z = 0, X = 0, J = 0, K = 0, L = 0, te, oe, be, ke, ve, ge = null, xe = 0, he, ue = new t.Buf16(n + 1), de = new t.Buf16(n + 1), Q = null, ie = 0, _e, Se, Ye;
		for (j = 0; j <= n; j++) ue[j] = 0;
		for (V = 0; V < T; V++) ue[_[N + V]]++;
		for (Y = q, W = n; W >= 1 && ue[W] === 0; W--);
		if (Y > W && (Y = W), W === 0) return B[C++] = 20971520, B[C++] = 20971520, U.bits = 1, 0;
		for (P = 1; P < W && ue[P] === 0; P++);
		for (Y < P && (Y = P), J = 1, j = 1; j <= n; j++) if (J <<= 1, J -= ue[j], J < 0) return -1;
		if (J > 0 && (k === l || W !== 1)) return -1;
		for (de[1] = 0, j = 1; j < n; j++) de[j + 1] = de[j] + ue[j];
		for (V = 0; V < T; V++) _[N + V] !== 0 && (R[de[_[N + V]]++] = V);
		if (k === l ? (ge = Q = R, he = 19) : k === h ? (ge = u, xe -= 257, Q = v, ie -= 257, he = 256) : (ge = g, Q = m, he = -1), L = 0, V = 0, j = P, ve = C, Z = Y, X = 0, be = -1, K = 1 << Y, ke = K - 1, k === h && K > i || k === c && K > o) return 1;
		for (;;) {
			_e = j - X, R[V] < he ? (Se = 0, Ye = R[V]) : R[V] > he ? (Se = Q[ie + R[V]], Ye = ge[xe + R[V]]) : (Se = 96, Ye = 0), te = 1 << j - X, oe = 1 << Z, P = oe;
			do
				oe -= te, B[ve + (L >> X) + oe] = _e << 24 | Se << 16 | Ye | 0;
			while (oe !== 0);
			for (te = 1 << j - 1; L & te;) te >>= 1;
			if (te !== 0 ? (L &= te - 1, L += te) : L = 0, V++, --ue[j] === 0) {
				if (j === W) break;
				j = _[N + R[V]];
			}
			if (j > Y && (L & ke) !== be) {
				for (X === 0 && (X = Y), ve += P, Z = j - X, J = 1 << Z; Z + X < W && (J -= ue[Z + X], !(J <= 0));) Z++, J <<= 1;
				if (K += 1 << Z, k === h && K > i || k === c && K > o) return 1;
				be = L & ke, B[be] = Y << 24 | Z << 16 | ve - C | 0;
			}
		}
		return L !== 0 && (B[ve + L] = j - X << 24 | 4194304), U.bits = Y, 0;
	};
})), gs = Oe(((r) => {
	var e = br(), t = po(), n = go(), i = vs(), o = ps(), l = 0, h = 1, c = 2, u = 4, v = 5, g = 6, m = 0, y = 1, k = 2, _ = -2, N = -3, T = -4, B = -5, C = 8, R = 1, U = 2, q = 3, j = 4, V = 5, P = 6, W = 7, Y = 8, Z = 9, X = 10, J = 11, K = 12, L = 13, te = 14, oe = 15, be = 16, ke = 17, ve = 18, ge = 19, xe = 20, he = 21, ue = 22, de = 23, Q = 24, ie = 25, _e = 26, Se = 27, Ye = 28, Ne = 29, fe = 30, Re = 31, Ve = 32, ce = 852, ee = 592, Je = 15;
	function ct(b) {
		return (b >>> 24 & 255) + (b >>> 8 & 65280) + ((b & 65280) << 8) + ((b & 255) << 24);
	}
	function ut() {
		this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new e.Buf16(320), this.work = new e.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
	}
	function We(b) {
		var F;
		return !b || !b.state ? _ : (F = b.state, b.total_in = b.total_out = F.total = 0, b.msg = "", F.wrap && (b.adler = F.wrap & 1), F.mode = R, F.last = 0, F.havedict = 0, F.dmax = 32768, F.head = null, F.hold = 0, F.bits = 0, F.lencode = F.lendyn = new e.Buf32(ce), F.distcode = F.distdyn = new e.Buf32(ee), F.sane = 1, F.back = -1, m);
	}
	function dt(b) {
		var F;
		return !b || !b.state ? _ : (F = b.state, F.wsize = 0, F.whave = 0, F.wnext = 0, We(b));
	}
	function ht(b, F) {
		var s, E;
		return !b || !b.state || (E = b.state, F < 0 ? (s = 0, F = -F) : (s = (F >> 4) + 1, F < 48 && (F &= 15)), F && (F < 8 || F > 15)) ? _ : (E.window !== null && E.wbits !== F && (E.window = null), E.wrap = s, E.wbits = F, dt(b));
	}
	function Qe(b, F) {
		var s, E;
		return b ? (E = new ut(), b.state = E, E.window = null, s = ht(b, F), s !== m && (b.state = null), s) : _;
	}
	function _t(b) {
		return Qe(b, Je);
	}
	var vt = !0, Ee, Ke;
	function xt(b) {
		if (vt) {
			var F;
			for (Ee = new e.Buf32(512), Ke = new e.Buf32(32), F = 0; F < 144;) b.lens[F++] = 8;
			for (; F < 256;) b.lens[F++] = 9;
			for (; F < 280;) b.lens[F++] = 7;
			for (; F < 288;) b.lens[F++] = 8;
			for (o(h, b.lens, 0, 288, Ee, 0, b.work, { bits: 9 }), F = 0; F < 32;) b.lens[F++] = 5;
			o(c, b.lens, 0, 32, Ke, 0, b.work, { bits: 5 }), vt = !1;
		}
		b.lencode = Ee, b.lenbits = 9, b.distcode = Ke, b.distbits = 5;
	}
	function gt(b, F, s, E) {
		var a, p = b.state;
		return p.window === null && (p.wsize = 1 << p.wbits, p.wnext = 0, p.whave = 0, p.window = new e.Buf8(p.wsize)), E >= p.wsize ? (e.arraySet(p.window, F, s - p.wsize, p.wsize, 0), p.wnext = 0, p.whave = p.wsize) : (a = p.wsize - p.wnext, a > E && (a = E), e.arraySet(p.window, F, s - E, a, p.wnext), E -= a, E ? (e.arraySet(p.window, F, s - E, E, 0), p.wnext = E, p.whave = p.wsize) : (p.wnext += a, p.wnext === p.wsize && (p.wnext = 0), p.whave < p.wsize && (p.whave += a))), 0;
	}
	function bt(b, F) {
		var s, E, a, p, A, f, x, w, S, H, $, M, rt, Et, se = 0, ne, ye, qe, Ie, Rt, Pt, pe, Ze, Fe = new e.Buf8(4), ft, nt, ar = [
			16,
			17,
			18,
			0,
			8,
			7,
			9,
			6,
			10,
			5,
			11,
			4,
			12,
			3,
			13,
			2,
			14,
			1,
			15
		];
		if (!b || !b.state || !b.output || !b.input && b.avail_in !== 0) return _;
		s = b.state, s.mode === K && (s.mode = L), A = b.next_out, a = b.output, x = b.avail_out, p = b.next_in, E = b.input, f = b.avail_in, w = s.hold, S = s.bits, H = f, $ = x, Ze = m;
		e: for (;;) switch (s.mode) {
			case R:
				if (s.wrap === 0) {
					s.mode = L;
					break;
				}
				for (; S < 16;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if (s.wrap & 2 && w === 35615) {
					s.check = 0, Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, s.check = n(s.check, Fe, 2, 0), w = 0, S = 0, s.mode = U;
					break;
				}
				if (s.flags = 0, s.head && (s.head.done = !1), !(s.wrap & 1) || (((w & 255) << 8) + (w >> 8)) % 31) {
					b.msg = "incorrect header check", s.mode = fe;
					break;
				}
				if ((w & 15) !== C) {
					b.msg = "unknown compression method", s.mode = fe;
					break;
				}
				if (w >>>= 4, S -= 4, pe = (w & 15) + 8, s.wbits === 0) s.wbits = pe;
				else if (pe > s.wbits) {
					b.msg = "invalid window size", s.mode = fe;
					break;
				}
				s.dmax = 1 << pe, b.adler = s.check = 1, s.mode = w & 512 ? X : K, w = 0, S = 0;
				break;
			case U:
				for (; S < 16;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if (s.flags = w, (s.flags & 255) !== C) {
					b.msg = "unknown compression method", s.mode = fe;
					break;
				}
				if (s.flags & 57344) {
					b.msg = "unknown header flags set", s.mode = fe;
					break;
				}
				s.head && (s.head.text = w >> 8 & 1), s.flags & 512 && (Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, s.check = n(s.check, Fe, 2, 0)), w = 0, S = 0, s.mode = q;
			case q:
				for (; S < 32;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				s.head && (s.head.time = w), s.flags & 512 && (Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, Fe[2] = w >>> 16 & 255, Fe[3] = w >>> 24 & 255, s.check = n(s.check, Fe, 4, 0)), w = 0, S = 0, s.mode = j;
			case j:
				for (; S < 16;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				s.head && (s.head.xflags = w & 255, s.head.os = w >> 8), s.flags & 512 && (Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, s.check = n(s.check, Fe, 2, 0)), w = 0, S = 0, s.mode = V;
			case V:
				if (s.flags & 1024) {
					for (; S < 16;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					s.length = w, s.head && (s.head.extra_len = w), s.flags & 512 && (Fe[0] = w & 255, Fe[1] = w >>> 8 & 255, s.check = n(s.check, Fe, 2, 0)), w = 0, S = 0;
				} else s.head && (s.head.extra = null);
				s.mode = P;
			case P:
				if (s.flags & 1024 && (M = s.length, M > f && (M = f), M && (s.head && (pe = s.head.extra_len - s.length, s.head.extra || (s.head.extra = new Array(s.head.extra_len)), e.arraySet(s.head.extra, E, p, M, pe)), s.flags & 512 && (s.check = n(s.check, E, M, p)), f -= M, p += M, s.length -= M), s.length)) break e;
				s.length = 0, s.mode = W;
			case W:
				if (s.flags & 2048) {
					if (f === 0) break e;
					M = 0;
					do
						pe = E[p + M++], s.head && pe && s.length < 65536 && (s.head.name += String.fromCharCode(pe));
					while (pe && M < f);
					if (s.flags & 512 && (s.check = n(s.check, E, M, p)), f -= M, p += M, pe) break e;
				} else s.head && (s.head.name = null);
				s.length = 0, s.mode = Y;
			case Y:
				if (s.flags & 4096) {
					if (f === 0) break e;
					M = 0;
					do
						pe = E[p + M++], s.head && pe && s.length < 65536 && (s.head.comment += String.fromCharCode(pe));
					while (pe && M < f);
					if (s.flags & 512 && (s.check = n(s.check, E, M, p)), f -= M, p += M, pe) break e;
				} else s.head && (s.head.comment = null);
				s.mode = Z;
			case Z:
				if (s.flags & 512) {
					for (; S < 16;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					if (w !== (s.check & 65535)) {
						b.msg = "header crc mismatch", s.mode = fe;
						break;
					}
					w = 0, S = 0;
				}
				s.head && (s.head.hcrc = s.flags >> 9 & 1, s.head.done = !0), b.adler = s.check = 0, s.mode = K;
				break;
			case X:
				for (; S < 32;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				b.adler = s.check = ct(w), w = 0, S = 0, s.mode = J;
			case J:
				if (s.havedict === 0) return b.next_out = A, b.avail_out = x, b.next_in = p, b.avail_in = f, s.hold = w, s.bits = S, k;
				b.adler = s.check = 1, s.mode = K;
			case K: if (F === v || F === g) break e;
			case L:
				if (s.last) {
					w >>>= S & 7, S -= S & 7, s.mode = Se;
					break;
				}
				for (; S < 3;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				switch (s.last = w & 1, w >>>= 1, S -= 1, w & 3) {
					case 0:
						s.mode = te;
						break;
					case 1:
						if (xt(s), s.mode = xe, F === g) {
							w >>>= 2, S -= 2;
							break e;
						}
						break;
					case 2:
						s.mode = ke;
						break;
					case 3: b.msg = "invalid block type", s.mode = fe;
				}
				w >>>= 2, S -= 2;
				break;
			case te:
				for (w >>>= S & 7, S -= S & 7; S < 32;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if ((w & 65535) !== (w >>> 16 ^ 65535)) {
					b.msg = "invalid stored block lengths", s.mode = fe;
					break;
				}
				if (s.length = w & 65535, w = 0, S = 0, s.mode = oe, F === g) break e;
			case oe: s.mode = be;
			case be:
				if (M = s.length, M) {
					if (M > f && (M = f), M > x && (M = x), M === 0) break e;
					e.arraySet(a, E, p, M, A), f -= M, p += M, x -= M, A += M, s.length -= M;
					break;
				}
				s.mode = K;
				break;
			case ke:
				for (; S < 14;) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if (s.nlen = (w & 31) + 257, w >>>= 5, S -= 5, s.ndist = (w & 31) + 1, w >>>= 5, S -= 5, s.ncode = (w & 15) + 4, w >>>= 4, S -= 4, s.nlen > 286 || s.ndist > 30) {
					b.msg = "too many length or distance symbols", s.mode = fe;
					break;
				}
				s.have = 0, s.mode = ve;
			case ve:
				for (; s.have < s.ncode;) {
					for (; S < 3;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					s.lens[ar[s.have++]] = w & 7, w >>>= 3, S -= 3;
				}
				for (; s.have < 19;) s.lens[ar[s.have++]] = 0;
				if (s.lencode = s.lendyn, s.lenbits = 7, ft = { bits: s.lenbits }, Ze = o(l, s.lens, 0, 19, s.lencode, 0, s.work, ft), s.lenbits = ft.bits, Ze) {
					b.msg = "invalid code lengths set", s.mode = fe;
					break;
				}
				s.have = 0, s.mode = ge;
			case ge:
				for (; s.have < s.nlen + s.ndist;) {
					for (; se = s.lencode[w & (1 << s.lenbits) - 1], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(ne <= S);) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					if (qe < 16) w >>>= ne, S -= ne, s.lens[s.have++] = qe;
					else {
						if (qe === 16) {
							for (nt = ne + 2; S < nt;) {
								if (f === 0) break e;
								f--, w += E[p++] << S, S += 8;
							}
							if (w >>>= ne, S -= ne, s.have === 0) {
								b.msg = "invalid bit length repeat", s.mode = fe;
								break;
							}
							pe = s.lens[s.have - 1], M = 3 + (w & 3), w >>>= 2, S -= 2;
						} else if (qe === 17) {
							for (nt = ne + 3; S < nt;) {
								if (f === 0) break e;
								f--, w += E[p++] << S, S += 8;
							}
							w >>>= ne, S -= ne, pe = 0, M = 3 + (w & 7), w >>>= 3, S -= 3;
						} else {
							for (nt = ne + 7; S < nt;) {
								if (f === 0) break e;
								f--, w += E[p++] << S, S += 8;
							}
							w >>>= ne, S -= ne, pe = 0, M = 11 + (w & 127), w >>>= 7, S -= 7;
						}
						if (s.have + M > s.nlen + s.ndist) {
							b.msg = "invalid bit length repeat", s.mode = fe;
							break;
						}
						for (; M--;) s.lens[s.have++] = pe;
					}
				}
				if (s.mode === fe) break;
				if (s.lens[256] === 0) {
					b.msg = "invalid code -- missing end-of-block", s.mode = fe;
					break;
				}
				if (s.lenbits = 9, ft = { bits: s.lenbits }, Ze = o(h, s.lens, 0, s.nlen, s.lencode, 0, s.work, ft), s.lenbits = ft.bits, Ze) {
					b.msg = "invalid literal/lengths set", s.mode = fe;
					break;
				}
				if (s.distbits = 6, s.distcode = s.distdyn, ft = { bits: s.distbits }, Ze = o(c, s.lens, s.nlen, s.ndist, s.distcode, 0, s.work, ft), s.distbits = ft.bits, Ze) {
					b.msg = "invalid distances set", s.mode = fe;
					break;
				}
				if (s.mode = xe, F === g) break e;
			case xe: s.mode = he;
			case he:
				if (f >= 6 && x >= 258) {
					b.next_out = A, b.avail_out = x, b.next_in = p, b.avail_in = f, s.hold = w, s.bits = S, i(b, $), A = b.next_out, a = b.output, x = b.avail_out, p = b.next_in, E = b.input, f = b.avail_in, w = s.hold, S = s.bits, s.mode === K && (s.back = -1);
					break;
				}
				for (s.back = 0; se = s.lencode[w & (1 << s.lenbits) - 1], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(ne <= S);) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if (ye && (ye & 240) === 0) {
					for (Ie = ne, Rt = ye, Pt = qe; se = s.lencode[Pt + ((w & (1 << Ie + Rt) - 1) >> Ie)], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(Ie + ne <= S);) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					w >>>= Ie, S -= Ie, s.back += Ie;
				}
				if (w >>>= ne, S -= ne, s.back += ne, s.length = qe, ye === 0) {
					s.mode = _e;
					break;
				}
				if (ye & 32) {
					s.back = -1, s.mode = K;
					break;
				}
				if (ye & 64) {
					b.msg = "invalid literal/length code", s.mode = fe;
					break;
				}
				s.extra = ye & 15, s.mode = ue;
			case ue:
				if (s.extra) {
					for (nt = s.extra; S < nt;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					s.length += w & (1 << s.extra) - 1, w >>>= s.extra, S -= s.extra, s.back += s.extra;
				}
				s.was = s.length, s.mode = de;
			case de:
				for (; se = s.distcode[w & (1 << s.distbits) - 1], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(ne <= S);) {
					if (f === 0) break e;
					f--, w += E[p++] << S, S += 8;
				}
				if ((ye & 240) === 0) {
					for (Ie = ne, Rt = ye, Pt = qe; se = s.distcode[Pt + ((w & (1 << Ie + Rt) - 1) >> Ie)], ne = se >>> 24, ye = se >>> 16 & 255, qe = se & 65535, !(Ie + ne <= S);) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					w >>>= Ie, S -= Ie, s.back += Ie;
				}
				if (w >>>= ne, S -= ne, s.back += ne, ye & 64) {
					b.msg = "invalid distance code", s.mode = fe;
					break;
				}
				s.offset = qe, s.extra = ye & 15, s.mode = Q;
			case Q:
				if (s.extra) {
					for (nt = s.extra; S < nt;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					s.offset += w & (1 << s.extra) - 1, w >>>= s.extra, S -= s.extra, s.back += s.extra;
				}
				if (s.offset > s.dmax) {
					b.msg = "invalid distance too far back", s.mode = fe;
					break;
				}
				s.mode = ie;
			case ie:
				if (x === 0) break e;
				if (M = $ - x, s.offset > M) {
					if (M = s.offset - M, M > s.whave && s.sane) {
						b.msg = "invalid distance too far back", s.mode = fe;
						break;
					}
					M > s.wnext ? (M -= s.wnext, rt = s.wsize - M) : rt = s.wnext - M, M > s.length && (M = s.length), Et = s.window;
				} else Et = a, rt = A - s.offset, M = s.length;
				M > x && (M = x), x -= M, s.length -= M;
				do
					a[A++] = Et[rt++];
				while (--M);
				s.length === 0 && (s.mode = he);
				break;
			case _e:
				if (x === 0) break e;
				a[A++] = s.length, x--, s.mode = he;
				break;
			case Se:
				if (s.wrap) {
					for (; S < 32;) {
						if (f === 0) break e;
						f--, w |= E[p++] << S, S += 8;
					}
					if ($ -= x, b.total_out += $, s.total += $, $ && (b.adler = s.check = s.flags ? n(s.check, a, $, A - $) : t(s.check, a, $, A - $)), $ = x, (s.flags ? w : ct(w)) !== s.check) {
						b.msg = "incorrect data check", s.mode = fe;
						break;
					}
					w = 0, S = 0;
				}
				s.mode = Ye;
			case Ye:
				if (s.wrap && s.flags) {
					for (; S < 32;) {
						if (f === 0) break e;
						f--, w += E[p++] << S, S += 8;
					}
					if (w !== (s.total & 0xffffffff)) {
						b.msg = "incorrect length check", s.mode = fe;
						break;
					}
					w = 0, S = 0;
				}
				s.mode = Ne;
			case Ne:
				Ze = y;
				break e;
			case fe:
				Ze = N;
				break e;
			case Re: return T;
			case Ve:
			default: return _;
		}
		return b.next_out = A, b.avail_out = x, b.next_in = p, b.avail_in = f, s.hold = w, s.bits = S, (s.wsize || $ !== b.avail_out && s.mode < fe && (s.mode < Se || F !== u)) && gt(b, b.output, b.next_out, $ - b.avail_out) ? (s.mode = Re, T) : (H -= b.avail_in, $ -= b.avail_out, b.total_in += H, b.total_out += $, s.total += $, s.wrap && $ && (b.adler = s.check = s.flags ? n(s.check, a, $, b.next_out - $) : t(s.check, a, $, b.next_out - $)), b.data_type = s.bits + (s.last ? 64 : 0) + (s.mode === K ? 128 : 0) + (s.mode === xe || s.mode === oe ? 256 : 0), (H === 0 && $ === 0 || F === u) && Ze === m && (Ze = B), Ze);
	}
	function d(b) {
		if (!b || !b.state) return _;
		var F = b.state;
		return F.window && (F.window = null), b.state = null, m;
	}
	function D(b, F) {
		var s;
		return !b || !b.state || (s = b.state, (s.wrap & 2) === 0) ? _ : (s.head = F, F.done = !1, m);
	}
	function I(b, F) {
		var s = F.length, E, a, p;
		return !b || !b.state || (E = b.state, E.wrap !== 0 && E.mode !== J) ? _ : E.mode === J && (a = 1, a = t(a, F, s, 0), a !== E.check) ? N : (p = gt(b, F, s, s), p ? (E.mode = Re, T) : (E.havedict = 1, m));
	}
	r.inflateReset = dt, r.inflateReset2 = ht, r.inflateResetKeep = We, r.inflateInit = _t, r.inflateInit2 = Qe, r.inflate = bt, r.inflateEnd = d, r.inflateGetHeader = D, r.inflateSetDictionary = I, r.inflateInfo = "pako inflate (from Nodeca project)";
})), mo = Oe(((r, e) => {
	e.exports = {
		Z_NO_FLUSH: 0,
		Z_PARTIAL_FLUSH: 1,
		Z_SYNC_FLUSH: 2,
		Z_FULL_FLUSH: 3,
		Z_FINISH: 4,
		Z_BLOCK: 5,
		Z_TREES: 6,
		Z_OK: 0,
		Z_STREAM_END: 1,
		Z_NEED_DICT: 2,
		Z_ERRNO: -1,
		Z_STREAM_ERROR: -2,
		Z_DATA_ERROR: -3,
		Z_BUF_ERROR: -5,
		Z_NO_COMPRESSION: 0,
		Z_BEST_SPEED: 1,
		Z_BEST_COMPRESSION: 9,
		Z_DEFAULT_COMPRESSION: -1,
		Z_FILTERED: 1,
		Z_HUFFMAN_ONLY: 2,
		Z_RLE: 3,
		Z_FIXED: 4,
		Z_DEFAULT_STRATEGY: 0,
		Z_BINARY: 0,
		Z_TEXT: 1,
		Z_UNKNOWN: 2,
		Z_DEFLATED: 8
	};
})), bs = Oe(((r, e) => {
	function t() {
		this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
	}
	e.exports = t;
})), ys = Oe(((r) => {
	var e = gs(), t = br(), n = bo(), i = mo(), o = ji(), l = yo(), h = bs(), c = Object.prototype.toString;
	function u(m) {
		if (!(this instanceof u)) return new u(m);
		this.options = t.assign({
			chunkSize: 16384,
			windowBits: 0,
			to: ""
		}, m || {});
		var y = this.options;
		y.raw && y.windowBits >= 0 && y.windowBits < 16 && (y.windowBits = -y.windowBits, y.windowBits === 0 && (y.windowBits = -15)), y.windowBits >= 0 && y.windowBits < 16 && !(m && m.windowBits) && (y.windowBits += 32), y.windowBits > 15 && y.windowBits < 48 && !(y.windowBits & 15) && (y.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new l(), this.strm.avail_out = 0;
		var k = e.inflateInit2(this.strm, y.windowBits);
		if (k !== i.Z_OK) throw new Error(o[k]);
		if (this.header = new h(), e.inflateGetHeader(this.strm, this.header), y.dictionary && (typeof y.dictionary == "string" ? y.dictionary = n.string2buf(y.dictionary) : c.call(y.dictionary) === "[object ArrayBuffer]" && (y.dictionary = new Uint8Array(y.dictionary)), y.raw && (k = e.inflateSetDictionary(this.strm, y.dictionary), k !== i.Z_OK))) throw new Error(o[k]);
	}
	u.prototype.push = function(m, y) {
		var k = this.strm, _ = this.options.chunkSize, N = this.options.dictionary, T, B, C, R, U, q = !1;
		if (this.ended) return !1;
		B = y === ~~y ? y : y === !0 ? i.Z_FINISH : i.Z_NO_FLUSH, typeof m == "string" ? k.input = n.binstring2buf(m) : c.call(m) === "[object ArrayBuffer]" ? k.input = new Uint8Array(m) : k.input = m, k.next_in = 0, k.avail_in = k.input.length;
		do {
			if (k.avail_out === 0 && (k.output = new t.Buf8(_), k.next_out = 0, k.avail_out = _), T = e.inflate(k, i.Z_NO_FLUSH), T === i.Z_NEED_DICT && N && (T = e.inflateSetDictionary(this.strm, N)), T === i.Z_BUF_ERROR && q === !0 && (T = i.Z_OK, q = !1), T !== i.Z_STREAM_END && T !== i.Z_OK) return this.onEnd(T), this.ended = !0, !1;
			k.next_out && (k.avail_out === 0 || T === i.Z_STREAM_END || k.avail_in === 0 && (B === i.Z_FINISH || B === i.Z_SYNC_FLUSH)) && (this.options.to === "string" ? (C = n.utf8border(k.output, k.next_out), R = k.next_out - C, U = n.buf2string(k.output, C), k.next_out = R, k.avail_out = _ - R, R && t.arraySet(k.output, k.output, C, R, 0), this.onData(U)) : this.onData(t.shrinkBuf(k.output, k.next_out))), k.avail_in === 0 && k.avail_out === 0 && (q = !0);
		} while ((k.avail_in > 0 || k.avail_out === 0) && T !== i.Z_STREAM_END);
		return T === i.Z_STREAM_END && (B = i.Z_FINISH), B === i.Z_FINISH ? (T = e.inflateEnd(this.strm), this.onEnd(T), this.ended = !0, T === i.Z_OK) : (B === i.Z_SYNC_FLUSH && (this.onEnd(i.Z_OK), k.avail_out = 0), !0);
	}, u.prototype.onData = function(m) {
		this.chunks.push(m);
	}, u.prototype.onEnd = function(m) {
		m === i.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = t.flattenChunks(this.chunks)), this.chunks = [], this.err = m, this.msg = this.strm.msg;
	};
	function v(m, y) {
		var k = new u(y);
		if (k.push(m, !0), k.err) throw k.msg || o[k.err];
		return k.result;
	}
	function g(m, y) {
		return y = y || {}, y.raw = !0, v(m, y);
	}
	r.Inflate = u, r.inflate = v, r.inflateRaw = g, r.ungzip = v;
})), ws = Ai(Oe(((r, e) => {
	var t = br().assign, n = ds(), i = ys(), o = mo(), l = {};
	t(l, n, i, o), e.exports = l;
}))()), re = {};
re.toRGBA8 = function(r) {
	var e = r.width, t = r.height;
	if (r.tabs.acTL == null) return [re.toRGBA8.decodeImage(r.data, e, t, r).buffer];
	var n = [];
	r.frames[0].data == null && (r.frames[0].data = r.data);
	for (var i = e * t * 4, o = new Uint8Array(i), l = new Uint8Array(i), h = new Uint8Array(i), c = 0; c < r.frames.length; c++) {
		var u = r.frames[c], v = u.rect.x, g = u.rect.y, m = u.rect.width, y = u.rect.height, k = re.toRGBA8.decodeImage(u.data, m, y, r);
		if (c != 0) for (var _ = 0; _ < i; _++) h[_] = o[_];
		if (u.blend == 0 ? re._copyTile(k, m, y, o, e, t, v, g, 0) : u.blend == 1 && re._copyTile(k, m, y, o, e, t, v, g, 1), n.push(o.buffer.slice(0)), u.dispose != 0) {
			if (u.dispose == 1) re._copyTile(l, m, y, o, e, t, v, g, 0);
			else if (u.dispose == 2) for (var _ = 0; _ < i; _++) o[_] = h[_];
		}
	}
	return n;
};
re.toRGBA8.decodeImage = function(r, e, t, n) {
	var i = e * t, o = re.decode._getBPP(n), l = Math.ceil(e * o / 8), h = new Uint8Array(i * 4), c = new Uint32Array(h.buffer), u = n.ctype, v = n.depth, g = re._bin.readUshort;
	if (u == 6) {
		var m = i << 2;
		if (v == 8) for (var y = 0; y < m; y += 4) h[y] = r[y], h[y + 1] = r[y + 1], h[y + 2] = r[y + 2], h[y + 3] = r[y + 3];
		if (v == 16) for (var y = 0; y < m; y++) h[y] = r[y << 1];
	} else if (u == 2) {
		var k = n.tabs.tRNS;
		if (k == null) {
			if (v == 8) for (var y = 0; y < i; y++) {
				var _ = y * 3;
				c[y] = 255 << 24 | r[_ + 2] << 16 | r[_ + 1] << 8 | r[_];
			}
			if (v == 16) for (var y = 0; y < i; y++) {
				var _ = y * 6;
				c[y] = 255 << 24 | r[_ + 4] << 16 | r[_ + 2] << 8 | r[_];
			}
		} else {
			var N = k[0], T = k[1], B = k[2];
			if (v == 8) for (var y = 0; y < i; y++) {
				var C = y << 2, _ = y * 3;
				c[y] = 255 << 24 | r[_ + 2] << 16 | r[_ + 1] << 8 | r[_], r[_] == N && r[_ + 1] == T && r[_ + 2] == B && (h[C + 3] = 0);
			}
			if (v == 16) for (var y = 0; y < i; y++) {
				var C = y << 2, _ = y * 6;
				c[y] = 255 << 24 | r[_ + 4] << 16 | r[_ + 2] << 8 | r[_], g(r, _) == N && g(r, _ + 2) == T && g(r, _ + 4) == B && (h[C + 3] = 0);
			}
		}
	} else if (u == 3) {
		var R = n.tabs.PLTE, U = n.tabs.tRNS, q = U ? U.length : 0;
		if (v == 1) for (var j = 0; j < t; j++) for (var V = j * l, P = j * e, y = 0; y < e; y++) {
			var C = P + y << 2, W = r[V + (y >> 3)] >> 7 - ((y & 7) << 0) & 1, Y = 3 * W;
			h[C] = R[Y], h[C + 1] = R[Y + 1], h[C + 2] = R[Y + 2], h[C + 3] = W < q ? U[W] : 255;
		}
		if (v == 2) for (var j = 0; j < t; j++) for (var V = j * l, P = j * e, y = 0; y < e; y++) {
			var C = P + y << 2, W = r[V + (y >> 2)] >> 6 - ((y & 3) << 1) & 3, Y = 3 * W;
			h[C] = R[Y], h[C + 1] = R[Y + 1], h[C + 2] = R[Y + 2], h[C + 3] = W < q ? U[W] : 255;
		}
		if (v == 4) for (var j = 0; j < t; j++) for (var V = j * l, P = j * e, y = 0; y < e; y++) {
			var C = P + y << 2, W = r[V + (y >> 1)] >> 4 - ((y & 1) << 2) & 15, Y = 3 * W;
			h[C] = R[Y], h[C + 1] = R[Y + 1], h[C + 2] = R[Y + 2], h[C + 3] = W < q ? U[W] : 255;
		}
		if (v == 8) for (var y = 0; y < i; y++) {
			var C = y << 2, W = r[y], Y = 3 * W;
			h[C] = R[Y], h[C + 1] = R[Y + 1], h[C + 2] = R[Y + 2], h[C + 3] = W < q ? U[W] : 255;
		}
	} else if (u == 4) {
		if (v == 8) for (var y = 0; y < i; y++) {
			var C = y << 2, Z = y << 1, X = r[Z];
			h[C] = X, h[C + 1] = X, h[C + 2] = X, h[C + 3] = r[Z + 1];
		}
		if (v == 16) for (var y = 0; y < i; y++) {
			var C = y << 2, Z = y << 2, X = r[Z];
			h[C] = X, h[C + 1] = X, h[C + 2] = X, h[C + 3] = r[Z + 2];
		}
	} else if (u == 0) for (var N = n.tabs.tRNS ? n.tabs.tRNS : -1, j = 0; j < t; j++) {
		var J = j * l, K = j * e;
		if (v == 1) for (var L = 0; L < e; L++) {
			var X = 255 * (r[J + (L >>> 3)] >>> 7 - (L & 7) & 1), te = X == N * 255 ? 0 : 255;
			c[K + L] = te << 24 | X << 16 | X << 8 | X;
		}
		else if (v == 2) for (var L = 0; L < e; L++) {
			var X = 85 * (r[J + (L >>> 2)] >>> 6 - ((L & 3) << 1) & 3), te = X == N * 85 ? 0 : 255;
			c[K + L] = te << 24 | X << 16 | X << 8 | X;
		}
		else if (v == 4) for (var L = 0; L < e; L++) {
			var X = 17 * (r[J + (L >>> 1)] >>> 4 - ((L & 1) << 2) & 15), te = X == N * 17 ? 0 : 255;
			c[K + L] = te << 24 | X << 16 | X << 8 | X;
		}
		else if (v == 8) for (var L = 0; L < e; L++) {
			var X = r[J + L], te = X == N ? 0 : 255;
			c[K + L] = te << 24 | X << 16 | X << 8 | X;
		}
		else if (v == 16) for (var L = 0; L < e; L++) {
			var X = r[J + (L << 1)], te = g(r, J + (L << y)) == N ? 0 : 255;
			c[K + L] = te << 24 | X << 16 | X << 8 | X;
		}
	}
	return h;
};
re.decode = function(r) {
	for (var e = new Uint8Array(r), t = 8, n = re._bin, i = n.readUshort, o = n.readUint, l = {
		tabs: {},
		frames: []
	}, h = new Uint8Array(e.length), c = 0, u, v = 0, g = [
		137,
		80,
		78,
		71,
		13,
		10,
		26,
		10
	], m = 0; m < 8; m++) if (e[m] != g[m]) throw "The input is not a PNG file!";
	for (; t < e.length;) {
		var y = n.readUint(e, t);
		t += 4;
		var k = n.readASCII(e, t, 4);
		if (t += 4, k == "IHDR") re.decode._IHDR(e, t, l);
		else if (k == "IDAT") {
			for (var m = 0; m < y; m++) h[c + m] = e[t + m];
			c += y;
		} else if (k == "acTL") l.tabs[k] = {
			num_frames: o(e, t),
			num_plays: o(e, t + 4)
		}, u = new Uint8Array(e.length);
		else if (k == "fcTL") {
			if (v != 0) {
				var _ = l.frames[l.frames.length - 1];
				_.data = re.decode._decompress(l, u.slice(0, v), _.rect.width, _.rect.height), v = 0;
			}
			var N = {
				x: o(e, t + 12),
				y: o(e, t + 16),
				width: o(e, t + 4),
				height: o(e, t + 8)
			}, T = i(e, t + 22);
			T = i(e, t + 20) / (T == 0 ? 100 : T);
			var B = {
				rect: N,
				delay: Math.round(T * 1e3),
				dispose: e[t + 24],
				blend: e[t + 25]
			};
			l.frames.push(B);
		} else if (k == "fdAT") {
			for (var m = 0; m < y - 4; m++) u[v + m] = e[t + m + 4];
			v += y - 4;
		} else if (k == "pHYs") l.tabs[k] = [
			n.readUint(e, t),
			n.readUint(e, t + 4),
			e[t + 8]
		];
		else if (k == "cHRM") {
			l.tabs[k] = [];
			for (var m = 0; m < 8; m++) l.tabs[k].push(n.readUint(e, t + m * 4));
		} else if (k == "tEXt") {
			l.tabs[k] == null && (l.tabs[k] = {});
			var C = n.nextZero(e, t), R = n.readASCII(e, t, C - t), U = n.readASCII(e, C + 1, t + y - C - 1);
			l.tabs[k][R] = U;
		} else if (k == "iTXt") {
			l.tabs[k] == null && (l.tabs[k] = {});
			var C = 0, q = t;
			C = n.nextZero(e, q);
			var R = n.readASCII(e, q, C - q);
			q = C + 1, e[q], e[q + 1], q += 2, C = n.nextZero(e, q), n.readASCII(e, q, C - q), q = C + 1, C = n.nextZero(e, q), n.readUTF8(e, q, C - q), q = C + 1;
			var U = n.readUTF8(e, q, y - (q - t));
			l.tabs[k][R] = U;
		} else if (k == "PLTE") l.tabs[k] = n.readBytes(e, t, y);
		else if (k == "hIST") {
			var j = l.tabs.PLTE.length / 3;
			l.tabs[k] = [];
			for (var m = 0; m < j; m++) l.tabs[k].push(i(e, t + m * 2));
		} else if (k == "tRNS") l.ctype == 3 ? l.tabs[k] = n.readBytes(e, t, y) : l.ctype == 0 ? l.tabs[k] = i(e, t) : l.ctype == 2 && (l.tabs[k] = [
			i(e, t),
			i(e, t + 2),
			i(e, t + 4)
		]);
		else if (k == "gAMA") l.tabs[k] = n.readUint(e, t) / 1e5;
		else if (k == "sRGB") l.tabs[k] = e[t];
		else if (k == "bKGD") l.ctype == 0 || l.ctype == 4 ? l.tabs[k] = [i(e, t)] : l.ctype == 2 || l.ctype == 6 ? l.tabs[k] = [
			i(e, t),
			i(e, t + 2),
			i(e, t + 4)
		] : l.ctype == 3 && (l.tabs[k] = e[t]);
		else if (k == "IEND") break;
		t += y, n.readUint(e, t), t += 4;
	}
	if (v != 0) {
		var _ = l.frames[l.frames.length - 1];
		_.data = re.decode._decompress(l, u.slice(0, v), _.rect.width, _.rect.height), v = 0;
	}
	return l.data = re.decode._decompress(l, h, l.width, l.height), delete l.compress, delete l.interlace, delete l.filter, l;
};
re.decode._decompress = function(r, e, t, n) {
	var i = re.decode._getBPP(r), o = Math.ceil(t * i / 8), l = new Uint8Array((o + 1 + r.interlace) * n);
	return e = re.decode._inflate(e, l), r.interlace == 0 ? e = re.decode._filterZero(e, r, 0, t, n) : r.interlace == 1 && (e = re.decode._readInterlace(e, r)), e;
};
re.decode._inflate = function(r, e) {
	return re.inflateRaw(new Uint8Array(r.buffer, 2, r.length - 6), e);
};
re.inflateRaw = (function() {
	var r = {};
	return r.H = {}, r.H.N = function(e, t) {
		var n = Uint8Array, i = 0, o = 0, l = 0, h = 0, c = 0, u = 0, v = 0, g = 0, m = 0, y, k;
		if (e[0] == 3 && e[1] == 0) return t || new n(0);
		var _ = r.H, N = _.b, T = _.e, B = _.R, C = _.n, R = _.A, U = _.Z, q = _.m, j = t == null;
		for (j && (t = new n(e.length >>> 2 << 3)); i == 0;) {
			if (i = N(e, m, 1), o = N(e, m + 1, 2), m += 3, o == 0) {
				m & 7 && (m += 8 - (m & 7));
				var V = (m >>> 3) + 4, P = e[V - 4] | e[V - 3] << 8;
				j && (t = r.H.W(t, g + P)), t.set(new n(e.buffer, e.byteOffset + V, P), g), m = V + P << 3, g += P;
				continue;
			}
			if (j && (t = r.H.W(t, g + (1 << 17))), o == 1 && (y = q.J, k = q.h, u = 511, v = 31), o == 2) {
				l = T(e, m, 5) + 257, h = T(e, m + 5, 5) + 1, c = T(e, m + 10, 4) + 4, m += 14;
				for (var W = 1, Y = 0; Y < 38; Y += 2) q.Q[Y] = 0, q.Q[Y + 1] = 0;
				for (var Y = 0; Y < c; Y++) {
					var Z = T(e, m + Y * 3, 3);
					q.Q[(q.X[Y] << 1) + 1] = Z, Z > W && (W = Z);
				}
				m += 3 * c, C(q.Q, W), R(q.Q, W, q.u), y = q.w, k = q.d, m = B(q.u, (1 << W) - 1, l + h, e, m, q.v);
				var X = _.V(q.v, 0, l, q.C);
				u = (1 << X) - 1;
				var J = _.V(q.v, l, h, q.D);
				v = (1 << J) - 1, C(q.C, X), R(q.C, X, y), C(q.D, J), R(q.D, J, k);
			}
			for (;;) {
				var K = y[U(e, m) & u];
				m += K & 15;
				var L = K >>> 4;
				if (!(L >>> 8)) t[g++] = L;
				else {
					if (L == 256) break;
					var te = g + L - 254;
					if (L > 264) {
						var oe = q.q[L - 257];
						te = g + (oe >>> 3) + T(e, m, oe & 7), m += oe & 7;
					}
					var be = k[U(e, m) & v];
					m += be & 15;
					var ke = be >>> 4, ve = q.c[ke], ge = (ve >>> 4) + N(e, m, ve & 15);
					for (m += ve & 15; g < te;) t[g] = t[g++ - ge], t[g] = t[g++ - ge], t[g] = t[g++ - ge], t[g] = t[g++ - ge];
					g = te;
				}
			}
		}
		return t.length == g ? t : t.slice(0, g);
	}, r.H.W = function(e, t) {
		var n = e.length;
		if (t <= n) return e;
		var i = new Uint8Array(n << 1);
		return i.set(e, 0), i;
	}, r.H.R = function(e, t, n, i, o, l) {
		for (var h = r.H.e, c = r.H.Z, u = 0; u < n;) {
			var v = e[c(i, o) & t];
			o += v & 15;
			var g = v >>> 4;
			if (g <= 15) l[u] = g, u++;
			else {
				var m = 0, y = 0;
				g == 16 ? (y = 3 + h(i, o, 2), o += 2, m = l[u - 1]) : g == 17 ? (y = 3 + h(i, o, 3), o += 3) : g == 18 && (y = 11 + h(i, o, 7), o += 7);
				for (var k = u + y; u < k;) l[u] = m, u++;
			}
		}
		return o;
	}, r.H.V = function(e, t, n, i) {
		for (var o = 0, l = 0, h = i.length >>> 1; l < n;) {
			var c = e[l + t];
			i[l << 1] = 0, i[(l << 1) + 1] = c, c > o && (o = c), l++;
		}
		for (; l < h;) i[l << 1] = 0, i[(l << 1) + 1] = 0, l++;
		return o;
	}, r.H.n = function(e, t) {
		for (var n = r.H.m, i = e.length, o, l, h, c, u, v = n.j, c = 0; c <= t; c++) v[c] = 0;
		for (c = 1; c < i; c += 2) v[e[c]]++;
		var g = n.K;
		for (o = 0, v[0] = 0, l = 1; l <= t; l++) o = o + v[l - 1] << 1, g[l] = o;
		for (h = 0; h < i; h += 2) u = e[h + 1], u != 0 && (e[h] = g[u], g[u]++);
	}, r.H.A = function(e, t, n) {
		for (var i = e.length, o = r.H.m.r, l = 0; l < i; l += 2) if (e[l + 1] != 0) for (var h = l >> 1, c = e[l + 1], u = h << 4 | c, v = t - c, g = e[l] << v, m = g + (1 << v); g != m;) {
			var y = o[g] >>> 15 - t;
			n[y] = u, g++;
		}
	}, r.H.l = function(e, t) {
		for (var n = r.H.m.r, i = 15 - t, o = 0; o < e.length; o += 2) {
			var l = e[o] << t - e[o + 1];
			e[o] = n[l] >>> i;
		}
	}, r.H.M = function(e, t, n) {
		n = n << (t & 7);
		var i = t >>> 3;
		e[i] |= n, e[i + 1] |= n >>> 8;
	}, r.H.I = function(e, t, n) {
		n = n << (t & 7);
		var i = t >>> 3;
		e[i] |= n, e[i + 1] |= n >>> 8, e[i + 2] |= n >>> 16;
	}, r.H.e = function(e, t, n) {
		return (e[t >>> 3] | e[(t >>> 3) + 1] << 8) >>> (t & 7) & (1 << n) - 1;
	}, r.H.b = function(e, t, n) {
		return (e[t >>> 3] | e[(t >>> 3) + 1] << 8 | e[(t >>> 3) + 2] << 16) >>> (t & 7) & (1 << n) - 1;
	}, r.H.Z = function(e, t) {
		return (e[t >>> 3] | e[(t >>> 3) + 1] << 8 | e[(t >>> 3) + 2] << 16) >>> (t & 7);
	}, r.H.i = function(e, t) {
		return (e[t >>> 3] | e[(t >>> 3) + 1] << 8 | e[(t >>> 3) + 2] << 16 | e[(t >>> 3) + 3] << 24) >>> (t & 7);
	}, r.H.m = (function() {
		var e = Uint16Array, t = Uint32Array;
		return {
			K: new e(16),
			j: new e(16),
			X: [
				16,
				17,
				18,
				0,
				8,
				7,
				9,
				6,
				10,
				5,
				11,
				4,
				12,
				3,
				13,
				2,
				14,
				1,
				15
			],
			S: [
				3,
				4,
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				13,
				15,
				17,
				19,
				23,
				27,
				31,
				35,
				43,
				51,
				59,
				67,
				83,
				99,
				115,
				131,
				163,
				195,
				227,
				258,
				999,
				999,
				999
			],
			T: [
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				1,
				1,
				1,
				1,
				2,
				2,
				2,
				2,
				3,
				3,
				3,
				3,
				4,
				4,
				4,
				4,
				5,
				5,
				5,
				5,
				0,
				0,
				0,
				0
			],
			q: new e(32),
			p: [
				1,
				2,
				3,
				4,
				5,
				7,
				9,
				13,
				17,
				25,
				33,
				49,
				65,
				97,
				129,
				193,
				257,
				385,
				513,
				769,
				1025,
				1537,
				2049,
				3073,
				4097,
				6145,
				8193,
				12289,
				16385,
				24577,
				65535,
				65535
			],
			z: [
				0,
				0,
				0,
				0,
				1,
				1,
				2,
				2,
				3,
				3,
				4,
				4,
				5,
				5,
				6,
				6,
				7,
				7,
				8,
				8,
				9,
				9,
				10,
				10,
				11,
				11,
				12,
				12,
				13,
				13,
				0,
				0
			],
			c: new t(32),
			J: new e(512),
			_: [],
			h: new e(32),
			$: [],
			w: new e(32768),
			C: [],
			v: [],
			d: new e(32768),
			D: [],
			u: new e(512),
			Q: [],
			r: new e(32768),
			s: new t(286),
			Y: new t(30),
			a: new t(19),
			t: new t(15e3),
			k: new e(65536),
			g: new e(32768)
		};
	})(), (function() {
		for (var e = r.H.m, t = 32768, n = 0; n < t; n++) {
			var i = n;
			i = (i & 0xaaaaaaaa) >>> 1 | (i & 0x55555555) << 1, i = (i & 0xcccccccc) >>> 2 | (i & 858993459) << 2, i = (i & 0xf0f0f0f0) >>> 4 | (i & 0xf0f0f0f) << 4, i = (i & 0xff00ff00) >>> 8 | (i & 0xff00ff) << 8, e.r[n] = (i >>> 16 | i << 16) >>> 17;
		}
		function o(l, h, c) {
			for (; h-- != 0;) l.push(0, c);
		}
		for (var n = 0; n < 32; n++) e.q[n] = e.S[n] << 3 | e.T[n], e.c[n] = e.p[n] << 4 | e.z[n];
		o(e._, 144, 8), o(e._, 112, 9), o(e._, 24, 7), o(e._, 8, 8), r.H.n(e._, 9), r.H.A(e._, 9, e.J), r.H.l(e._, 9), o(e.$, 32, 5), r.H.n(e.$, 5), r.H.A(e.$, 5, e.h), r.H.l(e.$, 5), o(e.Q, 19, 0), o(e.C, 286, 0), o(e.D, 30, 0), o(e.v, 320, 0);
	})(), r.H.N;
})();
re.decode._readInterlace = function(r, e) {
	for (var t = e.width, n = e.height, i = re.decode._getBPP(e), o = i >> 3, l = Math.ceil(t * i / 8), h = new Uint8Array(n * l), c = 0, u = [
		0,
		0,
		4,
		0,
		2,
		0,
		1
	], v = [
		0,
		4,
		0,
		2,
		0,
		1,
		0
	], g = [
		8,
		8,
		8,
		4,
		4,
		2,
		2
	], m = [
		8,
		8,
		4,
		4,
		2,
		2,
		1
	], y = 0; y < 7;) {
		for (var k = g[y], _ = m[y], N = 0, T = 0, B = u[y]; B < n;) B += k, T++;
		for (var C = v[y]; C < t;) C += _, N++;
		var R = Math.ceil(N * i / 8);
		re.decode._filterZero(r, e, c, N, T);
		for (var U = 0, q = u[y]; q < n;) {
			for (var j = v[y], V = c + U * R << 3; j < t;) {
				if (i == 1) {
					var P = r[V >> 3];
					P = P >> 7 - (V & 7) & 1, h[q * l + (j >> 3)] |= P << 7 - ((j & 7) << 0);
				}
				if (i == 2) {
					var P = r[V >> 3];
					P = P >> 6 - (V & 7) & 3, h[q * l + (j >> 2)] |= P << 6 - ((j & 3) << 1);
				}
				if (i == 4) {
					var P = r[V >> 3];
					P = P >> 4 - (V & 7) & 15, h[q * l + (j >> 1)] |= P << 4 - ((j & 1) << 2);
				}
				if (i >= 8) for (var W = q * l + j * o, Y = 0; Y < o; Y++) h[W + Y] = r[(V >> 3) + Y];
				V += i, j += _;
			}
			U++, q += k;
		}
		N * T != 0 && (c += T * (1 + R)), y = y + 1;
	}
	return h;
};
re.decode._getBPP = function(r) {
	return [
		1,
		null,
		3,
		1,
		2,
		null,
		4
	][r.ctype] * r.depth;
};
re.decode._filterZero = function(r, e, t, n, i) {
	var o = re.decode._getBPP(e), l = Math.ceil(n * o / 8), h = re.decode._paeth;
	o = Math.ceil(o / 8);
	var c = 0, u = 1, v = r[t], g = 0;
	if (v > 1 && (r[t] = [
		0,
		0,
		1
	][v - 2]), v == 3) for (g = o; g < l; g++) r[g + 1] = r[g + 1] + (r[g + 1 - o] >>> 1) & 255;
	for (var m = 0; m < i; m++) if (c = t + m * l, u = c + m + 1, v = r[u - 1], g = 0, v == 0) for (; g < l; g++) r[c + g] = r[u + g];
	else if (v == 1) {
		for (; g < o; g++) r[c + g] = r[u + g];
		for (; g < l; g++) r[c + g] = r[u + g] + r[c + g - o];
	} else if (v == 2) for (; g < l; g++) r[c + g] = r[u + g] + r[c + g - l];
	else if (v == 3) {
		for (; g < o; g++) r[c + g] = r[u + g] + (r[c + g - l] >>> 1);
		for (; g < l; g++) r[c + g] = r[u + g] + (r[c + g - l] + r[c + g - o] >>> 1);
	} else {
		for (; g < o; g++) r[c + g] = r[u + g] + h(0, r[c + g - l], 0);
		for (; g < l; g++) r[c + g] = r[u + g] + h(r[c + g - o], r[c + g - l], r[c + g - o - l]);
	}
	return r;
};
re.decode._paeth = function(r, e, t) {
	var n = r + e - t, i = n - r, o = n - e, l = n - t;
	return i * i <= o * o && i * i <= l * l ? r : o * o <= l * l ? e : t;
};
re.decode._IHDR = function(r, e, t) {
	var n = re._bin;
	t.width = n.readUint(r, e), e += 4, t.height = n.readUint(r, e), e += 4, t.depth = r[e], e++, t.ctype = r[e], e++, t.compress = r[e], e++, t.filter = r[e], e++, t.interlace = r[e], e++;
};
re._bin = {
	nextZero: function(r, e) {
		for (; r[e] != 0;) e++;
		return e;
	},
	readUshort: function(r, e) {
		return r[e] << 8 | r[e + 1];
	},
	writeUshort: function(r, e, t) {
		r[e] = t >> 8 & 255, r[e + 1] = t & 255;
	},
	readUint: function(r, e) {
		return r[e] * 16777216 + (r[e + 1] << 16 | r[e + 2] << 8 | r[e + 3]);
	},
	writeUint: function(r, e, t) {
		r[e] = t >> 24 & 255, r[e + 1] = t >> 16 & 255, r[e + 2] = t >> 8 & 255, r[e + 3] = t & 255;
	},
	readASCII: function(r, e, t) {
		for (var n = "", i = 0; i < t; i++) n += String.fromCharCode(r[e + i]);
		return n;
	},
	writeASCII: function(r, e, t) {
		for (var n = 0; n < t.length; n++) r[e + n] = t.charCodeAt(n);
	},
	readBytes: function(r, e, t) {
		for (var n = [], i = 0; i < t; i++) n.push(r[e + i]);
		return n;
	},
	pad: function(r) {
		return r.length < 2 ? "0" + r : r;
	},
	readUTF8: function(r, e, t) {
		for (var n = "", i, o = 0; o < t; o++) n += "%" + re._bin.pad(r[e + o].toString(16));
		try {
			i = decodeURIComponent(n);
		} catch {
			return re._bin.readASCII(r, e, t);
		}
		return i;
	}
};
re._copyTile = function(r, e, t, n, i, o, l, h, c) {
	for (var u = Math.min(e, i), v = Math.min(t, o), g = 0, m = 0, y = 0; y < v; y++) for (var k = 0; k < u; k++) if (l >= 0 && h >= 0 ? (g = y * e + k << 2, m = (h + y) * i + l + k << 2) : (g = (-h + y) * e - l + k << 2, m = y * i + k << 2), c == 0) n[m] = r[g], n[m + 1] = r[g + 1], n[m + 2] = r[g + 2], n[m + 3] = r[g + 3];
	else if (c == 1) {
		var _ = r[g + 3] * .00392156862745098, N = r[g] * _, T = r[g + 1] * _, B = r[g + 2] * _, C = n[m + 3] * (1 / 255), R = n[m] * C, U = n[m + 1] * C, q = n[m + 2] * C, j = 1 - _, V = _ + C * j, P = V == 0 ? 0 : 1 / V;
		n[m + 3] = 255 * V, n[m + 0] = (N + R * j) * P, n[m + 1] = (T + U * j) * P, n[m + 2] = (B + q * j) * P;
	} else if (c == 2) {
		var _ = r[g + 3], N = r[g], T = r[g + 1], B = r[g + 2], C = n[m + 3], R = n[m], U = n[m + 1], q = n[m + 2];
		_ == C && N == R && T == U && B == q ? (n[m] = 0, n[m + 1] = 0, n[m + 2] = 0, n[m + 3] = 0) : (n[m] = N, n[m + 1] = T, n[m + 2] = B, n[m + 3] = _);
	} else if (c == 3) {
		var _ = r[g + 3], N = r[g], T = r[g + 1], B = r[g + 2], C = n[m + 3], R = n[m], U = n[m + 1], q = n[m + 2];
		if (_ == C && N == R && T == U && B == q) continue;
		if (_ < 220 && C > 20) return !1;
	}
	return !0;
};
re.encode = function(r, e, t, n, i, o, l) {
	n == null && (n = 0), l == null && (l = !1);
	var h = re.encode.compress(r, e, t, n, [
		!1,
		!1,
		!1,
		0,
		l
	]);
	return re.encode.compressPNG(h, -1), re.encode._main(h, e, t, i, o);
};
re.encodeLL = function(r, e, t, n, i, o, l, h) {
	for (var c = {
		ctype: (n == 1 ? 0 : 2) + (i == 0 ? 0 : 4),
		depth: o,
		frames: []
	}, u = (n + i) * o, v = u * e, g = 0; g < r.length; g++) c.frames.push({
		rect: {
			x: 0,
			y: 0,
			width: e,
			height: t
		},
		img: new Uint8Array(r[g]),
		blend: 0,
		dispose: 1,
		bpp: Math.ceil(u / 8),
		bpl: Math.ceil(v / 8)
	});
	return re.encode.compressPNG(c, 0, !0), re.encode._main(c, e, t, l, h);
};
re.encode._main = function(r, e, t, n, i) {
	i == null && (i = {});
	var o = re.crc.crc, l = re._bin.writeUint, h = re._bin.writeUshort, c = re._bin.writeASCII, u = 8, v = r.frames.length > 1, g = !1, m = 33 + (v ? 20 : 0);
	if (i.sRGB != null && (m += 13), i.pHYs != null && (m += 21), r.ctype == 3) {
		for (var y = r.plte.length, k = 0; k < y; k++) r.plte[k] >>> 24 != 255 && (g = !0);
		m += 8 + y * 3 + 4 + (g ? 8 + y * 1 + 4 : 0);
	}
	for (var _ = 0; _ < r.frames.length; _++) {
		var N = r.frames[_];
		v && (m += 38), m += N.cimg.length + 12, _ != 0 && (m += 4);
	}
	m += 12;
	for (var T = new Uint8Array(m), B = [
		137,
		80,
		78,
		71,
		13,
		10,
		26,
		10
	], k = 0; k < 8; k++) T[k] = B[k];
	if (l(T, u, 13), u += 4, c(T, u, "IHDR"), u += 4, l(T, u, e), u += 4, l(T, u, t), u += 4, T[u] = r.depth, u++, T[u] = r.ctype, u++, T[u] = 0, u++, T[u] = 0, u++, T[u] = 0, u++, l(T, u, o(T, u - 17, 17)), u += 4, i.sRGB != null && (l(T, u, 1), u += 4, c(T, u, "sRGB"), u += 4, T[u] = i.sRGB, u++, l(T, u, o(T, u - 5, 5)), u += 4), i.pHYs != null && (l(T, u, 9), u += 4, c(T, u, "pHYs"), u += 4, l(T, u, i.pHYs[0]), u += 4, l(T, u, i.pHYs[1]), u += 4, T[u] = i.pHYs[2], u++, l(T, u, o(T, u - 13, 13)), u += 4), v && (l(T, u, 8), u += 4, c(T, u, "acTL"), u += 4, l(T, u, r.frames.length), u += 4, l(T, u, i.loop != null ? i.loop : 0), u += 4, l(T, u, o(T, u - 12, 12)), u += 4), r.ctype == 3) {
		var y = r.plte.length;
		l(T, u, y * 3), u += 4, c(T, u, "PLTE"), u += 4;
		for (var k = 0; k < y; k++) {
			var C = k * 3, R = r.plte[k], U = R & 255, q = R >>> 8 & 255, j = R >>> 16 & 255;
			T[u + C + 0] = U, T[u + C + 1] = q, T[u + C + 2] = j;
		}
		if (u += y * 3, l(T, u, o(T, u - y * 3 - 4, y * 3 + 4)), u += 4, g) {
			l(T, u, y), u += 4, c(T, u, "tRNS"), u += 4;
			for (var k = 0; k < y; k++) T[u + k] = r.plte[k] >>> 24 & 255;
			u += y, l(T, u, o(T, u - y - 4, y + 4)), u += 4;
		}
	}
	for (var V = 0, _ = 0; _ < r.frames.length; _++) {
		var N = r.frames[_];
		v && (l(T, u, 26), u += 4, c(T, u, "fcTL"), u += 4, l(T, u, V++), u += 4, l(T, u, N.rect.width), u += 4, l(T, u, N.rect.height), u += 4, l(T, u, N.rect.x), u += 4, l(T, u, N.rect.y), u += 4, h(T, u, n[_]), u += 2, h(T, u, 1e3), u += 2, T[u] = N.dispose, u++, T[u] = N.blend, u++, l(T, u, o(T, u - 30, 30)), u += 4);
		var P = N.cimg, y = P.length;
		l(T, u, y + (_ == 0 ? 0 : 4)), u += 4;
		var W = u;
		c(T, u, _ == 0 ? "IDAT" : "fdAT"), u += 4, _ != 0 && (l(T, u, V++), u += 4), T.set(P, u), u += y, l(T, u, o(T, W, u - W)), u += 4;
	}
	return l(T, u, 0), u += 4, c(T, u, "IEND"), u += 4, l(T, u, o(T, u - 4, 4)), u += 4, T.buffer;
};
re.encode.compressPNG = function(r, e, t) {
	for (var n = 0; n < r.frames.length; n++) {
		var i = r.frames[n];
		i.rect.width;
		var o = i.rect.height, l = new Uint8Array(o * i.bpl + o);
		i.cimg = re.encode._filterZero(i.img, o, i.bpp, i.bpl, l, e, t);
	}
};
re.encode.compress = function(r, e, t, n, i) {
	for (var o = i[0], l = i[1], h = i[2], c = i[3], u = i[4], v = 6, g = 8, m = 255, y = 0; y < r.length; y++) for (var k = new Uint8Array(r[y]), _ = k.length, N = 0; N < _; N += 4) m &= k[N + 3];
	var T = m != 255, B = re.encode.framize(r, e, t, o, l, h), C = {}, R = [], U = [];
	if (n != 0) {
		for (var q = [], N = 0; N < B.length; N++) q.push(B[N].img.buffer);
		for (var j = re.encode.concatRGBA(q), V = re.quantize(j, n), P = 0, W = new Uint8Array(V.abuf), N = 0; N < B.length; N++) {
			var Y = B[N].img, Z = Y.length;
			U.push(new Uint8Array(V.inds.buffer, P >> 2, Z >> 2));
			for (var y = 0; y < Z; y += 4) Y[y] = W[P + y], Y[y + 1] = W[P + y + 1], Y[y + 2] = W[P + y + 2], Y[y + 3] = W[P + y + 3];
			P += Z;
		}
		for (var N = 0; N < V.plte.length; N++) R.push(V.plte[N].est.rgba);
	} else for (var y = 0; y < B.length; y++) {
		var X = B[y], J = new Uint32Array(X.img.buffer), K = X.rect.width, _ = J.length, L = new Uint8Array(_);
		U.push(L);
		for (var N = 0; N < _; N++) {
			var te = J[N];
			if (N != 0 && te == J[N - 1]) L[N] = L[N - 1];
			else if (N > K && te == J[N - K]) L[N] = L[N - K];
			else {
				var oe = C[te];
				if (oe == null && (C[te] = oe = R.length, R.push(te), R.length >= 300)) break;
				L[N] = oe;
			}
		}
	}
	var be = R.length;
	be <= 256 && u == !1 && (be <= 2 ? g = 1 : be <= 4 ? g = 2 : be <= 16 ? g = 4 : g = 8, g = Math.max(g, c));
	for (var y = 0; y < B.length; y++) {
		var X = B[y];
		X.rect.x, X.rect.y;
		var K = X.rect.width, ke = X.rect.height, ve = X.img;
		new Uint32Array(ve.buffer);
		var ge = 4 * K, xe = 4;
		if (be <= 256 && u == !1) {
			ge = Math.ceil(g * K / 8);
			for (var he = new Uint8Array(ge * ke), ue = U[y], de = 0; de < ke; de++) {
				var N = de * ge, Q = de * K;
				if (g == 8) for (var ie = 0; ie < K; ie++) he[N + ie] = ue[Q + ie];
				else if (g == 4) for (var ie = 0; ie < K; ie++) he[N + (ie >> 1)] |= ue[Q + ie] << 4 - (ie & 1) * 4;
				else if (g == 2) for (var ie = 0; ie < K; ie++) he[N + (ie >> 2)] |= ue[Q + ie] << 6 - (ie & 3) * 2;
				else if (g == 1) for (var ie = 0; ie < K; ie++) he[N + (ie >> 3)] |= ue[Q + ie] << 7 - (ie & 7) * 1;
			}
			ve = he, v = 3, xe = 1;
		} else if (T == !1 && B.length == 1) {
			for (var he = new Uint8Array(K * ke * 3), _e = K * ke, N = 0; N < _e; N++) {
				var Y = N * 3, Se = N * 4;
				he[Y] = ve[Se], he[Y + 1] = ve[Se + 1], he[Y + 2] = ve[Se + 2];
			}
			ve = he, v = 2, xe = 3, ge = 3 * K;
		}
		X.img = ve, X.bpl = ge, X.bpp = xe;
	}
	return {
		ctype: v,
		depth: g,
		plte: R,
		frames: B
	};
};
re.encode.framize = function(r, e, t, n, i, o) {
	for (var l = [], h = 0; h < r.length; h++) {
		var c = new Uint8Array(r[h]), u = new Uint32Array(c.buffer), v, g = 0, m = 0, y = e, k = t, _ = n ? 1 : 0;
		if (h != 0) {
			for (var N = o || n || h == 1 || l[h - 2].dispose != 0 ? 1 : 2, T = 0, B = 1e9, C = 0; C < N; C++) {
				for (var X = new Uint8Array(r[h - 1 - C]), R = new Uint32Array(r[h - 1 - C]), U = e, q = t, j = -1, V = -1, P = 0; P < t; P++) for (var W = 0; W < e; W++) {
					var Y = P * e + W;
					u[Y] != R[Y] && (W < U && (U = W), W > j && (j = W), P < q && (q = P), P > V && (V = P));
				}
				j == -1 && (U = q = j = V = 0), i && ((U & 1) == 1 && U--, (q & 1) == 1 && q--);
				var Z = (j - U + 1) * (V - q + 1);
				Z < B && (B = Z, T = C, g = U, m = q, y = j - U + 1, k = V - q + 1);
			}
			var X = new Uint8Array(r[h - 1 - T]);
			T == 1 && (l[h - 1].dispose = 2), v = new Uint8Array(y * k * 4), re._copyTile(X, e, t, v, y, k, -g, -m, 0), _ = re._copyTile(c, e, t, v, y, k, -g, -m, 3) ? 1 : 0, _ == 1 ? re.encode._prepareDiff(c, e, t, v, {
				x: g,
				y: m,
				width: y,
				height: k
			}) : re._copyTile(c, e, t, v, y, k, -g, -m, 0);
		} else v = c.slice(0);
		l.push({
			rect: {
				x: g,
				y: m,
				width: y,
				height: k
			},
			img: v,
			blend: _,
			dispose: 0
		});
	}
	if (n) for (var h = 0; h < l.length; h++) {
		var J = l[h];
		if (J.blend != 1) {
			var K = J.rect, L = l[h - 1].rect, te = Math.min(K.x, L.x), oe = Math.min(K.y, L.y), be = Math.max(K.x + K.width, L.x + L.width), ke = Math.max(K.y + K.height, L.y + L.height), ve = {
				x: te,
				y: oe,
				width: be - te,
				height: ke - oe
			};
			l[h - 1].dispose = 1, h - 1 != 0 && re.encode._updateFrame(r, e, t, l, h - 1, ve, i), re.encode._updateFrame(r, e, t, l, h, ve, i);
		}
	}
	var ge = 0;
	if (r.length != 1) for (var Y = 0; Y < l.length; Y++) {
		var J = l[Y];
		ge += J.rect.width * J.rect.height;
	}
	return l;
};
re.encode._updateFrame = function(r, e, t, n, i, o, l) {
	for (var h = Uint8Array, c = Uint32Array, u = new h(r[i - 1]), v = new c(r[i - 1]), g = i + 1 < r.length ? new h(r[i + 1]) : null, m = new h(r[i]), y = new c(m.buffer), k = e, _ = t, N = -1, T = -1, B = 0; B < o.height; B++) for (var C = 0; C < o.width; C++) {
		var R = o.x + C, U = o.y + B, q = U * e + R, j = y[q];
		j == 0 || n[i - 1].dispose == 0 && v[q] == j && (g == null || g[q * 4 + 3] != 0) || (R < k && (k = R), R > N && (N = R), U < _ && (_ = U), U > T && (T = U));
	}
	N == -1 && (k = _ = N = T = 0), l && ((k & 1) == 1 && k--, (_ & 1) == 1 && _--), o = {
		x: k,
		y: _,
		width: N - k + 1,
		height: T - _ + 1
	};
	var V = n[i];
	V.rect = o, V.blend = 1, V.img = new Uint8Array(o.width * o.height * 4), n[i - 1].dispose == 0 ? (re._copyTile(u, e, t, V.img, o.width, o.height, -o.x, -o.y, 0), re.encode._prepareDiff(m, e, t, V.img, o)) : re._copyTile(m, e, t, V.img, o.width, o.height, -o.x, -o.y, 0);
};
re.encode._prepareDiff = function(r, e, t, n, i) {
	re._copyTile(r, e, t, n, i.width, i.height, -i.x, -i.y, 2);
};
re.encode._filterZero = function(r, e, t, n, i, o, l) {
	var h = [], c = [
		0,
		1,
		2,
		3,
		4
	];
	o != -1 ? c = [o] : (e * n > 5e5 || t == 1) && (c = [0]);
	var u;
	l && (u = { level: 0 });
	for (var v = l && UZIP != null ? UZIP : ws.default, g = 0; g < c.length; g++) {
		for (var m = 0; m < e; m++) re.encode._filterLine(i, r, m, n, t, c[g]);
		h.push(v.deflate(i, u));
	}
	for (var y, k = 1e9, g = 0; g < h.length; g++) h[g].length < k && (y = g, k = h[g].length);
	return h[y];
};
re.encode._filterLine = function(r, e, t, n, i, o) {
	var l = t * n, h = l + t, c = re.decode._paeth;
	if (r[h] = o, h++, o == 0) if (n < 500) for (var u = 0; u < n; u++) r[h + u] = e[l + u];
	else r.set(new Uint8Array(e.buffer, l, n), h);
	else if (o == 1) {
		for (var u = 0; u < i; u++) r[h + u] = e[l + u];
		for (var u = i; u < n; u++) r[h + u] = e[l + u] - e[l + u - i] + 256 & 255;
	} else if (t == 0) {
		for (var u = 0; u < i; u++) r[h + u] = e[l + u];
		if (o == 2) for (var u = i; u < n; u++) r[h + u] = e[l + u];
		if (o == 3) for (var u = i; u < n; u++) r[h + u] = e[l + u] - (e[l + u - i] >> 1) + 256 & 255;
		if (o == 4) for (var u = i; u < n; u++) r[h + u] = e[l + u] - c(e[l + u - i], 0, 0) + 256 & 255;
	} else {
		if (o == 2) for (var u = 0; u < n; u++) r[h + u] = e[l + u] + 256 - e[l + u - n] & 255;
		if (o == 3) {
			for (var u = 0; u < i; u++) r[h + u] = e[l + u] + 256 - (e[l + u - n] >> 1) & 255;
			for (var u = i; u < n; u++) r[h + u] = e[l + u] + 256 - (e[l + u - n] + e[l + u - i] >> 1) & 255;
		}
		if (o == 4) {
			for (var u = 0; u < i; u++) r[h + u] = e[l + u] + 256 - c(0, e[l + u - n], 0) & 255;
			for (var u = i; u < n; u++) r[h + u] = e[l + u] + 256 - c(e[l + u - i], e[l + u - n], e[l + u - i - n]) & 255;
		}
	}
};
re.crc = {
	table: (function() {
		for (var r = /* @__PURE__ */ new Uint32Array(256), e = 0; e < 256; e++) {
			for (var t = e, n = 0; n < 8; n++) t & 1 ? t = 0xedb88320 ^ t >>> 1 : t = t >>> 1;
			r[e] = t;
		}
		return r;
	})(),
	update: function(r, e, t, n) {
		for (var i = 0; i < n; i++) r = re.crc.table[(r ^ e[t + i]) & 255] ^ r >>> 8;
		return r;
	},
	crc: function(r, e, t) {
		return re.crc.update(0xffffffff, r, e, t) ^ 0xffffffff;
	}
};
re.quantize = function(r, e) {
	var t = new Uint8Array(r), n = t.slice(0), i = new Uint32Array(n.buffer), o = re.quantize.getKDtree(n, e), l = o[0], h = o[1];
	re.quantize.planeDst;
	for (var c = t, u = i, v = c.length, g = new Uint8Array(t.length >> 2), m = 0; m < v; m += 4) {
		var y = c[m] * .00392156862745098, k = c[m + 1] * (1 / 255), _ = c[m + 2] * (1 / 255), N = c[m + 3] * (1 / 255), T = re.quantize.getNearest(l, y, k, _, N);
		g[m >> 2] = T.ind, u[m >> 2] = T.est.rgba;
	}
	return {
		abuf: n.buffer,
		inds: g,
		plte: h
	};
};
re.quantize.getKDtree = function(r, e, t) {
	t == null && (t = 1e-4);
	var n = new Uint32Array(r.buffer), i = {
		i0: 0,
		i1: r.length,
		bst: null,
		est: null,
		tdst: 0,
		left: null,
		right: null
	};
	i.bst = re.quantize.stats(r, i.i0, i.i1), i.est = re.quantize.estats(i.bst);
	for (var o = [i]; o.length < e;) {
		for (var l = 0, h = 0, c = 0; c < o.length; c++) o[c].est.L > l && (l = o[c].est.L, h = c);
		if (l < t) break;
		var u = o[h], v = re.quantize.splitPixels(r, n, u.i0, u.i1, u.est.e, u.est.eMq255);
		if (u.i0 >= v || u.i1 <= v) {
			u.est.L = 0;
			continue;
		}
		var g = {
			i0: u.i0,
			i1: v,
			bst: null,
			est: null,
			tdst: 0,
			left: null,
			right: null
		};
		g.bst = re.quantize.stats(r, g.i0, g.i1), g.est = re.quantize.estats(g.bst);
		var m = {
			i0: v,
			i1: u.i1,
			bst: null,
			est: null,
			tdst: 0,
			left: null,
			right: null
		};
		m.bst = {
			R: [],
			m: [],
			N: u.bst.N - g.bst.N
		};
		for (var c = 0; c < 16; c++) m.bst.R[c] = u.bst.R[c] - g.bst.R[c];
		for (var c = 0; c < 4; c++) m.bst.m[c] = u.bst.m[c] - g.bst.m[c];
		m.est = re.quantize.estats(m.bst), u.left = g, u.right = m, o[h] = g, o.push(m);
	}
	o.sort(function(y, k) {
		return k.bst.N - y.bst.N;
	});
	for (var c = 0; c < o.length; c++) o[c].ind = c;
	return [i, o];
};
re.quantize.getNearest = function(r, e, t, n, i) {
	if (r.left == null) return r.tdst = re.quantize.dist(r.est.q, e, t, n, i), r;
	var o = re.quantize.planeDst(r.est, e, t, n, i), l = r.left, h = r.right;
	o > 0 && (l = r.right, h = r.left);
	var c = re.quantize.getNearest(l, e, t, n, i);
	if (c.tdst <= o * o) return c;
	var u = re.quantize.getNearest(h, e, t, n, i);
	return u.tdst < c.tdst ? u : c;
};
re.quantize.planeDst = function(r, e, t, n, i) {
	var o = r.e;
	return o[0] * e + o[1] * t + o[2] * n + o[3] * i - r.eMq;
};
re.quantize.dist = function(r, e, t, n, i) {
	var o = e - r[0], l = t - r[1], h = n - r[2], c = i - r[3];
	return o * o + l * l + h * h + c * c;
};
re.quantize.splitPixels = function(r, e, t, n, i, o) {
	var l = re.quantize.vecDot;
	for (n -= 4; t < n;) {
		for (; l(r, t, i) <= o;) t += 4;
		for (; l(r, n, i) > o;) n -= 4;
		if (t >= n) break;
		var h = e[t >> 2];
		e[t >> 2] = e[n >> 2], e[n >> 2] = h, t += 4, n -= 4;
	}
	for (; l(r, t, i) > o;) t -= 4;
	return t + 4;
};
re.quantize.vecDot = function(r, e, t) {
	return r[e] * t[0] + r[e + 1] * t[1] + r[e + 2] * t[2] + r[e + 3] * t[3];
};
re.quantize.stats = function(r, e, t) {
	for (var n = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0
	], i = [
		0,
		0,
		0,
		0
	], o = t - e >> 2, l = e; l < t; l += 4) {
		var h = r[l] * .00392156862745098, c = r[l + 1] * (1 / 255), u = r[l + 2] * (1 / 255), v = r[l + 3] * (1 / 255);
		i[0] += h, i[1] += c, i[2] += u, i[3] += v, n[0] += h * h, n[1] += h * c, n[2] += h * u, n[3] += h * v, n[5] += c * c, n[6] += c * u, n[7] += c * v, n[10] += u * u, n[11] += u * v, n[15] += v * v;
	}
	return n[4] = n[1], n[8] = n[2], n[9] = n[6], n[12] = n[3], n[13] = n[7], n[14] = n[11], {
		R: n,
		m: i,
		N: o
	};
};
re.quantize.estats = function(r) {
	var e = r.R, t = r.m, n = r.N, i = t[0], o = t[1], l = t[2], h = t[3], c = n == 0 ? 0 : 1 / n, u = [
		e[0] - i * i * c,
		e[1] - i * o * c,
		e[2] - i * l * c,
		e[3] - i * h * c,
		e[4] - o * i * c,
		e[5] - o * o * c,
		e[6] - o * l * c,
		e[7] - o * h * c,
		e[8] - l * i * c,
		e[9] - l * o * c,
		e[10] - l * l * c,
		e[11] - l * h * c,
		e[12] - h * i * c,
		e[13] - h * o * c,
		e[14] - h * l * c,
		e[15] - h * h * c
	], v = u, g = re.M4, m = [
		.5,
		.5,
		.5,
		.5
	], y = 0, k = 0;
	if (n != 0) for (var _ = 0; _ < 10 && (m = g.multVec(v, m), k = Math.sqrt(g.dot(m, m)), m = g.sml(1 / k, m), !(Math.abs(k - y) < 1e-9)); _++) y = k;
	var N = [
		i * c,
		o * c,
		l * c,
		h * c
	], T = g.dot(g.sml(255, N), m);
	return {
		Cov: u,
		q: N,
		e: m,
		L: y,
		eMq255: T,
		eMq: g.dot(m, N),
		rgba: (Math.round(255 * N[3]) << 24 | Math.round(255 * N[2]) << 16 | Math.round(255 * N[1]) << 8 | Math.round(255 * N[0]) << 0) >>> 0
	};
};
re.M4 = {
	multVec: function(r, e) {
		return [
			r[0] * e[0] + r[1] * e[1] + r[2] * e[2] + r[3] * e[3],
			r[4] * e[0] + r[5] * e[1] + r[6] * e[2] + r[7] * e[3],
			r[8] * e[0] + r[9] * e[1] + r[10] * e[2] + r[11] * e[3],
			r[12] * e[0] + r[13] * e[1] + r[14] * e[2] + r[15] * e[3]
		];
	},
	dot: function(r, e) {
		return r[0] * e[0] + r[1] * e[1] + r[2] * e[2] + r[3] * e[3];
	},
	sml: function(r, e) {
		return [
			r * e[0],
			r * e[1],
			r * e[2],
			r * e[3]
		];
	}
};
re.encode.concatRGBA = function(r) {
	for (var e = 0, t = 0; t < r.length; t++) e += r[t].byteLength;
	for (var n = new Uint8Array(e), i = 0, t = 0; t < r.length; t++) {
		for (var o = new Uint8Array(r[t]), l = o.length, h = 0; h < l; h += 4) {
			var c = o[h], u = o[h + 1], v = o[h + 2], g = o[h + 3];
			g == 0 && (c = u = v = 0), n[i + h] = c, n[i + h + 1] = u, n[i + h + 2] = v, n[i + h + 3] = g;
		}
		i += l;
	}
	return n.buffer;
};
var Ss = function(r) {
	if (r === 0) return wr.Greyscale;
	if (r === 2) return wr.Truecolour;
	if (r === 3) return wr.IndexedColour;
	if (r === 4) return wr.GreyscaleWithAlpha;
	if (r === 6) return wr.TruecolourWithAlpha;
	throw new Error("Unknown color type: " + r);
}, ks = function(r) {
	for (var e = Math.floor(r.length / 4), t = new Uint8Array(e * 3), n = new Uint8Array(e * 1), i = 0, o = 0, l = 0; i < r.length;) t[o++] = r[i++], t[o++] = r[i++], t[o++] = r[i++], n[l++] = r[i++];
	return {
		rgbChannel: t,
		alphaChannel: n
	};
}, wr;
(function(r) {
	r.Greyscale = "Greyscale", r.Truecolour = "Truecolour", r.IndexedColour = "IndexedColour", r.GreyscaleWithAlpha = "GreyscaleWithAlpha", r.TruecolourWithAlpha = "TruecolourWithAlpha";
})(wr || (wr = {}));
var Fs = (function() {
	function r(e) {
		var t = re.decode(e), n = re.toRGBA8(t);
		if (n.length > 1) throw new Error("Animated PNGs are not supported");
		var i = ks(new Uint8Array(n[0])), o = i.rgbChannel, l = i.alphaChannel;
		this.rgbChannel = o, l.some(function(h) {
			return h < 255;
		}) && (this.alphaChannel = l), this.type = Ss(t.ctype), this.width = t.width, this.height = t.height, this.bitsPerComponent = 8;
	}
	return r.load = function(e) {
		return new r(e);
	}, r;
})(), wo = (function() {
	function r(e) {
		this.image = e, this.bitsPerComponent = e.bitsPerComponent, this.width = e.width, this.height = e.height, this.colorSpace = "DeviceRGB";
	}
	return r.for = function(e) {
		return Ue(this, void 0, void 0, function() {
			var t;
			return je(this, function(n) {
				return t = Fs.load(e), [2, new r(t)];
			});
		});
	}, r.prototype.embedIntoContext = function(e, t) {
		return Ue(this, void 0, void 0, function() {
			var n, i;
			return je(this, function(o) {
				return n = this.embedAlphaChannel(e), i = e.flateStream(this.image.rgbChannel, {
					Type: "XObject",
					Subtype: "Image",
					BitsPerComponent: this.image.bitsPerComponent,
					Width: this.image.width,
					Height: this.image.height,
					ColorSpace: this.colorSpace,
					SMask: n
				}), t ? (e.assign(t, i), [2, t]) : [2, e.register(i)];
			});
		});
	}, r.prototype.embedAlphaChannel = function(e) {
		if (this.image.alphaChannel) {
			var t = e.flateStream(this.image.alphaChannel, {
				Type: "XObject",
				Subtype: "Image",
				Height: this.image.height,
				Width: this.image.width,
				BitsPerComponent: this.image.bitsPerComponent,
				ColorSpace: "DeviceGray",
				Decode: [0, 1]
			});
			return e.register(t);
		}
	}, r;
})(), So = (function() {
	function r(e, t, n) {
		this.bytes = e, this.start = t || 0, this.pos = this.start, this.end = t && n ? t + n : this.bytes.length;
	}
	return Object.defineProperty(r.prototype, "length", {
		get: function() {
			return this.end - this.start;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(r.prototype, "isEmpty", {
		get: function() {
			return this.length === 0;
		},
		enumerable: !1,
		configurable: !0
	}), r.prototype.getByte = function() {
		return this.pos >= this.end ? -1 : this.bytes[this.pos++];
	}, r.prototype.getUint16 = function() {
		var e = this.getByte(), t = this.getByte();
		return e === -1 || t === -1 ? -1 : (e << 8) + t;
	}, r.prototype.getInt32 = function() {
		var e = this.getByte(), t = this.getByte(), n = this.getByte(), i = this.getByte();
		return (e << 24) + (t << 16) + (n << 8) + i;
	}, r.prototype.getBytes = function(e, t) {
		t === void 0 && (t = !1);
		var n = this.bytes, i = this.pos, o = this.end;
		if (e) {
			var h = i + e;
			h > o && (h = o), this.pos = h;
			var l = n.subarray(i, h);
			return t ? new Uint8ClampedArray(l) : l;
		} else {
			var l = n.subarray(i, o);
			return t ? new Uint8ClampedArray(l) : l;
		}
	}, r.prototype.peekByte = function() {
		var e = this.getByte();
		return this.pos--, e;
	}, r.prototype.peekBytes = function(e, t) {
		t === void 0 && (t = !1);
		var n = this.getBytes(e, t);
		return this.pos -= n.length, n;
	}, r.prototype.skip = function(e) {
		e || (e = 1), this.pos += e;
	}, r.prototype.reset = function() {
		this.pos = this.start;
	}, r.prototype.moveStart = function() {
		this.start = this.pos;
	}, r.prototype.makeSubStream = function(e, t) {
		return new r(this.bytes, e, t);
	}, r.prototype.decode = function() {
		return this.bytes;
	}, r;
})(), _s = /* @__PURE__ */ new Uint8Array(0), dn = (function() {
	function r(e) {
		if (this.pos = 0, this.bufferLength = 0, this.eof = !1, this.buffer = _s, this.minBufferLength = 512, e) for (; this.minBufferLength < e;) this.minBufferLength *= 2;
	}
	return Object.defineProperty(r.prototype, "isEmpty", {
		get: function() {
			for (; !this.eof && this.bufferLength === 0;) this.readBlock();
			return this.bufferLength === 0;
		},
		enumerable: !1,
		configurable: !0
	}), r.prototype.getByte = function() {
		for (var e = this.pos; this.bufferLength <= e;) {
			if (this.eof) return -1;
			this.readBlock();
		}
		return this.buffer[this.pos++];
	}, r.prototype.getUint16 = function() {
		var e = this.getByte(), t = this.getByte();
		return e === -1 || t === -1 ? -1 : (e << 8) + t;
	}, r.prototype.getInt32 = function() {
		var e = this.getByte(), t = this.getByte(), n = this.getByte(), i = this.getByte();
		return (e << 24) + (t << 16) + (n << 8) + i;
	}, r.prototype.getBytes = function(e, t) {
		t === void 0 && (t = !1);
		var n, i = this.pos;
		if (e) {
			for (this.ensureBuffer(i + e), n = i + e; !this.eof && this.bufferLength < n;) this.readBlock();
			var o = this.bufferLength;
			n > o && (n = o);
		} else {
			for (; !this.eof;) this.readBlock();
			n = this.bufferLength;
		}
		this.pos = n;
		var l = this.buffer.subarray(i, n);
		return t && !(l instanceof Uint8ClampedArray) ? new Uint8ClampedArray(l) : l;
	}, r.prototype.peekByte = function() {
		var e = this.getByte();
		return this.pos--, e;
	}, r.prototype.peekBytes = function(e, t) {
		t === void 0 && (t = !1);
		var n = this.getBytes(e, t);
		return this.pos -= n.length, n;
	}, r.prototype.skip = function(e) {
		e || (e = 1), this.pos += e;
	}, r.prototype.reset = function() {
		this.pos = 0;
	}, r.prototype.makeSubStream = function(e, t) {
		for (var n = e + t; this.bufferLength <= n && !this.eof;) this.readBlock();
		return new So(this.buffer, e, t);
	}, r.prototype.decode = function() {
		for (; !this.eof;) this.readBlock();
		return this.buffer.subarray(0, this.bufferLength);
	}, r.prototype.readBlock = function() {
		throw new Vt(this.constructor.name, "readBlock");
	}, r.prototype.ensureBuffer = function(e) {
		var t = this.buffer;
		if (e <= t.byteLength) return t;
		for (var n = this.minBufferLength; n < e;) n *= 2;
		var i = new Uint8Array(n);
		return i.set(t), this.buffer = i;
	}, r;
})(), ma = function(r) {
	return r === 32 || r === 9 || r === 13 || r === 10;
}, xs = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = r.call(this, n) || this;
		return i.stream = t, i.input = /* @__PURE__ */ new Uint8Array(5), n && (n = .8 * n), i;
	}
	return e.prototype.readBlock = function() {
		for (var t = 126, n = 122, i = -1, o = this.stream, l = o.getByte(); ma(l);) l = o.getByte();
		if (l === i || l === t) {
			this.eof = !0;
			return;
		}
		var h = this.bufferLength, c, u;
		if (l === n) {
			for (c = this.ensureBuffer(h + 4), u = 0; u < 4; ++u) c[h + u] = 0;
			this.bufferLength += 4;
		} else {
			var v = this.input;
			for (v[0] = l, u = 1; u < 5; ++u) {
				for (l = o.getByte(); ma(l);) l = o.getByte();
				if (v[u] = l, l === i || l === t) break;
			}
			if (c = this.ensureBuffer(h + u - 1), this.bufferLength += u - 1, u < 5) {
				for (; u < 5; ++u) v[u] = 117;
				this.eof = !0;
			}
			var g = 0;
			for (u = 0; u < 5; ++u) g = g * 85 + (v[u] - 33);
			for (u = 3; u >= 0; --u) c[h + u] = g & 255, g >>= 8;
		}
	}, e;
})(dn), Es = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = r.call(this, n) || this;
		return i.stream = t, i.firstDigit = -1, n && (n = .5 * n), i;
	}
	return e.prototype.readBlock = function() {
		var t = this.stream.getBytes(8e3);
		if (!t.length) {
			this.eof = !0;
			return;
		}
		for (var n = t.length + 1 >> 1, i = this.ensureBuffer(this.bufferLength + n), o = this.bufferLength, l = this.firstDigit, h = 0, c = t.length; h < c; h++) {
			var u = t[h], v = void 0;
			if (u >= 48 && u <= 57) v = u & 15;
			else if (u >= 65 && u <= 70 || u >= 97 && u <= 102) v = (u & 15) + 9;
			else if (u === 62) {
				this.eof = !0;
				break;
			} else continue;
			l < 0 ? l = v : (i[o++] = l << 4 | v, l = -1);
		}
		l >= 0 && this.eof && (i[o++] = l << 4, l = -1), this.firstDigit = l, this.bufferLength = o;
	}, e;
})(dn), wa = new Int32Array([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]), Cs = new Int32Array([
	3,
	4,
	5,
	6,
	7,
	8,
	9,
	10,
	65547,
	65549,
	65551,
	65553,
	131091,
	131095,
	131099,
	131103,
	196643,
	196651,
	196659,
	196667,
	262211,
	262227,
	262243,
	262259,
	327811,
	327843,
	327875,
	327907,
	258,
	258,
	258
]), Ts = new Int32Array([
	1,
	2,
	3,
	4,
	65541,
	65543,
	131081,
	131085,
	196625,
	196633,
	262177,
	262193,
	327745,
	327777,
	393345,
	393409,
	459009,
	459137,
	524801,
	525057,
	590849,
	591361,
	657409,
	658433,
	724993,
	727041,
	794625,
	798721,
	868353,
	876545
]), As = [new Int32Array([
	459008,
	524368,
	524304,
	524568,
	459024,
	524400,
	524336,
	590016,
	459016,
	524384,
	524320,
	589984,
	524288,
	524416,
	524352,
	590048,
	459012,
	524376,
	524312,
	589968,
	459028,
	524408,
	524344,
	590032,
	459020,
	524392,
	524328,
	59e4,
	524296,
	524424,
	524360,
	590064,
	459010,
	524372,
	524308,
	524572,
	459026,
	524404,
	524340,
	590024,
	459018,
	524388,
	524324,
	589992,
	524292,
	524420,
	524356,
	590056,
	459014,
	524380,
	524316,
	589976,
	459030,
	524412,
	524348,
	590040,
	459022,
	524396,
	524332,
	590008,
	524300,
	524428,
	524364,
	590072,
	459009,
	524370,
	524306,
	524570,
	459025,
	524402,
	524338,
	590020,
	459017,
	524386,
	524322,
	589988,
	524290,
	524418,
	524354,
	590052,
	459013,
	524378,
	524314,
	589972,
	459029,
	524410,
	524346,
	590036,
	459021,
	524394,
	524330,
	590004,
	524298,
	524426,
	524362,
	590068,
	459011,
	524374,
	524310,
	524574,
	459027,
	524406,
	524342,
	590028,
	459019,
	524390,
	524326,
	589996,
	524294,
	524422,
	524358,
	590060,
	459015,
	524382,
	524318,
	589980,
	459031,
	524414,
	524350,
	590044,
	459023,
	524398,
	524334,
	590012,
	524302,
	524430,
	524366,
	590076,
	459008,
	524369,
	524305,
	524569,
	459024,
	524401,
	524337,
	590018,
	459016,
	524385,
	524321,
	589986,
	524289,
	524417,
	524353,
	590050,
	459012,
	524377,
	524313,
	589970,
	459028,
	524409,
	524345,
	590034,
	459020,
	524393,
	524329,
	590002,
	524297,
	524425,
	524361,
	590066,
	459010,
	524373,
	524309,
	524573,
	459026,
	524405,
	524341,
	590026,
	459018,
	524389,
	524325,
	589994,
	524293,
	524421,
	524357,
	590058,
	459014,
	524381,
	524317,
	589978,
	459030,
	524413,
	524349,
	590042,
	459022,
	524397,
	524333,
	590010,
	524301,
	524429,
	524365,
	590074,
	459009,
	524371,
	524307,
	524571,
	459025,
	524403,
	524339,
	590022,
	459017,
	524387,
	524323,
	589990,
	524291,
	524419,
	524355,
	590054,
	459013,
	524379,
	524315,
	589974,
	459029,
	524411,
	524347,
	590038,
	459021,
	524395,
	524331,
	590006,
	524299,
	524427,
	524363,
	590070,
	459011,
	524375,
	524311,
	524575,
	459027,
	524407,
	524343,
	590030,
	459019,
	524391,
	524327,
	589998,
	524295,
	524423,
	524359,
	590062,
	459015,
	524383,
	524319,
	589982,
	459031,
	524415,
	524351,
	590046,
	459023,
	524399,
	524335,
	590014,
	524303,
	524431,
	524367,
	590078,
	459008,
	524368,
	524304,
	524568,
	459024,
	524400,
	524336,
	590017,
	459016,
	524384,
	524320,
	589985,
	524288,
	524416,
	524352,
	590049,
	459012,
	524376,
	524312,
	589969,
	459028,
	524408,
	524344,
	590033,
	459020,
	524392,
	524328,
	590001,
	524296,
	524424,
	524360,
	590065,
	459010,
	524372,
	524308,
	524572,
	459026,
	524404,
	524340,
	590025,
	459018,
	524388,
	524324,
	589993,
	524292,
	524420,
	524356,
	590057,
	459014,
	524380,
	524316,
	589977,
	459030,
	524412,
	524348,
	590041,
	459022,
	524396,
	524332,
	590009,
	524300,
	524428,
	524364,
	590073,
	459009,
	524370,
	524306,
	524570,
	459025,
	524402,
	524338,
	590021,
	459017,
	524386,
	524322,
	589989,
	524290,
	524418,
	524354,
	590053,
	459013,
	524378,
	524314,
	589973,
	459029,
	524410,
	524346,
	590037,
	459021,
	524394,
	524330,
	590005,
	524298,
	524426,
	524362,
	590069,
	459011,
	524374,
	524310,
	524574,
	459027,
	524406,
	524342,
	590029,
	459019,
	524390,
	524326,
	589997,
	524294,
	524422,
	524358,
	590061,
	459015,
	524382,
	524318,
	589981,
	459031,
	524414,
	524350,
	590045,
	459023,
	524398,
	524334,
	590013,
	524302,
	524430,
	524366,
	590077,
	459008,
	524369,
	524305,
	524569,
	459024,
	524401,
	524337,
	590019,
	459016,
	524385,
	524321,
	589987,
	524289,
	524417,
	524353,
	590051,
	459012,
	524377,
	524313,
	589971,
	459028,
	524409,
	524345,
	590035,
	459020,
	524393,
	524329,
	590003,
	524297,
	524425,
	524361,
	590067,
	459010,
	524373,
	524309,
	524573,
	459026,
	524405,
	524341,
	590027,
	459018,
	524389,
	524325,
	589995,
	524293,
	524421,
	524357,
	590059,
	459014,
	524381,
	524317,
	589979,
	459030,
	524413,
	524349,
	590043,
	459022,
	524397,
	524333,
	590011,
	524301,
	524429,
	524365,
	590075,
	459009,
	524371,
	524307,
	524571,
	459025,
	524403,
	524339,
	590023,
	459017,
	524387,
	524323,
	589991,
	524291,
	524419,
	524355,
	590055,
	459013,
	524379,
	524315,
	589975,
	459029,
	524411,
	524347,
	590039,
	459021,
	524395,
	524331,
	590007,
	524299,
	524427,
	524363,
	590071,
	459011,
	524375,
	524311,
	524575,
	459027,
	524407,
	524343,
	590031,
	459019,
	524391,
	524327,
	589999,
	524295,
	524423,
	524359,
	590063,
	459015,
	524383,
	524319,
	589983,
	459031,
	524415,
	524351,
	590047,
	459023,
	524399,
	524335,
	590015,
	524303,
	524431,
	524367,
	590079
]), 9], Ds = [new Int32Array([
	327680,
	327696,
	327688,
	327704,
	327684,
	327700,
	327692,
	327708,
	327682,
	327698,
	327690,
	327706,
	327686,
	327702,
	327694,
	0,
	327681,
	327697,
	327689,
	327705,
	327685,
	327701,
	327693,
	327709,
	327683,
	327699,
	327691,
	327707,
	327687,
	327703,
	327695,
	0
]), 5], Os = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = r.call(this, n) || this;
		i.stream = t;
		var o = t.getByte(), l = t.getByte();
		if (o === -1 || l === -1) throw new Error("Invalid header in flate stream: " + o + ", " + l);
		if ((o & 15) !== 8) throw new Error("Unknown compression method in flate stream: " + o + ", " + l);
		if (((o << 8) + l) % 31 !== 0) throw new Error("Bad FCHECK in flate stream: " + o + ", " + l);
		if (l & 32) throw new Error("FDICT bit set in flate stream: " + o + ", " + l);
		return i.codeSize = 0, i.codeBuf = 0, i;
	}
	return e.prototype.readBlock = function() {
		var t, n, i = this.stream, o = this.getBits(3);
		if (o & 1 && (this.eof = !0), o >>= 1, o === 0) {
			var l = void 0;
			if ((l = i.getByte()) === -1) throw new Error("Bad block header in flate stream");
			var h = l;
			if ((l = i.getByte()) === -1) throw new Error("Bad block header in flate stream");
			if (h |= l << 8, (l = i.getByte()) === -1) throw new Error("Bad block header in flate stream");
			var c = l;
			if ((l = i.getByte()) === -1) throw new Error("Bad block header in flate stream");
			if (c |= l << 8, c !== (~h & 65535) && (h !== 0 || c !== 0)) throw new Error("Bad uncompressed block length in flate stream");
			this.codeBuf = 0, this.codeSize = 0;
			var u = this.bufferLength;
			t = this.ensureBuffer(u + h);
			var v = u + h;
			if (this.bufferLength = v, h === 0) i.peekByte() === -1 && (this.eof = !0);
			else for (var g = u; g < v; ++g) {
				if ((l = i.getByte()) === -1) {
					this.eof = !0;
					break;
				}
				t[g] = l;
			}
			return;
		}
		var m, y;
		if (o === 1) m = As, y = Ds;
		else if (o === 2) {
			var k = this.getBits(5) + 257, _ = this.getBits(5) + 1, N = this.getBits(4) + 4, T = new Uint8Array(wa.length), B = void 0;
			for (B = 0; B < N; ++B) T[wa[B]] = this.getBits(3);
			var C = this.generateHuffmanTable(T);
			n = 0, B = 0;
			for (var R = k + _, U = new Uint8Array(R), q = void 0, j = void 0, V = void 0; B < R;) {
				var P = this.getCode(C);
				if (P === 16) q = 2, j = 3, V = n;
				else if (P === 17) q = 3, j = 3, V = n = 0;
				else if (P === 18) q = 7, j = 11, V = n = 0;
				else {
					U[B++] = n = P;
					continue;
				}
				for (var W = this.getBits(q) + j; W-- > 0;) U[B++] = V;
			}
			m = this.generateHuffmanTable(U.subarray(0, k)), y = this.generateHuffmanTable(U.subarray(k, R));
		} else throw new Error("Unknown block type in flate stream");
		t = this.buffer;
		for (var Y = t ? t.length : 0, Z = this.bufferLength;;) {
			var X = this.getCode(m);
			if (X < 256) {
				Z + 1 >= Y && (t = this.ensureBuffer(Z + 1), Y = t.length), t[Z++] = X;
				continue;
			}
			if (X === 256) {
				this.bufferLength = Z;
				return;
			}
			X -= 257, X = Cs[X];
			var J = X >> 16;
			J > 0 && (J = this.getBits(J)), n = (X & 65535) + J, X = this.getCode(y), X = Ts[X], J = X >> 16, J > 0 && (J = this.getBits(J));
			var K = (X & 65535) + J;
			Z + n >= Y && (t = this.ensureBuffer(Z + n), Y = t.length);
			for (var L = 0; L < n; ++L, ++Z) t[Z] = t[Z - K];
		}
	}, e.prototype.getBits = function(t) {
		for (var n = this.stream, i = this.codeSize, o = this.codeBuf, l; i < t;) {
			if ((l = n.getByte()) === -1) throw new Error("Bad encoding in flate stream");
			o |= l << i, i += 8;
		}
		return l = o & (1 << t) - 1, this.codeBuf = o >> t, this.codeSize = i -= t, l;
	}, e.prototype.getCode = function(t) {
		for (var n = this.stream, i = t[0], o = t[1], l = this.codeSize, h = this.codeBuf, c; l < o && (c = n.getByte()) !== -1;) h |= c << l, l += 8;
		var u = i[h & (1 << o) - 1];
		typeof i == "number" && console.log("FLATE:", u);
		var v = u >> 16, g = u & 65535;
		if (v < 1 || l < v) throw new Error("Bad encoding in flate stream");
		return this.codeBuf = h >> v, this.codeSize = l - v, g;
	}, e.prototype.generateHuffmanTable = function(t) {
		for (var n = t.length, i = 0, o = 0; o < n; ++o) t[o] > i && (i = t[o]);
		for (var l = 1 << i, h = new Int32Array(l), c = 1, u = 0, v = 2; c <= i; ++c, u <<= 1, v <<= 1) for (var g = 0; g < n; ++g) if (t[g] === c) {
			var m = 0, y = u;
			for (o = 0; o < c; ++o) m = m << 1 | y & 1, y >>= 1;
			for (o = m; o < l; o += v) h[o] = c << 16 | g;
			++u;
		}
		return [h, i];
	}, e;
})(dn), Rs = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o = r.call(this, n) || this;
		o.stream = t, o.cachedData = 0, o.bitsCached = 0;
		for (var l = 4096, h = {
			earlyChange: i,
			codeLength: 9,
			nextCode: 258,
			dictionaryValues: new Uint8Array(l),
			dictionaryLengths: new Uint16Array(l),
			dictionaryPrevCodes: new Uint16Array(l),
			currentSequence: new Uint8Array(l),
			currentSequenceLength: 0
		}, c = 0; c < 256; ++c) h.dictionaryValues[c] = c, h.dictionaryLengths[c] = 1;
		return o.lzwState = h, o;
	}
	return e.prototype.readBlock = function() {
		var t = 512, n = t * 2, i = t, o, l, h, c = this.lzwState;
		if (c) {
			var u = c.earlyChange, v = c.nextCode, g = c.dictionaryValues, m = c.dictionaryLengths, y = c.dictionaryPrevCodes, k = c.codeLength, _ = c.prevCode, N = c.currentSequence, T = c.currentSequenceLength, B = 0, C = this.bufferLength, R = this.ensureBuffer(this.bufferLength + n);
			for (o = 0; o < t; o++) {
				var U = this.readBits(k), q = T > 0;
				if (!U || U < 256) N[0] = U, T = 1;
				else if (U >= 258) if (U < v) for (T = m[U], l = T - 1, h = U; l >= 0; l--) N[l] = g[h], h = y[h];
				else N[T++] = N[0];
				else if (U === 256) {
					k = 9, v = 258, T = 0;
					continue;
				} else {
					this.eof = !0, delete this.lzwState;
					break;
				}
				if (q && (y[v] = _, m[v] = m[_] + 1, g[v] = N[0], v++, k = v + u & v + u - 1 ? k : Math.min(Math.log(v + u) / .6931471805599453 + 1, 12) | 0), _ = U, B += T, n < B) {
					do
						n += i;
					while (n < B);
					R = this.ensureBuffer(this.bufferLength + n);
				}
				for (l = 0; l < T; l++) R[C++] = N[l];
			}
			c.nextCode = v, c.codeLength = k, c.prevCode = _, c.currentSequenceLength = T, this.bufferLength = C;
		}
	}, e.prototype.readBits = function(t) {
		for (var n = this.bitsCached, i = this.cachedData; n < t;) {
			var o = this.stream.getByte();
			if (o === -1) return this.eof = !0, null;
			i = i << 8 | o, n += 8;
		}
		return this.bitsCached = n -= t, this.cachedData = i, i >>> n & (1 << t) - 1;
	}, e;
})(dn), Ps = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = r.call(this, n) || this;
		return i.stream = t, i;
	}
	return e.prototype.readBlock = function() {
		var t = this.stream.getBytes(2);
		if (!t || t.length < 2 || t[0] === 128) {
			this.eof = !0;
			return;
		}
		var n, i = this.bufferLength, o = t[0];
		if (o < 128) {
			if (n = this.ensureBuffer(i + o + 1), n[i++] = t[1], o > 0) {
				var l = this.stream.getBytes(o);
				n.set(l, i), i += o;
			}
		} else {
			o = 257 - o;
			var h = t[1];
			n = this.ensureBuffer(i + o + 1);
			for (var c = 0; c < o; c++) n[i++] = h;
		}
		this.bufferLength = i;
	}, e;
})(dn), Sa = function(r, e, t) {
	if (e === O.of("FlateDecode")) return new Os(r);
	if (e === O.of("LZWDecode")) {
		var n = 1;
		if (t instanceof Me) {
			var i = t.lookup(O.of("EarlyChange"));
			i instanceof Ae && (n = i.asNumber());
		}
		return new Rs(r, void 0, n);
	}
	if (e === O.of("ASCII85Decode")) return new xs(r);
	if (e === O.of("ASCIIHexDecode")) return new Es(r);
	if (e === O.of("RunLengthDecode")) return new Ps(r);
	throw new Ff(e.asString());
}, ko = function(r) {
	var e = r.dict, n = new So(r.contents), i = e.lookup(O.of("Filter")), o = e.lookup(O.of("DecodeParms"));
	if (i instanceof O) n = Sa(n, i, o);
	else if (i instanceof tt) for (var l = 0, h = i.size(); l < h; l++) n = Sa(n, i.lookup(l, O), o && o.lookupMaybe(l, Me));
	else if (i) throw new Bn([O, tt], i);
	return n;
}, zs = function(r) {
	var e = r.MediaBox();
	return {
		left: 0,
		bottom: 0,
		right: e.lookup(2, Ae).asNumber() - e.lookup(0, Ae).asNumber(),
		top: e.lookup(3, Ae).asNumber() - e.lookup(1, Ae).asNumber()
	};
}, Bs = function(r) {
	return [
		1,
		0,
		0,
		1,
		-r.left,
		-r.bottom
	];
}, Fo = (function() {
	function r(e, t, n) {
		this.page = e;
		var i = t ?? zs(e);
		this.width = i.right - i.left, this.height = i.top - i.bottom, this.boundingBox = i, this.transformationMatrix = n ?? Bs(i);
	}
	return r.for = function(e, t, n) {
		return Ue(this, void 0, void 0, function() {
			return je(this, function(i) {
				return [2, new r(e, t, n)];
			});
		});
	}, r.prototype.embedIntoContext = function(e, t) {
		return Ue(this, void 0, void 0, function() {
			var n, i, o, l, h, c, u, v, g, m;
			return je(this, function(y) {
				if (n = this.page.normalizedEntries(), i = n.Contents, o = n.Resources, !i) throw new _f();
				return l = this.decodeContents(i), h = this.boundingBox, c = h.left, u = h.bottom, v = h.right, g = h.top, m = e.flateStream(l, {
					Type: "XObject",
					Subtype: "Form",
					FormType: 1,
					BBox: [
						c,
						u,
						v,
						g
					],
					Matrix: this.transformationMatrix,
					Resources: o
				}), t ? (e.assign(t, m), [2, t]) : [2, e.register(m)];
			});
		});
	}, r.prototype.decodeContents = function(e) {
		for (var t = Uint8Array.of(z.Newline), n = [], i = 0, o = e.size(); i < o; i++) {
			var l = e.lookup(i, It), h = void 0;
			if (l instanceof an) h = ko(l).decode();
			else if (l instanceof Jr) h = l.getUnencodedContents();
			else throw new xf(l);
			n.push(h, t);
		}
		return Fl.apply(void 0, n);
	}, r;
})(), kn = function(r, e) {
	if (r !== void 0) return e[r];
}, Qr;
(function(r) {
	r.UseNone = "UseNone", r.UseOutlines = "UseOutlines", r.UseThumbs = "UseThumbs", r.UseOC = "UseOC";
})(Qr || (Qr = {}));
var $r;
(function(r) {
	r.L2R = "L2R", r.R2L = "R2L";
})($r || ($r = {}));
var en;
(function(r) {
	r.None = "None", r.AppDefault = "AppDefault";
})(en || (en = {}));
var Mn;
(function(r) {
	r.Simplex = "Simplex", r.DuplexFlipShortEdge = "DuplexFlipShortEdge", r.DuplexFlipLongEdge = "DuplexFlipLongEdge";
})(Mn || (Mn = {}));
var ka = (function() {
	function r(e) {
		this.dict = e;
	}
	return r.prototype.lookupBool = function(e) {
		var t = this.dict.lookup(O.of(e));
		if (t instanceof nn) return t;
	}, r.prototype.lookupName = function(e) {
		var t = this.dict.lookup(O.of(e));
		if (t instanceof O) return t;
	}, r.prototype.HideToolbar = function() {
		return this.lookupBool("HideToolbar");
	}, r.prototype.HideMenubar = function() {
		return this.lookupBool("HideMenubar");
	}, r.prototype.HideWindowUI = function() {
		return this.lookupBool("HideWindowUI");
	}, r.prototype.FitWindow = function() {
		return this.lookupBool("FitWindow");
	}, r.prototype.CenterWindow = function() {
		return this.lookupBool("CenterWindow");
	}, r.prototype.DisplayDocTitle = function() {
		return this.lookupBool("DisplayDocTitle");
	}, r.prototype.NonFullScreenPageMode = function() {
		return this.lookupName("NonFullScreenPageMode");
	}, r.prototype.Direction = function() {
		return this.lookupName("Direction");
	}, r.prototype.PrintScaling = function() {
		return this.lookupName("PrintScaling");
	}, r.prototype.Duplex = function() {
		return this.lookupName("Duplex");
	}, r.prototype.PickTrayByPDFSize = function() {
		return this.lookupBool("PickTrayByPDFSize");
	}, r.prototype.PrintPageRange = function() {
		var e = this.dict.lookup(O.of("PrintPageRange"));
		if (e instanceof tt) return e;
	}, r.prototype.NumCopies = function() {
		var e = this.dict.lookup(O.of("NumCopies"));
		if (e instanceof Ae) return e;
	}, r.prototype.getHideToolbar = function() {
		var e, t;
		return (t = (e = this.HideToolbar()) === null || e === void 0 ? void 0 : e.asBoolean()) !== null && t !== void 0 ? t : !1;
	}, r.prototype.getHideMenubar = function() {
		var e, t;
		return (t = (e = this.HideMenubar()) === null || e === void 0 ? void 0 : e.asBoolean()) !== null && t !== void 0 ? t : !1;
	}, r.prototype.getHideWindowUI = function() {
		var e, t;
		return (t = (e = this.HideWindowUI()) === null || e === void 0 ? void 0 : e.asBoolean()) !== null && t !== void 0 ? t : !1;
	}, r.prototype.getFitWindow = function() {
		var e, t;
		return (t = (e = this.FitWindow()) === null || e === void 0 ? void 0 : e.asBoolean()) !== null && t !== void 0 ? t : !1;
	}, r.prototype.getCenterWindow = function() {
		var e, t;
		return (t = (e = this.CenterWindow()) === null || e === void 0 ? void 0 : e.asBoolean()) !== null && t !== void 0 ? t : !1;
	}, r.prototype.getDisplayDocTitle = function() {
		var e, t;
		return (t = (e = this.DisplayDocTitle()) === null || e === void 0 ? void 0 : e.asBoolean()) !== null && t !== void 0 ? t : !1;
	}, r.prototype.getNonFullScreenPageMode = function() {
		var e, t;
		return (t = kn((e = this.NonFullScreenPageMode()) === null || e === void 0 ? void 0 : e.decodeText(), Qr)) !== null && t !== void 0 ? t : Qr.UseNone;
	}, r.prototype.getReadingDirection = function() {
		var e, t;
		return (t = kn((e = this.Direction()) === null || e === void 0 ? void 0 : e.decodeText(), $r)) !== null && t !== void 0 ? t : $r.L2R;
	}, r.prototype.getPrintScaling = function() {
		var e, t;
		return (t = kn((e = this.PrintScaling()) === null || e === void 0 ? void 0 : e.decodeText(), en)) !== null && t !== void 0 ? t : en.AppDefault;
	}, r.prototype.getDuplex = function() {
		var e;
		return kn((e = this.Duplex()) === null || e === void 0 ? void 0 : e.decodeText(), Mn);
	}, r.prototype.getPickTrayByPDFSize = function() {
		var e;
		return (e = this.PickTrayByPDFSize()) === null || e === void 0 ? void 0 : e.asBoolean();
	}, r.prototype.getPrintPageRange = function() {
		var e = this.PrintPageRange();
		if (!e) return [];
		for (var t = [], n = 0; n < e.size(); n += 2) {
			var i = e.lookup(n, Ae).asNumber(), o = e.lookup(n + 1, Ae).asNumber();
			t.push({
				start: i,
				end: o
			});
		}
		return t;
	}, r.prototype.getNumCopies = function() {
		var e, t;
		return (t = (e = this.NumCopies()) === null || e === void 0 ? void 0 : e.asNumber()) !== null && t !== void 0 ? t : 1;
	}, r.prototype.setHideToolbar = function(e) {
		var t = this.dict.context.obj(e);
		this.dict.set(O.of("HideToolbar"), t);
	}, r.prototype.setHideMenubar = function(e) {
		var t = this.dict.context.obj(e);
		this.dict.set(O.of("HideMenubar"), t);
	}, r.prototype.setHideWindowUI = function(e) {
		var t = this.dict.context.obj(e);
		this.dict.set(O.of("HideWindowUI"), t);
	}, r.prototype.setFitWindow = function(e) {
		var t = this.dict.context.obj(e);
		this.dict.set(O.of("FitWindow"), t);
	}, r.prototype.setCenterWindow = function(e) {
		var t = this.dict.context.obj(e);
		this.dict.set(O.of("CenterWindow"), t);
	}, r.prototype.setDisplayDocTitle = function(e) {
		var t = this.dict.context.obj(e);
		this.dict.set(O.of("DisplayDocTitle"), t);
	}, r.prototype.setNonFullScreenPageMode = function(e) {
		fr(e, "nonFullScreenPageMode", Qr);
		var t = O.of(e);
		this.dict.set(O.of("NonFullScreenPageMode"), t);
	}, r.prototype.setReadingDirection = function(e) {
		fr(e, "readingDirection", $r);
		var t = O.of(e);
		this.dict.set(O.of("Direction"), t);
	}, r.prototype.setPrintScaling = function(e) {
		fr(e, "printScaling", en);
		var t = O.of(e);
		this.dict.set(O.of("PrintScaling"), t);
	}, r.prototype.setDuplex = function(e) {
		fr(e, "duplex", Mn);
		var t = O.of(e);
		this.dict.set(O.of("Duplex"), t);
	}, r.prototype.setPickTrayByPDFSize = function(e) {
		var t = this.dict.context.obj(e);
		this.dict.set(O.of("PickTrayByPDFSize"), t);
	}, r.prototype.setPrintPageRange = function(e) {
		Array.isArray(e) || (e = [e]);
		for (var t = [], n = 0, i = e.length; n < i; n++) t.push(e[n].start), t.push(e[n].end);
		$a(t, "printPageRange", ["number"]);
		var o = this.dict.context.obj(t);
		this.dict.set(O.of("PrintPageRange"), o);
	}, r.prototype.setNumCopies = function(e) {
		Bt(e, "numCopies", 1, Number.MAX_VALUE), kf(e, "numCopies");
		var t = this.dict.context.obj(e);
		this.dict.set(O.of("NumCopies"), t);
	}, r.fromDict = function(e) {
		return new r(e);
	}, r.create = function(e) {
		return new r(e.obj({}));
	}, r;
})(), Ns = /\/([^\0\t\n\f\r\ ]+)[\0\t\n\f\r\ ]*(\d*\.\d+|\d+)?[\0\t\n\f\r\ ]+Tf/, _o = (function() {
	function r(e, t) {
		this.dict = e, this.ref = t;
	}
	return r.prototype.T = function() {
		return this.dict.lookupMaybe(O.of("T"), ot, Te);
	}, r.prototype.Ff = function() {
		var e = this.getInheritableAttribute(O.of("Ff"));
		return this.dict.context.lookupMaybe(e, Ae);
	}, r.prototype.V = function() {
		var e = this.getInheritableAttribute(O.of("V"));
		return this.dict.context.lookup(e);
	}, r.prototype.Kids = function() {
		return this.dict.lookupMaybe(O.of("Kids"), tt);
	}, r.prototype.DA = function() {
		var e = this.dict.lookup(O.of("DA"));
		if (e instanceof ot || e instanceof Te) return e;
	}, r.prototype.setKids = function(e) {
		this.dict.set(O.of("Kids"), this.dict.context.obj(e));
	}, r.prototype.getParent = function() {
		var e = this.dict.get(O.of("Parent"));
		if (e instanceof lt) return new r(this.dict.lookup(O.of("Parent"), Me), e);
	}, r.prototype.setParent = function(e) {
		e ? this.dict.set(O.of("Parent"), e) : this.dict.delete(O.of("Parent"));
	}, r.prototype.getFullyQualifiedName = function() {
		var e = this.getParent();
		return e ? e.getFullyQualifiedName() + "." + this.getPartialName() : this.getPartialName();
	}, r.prototype.getPartialName = function() {
		var e;
		return (e = this.T()) === null || e === void 0 ? void 0 : e.decodeText();
	}, r.prototype.setPartialName = function(e) {
		e ? this.dict.set(O.of("T"), Te.fromText(e)) : this.dict.delete(O.of("T"));
	}, r.prototype.setDefaultAppearance = function(e) {
		this.dict.set(O.of("DA"), ot.of(e));
	}, r.prototype.getDefaultAppearance = function() {
		var e = this.DA();
		return e instanceof Te ? e.decodeText() : e?.asString();
	}, r.prototype.setFontSize = function(e) {
		var t, n = (t = this.getFullyQualifiedName()) !== null && t !== void 0 ? t : "", i = this.getDefaultAppearance();
		if (!i) throw new Af(n);
		var o = Di(i, Ns);
		if (!o.match) throw new Df(n);
		var l = i.slice(0, o.pos - o.match[0].length), h = o.pos <= i.length ? i.slice(o.pos) : "", c = o.match[1], u = l + " /" + c + " " + e + " Tf " + h;
		this.setDefaultAppearance(u);
	}, r.prototype.getFlags = function() {
		var e, t;
		return (t = (e = this.Ff()) === null || e === void 0 ? void 0 : e.asNumber()) !== null && t !== void 0 ? t : 0;
	}, r.prototype.setFlags = function(e) {
		this.dict.set(O.of("Ff"), Ae.of(e));
	}, r.prototype.hasFlag = function(e) {
		return (this.getFlags() & e) !== 0;
	}, r.prototype.setFlag = function(e) {
		var t = this.getFlags();
		this.setFlags(t | e);
	}, r.prototype.clearFlag = function(e) {
		var t = this.getFlags();
		this.setFlags(t & ~e);
	}, r.prototype.setFlagTo = function(e, t) {
		t ? this.setFlag(e) : this.clearFlag(e);
	}, r.prototype.getInheritableAttribute = function(e) {
		var t;
		return this.ascend(function(n) {
			t || (t = n.dict.get(e));
		}), t;
	}, r.prototype.ascend = function(e) {
		e(this);
		var t = this.getParent();
		t && t.ascend(e);
	}, r;
})(), ci = (function() {
	function r(e) {
		this.dict = e;
	}
	return r.prototype.W = function() {
		var e = this.dict.lookup(O.of("W"));
		if (e instanceof Ae) return e;
	}, r.prototype.getWidth = function() {
		var e, t;
		return (t = (e = this.W()) === null || e === void 0 ? void 0 : e.asNumber()) !== null && t !== void 0 ? t : 1;
	}, r.prototype.setWidth = function(e) {
		var t = this.dict.context.obj(e);
		this.dict.set(O.of("W"), t);
	}, r.fromDict = function(e) {
		return new r(e);
	}, r;
})(), Is = (function() {
	function r(e) {
		this.dict = e;
	}
	return r.prototype.Rect = function() {
		return this.dict.lookup(O.of("Rect"), tt);
	}, r.prototype.AP = function() {
		return this.dict.lookupMaybe(O.of("AP"), Me);
	}, r.prototype.F = function() {
		var e = this.dict.lookup(O.of("F"));
		return this.dict.context.lookupMaybe(e, Ae);
	}, r.prototype.getRectangle = function() {
		var e;
		return (e = this.Rect()?.asRectangle()) !== null && e !== void 0 ? e : {
			x: 0,
			y: 0,
			width: 0,
			height: 0
		};
	}, r.prototype.setRectangle = function(e) {
		var t = e.x, n = e.y, i = e.width, o = e.height, l = this.dict.context.obj([
			t,
			n,
			t + i,
			n + o
		]);
		this.dict.set(O.of("Rect"), l);
	}, r.prototype.getAppearanceState = function() {
		var e = this.dict.lookup(O.of("AS"));
		if (e instanceof O) return e;
	}, r.prototype.setAppearanceState = function(e) {
		this.dict.set(O.of("AS"), e);
	}, r.prototype.setAppearances = function(e) {
		this.dict.set(O.of("AP"), e);
	}, r.prototype.ensureAP = function() {
		var e = this.AP();
		return e || (e = this.dict.context.obj({}), this.dict.set(O.of("AP"), e)), e;
	}, r.prototype.getNormalAppearance = function() {
		var e = this.ensureAP().get(O.of("N"));
		if (e instanceof lt || e instanceof Me) return e;
		throw new Error("Unexpected N type: " + e?.constructor.name);
	}, r.prototype.setNormalAppearance = function(e) {
		this.ensureAP().set(O.of("N"), e);
	}, r.prototype.setRolloverAppearance = function(e) {
		this.ensureAP().set(O.of("R"), e);
	}, r.prototype.setDownAppearance = function(e) {
		this.ensureAP().set(O.of("D"), e);
	}, r.prototype.removeRolloverAppearance = function() {
		this.AP()?.delete(O.of("R"));
	}, r.prototype.removeDownAppearance = function() {
		this.AP()?.delete(O.of("D"));
	}, r.prototype.getAppearances = function() {
		var e = this.AP();
		if (e) return {
			normal: e.lookup(O.of("N"), Me, It),
			rollover: e.lookupMaybe(O.of("R"), Me, It),
			down: e.lookupMaybe(O.of("D"), Me, It)
		};
	}, r.prototype.getFlags = function() {
		var e, t;
		return (t = (e = this.F()) === null || e === void 0 ? void 0 : e.asNumber()) !== null && t !== void 0 ? t : 0;
	}, r.prototype.setFlags = function(e) {
		this.dict.set(O.of("F"), Ae.of(e));
	}, r.prototype.hasFlag = function(e) {
		return (this.getFlags() & e) !== 0;
	}, r.prototype.setFlag = function(e) {
		var t = this.getFlags();
		this.setFlags(t | e);
	}, r.prototype.clearFlag = function(e) {
		var t = this.getFlags();
		this.setFlags(t & ~e);
	}, r.prototype.setFlagTo = function(e, t) {
		t ? this.setFlag(e) : this.clearFlag(e);
	}, r.fromDict = function(e) {
		return new r(e);
	}, r;
})(), di = (function() {
	function r(e) {
		this.dict = e;
	}
	return r.prototype.R = function() {
		var e = this.dict.lookup(O.of("R"));
		if (e instanceof Ae) return e;
	}, r.prototype.BC = function() {
		var e = this.dict.lookup(O.of("BC"));
		if (e instanceof tt) return e;
	}, r.prototype.BG = function() {
		var e = this.dict.lookup(O.of("BG"));
		if (e instanceof tt) return e;
	}, r.prototype.CA = function() {
		var e = this.dict.lookup(O.of("CA"));
		if (e instanceof Te || e instanceof ot) return e;
	}, r.prototype.RC = function() {
		var e = this.dict.lookup(O.of("RC"));
		if (e instanceof Te || e instanceof ot) return e;
	}, r.prototype.AC = function() {
		var e = this.dict.lookup(O.of("AC"));
		if (e instanceof Te || e instanceof ot) return e;
	}, r.prototype.getRotation = function() {
		var e;
		return (e = this.R()) === null || e === void 0 ? void 0 : e.asNumber();
	}, r.prototype.getBorderColor = function() {
		var e = this.BC();
		if (e) {
			for (var t = [], n = 0, i = e?.size(); n < i; n++) {
				var o = e.get(n);
				o instanceof Ae && t.push(o.asNumber());
			}
			return t;
		}
	}, r.prototype.getBackgroundColor = function() {
		var e = this.BG();
		if (e) {
			for (var t = [], n = 0, i = e?.size(); n < i; n++) {
				var o = e.get(n);
				o instanceof Ae && t.push(o.asNumber());
			}
			return t;
		}
	}, r.prototype.getCaptions = function() {
		var e = this.CA(), t = this.RC(), n = this.AC();
		return {
			normal: e?.decodeText(),
			rollover: t?.decodeText(),
			down: n?.decodeText()
		};
	}, r.prototype.setRotation = function(e) {
		var t = this.dict.context.obj(e);
		this.dict.set(O.of("R"), t);
	}, r.prototype.setBorderColor = function(e) {
		var t = this.dict.context.obj(e);
		this.dict.set(O.of("BC"), t);
	}, r.prototype.setBackgroundColor = function(e) {
		var t = this.dict.context.obj(e);
		this.dict.set(O.of("BG"), t);
	}, r.prototype.setCaptions = function(e) {
		var t = Te.fromText(e.normal);
		if (this.dict.set(O.of("CA"), t), e.rollover) {
			var n = Te.fromText(e.rollover);
			this.dict.set(O.of("RC"), n);
		} else this.dict.delete(O.of("RC"));
		if (e.down) {
			var i = Te.fromText(e.down);
			this.dict.set(O.of("AC"), i);
		} else this.dict.delete(O.of("AC"));
	}, r.fromDict = function(e) {
		return new r(e);
	}, r;
})(), Si = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.prototype.MK = function() {
		var t = this.dict.lookup(O.of("MK"));
		if (t instanceof Me) return t;
	}, e.prototype.BS = function() {
		var t = this.dict.lookup(O.of("BS"));
		if (t instanceof Me) return t;
	}, e.prototype.DA = function() {
		var t = this.dict.lookup(O.of("DA"));
		if (t instanceof ot || t instanceof Te) return t;
	}, e.prototype.P = function() {
		var t = this.dict.get(O.of("P"));
		if (t instanceof lt) return t;
	}, e.prototype.setP = function(t) {
		this.dict.set(O.of("P"), t);
	}, e.prototype.setDefaultAppearance = function(t) {
		this.dict.set(O.of("DA"), ot.of(t));
	}, e.prototype.getDefaultAppearance = function() {
		var t = this.DA();
		return t instanceof Te ? t.decodeText() : t?.asString();
	}, e.prototype.getAppearanceCharacteristics = function() {
		var t = this.MK();
		if (t) return di.fromDict(t);
	}, e.prototype.getOrCreateAppearanceCharacteristics = function() {
		var t = this.MK();
		if (t) return di.fromDict(t);
		var n = di.fromDict(this.dict.context.obj({}));
		return this.dict.set(O.of("MK"), n.dict), n;
	}, e.prototype.getBorderStyle = function() {
		var t = this.BS();
		if (t) return ci.fromDict(t);
	}, e.prototype.getOrCreateBorderStyle = function() {
		var t = this.BS();
		if (t) return ci.fromDict(t);
		var n = ci.fromDict(this.dict.context.obj({}));
		return this.dict.set(O.of("BS"), n.dict), n;
	}, e.prototype.getOnValue = function() {
		var t, n = (t = this.getAppearances()) === null || t === void 0 ? void 0 : t.normal;
		if (n instanceof Me) for (var i = n.keys(), o = 0, l = i.length; o < l; o++) {
			var h = i[o];
			if (h !== O.of("Off")) return h;
		}
	}, e.fromDict = function(t) {
		return new e(t);
	}, e.create = function(t, n) {
		return new e(t.obj({
			Type: "Annot",
			Subtype: "Widget",
			Rect: [
				0,
				0,
				0,
				0
			],
			Parent: n
		}));
	}, e;
})(Is), zr = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.prototype.FT = function() {
		var t = this.getInheritableAttribute(O.of("FT"));
		return this.dict.context.lookup(t, O);
	}, e.prototype.getWidgets = function() {
		var t = this.Kids();
		if (!t) return [Si.fromDict(this.dict)];
		for (var n = new Array(t.size()), i = 0, o = t.size(); i < o; i++) {
			var l = t.lookup(i, Me);
			n[i] = Si.fromDict(l);
		}
		return n;
	}, e.prototype.addWidget = function(t) {
		this.normalizedEntries().Kids.push(t);
	}, e.prototype.removeWidget = function(t) {
		var n = this.Kids();
		if (n) {
			if (t < 0 || t > n.size()) throw new Nn(t, 0, n.size());
			n.remove(t);
		} else {
			if (t !== 0) throw new Nn(t, 0, 0);
			this.setKids([]);
		}
	}, e.prototype.normalizedEntries = function() {
		var t = this.Kids();
		return t || (t = this.dict.context.obj([this.ref]), this.dict.set(O.of("Kids"), t)), { Kids: t };
	}, e.fromDict = function(t, n) {
		return new e(t, n);
	}, e;
})(_o), Li = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.prototype.Opt = function() {
		return this.dict.lookupMaybe(O.of("Opt"), ot, Te, tt);
	}, e.prototype.setOpt = function(t) {
		this.dict.set(O.of("Opt"), this.dict.context.obj(t));
	}, e.prototype.getExportValues = function() {
		var t = this.Opt();
		if (t) {
			if (t instanceof ot || t instanceof Te) return [t];
			for (var n = [], i = 0, o = t.size(); i < o; i++) {
				var l = t.lookup(i);
				(l instanceof ot || l instanceof Te) && n.push(l);
			}
			return n;
		}
	}, e.prototype.removeExportValue = function(t) {
		var n = this.Opt();
		if (n) if (n instanceof ot || n instanceof Te) {
			if (t !== 0) throw new Nn(t, 0, 0);
			this.setOpt([]);
		} else {
			if (t < 0 || t > n.size()) throw new Nn(t, 0, n.size());
			n.remove(t);
		}
	}, e.prototype.normalizeExportValues = function() {
		for (var t, n, i, o, l = (t = this.getExportValues()) !== null && t !== void 0 ? t : [], h = [], c = this.getWidgets(), u = 0, v = c.length; u < v; u++) {
			var g = c[u], m = (n = l[u]) !== null && n !== void 0 ? n : Te.fromText((o = (i = g.getOnValue()) === null || i === void 0 ? void 0 : i.decodeText()) !== null && o !== void 0 ? o : "");
			h.push(m);
		}
		this.setOpt(h);
	}, e.prototype.addOpt = function(t, n) {
		var i;
		this.normalizeExportValues();
		var o = t.decodeText(), l;
		if (n) for (var h = (i = this.getExportValues()) !== null && i !== void 0 ? i : [], c = 0, u = h.length; c < u; c++) h[c].decodeText() === o && (l = c);
		var v = this.Opt();
		return v.push(t), l ?? v.size() - 1;
	}, e.prototype.addWidgetWithOpt = function(t, n, i) {
		var o = this.addOpt(n, i), l = O.of(String(o));
		return this.addWidget(t), l;
	}, e;
})(zr), Jn = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.prototype.setValue = function(t) {
		var n;
		if (t !== ((n = this.getOnValue()) !== null && n !== void 0 ? n : O.of("Yes")) && t !== O.of("Off")) throw new zi();
		this.dict.set(O.of("V"), t);
		for (var i = this.getWidgets(), o = 0, l = i.length; o < l; o++) {
			var h = i[o], c = h.getOnValue() === t ? t : O.of("Off");
			h.setAppearanceState(c);
		}
	}, e.prototype.getValue = function() {
		var t = this.V();
		return t instanceof O ? t : O.of("Off");
	}, e.prototype.getOnValue = function() {
		return this.getWidgets()[0]?.getOnValue();
	}, e.fromDict = function(t, n) {
		return new e(t, n);
	}, e.create = function(t) {
		var n = t.obj({
			FT: "Btn",
			Kids: []
		});
		return new e(n, t.register(n));
	}, e;
})(Li), yt = function(r) {
	return 1 << r;
}, Xt;
(function(r) {
	r[r.ReadOnly = yt(0)] = "ReadOnly", r[r.Required = yt(1)] = "Required", r[r.NoExport = yt(2)] = "NoExport";
})(Xt || (Xt = {}));
var jt;
(function(r) {
	r[r.NoToggleToOff = yt(14)] = "NoToggleToOff", r[r.Radio = yt(15)] = "Radio", r[r.PushButton = yt(16)] = "PushButton", r[r.RadiosInUnison = yt(25)] = "RadiosInUnison";
})(jt || (jt = {}));
var pt;
(function(r) {
	r[r.Multiline = yt(12)] = "Multiline", r[r.Password = yt(13)] = "Password", r[r.FileSelect = yt(20)] = "FileSelect", r[r.DoNotSpellCheck = yt(22)] = "DoNotSpellCheck", r[r.DoNotScroll = yt(23)] = "DoNotScroll", r[r.Comb = yt(24)] = "Comb", r[r.RichText = yt(25)] = "RichText";
})(pt || (pt = {}));
var at;
(function(r) {
	r[r.Combo = yt(17)] = "Combo", r[r.Edit = yt(18)] = "Edit", r[r.Sort = yt(19)] = "Sort", r[r.MultiSelect = yt(21)] = "MultiSelect", r[r.DoNotSpellCheck = yt(22)] = "DoNotSpellCheck", r[r.CommitOnSelChange = yt(26)] = "CommitOnSelChange";
})(at || (at = {}));
var xo = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.prototype.setValues = function(t) {
		if (this.hasFlag(at.Combo) && !this.hasFlag(at.Edit) && !this.valuesAreValid(t)) throw new zi();
		if (t.length === 0 && this.dict.delete(O.of("V")), t.length === 1 && this.dict.set(O.of("V"), t[0]), t.length > 1) {
			if (!this.hasFlag(at.MultiSelect)) throw new Tf();
			this.dict.set(O.of("V"), this.dict.context.obj(t));
		}
		this.updateSelectedIndices(t);
	}, e.prototype.valuesAreValid = function(t) {
		for (var n = this.getOptions(), i = function(c, u) {
			var v = t[c].decodeText();
			if (!n.find(function(g) {
				return v === (g.display || g.value).decodeText();
			})) return { value: !1 };
		}, o = 0, l = t.length; o < l; o++) {
			var h = i(o, l);
			if (typeof h == "object") return h.value;
		}
		return !0;
	}, e.prototype.updateSelectedIndices = function(t) {
		if (t.length > 1) {
			for (var n = new Array(t.length), i = this.getOptions(), o = function(c, u) {
				var v = t[c].decodeText();
				n[c] = i.findIndex(function(g) {
					return v === (g.display || g.value).decodeText();
				});
			}, l = 0, h = t.length; l < h; l++) o(l, h);
			this.dict.set(O.of("I"), this.dict.context.obj(n.sort()));
		} else this.dict.delete(O.of("I"));
	}, e.prototype.getValues = function() {
		var t = this.V();
		if (t instanceof ot || t instanceof Te) return [t];
		if (t instanceof tt) {
			for (var n = [], i = 0, o = t.size(); i < o; i++) {
				var l = t.lookup(i);
				(l instanceof ot || l instanceof Te) && n.push(l);
			}
			return n;
		}
		return [];
	}, e.prototype.Opt = function() {
		return this.dict.lookupMaybe(O.of("Opt"), ot, Te, tt);
	}, e.prototype.setOptions = function(t) {
		for (var n = new Array(t.length), i = 0, o = t.length; i < o; i++) {
			var l = t[i], h = l.value, c = l.display;
			n[i] = this.dict.context.obj([h, c || h]);
		}
		this.dict.set(O.of("Opt"), this.dict.context.obj(n));
	}, e.prototype.getOptions = function() {
		var t = this.Opt();
		if (t instanceof ot || t instanceof Te) return [{
			value: t,
			display: t
		}];
		if (t instanceof tt) {
			for (var n = [], i = 0, o = t.size(); i < o; i++) {
				var l = t.lookup(i);
				if ((l instanceof ot || l instanceof Te) && n.push({
					value: l,
					display: l
				}), l instanceof tt && l.size() > 0) {
					var h = l.lookup(0, ot, Te), c = l.lookupMaybe(1, ot, Te);
					n.push({
						value: h,
						display: c || h
					});
				}
			}
			return n;
		}
		return [];
	}, e;
})(zr), Qn = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.fromDict = function(t, n) {
		return new e(t, n);
	}, e.create = function(t) {
		var n = t.obj({
			FT: "Ch",
			Ff: at.Combo,
			Kids: []
		});
		return new e(n, t.register(n));
	}, e;
})(xo), Un = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.prototype.addField = function(t) {
		this.normalizedEntries().Kids?.push(t);
	}, e.prototype.normalizedEntries = function() {
		var t = this.Kids();
		return t || (t = this.dict.context.obj([]), this.dict.set(O.of("Kids"), t)), { Kids: t };
	}, e.fromDict = function(t, n) {
		return new e(t, n);
	}, e.create = function(t) {
		var n = t.obj({});
		return new e(n, t.register(n));
	}, e;
})(_o), Vi = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.fromDict = function(t, n) {
		return new e(t, n);
	}, e;
})(zr), $n = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.prototype.MaxLen = function() {
		var t = this.dict.lookup(O.of("MaxLen"));
		if (t instanceof Ae) return t;
	}, e.prototype.Q = function() {
		var t = this.dict.lookup(O.of("Q"));
		if (t instanceof Ae) return t;
	}, e.prototype.setMaxLength = function(t) {
		this.dict.set(O.of("MaxLen"), Ae.of(t));
	}, e.prototype.removeMaxLength = function() {
		this.dict.delete(O.of("MaxLen"));
	}, e.prototype.getMaxLength = function() {
		var t;
		return (t = this.MaxLen()) === null || t === void 0 ? void 0 : t.asNumber();
	}, e.prototype.setQuadding = function(t) {
		this.dict.set(O.of("Q"), Ae.of(t));
	}, e.prototype.getQuadding = function() {
		var t;
		return (t = this.Q()) === null || t === void 0 ? void 0 : t.asNumber();
	}, e.prototype.setValue = function(t) {
		this.dict.set(O.of("V"), t);
	}, e.prototype.removeValue = function() {
		this.dict.delete(O.of("V"));
	}, e.prototype.getValue = function() {
		var t = this.V();
		if (t instanceof ot || t instanceof Te) return t;
	}, e.fromDict = function(t, n) {
		return new e(t, n);
	}, e.create = function(t) {
		var n = t.obj({
			FT: "Tx",
			Kids: []
		});
		return new e(n, t.register(n));
	}, e;
})(zr), ei = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.fromDict = function(t, n) {
		return new e(t, n);
	}, e.create = function(t) {
		var n = t.obj({
			FT: "Btn",
			Ff: jt.PushButton,
			Kids: []
		});
		return new e(n, t.register(n));
	}, e;
})(Li), ti = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.prototype.setValue = function(t) {
		if (!this.getOnValues().includes(t) && t !== O.of("Off")) throw new zi();
		this.dict.set(O.of("V"), t);
		for (var n = this.getWidgets(), i = 0, o = n.length; i < o; i++) {
			var l = n[i], h = l.getOnValue() === t ? t : O.of("Off");
			l.setAppearanceState(h);
		}
	}, e.prototype.getValue = function() {
		var t = this.V();
		return t instanceof O ? t : O.of("Off");
	}, e.prototype.getOnValues = function() {
		for (var t = this.getWidgets(), n = [], i = 0, o = t.length; i < o; i++) {
			var l = t[i].getOnValue();
			l && n.push(l);
		}
		return n;
	}, e.fromDict = function(t, n) {
		return new e(t, n);
	}, e.create = function(t) {
		var n = t.obj({
			FT: "Btn",
			Ff: jt.Radio,
			Kids: []
		});
		return new e(n, t.register(n));
	}, e;
})(Li), ri = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.fromDict = function(t, n) {
		return new e(t, n);
	}, e.create = function(t) {
		var n = t.obj({
			FT: "Ch",
			Kids: []
		});
		return new e(n, t.register(n));
	}, e;
})(xo), Wi = function(r) {
	if (!r) return [];
	for (var e = [], t = 0, n = r.size(); t < n; t++) {
		var i = r.get(t), o = r.lookup(t);
		i instanceof lt && o instanceof Me && e.push([Eo(o, i), i]);
	}
	return e;
}, Eo = function(r, e) {
	return Ms(r) ? Un.fromDict(r, e) : Us(r, e);
}, Ms = function(r) {
	var e = r.lookup(O.of("Kids"));
	if (e instanceof tt) for (var t = 0, n = e.size(); t < n; t++) {
		var i = e.lookup(t);
		if (i instanceof Me && i.has(O.of("T"))) return !0;
	}
	return !1;
}, Us = function(r, e) {
	var t = qi(r, O.of("FT")), n = r.context.lookup(t, O);
	return n === O.of("Btn") ? js(r, e) : n === O.of("Ch") ? Ls(r, e) : n === O.of("Tx") ? $n.fromDict(r, e) : n === O.of("Sig") ? Vi.fromDict(r, e) : zr.fromDict(r, e);
}, js = function(r, e) {
	var t, n = qi(r, O.of("Ff")), o = (t = r.context.lookupMaybe(n, Ae)?.asNumber()) !== null && t !== void 0 ? t : 0;
	return ki(o, jt.PushButton) ? ei.fromDict(r, e) : ki(o, jt.Radio) ? ti.fromDict(r, e) : Jn.fromDict(r, e);
}, Ls = function(r, e) {
	var t, n = qi(r, O.of("Ff"));
	return ki((t = r.context.lookupMaybe(n, Ae)?.asNumber()) !== null && t !== void 0 ? t : 0, at.Combo) ? Qn.fromDict(r, e) : ri.fromDict(r, e);
}, ki = function(r, e) {
	return (r & e) !== 0;
}, qi = function(r, e) {
	var t;
	return Co(r, function(n) {
		t || (t = n.get(e));
	}), t;
}, Co = function(r, e) {
	e(r);
	var t = r.lookupMaybe(O.of("Parent"), Me);
	t && Co(t, e);
}, jn = (function() {
	function r(e) {
		this.dict = e;
	}
	return r.prototype.Fields = function() {
		var e = this.dict.lookup(O.of("Fields"));
		if (e instanceof tt) return e;
	}, r.prototype.getFields = function() {
		for (var e = this.normalizedEntries().Fields, t = new Array(e.size()), n = 0, i = e.size(); n < i; n++) {
			var o = e.get(n), l = e.lookup(n, Me);
			t[n] = [Eo(l, o), o];
		}
		return t;
	}, r.prototype.getAllFields = function() {
		var e = [], t = function(n) {
			if (n) for (var i = 0, o = n.length; i < o; i++) {
				var l = n[i];
				e.push(l);
				var h = l[0];
				h instanceof Un && t(Wi(h.Kids()));
			}
		};
		return t(this.getFields()), e;
	}, r.prototype.addField = function(e) {
		this.normalizedEntries().Fields?.push(e);
	}, r.prototype.removeField = function(e) {
		var t = e.getParent(), n = t === void 0 ? this.normalizedEntries().Fields : t.Kids(), i = n?.indexOf(e.ref);
		if (n === void 0 || i === void 0) throw new Error("Tried to remove inexistent field " + e.getFullyQualifiedName());
		n.remove(i), t !== void 0 && n.size() === 0 && this.removeField(t);
	}, r.prototype.normalizedEntries = function() {
		var e = this.Fields();
		return e || (e = this.dict.context.obj([]), this.dict.set(O.of("Fields"), e)), { Fields: e };
	}, r.fromDict = function(e) {
		return new r(e);
	}, r.create = function(e) {
		return new r(e.obj({ Fields: [] }));
	}, r;
})(), To = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.prototype.Pages = function() {
		return this.lookup(O.of("Pages"), Me);
	}, e.prototype.AcroForm = function() {
		return this.lookupMaybe(O.of("AcroForm"), Me);
	}, e.prototype.getAcroForm = function() {
		var t = this.AcroForm();
		if (t) return jn.fromDict(t);
	}, e.prototype.getOrCreateAcroForm = function() {
		var t = this.getAcroForm();
		if (!t) {
			t = jn.create(this.context);
			var n = this.context.register(t.dict);
			this.set(O.of("AcroForm"), n);
		}
		return t;
	}, e.prototype.ViewerPreferences = function() {
		return this.lookupMaybe(O.of("ViewerPreferences"), Me);
	}, e.prototype.getViewerPreferences = function() {
		var t = this.ViewerPreferences();
		if (t) return ka.fromDict(t);
	}, e.prototype.getOrCreateViewerPreferences = function() {
		var t = this.getViewerPreferences();
		if (!t) {
			t = ka.create(this.context);
			var n = this.context.register(t.dict);
			this.set(O.of("ViewerPreferences"), n);
		}
		return t;
	}, e.prototype.insertLeafNode = function(t, n) {
		var i = this.get(O.of("Pages"));
		return this.Pages().insertLeafNode(t, n) || i;
	}, e.prototype.removeLeafNode = function(t) {
		this.Pages().removeLeafNode(t);
	}, e.withContextAndPages = function(t, n) {
		var i = /* @__PURE__ */ new Map();
		return i.set(O.of("Type"), O.of("Catalog")), i.set(O.of("Pages"), n), new e(i, t);
	}, e.fromMapWithContext = function(t, n) {
		return new e(t, n);
	}, e;
})(Me), Ao = (function(r) {
	le(e, r);
	function e() {
		return r !== null && r.apply(this, arguments) || this;
	}
	return e.prototype.Parent = function() {
		return this.lookup(O.of("Parent"));
	}, e.prototype.Kids = function() {
		return this.lookup(O.of("Kids"), tt);
	}, e.prototype.Count = function() {
		return this.lookup(O.of("Count"), Ae);
	}, e.prototype.pushTreeNode = function(t) {
		this.Kids().push(t);
	}, e.prototype.pushLeafNode = function(t) {
		var n = this.Kids();
		this.insertLeafKid(n.size(), t);
	}, e.prototype.insertLeafNode = function(t, n) {
		var i = this.Kids(), o = this.Count().asNumber();
		if (n > o) throw new sa(n, o);
		for (var l = n, h = 0, c = i.size(); h < c; h++) {
			if (l === 0) {
				this.insertLeafKid(h, t);
				return;
			}
			var u = i.get(h), v = this.context.lookup(u);
			if (v instanceof e) {
				if (v.Count().asNumber() > l) return v.insertLeafNode(t, l) || u;
				l -= v.Count().asNumber();
			}
			v instanceof rr && (l -= 1);
		}
		if (l === 0) {
			this.insertLeafKid(i.size(), t);
			return;
		}
		throw new ua(n, "insertLeafNode");
	}, e.prototype.removeLeafNode = function(t, n) {
		n === void 0 && (n = !0);
		var i = this.Kids(), o = this.Count().asNumber();
		if (t >= o) throw new sa(t, o);
		for (var l = t, h = 0, c = i.size(); h < c; h++) {
			var u = i.get(h), v = this.context.lookup(u);
			if (v instanceof e) if (v.Count().asNumber() > l) {
				v.removeLeafNode(l, n), n && v.Kids().size() === 0 && i.remove(h);
				return;
			} else l -= v.Count().asNumber();
			if (v instanceof rr) if (l === 0) {
				this.removeKid(h);
				return;
			} else l -= 1;
		}
		throw new ua(t, "removeLeafNode");
	}, e.prototype.ascend = function(t) {
		t(this);
		var n = this.Parent();
		n && n.ascend(t);
	}, e.prototype.traverse = function(t) {
		for (var n = this.Kids(), i = 0, o = n.size(); i < o; i++) {
			var l = n.get(i), h = this.context.lookup(l);
			h instanceof e && h.traverse(t), t(h, l);
		}
	}, e.prototype.insertLeafKid = function(t, n) {
		var i = this.Kids();
		this.ascend(function(o) {
			var l = o.Count().asNumber() + 1;
			o.set(O.of("Count"), Ae.of(l));
		}), i.insert(t, n);
	}, e.prototype.removeKid = function(t) {
		var n = this.Kids();
		n.lookup(t) instanceof rr && this.ascend(function(i) {
			var o = i.Count().asNumber() - 1;
			i.set(O.of("Count"), Ae.of(o));
		}), n.remove(t);
	}, e.withContext = function(t, n) {
		var i = /* @__PURE__ */ new Map();
		return i.set(O.of("Type"), O.of("Pages")), i.set(O.of("Kids"), t.obj([])), i.set(O.of("Count"), t.obj(0)), n && i.set(O.of("Parent"), n), new e(i, t);
	}, e.fromMapWithContext = function(t, n) {
		return new e(t, n);
	}, e;
})(Me), At = /* @__PURE__ */ new Uint8Array(256);
At[z.Zero] = 1;
At[z.One] = 1;
At[z.Two] = 1;
At[z.Three] = 1;
At[z.Four] = 1;
At[z.Five] = 1;
At[z.Six] = 1;
At[z.Seven] = 1;
At[z.Eight] = 1;
At[z.Nine] = 1;
var ni = /* @__PURE__ */ new Uint8Array(256);
ni[z.Period] = 1;
ni[z.Plus] = 1;
ni[z.Minus] = 1;
var Ki = /* @__PURE__ */ new Uint8Array(256);
for (var Lr = 0, Vs = 256; Lr < Vs; Lr++) Ki[Lr] = At[Lr] || ni[Lr] ? 1 : 0;
var Fa = z.Newline, _a = z.CarriageReturn, Ws = (function() {
	function r(e, t) {
		t === void 0 && (t = !1), this.bytes = e, this.capNumbers = t;
	}
	return r.prototype.parseRawInt = function() {
		for (var e = ""; !this.bytes.done();) {
			if (!At[this.bytes.peek()]) break;
			e += er(this.bytes.next());
		}
		var n = Number(e);
		if (!e || !isFinite(n)) throw new ha(this.bytes.position(), e);
		return n;
	}, r.prototype.parseRawNumber = function() {
		for (var e = ""; !this.bytes.done();) {
			var t = this.bytes.peek();
			if (!Ki[t] || (e += er(this.bytes.next()), t === z.Period)) break;
		}
		for (; !this.bytes.done();) {
			var t = this.bytes.peek();
			if (!At[t]) break;
			e += er(this.bytes.next());
		}
		var n = Number(e);
		if (!e || !isFinite(n)) throw new ha(this.bytes.position(), e);
		if (n > Number.MAX_SAFE_INTEGER) if (this.capNumbers) {
			var i = "Parsed number that is too large for some PDF readers: " + e + ", using Number.MAX_SAFE_INTEGER instead.";
			return console.warn(i), Number.MAX_SAFE_INTEGER;
		} else {
			var i = "Parsed number that is too large for some PDF readers: " + e + ", not capping.";
			console.warn(i);
		}
		return n;
	}, r.prototype.skipWhitespace = function() {
		for (; !this.bytes.done() && nr[this.bytes.peek()];) this.bytes.next();
	}, r.prototype.skipLine = function() {
		for (; !this.bytes.done();) {
			var e = this.bytes.peek();
			if (e === Fa || e === _a) return;
			this.bytes.next();
		}
	}, r.prototype.skipComment = function() {
		if (this.bytes.peek() !== z.Percent) return !1;
		for (; !this.bytes.done();) {
			var e = this.bytes.peek();
			if (e === Fa || e === _a) return !0;
			this.bytes.next();
		}
		return !0;
	}, r.prototype.skipWhitespaceAndComments = function() {
		for (this.skipWhitespace(); this.skipComment();) this.skipWhitespace();
	}, r.prototype.matchKeyword = function(e) {
		for (var t = this.bytes.offset(), n = 0, i = e.length; n < i; n++) if (this.bytes.done() || this.bytes.next() !== e[n]) return this.bytes.moveTo(t), !1;
		return !0;
	}, r;
})(), ii = (function() {
	function r(e) {
		this.idx = 0, this.line = 0, this.column = 0, this.bytes = e, this.length = this.bytes.length;
	}
	return r.prototype.moveTo = function(e) {
		this.idx = e;
	}, r.prototype.next = function() {
		var e = this.bytes[this.idx++];
		return e === z.Newline ? (this.line += 1, this.column = 0) : this.column += 1, e;
	}, r.prototype.assertNext = function(e) {
		if (this.peek() !== e) throw new Of(this.position(), e, this.peek());
		return this.next();
	}, r.prototype.peek = function() {
		return this.bytes[this.idx];
	}, r.prototype.peekAhead = function(e) {
		return this.bytes[this.idx + e];
	}, r.prototype.peekAt = function(e) {
		return this.bytes[e];
	}, r.prototype.done = function() {
		return this.idx >= this.length;
	}, r.prototype.offset = function() {
		return this.idx;
	}, r.prototype.slice = function(e, t) {
		return this.bytes.slice(e, t);
	}, r.prototype.position = function() {
		return {
			line: this.line,
			column: this.column,
			offset: this.idx
		};
	}, r.of = function(e) {
		return new r(e);
	}, r.fromPDFRawStream = function(e) {
		return r.of(ko(e).decode());
	}, r;
})(), qs = z.Space, Vr = z.CarriageReturn, Wr = z.Newline, qr = [
	z.s,
	z.t,
	z.r,
	z.e,
	z.a,
	z.m
], Fn = [
	z.e,
	z.n,
	z.d,
	z.s,
	z.t,
	z.r,
	z.e,
	z.a,
	z.m
], st = {
	header: [
		z.Percent,
		z.P,
		z.D,
		z.F,
		z.Dash
	],
	eof: [
		z.Percent,
		z.Percent,
		z.E,
		z.O,
		z.F
	],
	obj: [
		z.o,
		z.b,
		z.j
	],
	endobj: [
		z.e,
		z.n,
		z.d,
		z.o,
		z.b,
		z.j
	],
	xref: [
		z.x,
		z.r,
		z.e,
		z.f
	],
	trailer: [
		z.t,
		z.r,
		z.a,
		z.i,
		z.l,
		z.e,
		z.r
	],
	startxref: [
		z.s,
		z.t,
		z.a,
		z.r,
		z.t,
		z.x,
		z.r,
		z.e,
		z.f
	],
	true: [
		z.t,
		z.r,
		z.u,
		z.e
	],
	false: [
		z.f,
		z.a,
		z.l,
		z.s,
		z.e
	],
	null: [
		z.n,
		z.u,
		z.l,
		z.l
	],
	stream: qr,
	streamEOF1: $e(qr, [
		qs,
		Vr,
		Wr
	]),
	streamEOF2: $e(qr, [Vr, Wr]),
	streamEOF3: $e(qr, [Vr]),
	streamEOF4: $e(qr, [Wr]),
	endstream: Fn,
	EOF1endstream: $e([Vr, Wr], Fn),
	EOF2endstream: $e([Vr], Fn),
	EOF3endstream: $e([Wr], Fn)
}, Do = (function(r) {
	le(e, r);
	function e(t, n, i) {
		i === void 0 && (i = !1);
		var o = r.call(this, t, i) || this;
		return o.context = n, o;
	}
	return e.prototype.parseObject = function() {
		if (this.skipWhitespaceAndComments(), this.matchKeyword(st.true)) return nn.True;
		if (this.matchKeyword(st.false)) return nn.False;
		if (this.matchKeyword(st.null)) return zt;
		var t = this.bytes.peek();
		if (t === z.LessThan && this.bytes.peekAhead(1) === z.LessThan) return this.parseDictOrStream();
		if (t === z.LessThan) return this.parseHexString();
		if (t === z.LeftParen) return this.parseString();
		if (t === z.ForwardSlash) return this.parseName();
		if (t === z.LeftSquareBracket) return this.parseArray();
		if (Ki[t]) return this.parseNumberOrRef();
		throw new Rf(this.bytes.position(), t);
	}, e.prototype.parseNumberOrRef = function() {
		var t = this.parseRawNumber();
		this.skipWhitespaceAndComments();
		var n = this.bytes.offset();
		if (At[this.bytes.peek()]) {
			var i = this.parseRawNumber();
			if (this.skipWhitespaceAndComments(), this.bytes.peek() === z.R) return this.bytes.assertNext(z.R), lt.of(t, i);
		}
		return this.bytes.moveTo(n), Ae.of(t);
	}, e.prototype.parseHexString = function() {
		var t = "";
		for (this.bytes.assertNext(z.LessThan); !this.bytes.done() && this.bytes.peek() !== z.GreaterThan;) t += er(this.bytes.next());
		return this.bytes.assertNext(z.GreaterThan), Te.of(t);
	}, e.prototype.parseString = function() {
		for (var t = 0, n = !1, i = ""; !this.bytes.done();) {
			var o = this.bytes.next();
			if (i += er(o), n || (o === z.LeftParen && (t += 1), o === z.RightParen && (t -= 1)), o === z.BackSlash ? n = !n : n && (n = !1), t === 0) return ot.of(i.substring(1, i.length - 1));
		}
		throw new Bf(this.bytes.position());
	}, e.prototype.parseName = function() {
		this.bytes.assertNext(z.ForwardSlash);
		for (var t = ""; !this.bytes.done();) {
			var n = this.bytes.peek();
			if (nr[n] || Ht[n]) break;
			t += er(n), this.bytes.next();
		}
		return O.of(t);
	}, e.prototype.parseArray = function() {
		this.bytes.assertNext(z.LeftSquareBracket), this.skipWhitespaceAndComments();
		for (var t = tt.withContext(this.context); this.bytes.peek() !== z.RightSquareBracket;) {
			var n = this.parseObject();
			t.push(n), this.skipWhitespaceAndComments();
		}
		return this.bytes.assertNext(z.RightSquareBracket), t;
	}, e.prototype.parseDict = function() {
		this.bytes.assertNext(z.LessThan), this.bytes.assertNext(z.LessThan), this.skipWhitespaceAndComments();
		for (var t = /* @__PURE__ */ new Map(); !this.bytes.done() && this.bytes.peek() !== z.GreaterThan && this.bytes.peekAhead(1) !== z.GreaterThan;) {
			var n = this.parseName(), i = this.parseObject();
			t.set(n, i), this.skipWhitespaceAndComments();
		}
		this.skipWhitespaceAndComments(), this.bytes.assertNext(z.GreaterThan), this.bytes.assertNext(z.GreaterThan);
		var o = t.get(O.of("Type"));
		return o === O.of("Catalog") ? To.fromMapWithContext(t, this.context) : o === O.of("Pages") ? Ao.fromMapWithContext(t, this.context) : o === O.of("Page") ? rr.fromMapWithContext(t, this.context) : Me.fromMapWithContext(t, this.context);
	}, e.prototype.parseDictOrStream = function() {
		var t = this.bytes.position(), n = this.parseDict();
		if (this.skipWhitespaceAndComments(), !this.matchKeyword(st.streamEOF1) && !this.matchKeyword(st.streamEOF2) && !this.matchKeyword(st.streamEOF3) && !this.matchKeyword(st.streamEOF4) && !this.matchKeyword(st.stream)) return n;
		var i = this.bytes.offset(), o, l = n.get(O.of("Length"));
		l instanceof Ae ? (o = i + l.asNumber(), this.bytes.moveTo(o), this.skipWhitespaceAndComments(), this.matchKeyword(st.endstream) || (this.bytes.moveTo(i), o = this.findEndOfStreamFallback(t))) : o = this.findEndOfStreamFallback(t);
		var h = this.bytes.slice(i, o);
		return an.of(n, h);
	}, e.prototype.findEndOfStreamFallback = function(t) {
		for (var n = 1, i = this.bytes.offset(); !this.bytes.done() && (i = this.bytes.offset(), this.matchKeyword(st.stream) ? n += 1 : this.matchKeyword(st.EOF1endstream) || this.matchKeyword(st.EOF2endstream) || this.matchKeyword(st.EOF3endstream) || this.matchKeyword(st.endstream) ? n -= 1 : this.bytes.next(), n !== 0););
		if (n !== 0) throw new zf(t);
		return i;
	}, e.forBytes = function(t, n, i) {
		return new e(ii.of(t), n, i);
	}, e.forByteStream = function(t, n, i) {
		return i === void 0 && (i = !1), new e(t, n, i);
	}, e;
})(Ws), Ks = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = r.call(this, ii.fromPDFRawStream(t), t.dict.context) || this, o = t.dict;
		return i.alreadyParsed = !1, i.shouldWaitForTick = n || (function() {
			return !1;
		}), i.firstOffset = o.lookup(O.of("First"), Ae).asNumber(), i.objectCount = o.lookup(O.of("N"), Ae).asNumber(), i;
	}
	return e.prototype.parseIntoContext = function() {
		return Ue(this, void 0, void 0, function() {
			var t, n, i, o, l, h, c, u;
			return je(this, function(v) {
				switch (v.label) {
					case 0:
						if (this.alreadyParsed) throw new Pi("PDFObjectStreamParser", "parseIntoContext");
						this.alreadyParsed = !0, t = this.parseOffsetsAndObjectNumbers(), n = 0, i = t.length, v.label = 1;
					case 1: return n < i ? (o = t[n], l = o.objectNumber, h = o.offset, this.bytes.moveTo(this.firstOffset + h), c = this.parseObject(), u = lt.of(l, 0), this.context.assign(u, c), this.shouldWaitForTick() ? [4, Rr()] : [3, 3]) : [3, 4];
					case 2: v.sent(), v.label = 3;
					case 3: return n++, [3, 1];
					case 4: return [2];
				}
			});
		});
	}, e.prototype.parseOffsetsAndObjectNumbers = function() {
		for (var t = [], n = 0, i = this.objectCount; n < i; n++) {
			this.skipWhitespaceAndComments();
			var o = this.parseRawInt();
			this.skipWhitespaceAndComments();
			var l = this.parseRawInt();
			t.push({
				objectNumber: o,
				offset: l
			});
		}
		return t;
	}, e.forStream = function(t, n) {
		return new e(t, n);
	}, e;
})(Do), Zs = (function() {
	function r(e) {
		this.alreadyParsed = !1, this.dict = e.dict, this.bytes = ii.fromPDFRawStream(e), this.context = this.dict.context;
		var t = this.dict.lookup(O.of("Size"), Ae), n = this.dict.lookup(O.of("Index"));
		if (n instanceof tt) {
			this.subsections = [];
			for (var i = 0, o = n.size(); i < o; i += 2) {
				var l = n.lookup(i + 0, Ae).asNumber(), h = n.lookup(i + 1, Ae).asNumber();
				this.subsections.push({
					firstObjectNumber: l,
					length: h
				});
			}
		} else this.subsections = [{
			firstObjectNumber: 0,
			length: t.asNumber()
		}];
		var c = this.dict.lookup(O.of("W"), tt);
		this.byteWidths = [
			-1,
			-1,
			-1
		];
		for (var i = 0, o = c.size(); i < o; i++) this.byteWidths[i] = c.lookup(i, Ae).asNumber();
	}
	return r.prototype.parseIntoContext = function() {
		if (this.alreadyParsed) throw new Pi("PDFXRefStreamParser", "parseIntoContext");
		return this.alreadyParsed = !0, this.context.trailerInfo = {
			Root: this.dict.get(O.of("Root")),
			Encrypt: this.dict.get(O.of("Encrypt")),
			Info: this.dict.get(O.of("Info")),
			ID: this.dict.get(O.of("ID"))
		}, this.parseEntries();
	}, r.prototype.parseEntries = function() {
		for (var e = [], t = this.byteWidths, n = t[0], i = t[1], o = t[2], l = 0, h = this.subsections.length; l < h; l++) for (var c = this.subsections[l], u = c.firstObjectNumber, v = c.length, g = 0; g < v; g++) {
			for (var m = 0, y = 0, k = n; y < k; y++) m = m << 8 | this.bytes.next();
			for (var _ = 0, y = 0, k = i; y < k; y++) _ = _ << 8 | this.bytes.next();
			for (var N = 0, y = 0, k = o; y < k; y++) N = N << 8 | this.bytes.next();
			n === 0 && (m = 1);
			var T = u + g, B = {
				ref: lt.of(T, N),
				offset: _,
				deleted: m === 0,
				inObjectStream: m === 2
			};
			e.push(B);
		}
		return e;
	}, r.forStream = function(e) {
		return new r(e);
	}, r;
})(), Hs = (function(r) {
	le(e, r);
	function e(t, n, i, o) {
		n === void 0 && (n = 1 / 0), i === void 0 && (i = !1), o === void 0 && (o = !1);
		var l = r.call(this, ii.of(t), mi.create(), o) || this;
		return l.alreadyParsed = !1, l.parsedObjects = 0, l.shouldWaitForTick = function() {
			return l.parsedObjects += 1, l.parsedObjects % l.objectsPerTick === 0;
		}, l.objectsPerTick = n, l.throwOnInvalidObject = i, l;
	}
	return e.prototype.parseDocument = function() {
		return Ue(this, void 0, void 0, function() {
			var t, n;
			return je(this, function(i) {
				switch (i.label) {
					case 0:
						if (this.alreadyParsed) throw new Pi("PDFParser", "parseDocument");
						this.alreadyParsed = !0, this.context.header = this.parseHeader(), i.label = 1;
					case 1: return this.bytes.done() ? [3, 3] : [4, this.parseDocumentSection()];
					case 2:
						if (i.sent(), n = this.bytes.offset(), n === t) throw new Nf(this.bytes.position());
						return t = n, [3, 1];
					case 3: return this.maybeRecoverRoot(), this.context.lookup(lt.of(0)) && (console.warn("Removing parsed object: 0 0 R"), this.context.delete(lt.of(0))), [2, this.context];
				}
			});
		});
	}, e.prototype.maybeRecoverRoot = function() {
		var t = function(c) {
			return c instanceof Me && c.lookup(O.of("Type")) === O.of("Catalog");
		};
		if (!t(this.context.lookup(this.context.trailerInfo.Root))) for (var n = this.context.enumerateIndirectObjects(), i = 0, o = n.length; i < o; i++) {
			var l = n[i], h = l[0];
			t(l[1]) && (this.context.trailerInfo.Root = h);
		}
	}, e.prototype.parseHeader = function() {
		for (; !this.bytes.done();) {
			if (this.matchKeyword(st.header)) {
				var t = this.parseRawInt();
				this.bytes.assertNext(z.Period);
				var n = this.parseRawInt(), i = Yn.forVersion(t, n);
				return this.skipBinaryHeaderComment(), i;
			}
			this.bytes.next();
		}
		throw new If(this.bytes.position());
	}, e.prototype.parseIndirectObjectHeader = function() {
		this.skipWhitespaceAndComments();
		var t = this.parseRawInt();
		this.skipWhitespaceAndComments();
		var n = this.parseRawInt();
		if (this.skipWhitespaceAndComments(), !this.matchKeyword(st.obj)) throw new Mf(this.bytes.position(), st.obj);
		return lt.of(t, n);
	}, e.prototype.matchIndirectObjectHeader = function() {
		var t = this.bytes.offset();
		try {
			return this.parseIndirectObjectHeader(), !0;
		} catch {
			return this.bytes.moveTo(t), !1;
		}
	}, e.prototype.parseIndirectObject = function() {
		return Ue(this, void 0, void 0, function() {
			var t, n;
			return je(this, function(i) {
				switch (i.label) {
					case 0: return t = this.parseIndirectObjectHeader(), this.skipWhitespaceAndComments(), n = this.parseObject(), this.skipWhitespaceAndComments(), this.matchKeyword(st.endobj), n instanceof an && n.dict.lookup(O.of("Type")) === O.of("ObjStm") ? [4, Ks.forStream(n, this.shouldWaitForTick).parseIntoContext()] : [3, 2];
					case 1: return i.sent(), [3, 3];
					case 2: n instanceof an && n.dict.lookup(O.of("Type")) === O.of("XRef") ? Zs.forStream(n).parseIntoContext() : this.context.assign(t, n), i.label = 3;
					case 3: return [2, t];
				}
			});
		});
	}, e.prototype.tryToParseInvalidIndirectObject = function() {
		var t = this.bytes.position(), n = "Trying to parse invalid object: " + JSON.stringify(t) + ")";
		if (this.throwOnInvalidObject) throw new Error(n);
		console.warn(n);
		var i = this.parseIndirectObjectHeader();
		console.warn("Invalid object ref: " + i), this.skipWhitespaceAndComments();
		for (var o = this.bytes.offset(), l = !0; !this.bytes.done() && (this.matchKeyword(st.endobj) && (l = !1), !!l);) this.bytes.next();
		if (l) throw new Pf(t);
		var h = this.bytes.offset() - st.endobj.length, c = co.of(this.bytes.slice(o, h));
		return this.context.assign(i, c), i;
	}, e.prototype.parseIndirectObjects = function() {
		return Ue(this, void 0, void 0, function() {
			var t;
			return je(this, function(n) {
				switch (n.label) {
					case 0: this.skipWhitespaceAndComments(), n.label = 1;
					case 1:
						if (!(!this.bytes.done() && At[this.bytes.peek()])) return [3, 8];
						t = this.bytes.offset(), n.label = 2;
					case 2: return n.trys.push([
						2,
						4,
						,
						5
					]), [4, this.parseIndirectObject()];
					case 3: return n.sent(), [3, 5];
					case 4: return n.sent(), this.bytes.moveTo(t), this.tryToParseInvalidIndirectObject(), [3, 5];
					case 5: return this.skipWhitespaceAndComments(), this.skipJibberish(), this.shouldWaitForTick() ? [4, Rr()] : [3, 7];
					case 6: n.sent(), n.label = 7;
					case 7: return [3, 1];
					case 8: return [2];
				}
			});
		});
	}, e.prototype.maybeParseCrossRefSection = function() {
		if (this.skipWhitespaceAndComments(), !!this.matchKeyword(st.xref)) {
			this.skipWhitespaceAndComments();
			for (var t = -1, n = so.createEmpty(); !this.bytes.done() && At[this.bytes.peek()];) {
				var i = this.parseRawInt();
				this.skipWhitespaceAndComments();
				var o = this.parseRawInt();
				this.skipWhitespaceAndComments();
				var l = this.bytes.peek();
				if (l === z.n || l === z.f) {
					var h = lt.of(t, o);
					this.bytes.next() === z.n ? n.addEntry(h, i) : n.addDeletedEntry(h, i), t += 1;
				} else t = i;
				this.skipWhitespaceAndComments();
			}
			return n;
		}
	}, e.prototype.maybeParseTrailerDict = function() {
		if (this.skipWhitespaceAndComments(), !!this.matchKeyword(st.trailer)) {
			this.skipWhitespaceAndComments();
			var t = this.parseDict(), n = this.context;
			n.trailerInfo = {
				Root: t.get(O.of("Root")) || n.trailerInfo.Root,
				Encrypt: t.get(O.of("Encrypt")) || n.trailerInfo.Encrypt,
				Info: t.get(O.of("Info")) || n.trailerInfo.Info,
				ID: t.get(O.of("ID")) || n.trailerInfo.ID
			};
		}
	}, e.prototype.maybeParseTrailer = function() {
		if (this.skipWhitespaceAndComments(), !!this.matchKeyword(st.startxref)) {
			this.skipWhitespaceAndComments();
			var t = this.parseRawInt();
			return this.skipWhitespace(), this.matchKeyword(st.eof), this.skipWhitespaceAndComments(), this.matchKeyword(st.eof), this.skipWhitespaceAndComments(), Mi.forLastCrossRefSectionOffset(t);
		}
	}, e.prototype.parseDocumentSection = function() {
		return Ue(this, void 0, void 0, function() {
			return je(this, function(t) {
				switch (t.label) {
					case 0: return [4, this.parseIndirectObjects()];
					case 1: return t.sent(), this.maybeParseCrossRefSection(), this.maybeParseTrailerDict(), this.maybeParseTrailer(), this.skipJibberish(), [2];
				}
			});
		});
	}, e.prototype.skipJibberish = function() {
		for (this.skipWhitespaceAndComments(); !this.bytes.done();) {
			var t = this.bytes.offset(), n = this.bytes.peek();
			if (n >= z.Space && n <= z.Tilde && (this.matchKeyword(st.xref) || this.matchKeyword(st.trailer) || this.matchKeyword(st.startxref) || this.matchIndirectObjectHeader())) {
				this.bytes.moveTo(t);
				break;
			}
			this.bytes.next();
		}
	}, e.prototype.skipBinaryHeaderComment = function() {
		this.skipWhitespaceAndComments();
		try {
			var t = this.bytes.offset();
			this.parseIndirectObjectHeader(), this.bytes.moveTo(t);
		} catch {
			this.bytes.next(), this.skipWhitespaceAndComments();
		}
	}, e.forBytesWithOptions = function(t, n, i, o) {
		return new e(t, n, i, o);
	}, e;
})(Do), Jt = function(r) {
	return 1 << r;
}, tn;
(function(r) {
	r[r.Invisible = Jt(0)] = "Invisible", r[r.Hidden = Jt(1)] = "Hidden", r[r.Print = Jt(2)] = "Print", r[r.NoZoom = Jt(3)] = "NoZoom", r[r.NoRotate = Jt(4)] = "NoRotate", r[r.NoView = Jt(5)] = "NoView", r[r.ReadOnly = Jt(6)] = "ReadOnly", r[r.Locked = Jt(7)] = "Locked", r[r.ToggleNoView = Jt(8)] = "ToggleNoView", r[r.LockedContents = Jt(9)] = "LockedContents";
})(tn || (tn = {}));
var ai = function(r) {
	return r instanceof O ? r : O.of(r);
}, De = function(r) {
	return r instanceof Ae ? r : Ae.of(r);
}, Le = function(r) {
	return r instanceof Ae ? r.asNumber() : r;
}, on;
(function(r) {
	r.Degrees = "degrees", r.Radians = "radians";
})(on || (on = {}));
var Ce = function(r) {
	return G(r, "degreeAngle", ["number"]), {
		type: on.Degrees,
		angle: r
	};
}, Oo = on.Radians, Ro = on.Degrees, Po = function(r) {
	return r * Math.PI / 180;
}, Gs = function(r) {
	return r * 180 / Math.PI;
}, Tt = function(r) {
	return r.type === Oo ? r.angle : r.type === Ro ? Po(r.angle) : cn("Invalid rotation: " + JSON.stringify(r));
}, zo = function(r) {
	return r.type === Oo ? Gs(r.angle) : r.type === Ro ? r.angle : cn("Invalid rotation: " + JSON.stringify(r));
}, ir = function(r) {
	r === void 0 && (r = 0);
	var e = r / 90 % 4;
	return e === 0 ? 0 : e === 1 ? 90 : e === 2 ? 180 : e === 3 ? 270 : 0;
}, Sr = function(r, e) {
	e === void 0 && (e = 0);
	var t = ir(e);
	return t === 90 || t === 270 ? {
		width: r.height,
		height: r.width
	} : {
		width: r.width,
		height: r.height
	};
}, Xs = function(r, e, t) {
	e === void 0 && (e = 0), t === void 0 && (t = 0);
	var n = r.x, i = r.y, o = r.width, l = r.height, h = ir(t), c = e / 2;
	return h === 0 ? {
		x: n - c,
		y: i - c,
		width: o,
		height: l
	} : h === 90 ? {
		x: n - l + c,
		y: i - c,
		width: l,
		height: o
	} : h === 180 ? {
		x: n - o + c,
		y: i - l + c,
		width: o,
		height: l
	} : h === 270 ? {
		x: n - c,
		y: i - o + c,
		width: l,
		height: o
	} : {
		x: n - c,
		y: i - c,
		width: o,
		height: l
	};
}, Bo = function() {
	return Xe.of(et.ClipNonZero);
}, Ln = Math.cos, Vn = Math.sin, Wn = Math.tan, oi = function(r, e, t, n, i, o) {
	return Xe.of(et.ConcatTransformationMatrix, [
		De(r),
		De(e),
		De(t),
		De(n),
		De(i),
		De(o)
	]);
}, Wt = function(r, e) {
	return oi(1, 0, 0, 1, r, e);
}, ln = function(r, e) {
	return oi(r, 0, 0, e, 0, 0);
}, Br = function(r) {
	return oi(Ln(Le(r)), Vn(Le(r)), -Vn(Le(r)), Ln(Le(r)), 0, 0);
}, _n = function(r) {
	return Br(Po(Le(r)));
}, Zi = function(r, e) {
	return oi(1, Wn(Le(r)), Wn(Le(e)), 1, 0, 0);
}, li = function(r, e) {
	return Xe.of(et.SetLineDashPattern, ["[" + r.map(De).join(" ") + "]", De(e)]);
}, Dr;
(function(r) {
	r[r.Butt = 0] = "Butt", r[r.Round = 1] = "Round", r[r.Projecting = 2] = "Projecting";
})(Dr || (Dr = {}));
var fi = function(r) {
	return Xe.of(et.SetLineCapStyle, [De(r)]);
}, xa;
(function(r) {
	r[r.Miter = 0] = "Miter", r[r.Round = 1] = "Round", r[r.Bevel = 2] = "Bevel";
})(xa || (xa = {}));
var kr = function(r) {
	return Xe.of(et.SetGraphicsStateParams, [ai(r)]);
}, St = function() {
	return Xe.of(et.PushGraphicsState);
}, kt = function() {
	return Xe.of(et.PopGraphicsState);
}, vn = function(r) {
	return Xe.of(et.SetLineWidth, [De(r)]);
}, Nt = function(r, e, t, n, i, o) {
	return Xe.of(et.AppendBezierCurve, [
		De(r),
		De(e),
		De(t),
		De(n),
		De(i),
		De(o)
	]);
}, xn = function(r, e, t, n) {
	return Xe.of(et.CurveToReplicateInitialPoint, [
		De(r),
		De(e),
		De(t),
		De(n)
	]);
}, hr = function() {
	return Xe.of(et.ClosePath);
}, Qt = function(r, e) {
	return Xe.of(et.MoveTo, [De(r), De(e)]);
}, Ft = function(r, e) {
	return Xe.of(et.LineTo, [De(r), De(e)]);
}, pn = function() {
	return Xe.of(et.StrokePath);
}, Hi = function() {
	return Xe.of(et.FillNonZero);
}, Gi = function() {
	return Xe.of(et.FillNonZeroAndStroke);
}, No = function() {
	return Xe.of(et.EndPath);
}, Ys = function() {
	return Xe.of(et.NextLine);
}, Io = function(r) {
	return Xe.of(et.ShowText, [r]);
}, Mo = function() {
	return Xe.of(et.BeginText);
}, Uo = function() {
	return Xe.of(et.EndText);
}, Xi = function(r, e) {
	return Xe.of(et.SetFontAndSize, [ai(r), De(e)]);
}, Js = function(r) {
	return Xe.of(et.SetTextLineHeight, [De(r)]);
}, Ea;
(function(r) {
	r[r.Fill = 0] = "Fill", r[r.Outline = 1] = "Outline", r[r.FillAndOutline = 2] = "FillAndOutline", r[r.Invisible = 3] = "Invisible", r[r.FillAndClip = 4] = "FillAndClip", r[r.OutlineAndClip = 5] = "OutlineAndClip", r[r.FillAndOutlineAndClip = 6] = "FillAndOutlineAndClip", r[r.Clip = 7] = "Clip";
})(Ea || (Ea = {}));
var Qs = function(r, e, t, n, i, o) {
	return Xe.of(et.SetTextMatrix, [
		De(r),
		De(e),
		De(t),
		De(n),
		De(i),
		De(o)
	]);
}, jo = function(r, e, t, n, i) {
	return Qs(Ln(Le(r)), Vn(Le(r)) + Wn(Le(e)), -Vn(Le(r)) + Wn(Le(t)), Ln(Le(r)), n, i);
}, Yi = function(r) {
	return Xe.of(et.DrawObject, [ai(r)]);
}, $s = function(r) {
	return Xe.of(et.NonStrokingColorGray, [De(r)]);
}, eu = function(r) {
	return Xe.of(et.StrokingColorGray, [De(r)]);
}, tu = function(r, e, t) {
	return Xe.of(et.NonStrokingColorRgb, [
		De(r),
		De(e),
		De(t)
	]);
}, ru = function(r, e, t) {
	return Xe.of(et.StrokingColorRgb, [
		De(r),
		De(e),
		De(t)
	]);
}, nu = function(r, e, t, n) {
	return Xe.of(et.NonStrokingColorCmyk, [
		De(r),
		De(e),
		De(t),
		De(n)
	]);
}, iu = function(r, e, t, n) {
	return Xe.of(et.StrokingColorCmyk, [
		De(r),
		De(e),
		De(t),
		De(n)
	]);
}, Lo = function(r) {
	return Xe.of(et.BeginMarkedContent, [ai(r)]);
}, Vo = function() {
	return Xe.of(et.EndMarkedContent);
}, cr;
(function(r) {
	r.Grayscale = "Grayscale", r.RGB = "RGB", r.CMYK = "CMYK";
})(cr || (cr = {}));
var Wo = function(r) {
	return Bt(r, "gray", 0, 1), {
		type: cr.Grayscale,
		gray: r
	};
}, it = function(r, e, t) {
	return Bt(r, "red", 0, 1), Bt(e, "green", 0, 1), Bt(t, "blue", 0, 1), {
		type: cr.RGB,
		red: r,
		green: e,
		blue: t
	};
}, qo = function(r, e, t, n) {
	return Bt(r, "cyan", 0, 1), Bt(e, "magenta", 0, 1), Bt(t, "yellow", 0, 1), Bt(n, "key", 0, 1), {
		type: cr.CMYK,
		cyan: r,
		magenta: e,
		yellow: t,
		key: n
	};
}, Ji = cr.Grayscale, Qi = cr.RGB, $i = cr.CMYK, Fr = function(r) {
	return r.type === Ji ? $s(r.gray) : r.type === Qi ? tu(r.red, r.green, r.blue) : r.type === $i ? nu(r.cyan, r.magenta, r.yellow, r.key) : cn("Invalid color: " + JSON.stringify(r));
}, gn = function(r) {
	return r.type === Ji ? eu(r.gray) : r.type === Qi ? ru(r.red, r.green, r.blue) : r.type === $i ? iu(r.cyan, r.magenta, r.yellow, r.key) : cn("Invalid color: " + JSON.stringify(r));
}, Ot = function(r, e) {
	return e === void 0 && (e = 1), r?.length === 1 ? Wo(r[0] * e) : r?.length === 3 ? it(r[0] * e, r[1] * e, r[2] * e) : r?.length === 4 ? qo(r[0] * e, r[1] * e, r[2] * e, r[3] * e) : void 0;
}, Ca = function(r) {
	return r.type === Ji ? [r.gray] : r.type === Qi ? [
		r.red,
		r.green,
		r.blue
	] : r.type === $i ? [
		r.cyan,
		r.magenta,
		r.yellow,
		r.key
	] : cn("Invalid color: " + JSON.stringify(r));
}, me = 0, we = 0, He = 0, Ge = 0, Hr = 0, Gr = 0, Ta = /* @__PURE__ */ new Map([
	["A", 7],
	["a", 7],
	["C", 6],
	["c", 6],
	["H", 1],
	["h", 1],
	["L", 2],
	["l", 2],
	["M", 2],
	["m", 2],
	["Q", 4],
	["q", 4],
	["S", 4],
	["s", 4],
	["T", 2],
	["t", 2],
	["V", 1],
	["v", 1],
	["Z", 0],
	["z", 0]
]), au = function(r) {
	for (var e, t = [], n = [], i = "", o = !1, l = 0, h = 0, c = r; h < c.length; h++) {
		var u = c[h];
		if (Ta.has(u)) l = Ta.get(u), e && (i.length > 0 && (n[n.length] = +i), t[t.length] = {
			cmd: e,
			args: n
		}, n = [], i = "", o = !1), e = u;
		else if ([" ", ","].includes(u) || u === "-" && i.length > 0 && i[i.length - 1] !== "e" || u === "." && o) {
			if (i.length === 0) continue;
			n.length === l ? (t[t.length] = {
				cmd: e,
				args: n
			}, n = [+i], e === "M" && (e = "L"), e === "m" && (e = "l")) : n[n.length] = +i, o = u === ".", i = ["-", "."].includes(u) ? u : "";
		} else i += u, u === "." && (o = !0);
	}
	return i.length > 0 && (n.length === l ? (t[t.length] = {
		cmd: e,
		args: n
	}, n = [+i], e === "M" && (e = "L"), e === "m" && (e = "l")) : n[n.length] = +i), t[t.length] = {
		cmd: e,
		args: n
	}, t;
}, ou = function(r) {
	me = we = He = Ge = Hr = Gr = 0;
	for (var e = [], t = 0; t < r.length; t++) {
		var n = r[t];
		if (n.cmd && typeof Aa[n.cmd] == "function") {
			var i = Aa[n.cmd](n.args);
			Array.isArray(i) ? e = e.concat(i) : e.push(i);
		}
	}
	return e;
}, Aa = {
	M: function(r) {
		return me = r[0], we = r[1], He = Ge = null, Hr = me, Gr = we, Qt(me, we);
	},
	m: function(r) {
		return me += r[0], we += r[1], He = Ge = null, Hr = me, Gr = we, Qt(me, we);
	},
	C: function(r) {
		return me = r[4], we = r[5], He = r[2], Ge = r[3], Nt(r[0], r[1], r[2], r[3], r[4], r[5]);
	},
	c: function(r) {
		var e = Nt(r[0] + me, r[1] + we, r[2] + me, r[3] + we, r[4] + me, r[5] + we);
		return He = me + r[2], Ge = we + r[3], me += r[4], we += r[5], e;
	},
	S: function(r) {
		(He === null || Ge === null) && (He = me, Ge = we);
		var e = Nt(me - (He - me), we - (Ge - we), r[0], r[1], r[2], r[3]);
		return He = r[0], Ge = r[1], me = r[2], we = r[3], e;
	},
	s: function(r) {
		(He === null || Ge === null) && (He = me, Ge = we);
		var e = Nt(me - (He - me), we - (Ge - we), me + r[0], we + r[1], me + r[2], we + r[3]);
		return He = me + r[0], Ge = we + r[1], me += r[2], we += r[3], e;
	},
	Q: function(r) {
		return He = r[0], Ge = r[1], me = r[2], we = r[3], xn(r[0], r[1], me, we);
	},
	q: function(r) {
		var e = xn(r[0] + me, r[1] + we, r[2] + me, r[3] + we);
		return He = me + r[0], Ge = we + r[1], me += r[2], we += r[3], e;
	},
	T: function(r) {
		He === null || Ge === null ? (He = me, Ge = we) : (He = me - (He - me), Ge = we - (Ge - we));
		var e = xn(He, Ge, r[0], r[1]);
		return He = me - (He - me), Ge = we - (Ge - we), me = r[0], we = r[1], e;
	},
	t: function(r) {
		He === null || Ge === null ? (He = me, Ge = we) : (He = me - (He - me), Ge = we - (Ge - we));
		var e = xn(He, Ge, me + r[0], we + r[1]);
		return me += r[0], we += r[1], e;
	},
	A: function(r) {
		var e = Da(me, we, r);
		return me = r[5], we = r[6], e;
	},
	a: function(r) {
		r[5] += me, r[6] += we;
		var e = Da(me, we, r);
		return me = r[5], we = r[6], e;
	},
	L: function(r) {
		return me = r[0], we = r[1], He = Ge = null, Ft(me, we);
	},
	l: function(r) {
		return me += r[0], we += r[1], He = Ge = null, Ft(me, we);
	},
	H: function(r) {
		return me = r[0], He = Ge = null, Ft(me, we);
	},
	h: function(r) {
		return me += r[0], He = Ge = null, Ft(me, we);
	},
	V: function(r) {
		return we = r[0], He = Ge = null, Ft(me, we);
	},
	v: function(r) {
		return we += r[0], He = Ge = null, Ft(me, we);
	},
	Z: function() {
		var r = hr();
		return me = Hr, we = Gr, r;
	},
	z: function() {
		var r = hr();
		return me = Hr, we = Gr, r;
	}
}, Da = function(r, e, t) {
	for (var n = t[0], i = t[1], o = t[2], l = t[3], h = t[4], c = lu(t[5], t[6], n, i, l, h, o, r, e), u = [], v = 0, g = c; v < g.length; v++) {
		var m = g[v], y = fu.apply(void 0, m);
		u.push(Nt.apply(void 0, y));
	}
	return u;
}, lu = function(r, e, t, n, i, o, l, h, c) {
	var u = l * (Math.PI / 180), v = Math.sin(u), g = Math.cos(u);
	t = Math.abs(t), n = Math.abs(n), He = g * (h - r) * .5 + v * (c - e) * .5, Ge = g * (c - e) * .5 - v * (h - r) * .5;
	var m = He * He / (t * t) + Ge * Ge / (n * n);
	m > 1 && (m = Math.sqrt(m), t *= m, n *= m);
	var y = g / t, k = v / t, _ = -v / n, N = g / n, T = y * h + k * c, B = _ * h + N * c, C = y * r + k * e, R = _ * r + N * e, U = 1 / ((C - T) * (C - T) + (R - B) * (R - B)) - .25;
	U < 0 && (U = 0);
	var q = Math.sqrt(U);
	o === i && (q = -q);
	var j = .5 * (T + C) - q * (R - B), V = .5 * (B + R) + q * (C - T), P = Math.atan2(B - V, T - j), W = Math.atan2(R - V, C - j) - P;
	W < 0 && o === 1 ? W += 2 * Math.PI : W > 0 && o === 0 && (W -= 2 * Math.PI);
	for (var Y = Math.ceil(Math.abs(W / (Math.PI * .5 + .001))), Z = [], X = 0; X < Y; X++) {
		var J = P + X * W / Y, K = P + (X + 1) * W / Y;
		Z[X] = [
			j,
			V,
			J,
			K,
			t,
			n,
			v,
			g
		];
	}
	return Z;
}, fu = function(r, e, t, n, i, o, l, h) {
	var c = h * i, u = -l * o, v = l * i, g = h * o, m = .5 * (n - t), y = 8 / 3 * Math.sin(m * .5) * Math.sin(m * .5) / Math.sin(m), k = r + Math.cos(t) - y * Math.sin(t), _ = e + Math.sin(t) + y * Math.cos(t), N = r + Math.cos(n), T = e + Math.sin(n), B = N + y * Math.sin(n), C = T - y * Math.cos(n);
	return [
		c * k + u * _,
		v * k + g * _,
		c * B + u * C,
		v * B + g * C,
		c * N + u * T,
		v * N + g * T
	];
}, su = function(r) {
	return ou(au(r));
}, uu = function(r, e) {
	for (var t = [
		St(),
		e.graphicsState && kr(e.graphicsState),
		Mo(),
		Fr(e.color),
		Xi(e.font, e.size),
		Js(e.lineHeight),
		jo(Tt(e.rotate), Tt(e.xSkew), Tt(e.ySkew), e.x, e.y)
	].filter(Boolean), n = 0, i = r.length; n < i; n++) t.push(Io(r[n]), Ys());
	return t.push(Uo(), kt()), t;
}, Ko = function(r, e) {
	return [
		St(),
		e.graphicsState && kr(e.graphicsState),
		Wt(e.x, e.y),
		Br(Tt(e.rotate)),
		ln(e.width, e.height),
		Zi(Tt(e.xSkew), Tt(e.ySkew)),
		Yi(r),
		kt()
	].filter(Boolean);
}, hu = function(r, e) {
	return [
		St(),
		e.graphicsState && kr(e.graphicsState),
		Wt(e.x, e.y),
		Br(Tt(e.rotate)),
		ln(e.xScale, e.yScale),
		Zi(Tt(e.xSkew), Tt(e.ySkew)),
		Yi(r),
		kt()
	].filter(Boolean);
}, cu = function(r) {
	var e, t;
	return [
		St(),
		r.graphicsState && kr(r.graphicsState),
		r.color && gn(r.color),
		vn(r.thickness),
		li((e = r.dashArray) !== null && e !== void 0 ? e : [], (t = r.dashPhase) !== null && t !== void 0 ? t : 0),
		Qt(r.start.x, r.start.y),
		r.lineCap && fi(r.lineCap),
		Qt(r.start.x, r.start.y),
		Ft(r.end.x, r.end.y),
		pn(),
		kt()
	].filter(Boolean);
}, Pr = function(r) {
	var e, t;
	return [
		St(),
		r.graphicsState && kr(r.graphicsState),
		r.color && Fr(r.color),
		r.borderColor && gn(r.borderColor),
		vn(r.borderWidth),
		r.borderLineCap && fi(r.borderLineCap),
		li((e = r.borderDashArray) !== null && e !== void 0 ? e : [], (t = r.borderDashPhase) !== null && t !== void 0 ? t : 0),
		Wt(r.x, r.y),
		Br(Tt(r.rotate)),
		Zi(Tt(r.xSkew), Tt(r.ySkew)),
		Qt(0, 0),
		Ft(0, r.height),
		Ft(r.width, r.height),
		Ft(r.width, 0),
		hr(),
		r.color && r.borderWidth ? Gi() : r.color ? Hi() : r.borderColor ? pn() : hr(),
		kt()
	].filter(Boolean);
}, qn = 4 * ((Math.sqrt(2) - 1) / 3), du = function(r) {
	var e = Le(r.x), t = Le(r.y), n = Le(r.xScale), i = Le(r.yScale);
	e -= n, t -= i;
	var o = n * qn, l = i * qn, h = e + n * 2, c = t + i * 2, u = e + n, v = t + i;
	return [
		St(),
		Qt(e, v),
		Nt(e, v - l, u - o, t, u, t),
		Nt(u + o, t, h, v - l, h, v),
		Nt(h, v + l, u + o, c, u, c),
		Nt(u - o, c, e, v + l, e, v),
		kt()
	];
}, vu = function(r) {
	var e = Le(r.x), t = Le(r.y), n = Le(r.xScale), i = Le(r.yScale), o = -n, l = -i, h = n * qn, c = i * qn, u = o + n * 2, v = l + i * 2, g = o + n, m = l + i;
	return [
		Wt(e, t),
		Br(Tt(r.rotate)),
		Qt(o, m),
		Nt(o, m - c, g - h, l, g, l),
		Nt(g + h, l, u, m - c, u, m),
		Nt(u, m + c, g + h, v, g, v),
		Nt(g - h, v, o, m + c, o, m)
	];
}, Fi = function(r) {
	var e, t, n;
	return $e([
		St(),
		r.graphicsState && kr(r.graphicsState),
		r.color && Fr(r.color),
		r.borderColor && gn(r.borderColor),
		vn(r.borderWidth),
		r.borderLineCap && fi(r.borderLineCap),
		li((e = r.borderDashArray) !== null && e !== void 0 ? e : [], (t = r.borderDashPhase) !== null && t !== void 0 ? t : 0)
	], r.rotate === void 0 ? du({
		x: r.x,
		y: r.y,
		xScale: r.xScale,
		yScale: r.yScale
	}) : vu({
		x: r.x,
		y: r.y,
		xScale: r.xScale,
		yScale: r.yScale,
		rotate: (n = r.rotate) !== null && n !== void 0 ? n : Ce(0)
	}), [r.color && r.borderWidth ? Gi() : r.color ? Hi() : r.borderColor ? pn() : hr(), kt()]).filter(Boolean);
}, pu = function(r, e) {
	var t, n, i;
	return $e([
		St(),
		e.graphicsState && kr(e.graphicsState),
		Wt(e.x, e.y),
		Br(Tt((t = e.rotate) !== null && t !== void 0 ? t : Ce(0))),
		e.scale ? ln(e.scale, -e.scale) : ln(1, -1),
		e.color && Fr(e.color),
		e.borderColor && gn(e.borderColor),
		e.borderWidth && vn(e.borderWidth),
		e.borderLineCap && fi(e.borderLineCap),
		li((n = e.borderDashArray) !== null && n !== void 0 ? n : [], (i = e.borderDashPhase) !== null && i !== void 0 ? i : 0)
	], su(r), [e.color && e.borderWidth ? Gi() : e.color ? Hi() : e.borderColor ? pn() : hr(), kt()]).filter(Boolean);
}, gu = function(r) {
	var e = Le(r.size), t = -.25, n = -.49, i = .475, o = .69, l = -.675, h = -((l - t) * (o - t)) / (i - n) + n;
	return [
		St(),
		r.color && gn(r.color),
		vn(r.thickness),
		Wt(r.x, r.y),
		Qt(l * e, h * e),
		Ft(t * e, n * e),
		Ft(o * e, i * e),
		pn(),
		kt()
	].filter(Boolean);
}, yr = function(r) {
	return r.rotation === 0 ? [Wt(0, 0), _n(0)] : r.rotation === 90 ? [Wt(r.width, 0), _n(90)] : r.rotation === 180 ? [Wt(r.width, r.height), _n(180)] : r.rotation === 270 ? [Wt(0, r.height), _n(270)] : [];
}, En = function(r) {
	var e = Pr({
		x: r.x,
		y: r.y,
		width: r.width,
		height: r.height,
		borderWidth: r.borderWidth,
		color: r.color,
		borderColor: r.borderColor,
		rotate: Ce(0),
		xSkew: Ce(0),
		ySkew: Ce(0)
	});
	if (!r.filled) return e;
	var t = Le(r.width), n = Le(r.height), i = Math.min(t, n) / 2, o = gu({
		x: t / 2,
		y: n / 2,
		size: i,
		thickness: r.thickness,
		color: r.markColor
	});
	return $e([St()], e, o, [kt()]);
}, Cn = function(r) {
	var e = Le(r.width), t = Le(r.height), n = Math.min(e, t) / 2, i = Fi({
		x: r.x,
		y: r.y,
		xScale: n,
		yScale: n,
		color: r.color,
		borderColor: r.borderColor,
		borderWidth: r.borderWidth
	});
	if (!r.filled) return i;
	var o = Fi({
		x: r.x,
		y: r.y,
		xScale: n * .45,
		yScale: n * .45,
		color: r.dotColor,
		borderColor: void 0,
		borderWidth: 0
	});
	return $e([St()], i, o, [kt()]);
}, Oa = function(r) {
	var e = Pr({
		x: Le(r.x),
		y: Le(r.y),
		width: Le(r.width),
		height: Le(r.height),
		borderWidth: r.borderWidth,
		color: r.color,
		borderColor: r.borderColor,
		rotate: Ce(0),
		xSkew: Ce(0),
		ySkew: Ce(0)
	}), t = ea(r.textLines, {
		color: r.textColor,
		font: r.font,
		size: r.fontSize,
		rotate: Ce(0),
		xSkew: Ce(0),
		ySkew: Ce(0)
	});
	return $e([St()], e, t, [kt()]);
}, ea = function(r, e) {
	for (var t = [
		Mo(),
		Fr(e.color),
		Xi(e.font, e.size)
	], n = 0, i = r.length; n < i; n++) {
		var o = r[n], l = o.encoded, h = o.x, c = o.y;
		t.push(jo(Tt(e.rotate), Tt(e.xSkew), Tt(e.ySkew), h, c), Io(l));
	}
	return t.push(Uo()), t;
}, Zo = function(r) {
	var e = Le(r.x), t = Le(r.y), n = Le(r.width), i = Le(r.height), o = Le(r.borderWidth), l = Le(r.padding), h = e + o / 2 + l, c = t + o / 2 + l, u = n - (o / 2 + l) * 2, v = i - (o / 2 + l) * 2, g = [
		Qt(h, c),
		Ft(h, c + v),
		Ft(h + u, c + v),
		Ft(h + u, c),
		hr(),
		Bo(),
		No()
	], m = Pr({
		x: e,
		y: t,
		width: n,
		height: i,
		borderWidth: r.borderWidth,
		color: r.color,
		borderColor: r.borderColor,
		rotate: Ce(0),
		xSkew: Ce(0),
		ySkew: Ce(0)
	}), y = ea(r.textLines, {
		color: r.textColor,
		font: r.font,
		size: r.fontSize,
		rotate: Ce(0),
		xSkew: Ce(0),
		ySkew: Ce(0)
	}), k = $e([Lo("Tx"), St()], y, [kt(), Vo()]);
	return $e([St()], m, g, k, [kt()]);
}, bu = function(r) {
	for (var e = Le(r.x), t = Le(r.y), n = Le(r.width), i = Le(r.height), o = Le(r.lineHeight), l = Le(r.borderWidth), h = Le(r.padding), c = e + l / 2 + h, u = t + l / 2 + h, v = n - (l / 2 + h) * 2, g = i - (l / 2 + h) * 2, m = [
		Qt(c, u),
		Ft(c, u + g),
		Ft(c + v, u + g),
		Ft(c + v, u),
		hr(),
		Bo(),
		No()
	], y = Pr({
		x: e,
		y: t,
		width: n,
		height: i,
		borderWidth: r.borderWidth,
		color: r.color,
		borderColor: r.borderColor,
		rotate: Ce(0),
		xSkew: Ce(0),
		ySkew: Ce(0)
	}), k = [], _ = 0, N = r.selectedLines.length; _ < N; _++) {
		var T = r.textLines[r.selectedLines[_]];
		k.push.apply(k, Pr({
			x: T.x - h,
			y: T.y - (o - T.height) / 2,
			width: n - l,
			height: T.height + (o - T.height) / 2,
			borderWidth: 0,
			color: r.selectedColor,
			borderColor: void 0,
			rotate: Ce(0),
			xSkew: Ce(0),
			ySkew: Ce(0)
		}));
	}
	var B = ea(r.textLines, {
		color: r.textColor,
		font: r.font,
		size: r.fontSize,
		rotate: Ce(0),
		xSkew: Ce(0),
		ySkew: Ce(0)
	}), C = $e([Lo("Tx"), St()], B, [kt(), Vo()]);
	return $e([St()], y, k, m, C, [kt()]);
}, yu = (function(r) {
	le(e, r);
	function e() {
		var t = this;
		return t = r.call(this, "Input document to `PDFDocument.load` is encrypted. You can use `PDFDocument.load(..., { ignoreEncryption: true })` if you wish to load the document anyways.") || this, t;
	}
	return e;
})(Error), mu = (function(r) {
	le(e, r);
	function e() {
		var t = this;
		return t = r.call(this, "Input to `PDFDocument.embedFont` was a custom font, but no `fontkit` instance was found. You must register a `fontkit` instance with `PDFDocument.registerFontkit(...)` before embedding custom fonts.") || this, t;
	}
	return e;
})(Error), wu = (function(r) {
	le(e, r);
	function e() {
		var t = this;
		return t = r.call(this, "A `page` passed to `PDFDocument.addPage` or `PDFDocument.insertPage` was from a different (foreign) PDF document. If you want to copy pages from one PDFDocument to another, you must use `PDFDocument.copyPages(...)` to copy the pages before adding or inserting them.") || this, t;
	}
	return e;
})(Error), Su = (function(r) {
	le(e, r);
	function e() {
		var t = this;
		return t = r.call(this, "PDFDocument has no pages so `PDFDocument.removePage` cannot be called") || this, t;
	}
	return e;
})(Error), ku = (function(r) {
	le(e, r);
	function e(t) {
		var n = this, i = "PDFDocument has no form field with the name \"" + t + "\"";
		return n = r.call(this, i) || this, n;
	}
	return e;
})(Error), mr = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o, l, h = this, c = n?.name, u = (l = (o = i?.constructor) === null || o === void 0 ? void 0 : o.name) !== null && l !== void 0 ? l : i, v = "Expected field \"" + t + "\" to be of type " + c + ", " + ("but it is actually of type " + u);
		return h = r.call(this, v) || this, h;
	}
	return e;
})(Error);
(function(r) {
	le(e, r);
	function e(t) {
		var n = this, i = "Failed to select check box due to missing onValue: \"" + t + "\"";
		return n = r.call(this, i) || this, n;
	}
	return e;
})(Error);
var Ho = (function(r) {
	le(e, r);
	function e(t) {
		var n = this, i = "A field already exists with the specified name: \"" + t + "\"";
		return n = r.call(this, i) || this, n;
	}
	return e;
})(Error), Fu = (function(r) {
	le(e, r);
	function e(t) {
		var n = this, i = "Field name contains invalid component: \"" + t + "\"";
		return n = r.call(this, i) || this, n;
	}
	return e;
})(Error);
(function(r) {
	le(e, r);
	function e(t) {
		var n = this, i = "A non-terminal field already exists with the specified name: \"" + t + "\"";
		return n = r.call(this, i) || this, n;
	}
	return e;
})(Error);
var _u = (function(r) {
	le(e, r);
	function e(t) {
		var n = this, i = "Reading rich text fields is not supported: Attempted to read rich text field: " + t;
		return n = r.call(this, i) || this, n;
	}
	return e;
})(Error), xu = (function(r) {
	le(e, r);
	function e(t, n) {
		var i = this, o = "Failed to layout combed text as lineLength=" + t + " is greater than cellCount=" + n;
		return i = r.call(this, o) || this, i;
	}
	return e;
})(Error), Eu = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o = this, l = "Attempted to set text with length=" + t + " for TextField with maxLength=" + n + " and name=" + i;
		return o = r.call(this, l) || this, o;
	}
	return e;
})(Error), Cu = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o = this, l = "Attempted to set maxLength=" + n + ", which is less than " + t + ", the length of this field's current value (name=" + i + ")";
		return o = r.call(this, l) || this, o;
	}
	return e;
})(Error), wt;
(function(r) {
	r[r.Left = 0] = "Left", r[r.Center = 1] = "Center", r[r.Right = 2] = "Right";
})(wt || (wt = {}));
var Go = 4, Xo = 500, Yo = function(r, e, t, n) {
	n === void 0 && (n = !1);
	for (var i = Go; i < Xo;) {
		for (var o = 0, l = 0, h = r.length; l < h; l++) {
			o += 1;
			for (var c = r[l].split(" "), u = t.width, v = 0, g = c.length; v < g; v++) {
				var m = v === g - 1 ? c[v] : c[v] + " ", y = e.widthOfTextAtSize(m, i);
				u -= y, u <= 0 && (o += 1, u = t.width - y);
			}
		}
		if (!n && o > r.length) return i - 1;
		var k = e.heightAtSize(i);
		if ((k + k * .2) * o > Math.abs(t.height)) return i - 1;
		i += 1;
	}
	return i;
}, Tu = function(r, e, t, n) {
	for (var i = t.width / n, o = t.height, l = Go, h = ml(r); l < Xo;) {
		for (var c = 0, u = h.length; c < u; c++) {
			var v = h[c];
			if (e.widthOfTextAtSize(v, l) > i * .75) return l - 1;
		}
		if (e.heightAtSize(l, { descender: !1 }) > o) return l - 1;
		l += 1;
	}
	return l;
}, Au = function(r) {
	for (var e = r.length; e > 0; e--) if (/\s/.test(r[e])) return e;
}, Du = function(r, e, t, n) {
	for (var i, o = r.length; o > 0;) {
		var l = r.substring(0, o), h = t.encodeText(l), c = t.widthOfTextAtSize(l, n);
		if (c < e) return {
			line: l,
			encoded: h,
			width: c,
			remainder: r.substring(o) || void 0
		};
		o = (i = Au(l)) !== null && i !== void 0 ? i : 0;
	}
	return {
		line: r,
		encoded: t.encodeText(r),
		width: t.widthOfTextAtSize(r, n),
		remainder: void 0
	};
}, Jo = function(r, e) {
	var t = e.alignment, n = e.fontSize, i = e.font, o = e.bounds, l = Na(hn(r));
	(n === void 0 || n === 0) && (n = Yo(l, i, o, !0));
	for (var h = i.heightAtSize(n), c = h + h * .2, u = [], v = o.x, g = o.y, m = o.x + o.width, y = o.y + o.height, k = o.y + o.height, _ = 0, N = l.length; _ < N; _++) for (var T = l[_]; T !== void 0;) {
		var B = Du(T, o.width, i, n), C = B.line, R = B.encoded, U = B.width, q = B.remainder, j = t === wt.Left ? o.x : t === wt.Center ? o.x + o.width / 2 - U / 2 : t === wt.Right ? o.x + o.width - U : o.x;
		k -= c, j < v && (v = j), k < g && (g = k), j + U > m && (m = j + U), k + h > y && (y = k + h), u.push({
			text: C,
			encoded: R,
			width: U,
			height: h,
			x: j,
			y: k
		}), T = q?.trim();
	}
	return {
		fontSize: n,
		lineHeight: c,
		lines: u,
		bounds: {
			x: v,
			y: g,
			width: m - v,
			height: y - g
		}
	};
}, Ou = function(r, e) {
	var t = e.fontSize, n = e.font, i = e.bounds, o = e.cellCount, l = Ia(hn(r));
	if (l.length > o) throw new xu(l.length, o);
	(t === void 0 || t === 0) && (t = Tu(l, n, i, o));
	for (var h = i.width / o, c = n.heightAtSize(t, { descender: !1 }), u = i.y + (i.height / 2 - c / 2), v = [], g = i.x, m = i.y, y = i.x + i.width, k = i.y + i.height, _ = 0, N = 0; _ < o;) {
		var T = Ma(l, N), B = T[0], C = T[1], R = n.encodeText(B), U = n.widthOfTextAtSize(B, t), q = i.x + (h * _ + h / 2) - U / 2;
		q < g && (g = q), u < m && (m = u), q + U > y && (y = q + U), u + c > k && (k = u + c), v.push({
			text: l,
			encoded: R,
			width: U,
			height: c,
			x: q,
			y: u
		}), _ += 1, N += C;
	}
	return {
		fontSize: t,
		cells: v,
		bounds: {
			x: g,
			y: m,
			width: y - g,
			height: k - m
		}
	};
}, Kn = function(r, e) {
	var t = e.alignment, n = e.fontSize, i = e.font, o = e.bounds, l = Ia(hn(r));
	(n === void 0 || n === 0) && (n = Yo([l], i, o));
	var h = i.encodeText(l), c = i.widthOfTextAtSize(l, n), u = i.heightAtSize(n, { descender: !1 }), v = t === wt.Left ? o.x : t === wt.Center ? o.x + o.width / 2 - c / 2 : t === wt.Right ? o.x + o.width - c : o.x, g = o.y + (o.height / 2 - u / 2);
	return {
		fontSize: n,
		line: {
			text: l,
			encoded: h,
			width: c,
			height: u,
			x: v,
			y: g
		},
		bounds: {
			x: v,
			y: g,
			width: c,
			height: u
		}
	};
}, Nr = function(r) {
	return "normal" in r ? r : { normal: r };
}, Ru = /\/([^\0\t\n\f\r\ ]+)[\0\t\n\f\r\ ]+(\d*\.\d+|\d+)[\0\t\n\f\r\ ]+Tf/, dr = function(r) {
	var e, t, i = (t = Di((e = r.getDefaultAppearance()) !== null && e !== void 0 ? e : "", Ru).match) !== null && t !== void 0 ? t : [], o = Number(i[2]);
	return isFinite(o) ? o : void 0;
}, Pu = /(\d*\.\d+|\d+)[\0\t\n\f\r\ ]*(\d*\.\d+|\d+)?[\0\t\n\f\r\ ]*(\d*\.\d+|\d+)?[\0\t\n\f\r\ ]*(\d*\.\d+|\d+)?[\0\t\n\f\r\ ]+(g|rg|k)/, qt = function(r) {
	var e, i = Di((e = r.getDefaultAppearance()) !== null && e !== void 0 ? e : "", Pu).match ?? [], o = i[1], l = i[2], h = i[3], c = i[4], u = i[5];
	if (u === "g" && o) return Wo(Number(o));
	if (u === "rg" && o && l && h) return it(Number(o), Number(l), Number(h));
	if (u === "k" && o && l && h && c) return qo(Number(o), Number(l), Number(h), Number(c));
}, Kt = function(r, e, t, n) {
	var i;
	n === void 0 && (n = 0);
	var o = [Fr(e).toString(), Xi((i = t?.name) !== null && i !== void 0 ? i : "dummy__noop", n).toString()].join(`
`);
	r.setDefaultAppearance(o);
}, zu = function(r, e) {
	var t, n, i, o = qt(e), l = qt(r.acroField), h = e.getRectangle(), c = e.getAppearanceCharacteristics(), v = (t = e.getBorderStyle()?.getWidth()) !== null && t !== void 0 ? t : 0, g = ir(c?.getRotation()), m = Sr(h, g), y = m.width, k = m.height, _ = yr(ze(ze({}, h), { rotation: g })), N = it(0, 0, 0), T = (n = Ot(c?.getBorderColor())) !== null && n !== void 0 ? n : N, B = Ot(c?.getBackgroundColor()), C = Ot(c?.getBackgroundColor(), .8), R = (i = o ?? l) !== null && i !== void 0 ? i : N;
	Kt(o ? e : r.acroField, R);
	var U = {
		x: 0 + v / 2,
		y: 0 + v / 2,
		width: y - v,
		height: k - v,
		thickness: 1.5,
		borderWidth: v,
		borderColor: T,
		markColor: R
	};
	return {
		normal: {
			on: $e(_, En(ze(ze({}, U), {
				color: B,
				filled: !0
			}))),
			off: $e(_, En(ze(ze({}, U), {
				color: B,
				filled: !1
			})))
		},
		down: {
			on: $e(_, En(ze(ze({}, U), {
				color: C,
				filled: !0
			}))),
			off: $e(_, En(ze(ze({}, U), {
				color: C,
				filled: !1
			})))
		}
	};
}, Bu = function(r, e) {
	var t, n, i, o = qt(e), l = qt(r.acroField), h = e.getRectangle(), c = e.getAppearanceCharacteristics(), v = (t = e.getBorderStyle()?.getWidth()) !== null && t !== void 0 ? t : 0, g = ir(c?.getRotation()), m = Sr(h, g), y = m.width, k = m.height, _ = yr(ze(ze({}, h), { rotation: g })), N = it(0, 0, 0), T = (n = Ot(c?.getBorderColor())) !== null && n !== void 0 ? n : N, B = Ot(c?.getBackgroundColor()), C = Ot(c?.getBackgroundColor(), .8), R = (i = o ?? l) !== null && i !== void 0 ? i : N;
	Kt(o ? e : r.acroField, R);
	var U = {
		x: y / 2,
		y: k / 2,
		width: y - v,
		height: k - v,
		borderWidth: v,
		borderColor: T,
		dotColor: R
	};
	return {
		normal: {
			on: $e(_, Cn(ze(ze({}, U), {
				color: B,
				filled: !0
			}))),
			off: $e(_, Cn(ze(ze({}, U), {
				color: B,
				filled: !1
			})))
		},
		down: {
			on: $e(_, Cn(ze(ze({}, U), {
				color: C,
				filled: !0
			}))),
			off: $e(_, Cn(ze(ze({}, U), {
				color: C,
				filled: !1
			})))
		}
	};
}, Nu = function(r, e, t) {
	var n, i, o, l, h, c = qt(e), u = qt(r.acroField), v = dr(e), g = dr(r.acroField), m = e.getRectangle(), y = e.getAppearanceCharacteristics(), k = e.getBorderStyle(), _ = y?.getCaptions(), N = (n = _?.normal) !== null && n !== void 0 ? n : "", T = (o = (i = _?.down) !== null && i !== void 0 ? i : N) !== null && o !== void 0 ? o : "", B = (l = k?.getWidth()) !== null && l !== void 0 ? l : 0, C = ir(y?.getRotation()), R = Sr(m, C), U = R.width, q = R.height, j = yr(ze(ze({}, m), { rotation: C })), V = it(0, 0, 0), P = Ot(y?.getBorderColor()), W = Ot(y?.getBackgroundColor()), Y = Ot(y?.getBackgroundColor(), .8), Z = {
		x: B,
		y: B,
		width: U - B * 2,
		height: q - B * 2
	}, X = Kn(N, {
		alignment: wt.Center,
		fontSize: v ?? g,
		font: t,
		bounds: Z
	}), J = Kn(T, {
		alignment: wt.Center,
		fontSize: v ?? g,
		font: t,
		bounds: Z
	}), K = Math.min(X.fontSize, J.fontSize), L = (h = c ?? u) !== null && h !== void 0 ? h : V;
	Kt(c || v !== void 0 ? e : r.acroField, L, t, K);
	var te = {
		x: 0 + B / 2,
		y: 0 + B / 2,
		width: U - B,
		height: q - B,
		borderWidth: B,
		borderColor: P,
		textColor: L,
		font: t.name,
		fontSize: K
	};
	return {
		normal: $e(j, Oa(ze(ze({}, te), {
			color: W,
			textLines: [X.line]
		}))),
		down: $e(j, Oa(ze(ze({}, te), {
			color: Y,
			textLines: [J.line]
		})))
	};
}, Iu = function(r, e, t) {
	var n, i, o, l, h = qt(e), c = qt(r.acroField), u = dr(e), v = dr(r.acroField), g = e.getRectangle(), m = e.getAppearanceCharacteristics(), y = e.getBorderStyle(), k = (n = r.getText()) !== null && n !== void 0 ? n : "", _ = (i = y?.getWidth()) !== null && i !== void 0 ? i : 0, N = ir(m?.getRotation()), T = Sr(g, N), B = T.width, C = T.height, R = yr(ze(ze({}, g), { rotation: N })), U = it(0, 0, 0), q = Ot(m?.getBorderColor()), j = Ot(m?.getBackgroundColor()), V, P, W = r.isCombed() ? 0 : 1, Y = {
		x: _ + W,
		y: _ + W,
		width: B - (_ + W) * 2,
		height: C - (_ + W) * 2
	};
	if (r.isMultiline()) {
		var Z = Jo(k, {
			alignment: r.getAlignment(),
			fontSize: u ?? v,
			font: t,
			bounds: Y
		});
		V = Z.lines, P = Z.fontSize;
	} else if (r.isCombed()) {
		var Z = Ou(k, {
			fontSize: u ?? v,
			font: t,
			bounds: Y,
			cellCount: (o = r.getMaxLength()) !== null && o !== void 0 ? o : 0
		});
		V = Z.cells, P = Z.fontSize;
	} else {
		var Z = Kn(k, {
			alignment: r.getAlignment(),
			fontSize: u ?? v,
			font: t,
			bounds: Y
		});
		V = [Z.line], P = Z.fontSize;
	}
	var X = (l = h ?? c) !== null && l !== void 0 ? l : U;
	Kt(h || u !== void 0 ? e : r.acroField, X, t, P);
	return $e(R, Zo({
		x: 0 + _ / 2,
		y: 0 + _ / 2,
		width: B - _,
		height: C - _,
		borderWidth: _ ?? 0,
		borderColor: q,
		textColor: X,
		font: t.name,
		fontSize: P,
		color: j,
		textLines: V,
		padding: W
	}));
}, Mu = function(r, e, t) {
	var n, i, o, l = qt(e), h = qt(r.acroField), c = dr(e), u = dr(r.acroField), v = e.getRectangle(), g = e.getAppearanceCharacteristics(), m = e.getBorderStyle(), y = (n = r.getSelected()[0]) !== null && n !== void 0 ? n : "", k = (i = m?.getWidth()) !== null && i !== void 0 ? i : 0, _ = ir(g?.getRotation()), N = Sr(v, _), T = N.width, B = N.height, C = yr(ze(ze({}, v), { rotation: _ })), R = it(0, 0, 0), U = Ot(g?.getBorderColor()), q = Ot(g?.getBackgroundColor()), j = 1, V = {
		x: k + j,
		y: k + j,
		width: T - (k + j) * 2,
		height: B - (k + j) * 2
	}, P = Kn(y, {
		alignment: wt.Left,
		fontSize: c ?? u,
		font: t,
		bounds: V
	}), W = P.line, Y = P.fontSize, Z = (o = l ?? h) !== null && o !== void 0 ? o : R;
	Kt(l || c !== void 0 ? e : r.acroField, Z, t, Y);
	return $e(C, Zo({
		x: 0 + k / 2,
		y: 0 + k / 2,
		width: T - k,
		height: B - k,
		borderWidth: k ?? 0,
		borderColor: U,
		textColor: Z,
		font: t.name,
		fontSize: Y,
		color: q,
		textLines: [W],
		padding: j
	}));
}, Uu = function(r, e, t) {
	var n, i, o = qt(e), l = qt(r.acroField), h = dr(e), c = dr(r.acroField), u = e.getRectangle(), v = e.getAppearanceCharacteristics(), m = (n = e.getBorderStyle()?.getWidth()) !== null && n !== void 0 ? n : 0, y = ir(v?.getRotation()), k = Sr(u, y), _ = k.width, N = k.height, T = yr(ze(ze({}, u), { rotation: y })), B = it(0, 0, 0), C = Ot(v?.getBorderColor()), R = Ot(v?.getBackgroundColor()), U = r.getOptions(), q = r.getSelected();
	r.isSorted() && U.sort();
	for (var j = "", V = 0, P = U.length; V < P; V++) j += U[V], V < P - 1 && (j += `
`);
	for (var W = 1, Y = {
		x: m + W,
		y: m + W,
		width: _ - (m + W) * 2,
		height: N - (m + W) * 2
	}, Z = Jo(j, {
		alignment: wt.Left,
		fontSize: h ?? c,
		font: t,
		bounds: Y
	}), X = Z.lines, J = Z.fontSize, K = Z.lineHeight, L = [], V = 0, P = X.length; V < P; V++) {
		var te = X[V];
		q.includes(te.text) && L.push(V);
	}
	var oe = it(.6, 193 / 255, 218 / 255), be = (i = o ?? l) !== null && i !== void 0 ? i : B;
	return Kt(o || h !== void 0 ? e : r.acroField, be, t, J), $e(T, bu({
		x: 0 + m / 2,
		y: 0 + m / 2,
		width: _ - m,
		height: N - m,
		borderWidth: m ?? 0,
		borderColor: C,
		textColor: be,
		font: t.name,
		fontSize: J,
		color: R,
		textLines: X,
		lineHeight: K,
		selectedColor: oe,
		selectedLines: L,
		padding: W
	}));
}, Qo = (function() {
	function r(e, t, n) {
		this.alreadyEmbedded = !1, G(e, "ref", [[lt, "PDFRef"]]), G(t, "doc", [[Zt, "PDFDocument"]]), G(n, "embedder", [[Fo, "PDFPageEmbedder"]]), this.ref = e, this.doc = t, this.width = n.width, this.height = n.height, this.embedder = n;
	}
	return r.prototype.scale = function(e) {
		return G(e, "factor", ["number"]), {
			width: this.width * e,
			height: this.height * e
		};
	}, r.prototype.size = function() {
		return this.scale(1);
	}, r.prototype.embed = function() {
		return Ue(this, void 0, void 0, function() {
			return je(this, function(e) {
				switch (e.label) {
					case 0: return this.alreadyEmbedded ? [3, 2] : [4, this.embedder.embedIntoContext(this.doc.context, this.ref)];
					case 1: e.sent(), this.alreadyEmbedded = !0, e.label = 2;
					case 2: return [2];
				}
			});
		});
	}, r.of = function(e, t, n) {
		return new r(e, t, n);
	}, r;
})(), Mt = (function() {
	function r(e, t, n) {
		this.modified = !0, G(e, "ref", [[lt, "PDFRef"]]), G(t, "doc", [[Zt, "PDFDocument"]]), G(n, "embedder", [[Ui, "CustomFontEmbedder"], [In, "StandardFontEmbedder"]]), this.ref = e, this.doc = t, this.name = n.fontName, this.embedder = n;
	}
	return r.prototype.encodeText = function(e) {
		return G(e, "text", ["string"]), this.modified = !0, this.embedder.encodeText(e);
	}, r.prototype.widthOfTextAtSize = function(e, t) {
		return G(e, "text", ["string"]), G(t, "size", ["number"]), this.embedder.widthOfTextAtSize(e, t);
	}, r.prototype.heightAtSize = function(e, t) {
		var n;
		return G(e, "size", ["number"]), ae(t?.descender, "options.descender", ["boolean"]), this.embedder.heightOfFontAtSize(e, { descender: (n = t?.descender) !== null && n !== void 0 ? n : !0 });
	}, r.prototype.sizeAtHeight = function(e) {
		return G(e, "height", ["number"]), this.embedder.sizeOfFontAtHeight(e);
	}, r.prototype.getCharacterSet = function() {
		return this.embedder instanceof In ? this.embedder.encoding.supportedCodePoints : this.embedder.font.characterSet;
	}, r.prototype.embed = function() {
		return Ue(this, void 0, void 0, function() {
			return je(this, function(e) {
				switch (e.label) {
					case 0: return this.modified ? [4, this.embedder.embedIntoContext(this.doc.context, this.ref)] : [3, 2];
					case 1: e.sent(), this.modified = !1, e.label = 2;
					case 2: return [2];
				}
			});
		});
	}, r.of = function(e, t, n) {
		return new r(e, t, n);
	}, r;
})(), _i = (function() {
	function r(e, t, n) {
		G(e, "ref", [[lt, "PDFRef"]]), G(t, "doc", [[Zt, "PDFDocument"]]), G(n, "embedder", [[vo, "JpegEmbedder"], [wo, "PngEmbedder"]]), this.ref = e, this.doc = t, this.width = n.width, this.height = n.height, this.embedder = n;
	}
	return r.prototype.scale = function(e) {
		return G(e, "factor", ["number"]), {
			width: this.width * e,
			height: this.height * e
		};
	}, r.prototype.scaleToFit = function(e, t) {
		G(e, "width", ["number"]), G(t, "height", ["number"]);
		var n = e / this.width, i = t / this.height, o = Math.min(n, i);
		return this.scale(o);
	}, r.prototype.size = function() {
		return this.scale(1);
	}, r.prototype.embed = function() {
		return Ue(this, void 0, void 0, function() {
			var e, t, n;
			return je(this, function(i) {
				switch (i.label) {
					case 0: return this.embedder ? (this.embedTask || (e = this, t = e.doc, n = e.ref, this.embedTask = this.embedder.embedIntoContext(t.context, n)), [4, this.embedTask]) : [2];
					case 1: return i.sent(), this.embedder = void 0, [2];
				}
			});
		});
	}, r.of = function(e, t, n) {
		return new r(e, t, n);
	}, r;
})(), ur;
(function(r) {
	r[r.Left = 0] = "Left", r[r.Center = 1] = "Center", r[r.Right = 2] = "Right";
})(ur || (ur = {}));
var Ir = function(r) {
	ae(r?.x, "options.x", ["number"]), ae(r?.y, "options.y", ["number"]), ae(r?.width, "options.width", ["number"]), ae(r?.height, "options.height", ["number"]), ae(r?.textColor, "options.textColor", [[Object, "Color"]]), ae(r?.backgroundColor, "options.backgroundColor", [[Object, "Color"]]), ae(r?.borderColor, "options.borderColor", [[Object, "Color"]]), ae(r?.borderWidth, "options.borderWidth", ["number"]), ae(r?.rotate, "options.rotate", [[Object, "Rotation"]]);
}, _r = (function() {
	function r(e, t, n) {
		G(e, "acroField", [[zr, "PDFAcroTerminal"]]), G(t, "ref", [[lt, "PDFRef"]]), G(n, "doc", [[Zt, "PDFDocument"]]), this.acroField = e, this.ref = t, this.doc = n;
	}
	return r.prototype.getName = function() {
		var e;
		return (e = this.acroField.getFullyQualifiedName()) !== null && e !== void 0 ? e : "";
	}, r.prototype.isReadOnly = function() {
		return this.acroField.hasFlag(Xt.ReadOnly);
	}, r.prototype.enableReadOnly = function() {
		this.acroField.setFlagTo(Xt.ReadOnly, !0);
	}, r.prototype.disableReadOnly = function() {
		this.acroField.setFlagTo(Xt.ReadOnly, !1);
	}, r.prototype.isRequired = function() {
		return this.acroField.hasFlag(Xt.Required);
	}, r.prototype.enableRequired = function() {
		this.acroField.setFlagTo(Xt.Required, !0);
	}, r.prototype.disableRequired = function() {
		this.acroField.setFlagTo(Xt.Required, !1);
	}, r.prototype.isExported = function() {
		return !this.acroField.hasFlag(Xt.NoExport);
	}, r.prototype.enableExporting = function() {
		this.acroField.setFlagTo(Xt.NoExport, !1);
	}, r.prototype.disableExporting = function() {
		this.acroField.setFlagTo(Xt.NoExport, !0);
	}, r.prototype.needsAppearancesUpdate = function() {
		throw new Vt(this.constructor.name, "needsAppearancesUpdate");
	}, r.prototype.defaultUpdateAppearances = function(e) {
		throw new Vt(this.constructor.name, "defaultUpdateAppearances");
	}, r.prototype.markAsDirty = function() {
		this.doc.getForm().markFieldAsDirty(this.ref);
	}, r.prototype.markAsClean = function() {
		this.doc.getForm().markFieldAsClean(this.ref);
	}, r.prototype.isDirty = function() {
		return this.doc.getForm().fieldIsDirty(this.ref);
	}, r.prototype.createWidget = function(e) {
		var t, n = e.textColor, i = e.backgroundColor, o = e.borderColor, l = e.borderWidth, h = zo(e.rotate), c = e.caption, u = e.x, v = e.y, g = e.width + l, m = e.height + l, y = !!e.hidden, k = e.page;
		eo(h, "degreesAngle", 90);
		var _ = Si.create(this.doc.context, this.ref), N = Xs({
			x: u,
			y: v,
			width: g,
			height: m
		}, l, h);
		_.setRectangle(N), k && _.setP(k);
		var T = _.getOrCreateAppearanceCharacteristics();
		i && T.setBackgroundColor(Ca(i)), T.setRotation(h), c && T.setCaptions({ normal: c }), o && T.setBorderColor(Ca(o));
		var B = _.getOrCreateBorderStyle();
		if (l !== void 0 && B.setWidth(l), _.setFlagTo(tn.Print, !0), _.setFlagTo(tn.Hidden, y), _.setFlagTo(tn.Invisible, !1), n) {
			var C = ((t = this.acroField.getDefaultAppearance()) !== null && t !== void 0 ? t : "") + `
` + Fr(n).toString();
			this.acroField.setDefaultAppearance(C);
		}
		return _;
	}, r.prototype.updateWidgetAppearanceWithFont = function(e, t, n) {
		var i = n.normal, o = n.rollover, l = n.down;
		this.updateWidgetAppearances(e, {
			normal: this.createAppearanceStream(e, i, t),
			rollover: o && this.createAppearanceStream(e, o, t),
			down: l && this.createAppearanceStream(e, l, t)
		});
	}, r.prototype.updateOnOffWidgetAppearance = function(e, t, n) {
		var i = n.normal, o = n.rollover, l = n.down;
		this.updateWidgetAppearances(e, {
			normal: this.createAppearanceDict(e, i, t),
			rollover: o && this.createAppearanceDict(e, o, t),
			down: l && this.createAppearanceDict(e, l, t)
		});
	}, r.prototype.updateWidgetAppearances = function(e, t) {
		var n = t.normal, i = t.rollover, o = t.down;
		e.setNormalAppearance(n), i ? e.setRolloverAppearance(i) : e.removeRolloverAppearance(), o ? e.setDownAppearance(o) : e.removeDownAppearance();
	}, r.prototype.createAppearanceStream = function(e, t, n) {
		var i, o = this.acroField.dict.context, l = e.getRectangle(), h = l.width, c = l.height, u = n && { Font: (i = {}, i[n.name] = n.ref, i) }, v = o.formXObject(t, {
			Resources: u,
			BBox: o.obj([
				0,
				0,
				h,
				c
			]),
			Matrix: o.obj([
				1,
				0,
				0,
				1,
				0,
				0
			])
		});
		return o.register(v);
	}, r.prototype.createImageAppearanceStream = function(e, t, n) {
		var i, o, l = this.acroField.dict.context, h = e.getRectangle(), c = e.getAppearanceCharacteristics(), v = (o = e.getBorderStyle()?.getWidth()) !== null && o !== void 0 ? o : 0, g = ir(c?.getRotation()), m = yr(ze(ze({}, h), { rotation: g })), y = Sr(h, g), k = t.scaleToFit(y.width - v * 2, y.height - v * 2), _ = {
			x: v,
			y: v,
			width: k.width,
			height: k.height,
			rotate: Ce(0),
			xSkew: Ce(0),
			ySkew: Ce(0)
		};
		n === ur.Center ? (_.x += (y.width - v * 2) / 2 - k.width / 2, _.y += (y.height - v * 2) / 2 - k.height / 2) : n === ur.Right && (_.x = y.width - v - k.width, _.y = y.height - v - k.height);
		var N = this.doc.context.addRandomSuffix("Image", 10), T = $e(m, Ko(N, _)), B = { XObject: (i = {}, i[N] = t.ref, i) }, C = l.formXObject(T, {
			Resources: B,
			BBox: l.obj([
				0,
				0,
				h.width,
				h.height
			]),
			Matrix: l.obj([
				1,
				0,
				0,
				1,
				0,
				0
			])
		});
		return l.register(C);
	}, r.prototype.createAppearanceDict = function(e, t, n) {
		var i = this.acroField.dict.context, o = this.createAppearanceStream(e, t.on), l = this.createAppearanceStream(e, t.off), h = i.obj({});
		return h.set(n, o), h.set(O.of("Off"), l), h;
	}, r;
})(), Xr = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o = r.call(this, t, n, i) || this;
		return G(t, "acroCheckBox", [[Jn, "PDFAcroCheckBox"]]), o.acroField = t, o;
	}
	return e.prototype.check = function() {
		var t, n = (t = this.acroField.getOnValue()) !== null && t !== void 0 ? t : O.of("Yes");
		this.markAsDirty(), this.acroField.setValue(n);
	}, e.prototype.uncheck = function() {
		this.markAsDirty(), this.acroField.setValue(O.of("Off"));
	}, e.prototype.isChecked = function() {
		var t = this.acroField.getOnValue();
		return !!t && t === this.acroField.getValue();
	}, e.prototype.addToPage = function(t, n) {
		var i, o, l, h, c, u;
		G(t, "page", [[Lt, "PDFPage"]]), Ir(n), n || (n = {}), "textColor" in n || (n.textColor = it(0, 0, 0)), "backgroundColor" in n || (n.backgroundColor = it(1, 1, 1)), "borderColor" in n || (n.borderColor = it(0, 0, 0)), "borderWidth" in n || (n.borderWidth = 1);
		var v = this.createWidget({
			x: (i = n.x) !== null && i !== void 0 ? i : 0,
			y: (o = n.y) !== null && o !== void 0 ? o : 0,
			width: (l = n.width) !== null && l !== void 0 ? l : 50,
			height: (h = n.height) !== null && h !== void 0 ? h : 50,
			textColor: n.textColor,
			backgroundColor: n.backgroundColor,
			borderColor: n.borderColor,
			borderWidth: (c = n.borderWidth) !== null && c !== void 0 ? c : 0,
			rotate: (u = n.rotate) !== null && u !== void 0 ? u : Ce(0),
			hidden: n.hidden,
			page: t.ref
		}), g = this.doc.context.register(v.dict);
		this.acroField.addWidget(g), v.setAppearanceState(O.of("Off")), this.updateWidgetAppearance(v, O.of("Yes")), t.node.addAnnot(g);
	}, e.prototype.needsAppearancesUpdate = function() {
		for (var t, n = this.acroField.getWidgets(), i = 0, o = n.length; i < o; i++) {
			var l = n[i], h = l.getAppearanceState(), c = (t = l.getAppearances()) === null || t === void 0 ? void 0 : t.normal;
			if (!(c instanceof Me) || h && !c.has(h)) return !0;
		}
		return !1;
	}, e.prototype.defaultUpdateAppearances = function() {
		this.updateAppearances();
	}, e.prototype.updateAppearances = function(t) {
		var n;
		ae(t, "provider", [Function]);
		for (var i = this.acroField.getWidgets(), o = 0, l = i.length; o < l; o++) {
			var h = i[o], c = (n = h.getOnValue()) !== null && n !== void 0 ? n : O.of("Yes");
			c && this.updateWidgetAppearance(h, c, t);
		}
		this.markAsClean();
	}, e.prototype.updateWidgetAppearance = function(t, n, i) {
		var o = Nr((i ?? zu)(this, t));
		this.updateOnOffWidgetAppearance(t, n, o);
	}, e.of = function(t, n, i) {
		return new e(t, n, i);
	}, e;
})(_r), Dn = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o = r.call(this, t, n, i) || this;
		return G(t, "acroComboBox", [[Qn, "PDFAcroComboBox"]]), o.acroField = t, o;
	}
	return e.prototype.getOptions = function() {
		for (var t = this.acroField.getOptions(), n = new Array(t.length), i = 0, o = n.length; i < o; i++) {
			var l = t[i], h = l.display, c = l.value;
			n[i] = (h ?? c).decodeText();
		}
		return n;
	}, e.prototype.getSelected = function() {
		for (var t = this.acroField.getValues(), n = new Array(t.length), i = 0, o = t.length; i < o; i++) n[i] = t[i].decodeText();
		return n;
	}, e.prototype.setOptions = function(t) {
		G(t, "options", [Array]);
		for (var n = new Array(t.length), i = 0, o = t.length; i < o; i++) n[i] = { value: Te.fromText(t[i]) };
		this.acroField.setOptions(n);
	}, e.prototype.addOptions = function(t) {
		G(t, "options", ["string", Array]);
		for (var n = Array.isArray(t) ? t : [t], i = this.acroField.getOptions(), o = new Array(n.length), l = 0, h = n.length; l < h; l++) o[l] = { value: Te.fromText(n[l]) };
		this.acroField.setOptions(i.concat(o));
	}, e.prototype.select = function(t, n) {
		n === void 0 && (n = !1), G(t, "options", ["string", Array]), G(n, "merge", ["boolean"]);
		var i = Array.isArray(t) ? t : [t], o = this.getOptions();
		i.find(function(v) {
			return !o.includes(v);
		}) && this.enableEditing(), this.markAsDirty(), (i.length > 1 || i.length === 1 && n) && this.enableMultiselect();
		for (var l = new Array(i.length), h = 0, c = i.length; h < c; h++) l[h] = Te.fromText(i[h]);
		if (n) {
			var u = this.acroField.getValues();
			this.acroField.setValues(u.concat(l));
		} else this.acroField.setValues(l);
	}, e.prototype.clear = function() {
		this.markAsDirty(), this.acroField.setValues([]);
	}, e.prototype.setFontSize = function(t) {
		Xn(t, "fontSize"), this.acroField.setFontSize(t), this.markAsDirty();
	}, e.prototype.isEditable = function() {
		return this.acroField.hasFlag(at.Edit);
	}, e.prototype.enableEditing = function() {
		this.acroField.setFlagTo(at.Edit, !0);
	}, e.prototype.disableEditing = function() {
		this.acroField.setFlagTo(at.Edit, !1);
	}, e.prototype.isSorted = function() {
		return this.acroField.hasFlag(at.Sort);
	}, e.prototype.enableSorting = function() {
		this.acroField.setFlagTo(at.Sort, !0);
	}, e.prototype.disableSorting = function() {
		this.acroField.setFlagTo(at.Sort, !1);
	}, e.prototype.isMultiselect = function() {
		return this.acroField.hasFlag(at.MultiSelect);
	}, e.prototype.enableMultiselect = function() {
		this.acroField.setFlagTo(at.MultiSelect, !0);
	}, e.prototype.disableMultiselect = function() {
		this.acroField.setFlagTo(at.MultiSelect, !1);
	}, e.prototype.isSpellChecked = function() {
		return !this.acroField.hasFlag(at.DoNotSpellCheck);
	}, e.prototype.enableSpellChecking = function() {
		this.acroField.setFlagTo(at.DoNotSpellCheck, !1);
	}, e.prototype.disableSpellChecking = function() {
		this.acroField.setFlagTo(at.DoNotSpellCheck, !0);
	}, e.prototype.isSelectOnClick = function() {
		return this.acroField.hasFlag(at.CommitOnSelChange);
	}, e.prototype.enableSelectOnClick = function() {
		this.acroField.setFlagTo(at.CommitOnSelChange, !0);
	}, e.prototype.disableSelectOnClick = function() {
		this.acroField.setFlagTo(at.CommitOnSelChange, !1);
	}, e.prototype.addToPage = function(t, n) {
		var i, o, l, h, c, u, v;
		G(t, "page", [[Lt, "PDFPage"]]), Ir(n), n || (n = {}), "textColor" in n || (n.textColor = it(0, 0, 0)), "backgroundColor" in n || (n.backgroundColor = it(1, 1, 1)), "borderColor" in n || (n.borderColor = it(0, 0, 0)), "borderWidth" in n || (n.borderWidth = 1);
		var g = this.createWidget({
			x: (i = n.x) !== null && i !== void 0 ? i : 0,
			y: (o = n.y) !== null && o !== void 0 ? o : 0,
			width: (l = n.width) !== null && l !== void 0 ? l : 200,
			height: (h = n.height) !== null && h !== void 0 ? h : 50,
			textColor: n.textColor,
			backgroundColor: n.backgroundColor,
			borderColor: n.borderColor,
			borderWidth: (c = n.borderWidth) !== null && c !== void 0 ? c : 0,
			rotate: (u = n.rotate) !== null && u !== void 0 ? u : Ce(0),
			hidden: n.hidden,
			page: t.ref
		}), m = this.doc.context.register(g.dict);
		this.acroField.addWidget(m);
		var y = (v = n.font) !== null && v !== void 0 ? v : this.doc.getForm().getDefaultFont();
		this.updateWidgetAppearance(g, y), t.node.addAnnot(m);
	}, e.prototype.needsAppearancesUpdate = function() {
		var t;
		if (this.isDirty()) return !0;
		for (var n = this.acroField.getWidgets(), i = 0, o = n.length; i < o; i++) if (!(((t = n[i].getAppearances()) === null || t === void 0 ? void 0 : t.normal) instanceof It)) return !0;
		return !1;
	}, e.prototype.defaultUpdateAppearances = function(t) {
		G(t, "font", [[Mt, "PDFFont"]]), this.updateAppearances(t);
	}, e.prototype.updateAppearances = function(t, n) {
		G(t, "font", [[Mt, "PDFFont"]]), ae(n, "provider", [Function]);
		for (var i = this.acroField.getWidgets(), o = 0, l = i.length; o < l; o++) {
			var h = i[o];
			this.updateWidgetAppearance(h, t, n);
		}
		this.markAsClean();
	}, e.prototype.updateWidgetAppearance = function(t, n, i) {
		var o = Nr((i ?? Mu)(this, t, n));
		this.updateWidgetAppearanceWithFont(t, n, o);
	}, e.of = function(t, n, i) {
		return new e(t, n, i);
	}, e;
})(_r), On = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o = r.call(this, t, n, i) || this;
		return G(t, "acroListBox", [[ri, "PDFAcroListBox"]]), o.acroField = t, o;
	}
	return e.prototype.getOptions = function() {
		for (var t = this.acroField.getOptions(), n = new Array(t.length), i = 0, o = n.length; i < o; i++) {
			var l = t[i], h = l.display, c = l.value;
			n[i] = (h ?? c).decodeText();
		}
		return n;
	}, e.prototype.getSelected = function() {
		for (var t = this.acroField.getValues(), n = new Array(t.length), i = 0, o = t.length; i < o; i++) n[i] = t[i].decodeText();
		return n;
	}, e.prototype.setOptions = function(t) {
		G(t, "options", [Array]), this.markAsDirty();
		for (var n = new Array(t.length), i = 0, o = t.length; i < o; i++) n[i] = { value: Te.fromText(t[i]) };
		this.acroField.setOptions(n);
	}, e.prototype.addOptions = function(t) {
		G(t, "options", ["string", Array]), this.markAsDirty();
		for (var n = Array.isArray(t) ? t : [t], i = this.acroField.getOptions(), o = new Array(n.length), l = 0, h = n.length; l < h; l++) o[l] = { value: Te.fromText(n[l]) };
		this.acroField.setOptions(i.concat(o));
	}, e.prototype.select = function(t, n) {
		n === void 0 && (n = !1), G(t, "options", ["string", Array]), G(n, "merge", ["boolean"]);
		var i = Array.isArray(t) ? t : [t];
		yf(i, "option", this.getOptions()), this.markAsDirty(), (i.length > 1 || i.length === 1 && n) && this.enableMultiselect();
		for (var l = new Array(i.length), h = 0, c = i.length; h < c; h++) l[h] = Te.fromText(i[h]);
		if (n) {
			var u = this.acroField.getValues();
			this.acroField.setValues(u.concat(l));
		} else this.acroField.setValues(l);
	}, e.prototype.clear = function() {
		this.markAsDirty(), this.acroField.setValues([]);
	}, e.prototype.setFontSize = function(t) {
		Xn(t, "fontSize"), this.acroField.setFontSize(t), this.markAsDirty();
	}, e.prototype.isSorted = function() {
		return this.acroField.hasFlag(at.Sort);
	}, e.prototype.enableSorting = function() {
		this.acroField.setFlagTo(at.Sort, !0);
	}, e.prototype.disableSorting = function() {
		this.acroField.setFlagTo(at.Sort, !1);
	}, e.prototype.isMultiselect = function() {
		return this.acroField.hasFlag(at.MultiSelect);
	}, e.prototype.enableMultiselect = function() {
		this.acroField.setFlagTo(at.MultiSelect, !0);
	}, e.prototype.disableMultiselect = function() {
		this.acroField.setFlagTo(at.MultiSelect, !1);
	}, e.prototype.isSelectOnClick = function() {
		return this.acroField.hasFlag(at.CommitOnSelChange);
	}, e.prototype.enableSelectOnClick = function() {
		this.acroField.setFlagTo(at.CommitOnSelChange, !0);
	}, e.prototype.disableSelectOnClick = function() {
		this.acroField.setFlagTo(at.CommitOnSelChange, !1);
	}, e.prototype.addToPage = function(t, n) {
		var i, o, l, h, c, u, v;
		G(t, "page", [[Lt, "PDFPage"]]), Ir(n), n || (n = {}), "textColor" in n || (n.textColor = it(0, 0, 0)), "backgroundColor" in n || (n.backgroundColor = it(1, 1, 1)), "borderColor" in n || (n.borderColor = it(0, 0, 0)), "borderWidth" in n || (n.borderWidth = 1);
		var g = this.createWidget({
			x: (i = n.x) !== null && i !== void 0 ? i : 0,
			y: (o = n.y) !== null && o !== void 0 ? o : 0,
			width: (l = n.width) !== null && l !== void 0 ? l : 200,
			height: (h = n.height) !== null && h !== void 0 ? h : 100,
			textColor: n.textColor,
			backgroundColor: n.backgroundColor,
			borderColor: n.borderColor,
			borderWidth: (c = n.borderWidth) !== null && c !== void 0 ? c : 0,
			rotate: (u = n.rotate) !== null && u !== void 0 ? u : Ce(0),
			hidden: n.hidden,
			page: t.ref
		}), m = this.doc.context.register(g.dict);
		this.acroField.addWidget(m);
		var y = (v = n.font) !== null && v !== void 0 ? v : this.doc.getForm().getDefaultFont();
		this.updateWidgetAppearance(g, y), t.node.addAnnot(m);
	}, e.prototype.needsAppearancesUpdate = function() {
		var t;
		if (this.isDirty()) return !0;
		for (var n = this.acroField.getWidgets(), i = 0, o = n.length; i < o; i++) if (!(((t = n[i].getAppearances()) === null || t === void 0 ? void 0 : t.normal) instanceof It)) return !0;
		return !1;
	}, e.prototype.defaultUpdateAppearances = function(t) {
		G(t, "font", [[Mt, "PDFFont"]]), this.updateAppearances(t);
	}, e.prototype.updateAppearances = function(t, n) {
		G(t, "font", [[Mt, "PDFFont"]]), ae(n, "provider", [Function]);
		for (var i = this.acroField.getWidgets(), o = 0, l = i.length; o < l; o++) {
			var h = i[o];
			this.updateWidgetAppearance(h, t, n);
		}
		this.markAsClean();
	}, e.prototype.updateWidgetAppearance = function(t, n, i) {
		var o = Nr((i ?? Uu)(this, t, n));
		this.updateWidgetAppearanceWithFont(t, n, o);
	}, e.of = function(t, n, i) {
		return new e(t, n, i);
	}, e;
})(_r), Yr = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o = r.call(this, t, n, i) || this;
		return G(t, "acroRadioButton", [[ti, "PDFAcroRadioButton"]]), o.acroField = t, o;
	}
	return e.prototype.getOptions = function() {
		var t = this.acroField.getExportValues();
		if (t) {
			for (var n = new Array(t.length), i = 0, o = t.length; i < o; i++) n[i] = t[i].decodeText();
			return n;
		}
		for (var l = this.acroField.getOnValues(), h = new Array(l.length), i = 0, o = h.length; i < o; i++) h[i] = l[i].decodeText();
		return h;
	}, e.prototype.getSelected = function() {
		var t = this.acroField.getValue();
		if (t !== O.of("Off")) {
			var n = this.acroField.getExportValues();
			if (n) {
				for (var i = this.acroField.getOnValues(), o = 0, l = i.length; o < l; o++) if (i[o] === t) return n[o].decodeText();
			}
			return t.decodeText();
		}
	}, e.prototype.select = function(t) {
		G(t, "option", ["string"]);
		fr(t, "option", this.getOptions()), this.markAsDirty();
		var i = this.acroField.getOnValues(), o = this.acroField.getExportValues();
		if (o) for (var l = 0, h = o.length; l < h; l++) o[l].decodeText() === t && this.acroField.setValue(i[l]);
		else for (var l = 0, h = i.length; l < h; l++) {
			var c = i[l];
			c.decodeText() === t && this.acroField.setValue(c);
		}
	}, e.prototype.clear = function() {
		this.markAsDirty(), this.acroField.setValue(O.of("Off"));
	}, e.prototype.isOffToggleable = function() {
		return !this.acroField.hasFlag(jt.NoToggleToOff);
	}, e.prototype.enableOffToggling = function() {
		this.acroField.setFlagTo(jt.NoToggleToOff, !1);
	}, e.prototype.disableOffToggling = function() {
		this.acroField.setFlagTo(jt.NoToggleToOff, !0);
	}, e.prototype.isMutuallyExclusive = function() {
		return !this.acroField.hasFlag(jt.RadiosInUnison);
	}, e.prototype.enableMutualExclusion = function() {
		this.acroField.setFlagTo(jt.RadiosInUnison, !1);
	}, e.prototype.disableMutualExclusion = function() {
		this.acroField.setFlagTo(jt.RadiosInUnison, !0);
	}, e.prototype.addOptionToPage = function(t, n, i) {
		var o, l, h, c, u, v, g, m, y;
		G(t, "option", ["string"]), G(n, "page", [[Lt, "PDFPage"]]), Ir(i);
		var k = this.createWidget({
			x: (o = i?.x) !== null && o !== void 0 ? o : 0,
			y: (l = i?.y) !== null && l !== void 0 ? l : 0,
			width: (h = i?.width) !== null && h !== void 0 ? h : 50,
			height: (c = i?.height) !== null && c !== void 0 ? c : 50,
			textColor: (u = i?.textColor) !== null && u !== void 0 ? u : it(0, 0, 0),
			backgroundColor: (v = i?.backgroundColor) !== null && v !== void 0 ? v : it(1, 1, 1),
			borderColor: (g = i?.borderColor) !== null && g !== void 0 ? g : it(0, 0, 0),
			borderWidth: (m = i?.borderWidth) !== null && m !== void 0 ? m : 1,
			rotate: (y = i?.rotate) !== null && y !== void 0 ? y : Ce(0),
			hidden: i?.hidden,
			page: n.ref
		}), _ = this.doc.context.register(k.dict), N = this.acroField.addWidgetWithOpt(_, Te.fromText(t), !this.isMutuallyExclusive());
		k.setAppearanceState(O.of("Off")), this.updateWidgetAppearance(k, N), n.node.addAnnot(_);
	}, e.prototype.needsAppearancesUpdate = function() {
		for (var t, n = this.acroField.getWidgets(), i = 0, o = n.length; i < o; i++) {
			var l = n[i], h = l.getAppearanceState(), c = (t = l.getAppearances()) === null || t === void 0 ? void 0 : t.normal;
			if (!(c instanceof Me) || h && !c.has(h)) return !0;
		}
		return !1;
	}, e.prototype.defaultUpdateAppearances = function() {
		this.updateAppearances();
	}, e.prototype.updateAppearances = function(t) {
		ae(t, "provider", [Function]);
		for (var n = this.acroField.getWidgets(), i = 0, o = n.length; i < o; i++) {
			var l = n[i], h = l.getOnValue();
			h && this.updateWidgetAppearance(l, h, t);
		}
	}, e.prototype.updateWidgetAppearance = function(t, n, i) {
		var o = Nr((i ?? Bu)(this, t));
		this.updateOnOffWidgetAppearance(t, n, o);
	}, e.of = function(t, n, i) {
		return new e(t, n, i);
	}, e;
})(_r), xi = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o = r.call(this, t, n, i) || this;
		return G(t, "acroSignature", [[Vi, "PDFAcroSignature"]]), o.acroField = t, o;
	}
	return e.prototype.needsAppearancesUpdate = function() {
		return !1;
	}, e.of = function(t, n, i) {
		return new e(t, n, i);
	}, e;
})(_r), Rn = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o = r.call(this, t, n, i) || this;
		return G(t, "acroText", [[$n, "PDFAcroText"]]), o.acroField = t, o;
	}
	return e.prototype.getText = function() {
		var t = this.acroField.getValue();
		if (!t && this.isRichFormatted()) throw new _u(this.getName());
		return t?.decodeText();
	}, e.prototype.setText = function(t) {
		ae(t, "text", ["string"]);
		var n = this.getMaxLength();
		if (n !== void 0 && t && t.length > n) throw new Eu(t.length, n, this.getName());
		this.markAsDirty(), this.disableRichFormatting(), t ? this.acroField.setValue(Te.fromText(t)) : this.acroField.removeValue();
	}, e.prototype.getAlignment = function() {
		var t = this.acroField.getQuadding();
		return t === 0 ? wt.Left : t === 1 ? wt.Center : t === 2 ? wt.Right : wt.Left;
	}, e.prototype.setAlignment = function(t) {
		fr(t, "alignment", wt), this.markAsDirty(), this.acroField.setQuadding(t);
	}, e.prototype.getMaxLength = function() {
		return this.acroField.getMaxLength();
	}, e.prototype.setMaxLength = function(t) {
		if (Gt(t, "maxLength", 0, Number.MAX_SAFE_INTEGER), this.markAsDirty(), t === void 0) this.acroField.removeMaxLength();
		else {
			var n = this.getText();
			if (n && n.length > t) throw new Cu(n.length, t, this.getName());
			this.acroField.setMaxLength(t);
		}
	}, e.prototype.removeMaxLength = function() {
		this.markAsDirty(), this.acroField.removeMaxLength();
	}, e.prototype.setImage = function(t) {
		for (var n = this.getAlignment(), i = n === wt.Center ? ur.Center : n === wt.Right ? ur.Right : ur.Left, o = this.acroField.getWidgets(), l = 0, h = o.length; l < h; l++) {
			var c = o[l], u = this.createImageAppearanceStream(c, t, i);
			this.updateWidgetAppearances(c, { normal: u });
		}
		this.markAsClean();
	}, e.prototype.setFontSize = function(t) {
		Xn(t, "fontSize"), this.acroField.setFontSize(t), this.markAsDirty();
	}, e.prototype.isMultiline = function() {
		return this.acroField.hasFlag(pt.Multiline);
	}, e.prototype.enableMultiline = function() {
		this.markAsDirty(), this.acroField.setFlagTo(pt.Multiline, !0);
	}, e.prototype.disableMultiline = function() {
		this.markAsDirty(), this.acroField.setFlagTo(pt.Multiline, !1);
	}, e.prototype.isPassword = function() {
		return this.acroField.hasFlag(pt.Password);
	}, e.prototype.enablePassword = function() {
		this.acroField.setFlagTo(pt.Password, !0);
	}, e.prototype.disablePassword = function() {
		this.acroField.setFlagTo(pt.Password, !1);
	}, e.prototype.isFileSelector = function() {
		return this.acroField.hasFlag(pt.FileSelect);
	}, e.prototype.enableFileSelection = function() {
		this.acroField.setFlagTo(pt.FileSelect, !0);
	}, e.prototype.disableFileSelection = function() {
		this.acroField.setFlagTo(pt.FileSelect, !1);
	}, e.prototype.isSpellChecked = function() {
		return !this.acroField.hasFlag(pt.DoNotSpellCheck);
	}, e.prototype.enableSpellChecking = function() {
		this.acroField.setFlagTo(pt.DoNotSpellCheck, !1);
	}, e.prototype.disableSpellChecking = function() {
		this.acroField.setFlagTo(pt.DoNotSpellCheck, !0);
	}, e.prototype.isScrollable = function() {
		return !this.acroField.hasFlag(pt.DoNotScroll);
	}, e.prototype.enableScrolling = function() {
		this.acroField.setFlagTo(pt.DoNotScroll, !1);
	}, e.prototype.disableScrolling = function() {
		this.acroField.setFlagTo(pt.DoNotScroll, !0);
	}, e.prototype.isCombed = function() {
		return this.acroField.hasFlag(pt.Comb) && !this.isMultiline() && !this.isPassword() && !this.isFileSelector() && this.getMaxLength() !== void 0;
	}, e.prototype.enableCombing = function() {
		this.getMaxLength() === void 0 && console.warn("PDFTextFields must have a max length in order to be combed"), this.markAsDirty(), this.disableMultiline(), this.disablePassword(), this.disableFileSelection(), this.acroField.setFlagTo(pt.Comb, !0);
	}, e.prototype.disableCombing = function() {
		this.markAsDirty(), this.acroField.setFlagTo(pt.Comb, !1);
	}, e.prototype.isRichFormatted = function() {
		return this.acroField.hasFlag(pt.RichText);
	}, e.prototype.enableRichFormatting = function() {
		this.acroField.setFlagTo(pt.RichText, !0);
	}, e.prototype.disableRichFormatting = function() {
		this.acroField.setFlagTo(pt.RichText, !1);
	}, e.prototype.addToPage = function(t, n) {
		var i, o, l, h, c, u, v;
		G(t, "page", [[Lt, "PDFPage"]]), Ir(n), n || (n = {}), "textColor" in n || (n.textColor = it(0, 0, 0)), "backgroundColor" in n || (n.backgroundColor = it(1, 1, 1)), "borderColor" in n || (n.borderColor = it(0, 0, 0)), "borderWidth" in n || (n.borderWidth = 1);
		var g = this.createWidget({
			x: (i = n.x) !== null && i !== void 0 ? i : 0,
			y: (o = n.y) !== null && o !== void 0 ? o : 0,
			width: (l = n.width) !== null && l !== void 0 ? l : 200,
			height: (h = n.height) !== null && h !== void 0 ? h : 50,
			textColor: n.textColor,
			backgroundColor: n.backgroundColor,
			borderColor: n.borderColor,
			borderWidth: (c = n.borderWidth) !== null && c !== void 0 ? c : 0,
			rotate: (u = n.rotate) !== null && u !== void 0 ? u : Ce(0),
			hidden: n.hidden,
			page: t.ref
		}), m = this.doc.context.register(g.dict);
		this.acroField.addWidget(m);
		var y = (v = n.font) !== null && v !== void 0 ? v : this.doc.getForm().getDefaultFont();
		this.updateWidgetAppearance(g, y), t.node.addAnnot(m);
	}, e.prototype.needsAppearancesUpdate = function() {
		var t;
		if (this.isDirty()) return !0;
		for (var n = this.acroField.getWidgets(), i = 0, o = n.length; i < o; i++) if (!(((t = n[i].getAppearances()) === null || t === void 0 ? void 0 : t.normal) instanceof It)) return !0;
		return !1;
	}, e.prototype.defaultUpdateAppearances = function(t) {
		G(t, "font", [[Mt, "PDFFont"]]), this.updateAppearances(t);
	}, e.prototype.updateAppearances = function(t, n) {
		G(t, "font", [[Mt, "PDFFont"]]), ae(n, "provider", [Function]);
		for (var i = this.acroField.getWidgets(), o = 0, l = i.length; o < l; o++) {
			var h = i[o];
			this.updateWidgetAppearance(h, t, n);
		}
		this.markAsClean();
	}, e.prototype.updateWidgetAppearance = function(t, n, i) {
		var o = Nr((i ?? Iu)(this, t, n));
		this.updateWidgetAppearanceWithFont(t, n, o);
	}, e.of = function(t, n, i) {
		return new e(t, n, i);
	}, e;
})(_r), fn;
(function(r) {
	r.Courier = "Courier", r.CourierBold = "Courier-Bold", r.CourierOblique = "Courier-Oblique", r.CourierBoldOblique = "Courier-BoldOblique", r.Helvetica = "Helvetica", r.HelveticaBold = "Helvetica-Bold", r.HelveticaOblique = "Helvetica-Oblique", r.HelveticaBoldOblique = "Helvetica-BoldOblique", r.TimesRoman = "Times-Roman", r.TimesRomanBold = "Times-Bold", r.TimesRomanItalic = "Times-Italic", r.TimesRomanBoldItalic = "Times-BoldItalic", r.Symbol = "Symbol", r.ZapfDingbats = "ZapfDingbats";
})(fn || (fn = {}));
var ju = (function() {
	function r(e, t) {
		var n = this;
		this.embedDefaultFont = function() {
			return n.doc.embedStandardFont(fn.Helvetica);
		}, G(e, "acroForm", [[jn, "PDFAcroForm"]]), G(t, "doc", [[Zt, "PDFDocument"]]), this.acroForm = e, this.doc = t, this.dirtyFields = /* @__PURE__ */ new Set(), this.defaultFontCache = tr.populatedBy(this.embedDefaultFont);
	}
	return r.prototype.hasXFA = function() {
		return this.acroForm.dict.has(O.of("XFA"));
	}, r.prototype.deleteXFA = function() {
		this.acroForm.dict.delete(O.of("XFA"));
	}, r.prototype.getFields = function() {
		for (var e = this.acroForm.getAllFields(), t = [], n = 0, i = e.length; n < i; n++) {
			var o = e[n], l = Lu(o[0], o[1], this.doc);
			l && t.push(l);
		}
		return t;
	}, r.prototype.getFieldMaybe = function(e) {
		G(e, "name", ["string"]);
		for (var t = this.getFields(), n = 0, i = t.length; n < i; n++) {
			var o = t[n];
			if (o.getName() === e) return o;
		}
	}, r.prototype.getField = function(e) {
		G(e, "name", ["string"]);
		var t = this.getFieldMaybe(e);
		if (t) return t;
		throw new ku(e);
	}, r.prototype.getButton = function(e) {
		G(e, "name", ["string"]);
		var t = this.getField(e);
		if (t instanceof Pn) return t;
		throw new mr(e, Pn, t);
	}, r.prototype.getCheckBox = function(e) {
		G(e, "name", ["string"]);
		var t = this.getField(e);
		if (t instanceof Xr) return t;
		throw new mr(e, Xr, t);
	}, r.prototype.getDropdown = function(e) {
		G(e, "name", ["string"]);
		var t = this.getField(e);
		if (t instanceof Dn) return t;
		throw new mr(e, Dn, t);
	}, r.prototype.getOptionList = function(e) {
		G(e, "name", ["string"]);
		var t = this.getField(e);
		if (t instanceof On) return t;
		throw new mr(e, On, t);
	}, r.prototype.getRadioGroup = function(e) {
		G(e, "name", ["string"]);
		var t = this.getField(e);
		if (t instanceof Yr) return t;
		throw new mr(e, Yr, t);
	}, r.prototype.getSignature = function(e) {
		G(e, "name", ["string"]);
		var t = this.getField(e);
		if (t instanceof xi) return t;
		throw new mr(e, xi, t);
	}, r.prototype.getTextField = function(e) {
		G(e, "name", ["string"]);
		var t = this.getField(e);
		if (t instanceof Rn) return t;
		throw new mr(e, Rn, t);
	}, r.prototype.createButton = function(e) {
		G(e, "name", ["string"]);
		var t = Cr(e), n = this.findOrCreateNonTerminals(t.nonTerminal), i = ei.create(this.doc.context);
		return i.setPartialName(t.terminal), Tr(n, [i, i.ref], t.terminal), Pn.of(i, i.ref, this.doc);
	}, r.prototype.createCheckBox = function(e) {
		G(e, "name", ["string"]);
		var t = Cr(e), n = this.findOrCreateNonTerminals(t.nonTerminal), i = Jn.create(this.doc.context);
		return i.setPartialName(t.terminal), Tr(n, [i, i.ref], t.terminal), Xr.of(i, i.ref, this.doc);
	}, r.prototype.createDropdown = function(e) {
		G(e, "name", ["string"]);
		var t = Cr(e), n = this.findOrCreateNonTerminals(t.nonTerminal), i = Qn.create(this.doc.context);
		return i.setPartialName(t.terminal), Tr(n, [i, i.ref], t.terminal), Dn.of(i, i.ref, this.doc);
	}, r.prototype.createOptionList = function(e) {
		G(e, "name", ["string"]);
		var t = Cr(e), n = this.findOrCreateNonTerminals(t.nonTerminal), i = ri.create(this.doc.context);
		return i.setPartialName(t.terminal), Tr(n, [i, i.ref], t.terminal), On.of(i, i.ref, this.doc);
	}, r.prototype.createRadioGroup = function(e) {
		G(e, "name", ["string"]);
		var t = Cr(e), n = this.findOrCreateNonTerminals(t.nonTerminal), i = ti.create(this.doc.context);
		return i.setPartialName(t.terminal), Tr(n, [i, i.ref], t.terminal), Yr.of(i, i.ref, this.doc);
	}, r.prototype.createTextField = function(e) {
		G(e, "name", ["string"]);
		var t = Cr(e), n = this.findOrCreateNonTerminals(t.nonTerminal), i = $n.create(this.doc.context);
		return i.setPartialName(t.terminal), Tr(n, [i, i.ref], t.terminal), Rn.of(i, i.ref, this.doc);
	}, r.prototype.flatten = function(e) {
		e === void 0 && (e = { updateFieldAppearances: !0 }), e.updateFieldAppearances && this.updateFieldAppearances();
		for (var t = this.getFields(), n = 0, i = t.length; n < i; n++) {
			for (var o = t[n], l = o.acroField.getWidgets(), h = 0, c = l.length; h < c; h++) {
				var u = l[h], v = this.findWidgetPage(u), g = this.findWidgetAppearanceRef(o, u), m = v.node.newXObject("FlatWidget", g), y = u.getRectangle(), k = $e([St(), Wt(y.x, y.y)], yr(ze(ze({}, y), { rotation: 0 })), [Yi(m), kt()]).filter(Boolean);
				v.pushOperators.apply(v, k);
			}
			this.removeField(o);
		}
	}, r.prototype.removeField = function(e) {
		for (var t = e.acroField.getWidgets(), n = /* @__PURE__ */ new Set(), i = 0, o = t.length; i < o; i++) {
			var l = t[i], h = this.findWidgetAppearanceRef(e, l), c = this.findWidgetPage(l);
			n.add(c), c.node.removeAnnot(h);
		}
		n.forEach(function(y) {
			return y.node.removeAnnot(e.ref);
		}), this.acroForm.removeField(e.acroField);
		for (var u = e.acroField.normalizedEntries().Kids, v = u.size(), g = 0; g < v; g++) {
			var m = u.get(g);
			m instanceof lt && this.doc.context.delete(m);
		}
		this.doc.context.delete(e.ref);
	}, r.prototype.updateFieldAppearances = function(e) {
		ae(e, "font", [[Mt, "PDFFont"]]), e = e ?? this.getDefaultFont();
		for (var t = this.getFields(), n = 0, i = t.length; n < i; n++) {
			var o = t[n];
			o.needsAppearancesUpdate() && o.defaultUpdateAppearances(e);
		}
	}, r.prototype.markFieldAsDirty = function(e) {
		ae(e, "fieldRef", [[lt, "PDFRef"]]), this.dirtyFields.add(e);
	}, r.prototype.markFieldAsClean = function(e) {
		ae(e, "fieldRef", [[lt, "PDFRef"]]), this.dirtyFields.delete(e);
	}, r.prototype.fieldIsDirty = function(e) {
		return ae(e, "fieldRef", [[lt, "PDFRef"]]), this.dirtyFields.has(e);
	}, r.prototype.getDefaultFont = function() {
		return this.defaultFontCache.access();
	}, r.prototype.findWidgetPage = function(e) {
		var t = e.P(), n = this.doc.getPages().find(function(o) {
			return o.ref === t;
		});
		if (n === void 0) {
			var i = this.doc.context.getObjectRef(e.dict);
			if (i === void 0) throw new Error("Could not find PDFRef for PDFObject");
			if (n = this.doc.findPageForAnnotationRef(i), n === void 0) throw new Error("Could not find page for PDFRef " + i);
		}
		return n;
	}, r.prototype.findWidgetAppearanceRef = function(e, t) {
		var n, i = t.getNormalAppearance();
		if (i instanceof Me && (e instanceof Xr || e instanceof Yr)) {
			var o = e.acroField.getValue(), l = (n = i.get(o)) !== null && n !== void 0 ? n : i.get(O.of("Off"));
			l instanceof lt && (i = l);
		}
		if (!(i instanceof lt)) {
			var h = e.getName();
			throw new Error("Failed to extract appearance ref for: " + h);
		}
		return i;
	}, r.prototype.findOrCreateNonTerminals = function(e) {
		for (var t = [this.acroForm], n = 0, i = e.length; n < i; n++) {
			var o = e[n];
			if (!o) throw new Fu(o);
			var l = t[0], h = t[1], c = this.findNonTerminal(o, l);
			if (c) t = c;
			else {
				var u = Un.create(this.doc.context);
				u.setPartialName(o), u.setParent(h);
				var v = this.doc.context.register(u.dict);
				l.addField(v), t = [u, v];
			}
		}
		return t;
	}, r.prototype.findNonTerminal = function(e, t) {
		for (var n = t instanceof jn ? this.acroForm.getFields() : Wi(t.Kids()), i = 0, o = n.length; i < o; i++) {
			var l = n[i], h = l[0], c = l[1];
			if (h.getPartialName() === e) {
				if (h instanceof Un) return [h, c];
				throw new Ho(e);
			}
		}
	}, r.of = function(e, t) {
		return new r(e, t);
	}, r;
})(), Lu = function(r, e, t) {
	if (r instanceof ei) return Pn.of(r, e, t);
	if (r instanceof Jn) return Xr.of(r, e, t);
	if (r instanceof Qn) return Dn.of(r, e, t);
	if (r instanceof ri) return On.of(r, e, t);
	if (r instanceof $n) return Rn.of(r, e, t);
	if (r instanceof ti) return Yr.of(r, e, t);
	if (r instanceof Vi) return xi.of(r, e, t);
}, Cr = function(r) {
	if (r.length === 0) throw new Error("PDF field names must not be empty strings");
	for (var e = r.split("."), t = 0, n = e.length; t < n; t++) if (e[t] === "") throw new Error("Periods in PDF field names must be separated by at least one character: \"" + r + "\"");
	return e.length === 1 ? {
		nonTerminal: [],
		terminal: e[0]
	} : {
		nonTerminal: e.slice(0, e.length - 1),
		terminal: e[e.length - 1]
	};
}, Tr = function(r, e, t) {
	for (var n = r[0], i = r[1], o = e[0], l = e[1], h = n.normalizedEntries(), c = Wi("Kids" in h ? h.Kids : h.Fields), u = 0, v = c.length; u < v; u++) if (c[u][0].getPartialName() === t) throw new Ho(t);
	n.addField(l), o.setParent(i);
}, Vu = {
	"4A0": [4767.87, 6740.79],
	"2A0": [3370.39, 4767.87],
	A0: [2383.94, 3370.39],
	A1: [1683.78, 2383.94],
	A2: [1190.55, 1683.78],
	A3: [841.89, 1190.55],
	A4: [595.28, 841.89],
	A5: [419.53, 595.28],
	A6: [297.64, 419.53],
	A7: [209.76, 297.64],
	A8: [147.4, 209.76],
	A9: [104.88, 147.4],
	A10: [73.7, 104.88],
	B0: [2834.65, 4008.19],
	B1: [2004.09, 2834.65],
	B2: [1417.32, 2004.09],
	B3: [1000.63, 1417.32],
	B4: [708.66, 1000.63],
	B5: [498.9, 708.66],
	B6: [354.33, 498.9],
	B7: [249.45, 354.33],
	B8: [175.75, 249.45],
	B9: [124.72, 175.75],
	B10: [87.87, 124.72],
	C0: [2599.37, 3676.54],
	C1: [1836.85, 2599.37],
	C2: [1298.27, 1836.85],
	C3: [918.43, 1298.27],
	C4: [649.13, 918.43],
	C5: [459.21, 649.13],
	C6: [323.15, 459.21],
	C7: [229.61, 323.15],
	C8: [161.57, 229.61],
	C9: [113.39, 161.57],
	C10: [79.37, 113.39],
	RA0: [2437.8, 3458.27],
	RA1: [1729.13, 2437.8],
	RA2: [1218.9, 1729.13],
	RA3: [864.57, 1218.9],
	RA4: [609.45, 864.57],
	SRA0: [2551.18, 3628.35],
	SRA1: [1814.17, 2551.18],
	SRA2: [1275.59, 1814.17],
	SRA3: [907.09, 1275.59],
	SRA4: [637.8, 907.09],
	Executive: [521.86, 756],
	Folio: [612, 936],
	Legal: [612, 1008],
	Letter: [612, 792],
	Tabloid: [792, 1224]
}, Ei;
(function(r) {
	r[r.Fastest = 1 / 0] = "Fastest", r[r.Fast = 1500] = "Fast", r[r.Medium = 500] = "Medium", r[r.Slow = 100] = "Slow";
})(Ei || (Ei = {}));
var Wu = (function() {
	function r(e, t, n) {
		this.alreadyEmbedded = !1, this.ref = e, this.doc = t, this.embedder = n;
	}
	return r.prototype.embed = function() {
		return Ue(this, void 0, void 0, function() {
			var e, t, n, i, o;
			return je(this, function(l) {
				switch (l.label) {
					case 0: return this.alreadyEmbedded ? [3, 2] : [4, this.embedder.embedIntoContext(this.doc.context, this.ref)];
					case 1: e = l.sent(), this.doc.catalog.has(O.of("Names")) || this.doc.catalog.set(O.of("Names"), this.doc.context.obj({})), t = this.doc.catalog.lookup(O.of("Names"), Me), t.has(O.of("EmbeddedFiles")) || t.set(O.of("EmbeddedFiles"), this.doc.context.obj({})), n = t.lookup(O.of("EmbeddedFiles"), Me), n.has(O.of("Names")) || n.set(O.of("Names"), this.doc.context.obj([])), i = n.lookup(O.of("Names"), tt), i.push(Te.fromText(this.embedder.fileName)), i.push(e), this.doc.catalog.has(O.of("AF")) || this.doc.catalog.set(O.of("AF"), this.doc.context.obj([])), o = this.doc.catalog.lookup(O.of("AF"), tt), o.push(e), this.alreadyEmbedded = !0, l.label = 2;
					case 2: return [2];
				}
			});
		});
	}, r.of = function(e, t, n) {
		return new r(e, t, n);
	}, r;
})(), qu = (function() {
	function r(e, t, n) {
		this.alreadyEmbedded = !1, this.ref = e, this.doc = t, this.embedder = n;
	}
	return r.prototype.embed = function() {
		return Ue(this, void 0, void 0, function() {
			var e, t, n, i, o, l, h;
			return je(this, function(c) {
				switch (c.label) {
					case 0: return this.alreadyEmbedded ? [3, 2] : (e = this.doc, t = e.catalog, n = e.context, [4, this.embedder.embedIntoContext(this.doc.context, this.ref)]);
					case 1: i = c.sent(), t.has(O.of("Names")) || t.set(O.of("Names"), n.obj({})), o = t.lookup(O.of("Names"), Me), o.has(O.of("JavaScript")) || o.set(O.of("JavaScript"), n.obj({})), l = o.lookup(O.of("JavaScript"), Me), l.has(O.of("Names")) || l.set(O.of("Names"), n.obj([])), h = l.lookup(O.of("Names"), tt), h.push(Te.fromText(this.embedder.scriptName)), h.push(i), this.alreadyEmbedded = !0, c.label = 2;
					case 2: return [2];
				}
			});
		});
	}, r.of = function(e, t, n) {
		return new r(e, t, n);
	}, r;
})(), Ku = (function() {
	function r(e, t) {
		this.script = e, this.scriptName = t;
	}
	return r.for = function(e, t) {
		return new r(e, t);
	}, r.prototype.embedIntoContext = function(e, t) {
		return Ue(this, void 0, void 0, function() {
			var n;
			return je(this, function(i) {
				return n = e.obj({
					Type: "Action",
					S: "JavaScript",
					JS: Te.fromText(this.script)
				}), t ? (e.assign(t, n), [2, t]) : [2, e.register(n)];
			});
		});
	}, r;
})(), Zt = (function() {
	function r(e, t, n) {
		var i = this;
		if (this.defaultWordBreaks = [" "], this.computePages = function() {
			var o = [];
			return i.catalog.Pages().traverse(function(l, h) {
				if (l instanceof rr) {
					var c = i.pageMap.get(l);
					c || (c = Lt.of(l, h, i), i.pageMap.set(l, c)), o.push(c);
				}
			}), o;
		}, this.getOrCreateForm = function() {
			var o = i.catalog.getOrCreateAcroForm();
			return ju.of(o, i);
		}, G(e, "context", [[mi, "PDFContext"]]), G(t, "ignoreEncryption", ["boolean"]), this.context = e, this.catalog = e.lookup(e.trailerInfo.Root), this.isEncrypted = !!e.lookup(e.trailerInfo.Encrypt), this.pageCache = tr.populatedBy(this.computePages), this.pageMap = /* @__PURE__ */ new Map(), this.formCache = tr.populatedBy(this.getOrCreateForm), this.fonts = [], this.images = [], this.embeddedPages = [], this.embeddedFiles = [], this.javaScripts = [], !t && this.isEncrypted) throw new yu();
		n && this.updateInfoDict();
	}
	return r.load = function(e, t) {
		return t === void 0 && (t = {}), Ue(this, void 0, void 0, function() {
			var n, i, o, l, h, c, u, v, g, m, y, k;
			return je(this, function(_) {
				switch (_.label) {
					case 0: return n = t.ignoreEncryption, i = n === void 0 ? !1 : n, o = t.parseSpeed, l = o === void 0 ? Ei.Slow : o, h = t.throwOnInvalidObject, c = h === void 0 ? !1 : h, u = t.updateMetadata, v = u === void 0 ? !0 : u, g = t.capNumbers, m = g === void 0 ? !1 : g, G(e, "pdf", [
						"string",
						Uint8Array,
						ArrayBuffer
					]), G(i, "ignoreEncryption", ["boolean"]), G(l, "parseSpeed", ["number"]), G(c, "throwOnInvalidObject", ["boolean"]), y = Mr(e), [4, Hs.forBytesWithOptions(y, l, c, m).parseDocument()];
					case 1: return k = _.sent(), [2, new r(k, i, v)];
				}
			});
		});
	}, r.create = function(e) {
		return e === void 0 && (e = {}), Ue(this, void 0, void 0, function() {
			var t, n, i, o, l, h;
			return je(this, function(c) {
				return t = e.updateMetadata, n = t === void 0 ? !0 : t, i = mi.create(), o = Ao.withContext(i), l = i.register(o), h = To.withContextAndPages(i, l), i.trailerInfo.Root = i.register(h), [2, new r(i, !1, n)];
			});
		});
	}, r.prototype.registerFontkit = function(e) {
		this.fontkit = e;
	}, r.prototype.getForm = function() {
		var e = this.formCache.access();
		return e.hasXFA() && (console.warn("Removing XFA form data as pdf-lib does not support reading or writing XFA"), e.deleteXFA()), e;
	}, r.prototype.getTitle = function() {
		var e = this.getInfoDict().lookup(O.Title);
		if (e) return or(e), e.decodeText();
	}, r.prototype.getAuthor = function() {
		var e = this.getInfoDict().lookup(O.Author);
		if (e) return or(e), e.decodeText();
	}, r.prototype.getSubject = function() {
		var e = this.getInfoDict().lookup(O.Subject);
		if (e) return or(e), e.decodeText();
	}, r.prototype.getKeywords = function() {
		var e = this.getInfoDict().lookup(O.Keywords);
		if (e) return or(e), e.decodeText();
	}, r.prototype.getCreator = function() {
		var e = this.getInfoDict().lookup(O.Creator);
		if (e) return or(e), e.decodeText();
	}, r.prototype.getProducer = function() {
		var e = this.getInfoDict().lookup(O.Producer);
		if (e) return or(e), e.decodeText();
	}, r.prototype.getCreationDate = function() {
		var e = this.getInfoDict().lookup(O.CreationDate);
		if (e) return or(e), e.decodeDate();
	}, r.prototype.getModificationDate = function() {
		var e = this.getInfoDict().lookup(O.ModDate);
		if (e) return or(e), e.decodeDate();
	}, r.prototype.setTitle = function(e, t) {
		G(e, "title", ["string"]);
		var n = O.of("Title");
		this.getInfoDict().set(n, Te.fromText(e)), t?.showInWindowTitleBar && this.catalog.getOrCreateViewerPreferences().setDisplayDocTitle(!0);
	}, r.prototype.setAuthor = function(e) {
		G(e, "author", ["string"]);
		var t = O.of("Author");
		this.getInfoDict().set(t, Te.fromText(e));
	}, r.prototype.setSubject = function(e) {
		G(e, "author", ["string"]);
		var t = O.of("Subject");
		this.getInfoDict().set(t, Te.fromText(e));
	}, r.prototype.setKeywords = function(e) {
		G(e, "keywords", [Array]);
		var t = O.of("Keywords");
		this.getInfoDict().set(t, Te.fromText(e.join(" ")));
	}, r.prototype.setCreator = function(e) {
		G(e, "creator", ["string"]);
		var t = O.of("Creator");
		this.getInfoDict().set(t, Te.fromText(e));
	}, r.prototype.setProducer = function(e) {
		G(e, "creator", ["string"]);
		var t = O.of("Producer");
		this.getInfoDict().set(t, Te.fromText(e));
	}, r.prototype.setLanguage = function(e) {
		G(e, "language", ["string"]);
		var t = O.of("Lang");
		this.catalog.set(t, ot.of(e));
	}, r.prototype.setCreationDate = function(e) {
		G(e, "creationDate", [[Date, "Date"]]);
		var t = O.of("CreationDate");
		this.getInfoDict().set(t, ot.fromDate(e));
	}, r.prototype.setModificationDate = function(e) {
		G(e, "modificationDate", [[Date, "Date"]]);
		var t = O.of("ModDate");
		this.getInfoDict().set(t, ot.fromDate(e));
	}, r.prototype.getPageCount = function() {
		return this.pageCount === void 0 && (this.pageCount = this.getPages().length), this.pageCount;
	}, r.prototype.getPages = function() {
		return this.pageCache.access();
	}, r.prototype.getPage = function(e) {
		var t = this.getPages();
		return Bt(e, "index", 0, t.length - 1), t[e];
	}, r.prototype.getPageIndices = function() {
		return Tl(0, this.getPageCount());
	}, r.prototype.removePage = function(e) {
		var t = this.getPageCount();
		if (this.pageCount === 0) throw new Su();
		Bt(e, "index", 0, t - 1), this.catalog.removeLeafNode(e), this.pageCount = t - 1;
	}, r.prototype.addPage = function(e) {
		return G(e, "page", [
			"undefined",
			[Lt, "PDFPage"],
			Array
		]), this.insertPage(this.getPageCount(), e);
	}, r.prototype.insertPage = function(e, t) {
		var n = this.getPageCount();
		if (Bt(e, "index", 0, n), G(t, "page", [
			"undefined",
			[Lt, "PDFPage"],
			Array
		]), !t || Array.isArray(t)) {
			var i = Array.isArray(t) ? t : Vu.A4;
			t = Lt.create(this), t.setSize.apply(t, i);
		} else if (t.doc !== this) throw new wu();
		var o = this.catalog.insertLeafNode(t.ref, e);
		return t.node.setParent(o), this.pageMap.set(t.node, t), this.pageCache.invalidate(), this.pageCount = n + 1, t;
	}, r.prototype.copyPages = function(e, t) {
		return Ue(this, void 0, void 0, function() {
			var n, i, o, l, h, c, u, v;
			return je(this, function(g) {
				switch (g.label) {
					case 0: return G(e, "srcDoc", [[r, "PDFDocument"]]), G(t, "indices", [Array]), [4, e.flush()];
					case 1:
						for (g.sent(), n = ga.for(e.context, this.context), i = e.getPages(), o = new Array(t.length), l = 0, h = t.length; l < h; l++) c = i[t[l]], u = n.copy(c.node), v = this.context.register(u), o[l] = Lt.of(u, v, this);
						return [2, o];
				}
			});
		});
	}, r.prototype.copy = function() {
		return Ue(this, void 0, void 0, function() {
			var e, t, n, i;
			return je(this, function(o) {
				switch (o.label) {
					case 0: return [4, r.create()];
					case 1: return e = o.sent(), [4, e.copyPages(this, this.getPageIndices())];
					case 2:
						for (t = o.sent(), n = 0, i = t.length; n < i; n++) e.addPage(t[n]);
						return this.getAuthor() !== void 0 && e.setAuthor(this.getAuthor()), this.getCreationDate() !== void 0 && e.setCreationDate(this.getCreationDate()), this.getCreator() !== void 0 && e.setCreator(this.getCreator()), this.getModificationDate() !== void 0 && e.setModificationDate(this.getModificationDate()), this.getProducer() !== void 0 && e.setProducer(this.getProducer()), this.getSubject() !== void 0 && e.setSubject(this.getSubject()), this.getTitle() !== void 0 && e.setTitle(this.getTitle()), e.defaultWordBreaks = this.defaultWordBreaks, [2, e];
				}
			});
		});
	}, r.prototype.addJavaScript = function(e, t) {
		G(e, "name", ["string"]), G(t, "script", ["string"]);
		var n = Ku.for(t, e), i = this.context.nextRef(), o = qu.of(i, this, n);
		this.javaScripts.push(o);
	}, r.prototype.attach = function(e, t, n) {
		return n === void 0 && (n = {}), Ue(this, void 0, void 0, function() {
			var i, o, l, h;
			return je(this, function(c) {
				return G(e, "attachment", [
					"string",
					Uint8Array,
					ArrayBuffer
				]), G(t, "name", ["string"]), ae(n.mimeType, "mimeType", ["string"]), ae(n.description, "description", ["string"]), ae(n.creationDate, "options.creationDate", [Date]), ae(n.modificationDate, "options.modificationDate", [Date]), Ut(n.afRelationship, "options.afRelationship", wi), i = Mr(e), o = ss.for(i, t, n), l = this.context.nextRef(), h = Wu.of(l, this, o), this.embeddedFiles.push(h), [2];
			});
		});
	}, r.prototype.embedFont = function(e, t) {
		return t === void 0 && (t = {}), Ue(this, void 0, void 0, function() {
			var n, i, o, l, h, c, u, v, g, m;
			return je(this, function(y) {
				switch (y.label) {
					case 0: return n = t.subset, i = n === void 0 ? !1 : n, o = t.customName, l = t.features, G(e, "font", [
						"string",
						Uint8Array,
						ArrayBuffer
					]), G(i, "subset", ["boolean"]), la(e) ? (h = In.for(e, o), [3, 7]) : [3, 1];
					case 1: return Dl(e) ? (c = Mr(e), u = this.assertFontkit(), i ? [4, fs.for(u, c, o, l)] : [3, 3]) : [3, 6];
					case 2: return v = y.sent(), [3, 5];
					case 3: return [4, Ui.for(u, c, o, l)];
					case 4: v = y.sent(), y.label = 5;
					case 5: return h = v, [3, 7];
					case 6: throw new TypeError("`font` must be one of `StandardFonts | string | Uint8Array | ArrayBuffer`");
					case 7: return g = this.context.nextRef(), m = Mt.of(g, this, h), this.fonts.push(m), [2, m];
				}
			});
		});
	}, r.prototype.embedStandardFont = function(e, t) {
		if (G(e, "font", ["string"]), !la(e)) throw new TypeError("`font` must be one of type `StandardFonts`");
		var n = In.for(e, t), i = this.context.nextRef(), o = Mt.of(i, this, n);
		return this.fonts.push(o), o;
	}, r.prototype.embedJpg = function(e) {
		return Ue(this, void 0, void 0, function() {
			var t, n, i, o;
			return je(this, function(l) {
				switch (l.label) {
					case 0: return G(e, "jpg", [
						"string",
						Uint8Array,
						ArrayBuffer
					]), t = Mr(e), [4, vo.for(t)];
					case 1: return n = l.sent(), i = this.context.nextRef(), o = _i.of(i, this, n), this.images.push(o), [2, o];
				}
			});
		});
	}, r.prototype.embedPng = function(e) {
		return Ue(this, void 0, void 0, function() {
			var t, n, i, o;
			return je(this, function(l) {
				switch (l.label) {
					case 0: return G(e, "png", [
						"string",
						Uint8Array,
						ArrayBuffer
					]), t = Mr(e), [4, wo.for(t)];
					case 1: return n = l.sent(), i = this.context.nextRef(), o = _i.of(i, this, n), this.images.push(o), [2, o];
				}
			});
		});
	}, r.prototype.embedPdf = function(e, t) {
		return t === void 0 && (t = [0]), Ue(this, void 0, void 0, function() {
			var n, i, o;
			return je(this, function(l) {
				switch (l.label) {
					case 0: return G(e, "pdf", [
						"string",
						Uint8Array,
						ArrayBuffer,
						[r, "PDFDocument"]
					]), G(t, "indices", [Array]), e instanceof r ? (i = e, [3, 3]) : [3, 1];
					case 1: return [4, r.load(e)];
					case 2: i = l.sent(), l.label = 3;
					case 3: return n = i, o = Al(n.getPages(), t), [2, this.embedPages(o)];
				}
			});
		});
	}, r.prototype.embedPage = function(e, t, n) {
		return Ue(this, void 0, void 0, function() {
			var i;
			return je(this, function(o) {
				switch (o.label) {
					case 0: return G(e, "page", [[Lt, "PDFPage"]]), [4, this.embedPages([e], [t], [n])];
					case 1: return i = o.sent()[0], [2, i];
				}
			});
		});
	}, r.prototype.embedPages = function(e, t, n) {
		return t === void 0 && (t = []), n === void 0 && (n = []), Ue(this, void 0, void 0, function() {
			var u, v, i, o, l, h, c, u, v, g, m, y, k, _, N;
			return je(this, function(T) {
				switch (T.label) {
					case 0:
						if (e.length === 0) return [2, []];
						for (u = 0, v = e.length - 1; u < v; u++) if (i = e[u], o = e[u + 1], i.node.context !== o.node.context) throw new Ef();
						l = e[0].node.context, h = l === this.context ? function(B) {
							return B;
						} : ga.for(l, this.context).copy, c = new Array(e.length), u = 0, v = e.length, T.label = 1;
					case 1: return u < v ? (g = h(e[u].node), m = t[u], y = n[u], [4, Fo.for(g, m, y)]) : [3, 4];
					case 2: k = T.sent(), _ = this.context.nextRef(), c[u] = Qo.of(_, this, k), T.label = 3;
					case 3: return u++, [3, 1];
					case 4: return (N = this.embeddedPages).push.apply(N, c), [2, c];
				}
			});
		});
	}, r.prototype.flush = function() {
		return Ue(this, void 0, void 0, function() {
			return je(this, function(e) {
				switch (e.label) {
					case 0: return [4, this.embedAll(this.fonts)];
					case 1: return e.sent(), [4, this.embedAll(this.images)];
					case 2: return e.sent(), [4, this.embedAll(this.embeddedPages)];
					case 3: return e.sent(), [4, this.embedAll(this.embeddedFiles)];
					case 4: return e.sent(), [4, this.embedAll(this.javaScripts)];
					case 5: return e.sent(), [2];
				}
			});
		});
	}, r.prototype.save = function(e) {
		return e === void 0 && (e = {}), Ue(this, void 0, void 0, function() {
			var t, n, i, o, l, h, c, u, v, g;
			return je(this, function(m) {
				switch (m.label) {
					case 0: return t = e.useObjectStreams, n = t === void 0 ? !0 : t, i = e.addDefaultPage, o = i === void 0 ? !0 : i, l = e.objectsPerTick, h = l === void 0 ? 50 : l, c = e.updateFieldAppearances, u = c === void 0 ? !0 : c, G(n, "useObjectStreams", ["boolean"]), G(o, "addDefaultPage", ["boolean"]), G(h, "objectsPerTick", ["number"]), G(u, "updateFieldAppearances", ["boolean"]), o && this.getPageCount() === 0 && this.addPage(), u && (v = this.formCache.getValue(), v && v.updateFieldAppearances()), [4, this.flush()];
					case 1: return m.sent(), g = n ? rs : ho, [2, g.forContext(this.context, h).serializeToBuffer()];
				}
			});
		});
	}, r.prototype.saveAsBase64 = function(e) {
		return e === void 0 && (e = {}), Ue(this, void 0, void 0, function() {
			var t, n, i, o, l;
			return je(this, function(h) {
				switch (h.label) {
					case 0: return t = e.dataUri, n = t === void 0 ? !1 : t, i = hl(e, ["dataUri"]), G(n, "dataUri", ["boolean"]), [4, this.save(i)];
					case 1: return o = h.sent(), l = cl(o), [2, n ? "data:application/pdf;base64," + l : l];
				}
			});
		});
	}, r.prototype.findPageForAnnotationRef = function(e) {
		for (var t = this.getPages(), n = 0, i = t.length; n < i; n++) {
			var o = t[n];
			if (o.node.Annots()?.indexOf(e) !== void 0) return o;
		}
	}, r.prototype.embedAll = function(e) {
		return Ue(this, void 0, void 0, function() {
			var t, n;
			return je(this, function(i) {
				switch (i.label) {
					case 0: t = 0, n = e.length, i.label = 1;
					case 1: return t < n ? [4, e[t].embed()] : [3, 4];
					case 2: i.sent(), i.label = 3;
					case 3: return t++, [3, 1];
					case 4: return [2];
				}
			});
		});
	}, r.prototype.updateInfoDict = function() {
		var e = "pdf-lib (https://github.com/Hopding/pdf-lib)", t = /* @__PURE__ */ new Date(), n = this.getInfoDict();
		this.setProducer(e), this.setModificationDate(t), n.get(O.of("Creator")) || this.setCreator(e), n.get(O.of("CreationDate")) || this.setCreationDate(t);
	}, r.prototype.getInfoDict = function() {
		var e = this.context.lookup(this.context.trailerInfo.Info);
		if (e instanceof Me) return e;
		var t = this.context.obj({});
		return this.context.trailerInfo.Info = this.context.register(t), t;
	}, r.prototype.assertFontkit = function() {
		if (!this.fontkit) throw new mu();
		return this.fontkit;
	}, r;
})();
function or(r) {
	if (!(r instanceof Te) && !(r instanceof ot)) throw new Bn([Te, ot], r);
}
var $t;
(function(r) {
	r.Normal = "Normal", r.Multiply = "Multiply", r.Screen = "Screen", r.Overlay = "Overlay", r.Darken = "Darken", r.Lighten = "Lighten", r.ColorDodge = "ColorDodge", r.ColorBurn = "ColorBurn", r.HardLight = "HardLight", r.SoftLight = "SoftLight", r.Difference = "Difference", r.Exclusion = "Exclusion";
})($t || ($t = {}));
var Lt = (function() {
	function r(e, t, n) {
		this.fontSize = 24, this.fontColor = it(0, 0, 0), this.lineHeight = 24, this.x = 0, this.y = 0, G(e, "leafNode", [[rr, "PDFPageLeaf"]]), G(t, "ref", [[lt, "PDFRef"]]), G(n, "doc", [[Zt, "PDFDocument"]]), this.node = e, this.ref = t, this.doc = n;
	}
	return r.prototype.setRotation = function(e) {
		var t = zo(e);
		eo(t, "degreesAngle", 90), this.node.set(O.of("Rotate"), this.doc.context.obj(t));
	}, r.prototype.getRotation = function() {
		var e = this.node.Rotate();
		return Ce(e ? e.asNumber() : 0);
	}, r.prototype.setSize = function(e, t) {
		G(e, "width", ["number"]), G(t, "height", ["number"]);
		var n = this.getMediaBox();
		this.setMediaBox(n.x, n.y, e, t);
		var i = this.getCropBox(), o = this.getBleedBox(), l = this.getTrimBox(), h = this.getArtBox(), c = this.node.CropBox(), u = this.node.BleedBox(), v = this.node.TrimBox(), g = this.node.ArtBox();
		c && wn(i, n) && this.setCropBox(n.x, n.y, e, t), u && wn(o, n) && this.setBleedBox(n.x, n.y, e, t), v && wn(l, n) && this.setTrimBox(n.x, n.y, e, t), g && wn(h, n) && this.setArtBox(n.x, n.y, e, t);
	}, r.prototype.setWidth = function(e) {
		G(e, "width", ["number"]), this.setSize(e, this.getSize().height);
	}, r.prototype.setHeight = function(e) {
		G(e, "height", ["number"]), this.setSize(this.getSize().width, e);
	}, r.prototype.setMediaBox = function(e, t, n, i) {
		G(e, "x", ["number"]), G(t, "y", ["number"]), G(n, "width", ["number"]), G(i, "height", ["number"]);
		var o = this.doc.context.obj([
			e,
			t,
			e + n,
			t + i
		]);
		this.node.set(O.MediaBox, o);
	}, r.prototype.setCropBox = function(e, t, n, i) {
		G(e, "x", ["number"]), G(t, "y", ["number"]), G(n, "width", ["number"]), G(i, "height", ["number"]);
		var o = this.doc.context.obj([
			e,
			t,
			e + n,
			t + i
		]);
		this.node.set(O.CropBox, o);
	}, r.prototype.setBleedBox = function(e, t, n, i) {
		G(e, "x", ["number"]), G(t, "y", ["number"]), G(n, "width", ["number"]), G(i, "height", ["number"]);
		var o = this.doc.context.obj([
			e,
			t,
			e + n,
			t + i
		]);
		this.node.set(O.BleedBox, o);
	}, r.prototype.setTrimBox = function(e, t, n, i) {
		G(e, "x", ["number"]), G(t, "y", ["number"]), G(n, "width", ["number"]), G(i, "height", ["number"]);
		var o = this.doc.context.obj([
			e,
			t,
			e + n,
			t + i
		]);
		this.node.set(O.TrimBox, o);
	}, r.prototype.setArtBox = function(e, t, n, i) {
		G(e, "x", ["number"]), G(t, "y", ["number"]), G(n, "width", ["number"]), G(i, "height", ["number"]);
		var o = this.doc.context.obj([
			e,
			t,
			e + n,
			t + i
		]);
		this.node.set(O.ArtBox, o);
	}, r.prototype.getSize = function() {
		var e = this.getMediaBox();
		return {
			width: e.width,
			height: e.height
		};
	}, r.prototype.getWidth = function() {
		return this.getSize().width;
	}, r.prototype.getHeight = function() {
		return this.getSize().height;
	}, r.prototype.getMediaBox = function() {
		return this.node.MediaBox().asRectangle();
	}, r.prototype.getCropBox = function() {
		var e;
		return (e = this.node.CropBox()?.asRectangle()) !== null && e !== void 0 ? e : this.getMediaBox();
	}, r.prototype.getBleedBox = function() {
		var e;
		return (e = this.node.BleedBox()?.asRectangle()) !== null && e !== void 0 ? e : this.getCropBox();
	}, r.prototype.getTrimBox = function() {
		var e;
		return (e = this.node.TrimBox()?.asRectangle()) !== null && e !== void 0 ? e : this.getCropBox();
	}, r.prototype.getArtBox = function() {
		var e;
		return (e = this.node.ArtBox()?.asRectangle()) !== null && e !== void 0 ? e : this.getCropBox();
	}, r.prototype.translateContent = function(e, t) {
		G(e, "x", ["number"]), G(t, "y", ["number"]), this.node.normalize(), this.getContentStream();
		var n = this.createContentStream(St(), Wt(e, t)), i = this.doc.context.register(n), o = this.createContentStream(kt()), l = this.doc.context.register(o);
		this.node.wrapContentStreams(i, l);
	}, r.prototype.scale = function(e, t) {
		G(e, "x", ["number"]), G(t, "y", ["number"]), this.setSize(this.getWidth() * e, this.getHeight() * t), this.scaleContent(e, t), this.scaleAnnotations(e, t);
	}, r.prototype.scaleContent = function(e, t) {
		G(e, "x", ["number"]), G(t, "y", ["number"]), this.node.normalize(), this.getContentStream();
		var n = this.createContentStream(St(), ln(e, t)), i = this.doc.context.register(n), o = this.createContentStream(kt()), l = this.doc.context.register(o);
		this.node.wrapContentStreams(i, l);
	}, r.prototype.scaleAnnotations = function(e, t) {
		G(e, "x", ["number"]), G(t, "y", ["number"]);
		var n = this.node.Annots();
		if (n) for (var i = 0; i < n.size(); i++) {
			var o = n.lookup(i);
			o instanceof Me && this.scaleAnnot(o, e, t);
		}
	}, r.prototype.resetPosition = function() {
		this.getContentStream(!1), this.x = 0, this.y = 0;
	}, r.prototype.setFont = function(e) {
		G(e, "font", [[Mt, "PDFFont"]]), this.font = e, this.fontKey = this.node.newFontDictionary(this.font.name, this.font.ref);
	}, r.prototype.setFontSize = function(e) {
		G(e, "fontSize", ["number"]), this.fontSize = e;
	}, r.prototype.setFontColor = function(e) {
		G(e, "fontColor", [[Object, "Color"]]), this.fontColor = e;
	}, r.prototype.setLineHeight = function(e) {
		G(e, "lineHeight", ["number"]), this.lineHeight = e;
	}, r.prototype.getPosition = function() {
		return {
			x: this.x,
			y: this.y
		};
	}, r.prototype.getX = function() {
		return this.x;
	}, r.prototype.getY = function() {
		return this.y;
	}, r.prototype.moveTo = function(e, t) {
		G(e, "x", ["number"]), G(t, "y", ["number"]), this.x = e, this.y = t;
	}, r.prototype.moveDown = function(e) {
		G(e, "yDecrease", ["number"]), this.y -= e;
	}, r.prototype.moveUp = function(e) {
		G(e, "yIncrease", ["number"]), this.y += e;
	}, r.prototype.moveLeft = function(e) {
		G(e, "xDecrease", ["number"]), this.x -= e;
	}, r.prototype.moveRight = function(e) {
		G(e, "xIncrease", ["number"]), this.x += e;
	}, r.prototype.pushOperators = function() {
		for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
		$a(e, "operator", [[Xe, "PDFOperator"]]);
		var n = this.getContentStream();
		n.push.apply(n, e);
	}, r.prototype.drawText = function(e, t) {
		var n, i, o, l, h, c, u;
		t === void 0 && (t = {}), G(e, "text", ["string"]), ae(t.color, "options.color", [[Object, "Color"]]), Gt(t.opacity, "opacity.opacity", 0, 1), ae(t.font, "options.font", [[Mt, "PDFFont"]]), ae(t.size, "options.size", ["number"]), ae(t.rotate, "options.rotate", [[Object, "Rotation"]]), ae(t.xSkew, "options.xSkew", [[Object, "Rotation"]]), ae(t.ySkew, "options.ySkew", [[Object, "Rotation"]]), ae(t.x, "options.x", ["number"]), ae(t.y, "options.y", ["number"]), ae(t.lineHeight, "options.lineHeight", ["number"]), ae(t.maxWidth, "options.maxWidth", ["number"]), ae(t.wordBreaks, "options.wordBreaks", [Array]), Ut(t.blendMode, "options.blendMode", $t);
		for (var v = this.setOrEmbedFont(t.font), g = v.oldFont, m = v.newFont, y = v.newFontKey, k = t.size || this.fontSize, _ = t.wordBreaks || this.doc.defaultWordBreaks, N = function(j) {
			return m.widthOfTextAtSize(j, k);
		}, T = t.maxWidth === void 0 ? Na(hn(e)) : Sl(e, _, t.maxWidth, N), B = new Array(T.length), C = 0, R = T.length; C < R; C++) B[C] = m.encodeText(T[C]);
		var U = this.maybeEmbedGraphicsState({
			opacity: t.opacity,
			blendMode: t.blendMode
		}), q = this.getContentStream();
		q.push.apply(q, uu(B, {
			color: (n = t.color) !== null && n !== void 0 ? n : this.fontColor,
			font: y,
			size: k,
			rotate: (i = t.rotate) !== null && i !== void 0 ? i : Ce(0),
			xSkew: (o = t.xSkew) !== null && o !== void 0 ? o : Ce(0),
			ySkew: (l = t.ySkew) !== null && l !== void 0 ? l : Ce(0),
			x: (h = t.x) !== null && h !== void 0 ? h : this.x,
			y: (c = t.y) !== null && c !== void 0 ? c : this.y,
			lineHeight: (u = t.lineHeight) !== null && u !== void 0 ? u : this.lineHeight,
			graphicsState: U
		})), t.font && (g ? this.setFont(g) : this.resetFont());
	}, r.prototype.drawImage = function(e, t) {
		var n, i, o, l, h, c, u;
		t === void 0 && (t = {}), G(e, "image", [[_i, "PDFImage"]]), ae(t.x, "options.x", ["number"]), ae(t.y, "options.y", ["number"]), ae(t.width, "options.width", ["number"]), ae(t.height, "options.height", ["number"]), ae(t.rotate, "options.rotate", [[Object, "Rotation"]]), ae(t.xSkew, "options.xSkew", [[Object, "Rotation"]]), ae(t.ySkew, "options.ySkew", [[Object, "Rotation"]]), Gt(t.opacity, "opacity.opacity", 0, 1), Ut(t.blendMode, "options.blendMode", $t);
		var v = this.node.newXObject("Image", e.ref), g = this.maybeEmbedGraphicsState({
			opacity: t.opacity,
			blendMode: t.blendMode
		}), m = this.getContentStream();
		m.push.apply(m, Ko(v, {
			x: (n = t.x) !== null && n !== void 0 ? n : this.x,
			y: (i = t.y) !== null && i !== void 0 ? i : this.y,
			width: (o = t.width) !== null && o !== void 0 ? o : e.size().width,
			height: (l = t.height) !== null && l !== void 0 ? l : e.size().height,
			rotate: (h = t.rotate) !== null && h !== void 0 ? h : Ce(0),
			xSkew: (c = t.xSkew) !== null && c !== void 0 ? c : Ce(0),
			ySkew: (u = t.ySkew) !== null && u !== void 0 ? u : Ce(0),
			graphicsState: g
		}));
	}, r.prototype.drawPage = function(e, t) {
		var n, i, o, l, h;
		t === void 0 && (t = {}), G(e, "embeddedPage", [[Qo, "PDFEmbeddedPage"]]), ae(t.x, "options.x", ["number"]), ae(t.y, "options.y", ["number"]), ae(t.xScale, "options.xScale", ["number"]), ae(t.yScale, "options.yScale", ["number"]), ae(t.width, "options.width", ["number"]), ae(t.height, "options.height", ["number"]), ae(t.rotate, "options.rotate", [[Object, "Rotation"]]), ae(t.xSkew, "options.xSkew", [[Object, "Rotation"]]), ae(t.ySkew, "options.ySkew", [[Object, "Rotation"]]), Gt(t.opacity, "opacity.opacity", 0, 1), Ut(t.blendMode, "options.blendMode", $t);
		var c = this.node.newXObject("EmbeddedPdfPage", e.ref), u = this.maybeEmbedGraphicsState({
			opacity: t.opacity,
			blendMode: t.blendMode
		}), v = t.width !== void 0 ? t.width / e.width : t.xScale !== void 0 ? t.xScale : 1, g = t.height !== void 0 ? t.height / e.height : t.yScale !== void 0 ? t.yScale : 1, m = this.getContentStream();
		m.push.apply(m, hu(c, {
			x: (n = t.x) !== null && n !== void 0 ? n : this.x,
			y: (i = t.y) !== null && i !== void 0 ? i : this.y,
			xScale: v,
			yScale: g,
			rotate: (o = t.rotate) !== null && o !== void 0 ? o : Ce(0),
			xSkew: (l = t.xSkew) !== null && l !== void 0 ? l : Ce(0),
			ySkew: (h = t.ySkew) !== null && h !== void 0 ? h : Ce(0),
			graphicsState: u
		}));
	}, r.prototype.drawSvgPath = function(e, t) {
		var n, i, o, l, h, c, u, v, g;
		t === void 0 && (t = {}), G(e, "path", ["string"]), ae(t.x, "options.x", ["number"]), ae(t.y, "options.y", ["number"]), ae(t.scale, "options.scale", ["number"]), ae(t.rotate, "options.rotate", [[Object, "Rotation"]]), ae(t.borderWidth, "options.borderWidth", ["number"]), ae(t.color, "options.color", [[Object, "Color"]]), Gt(t.opacity, "opacity.opacity", 0, 1), ae(t.borderColor, "options.borderColor", [[Object, "Color"]]), ae(t.borderDashArray, "options.borderDashArray", [Array]), ae(t.borderDashPhase, "options.borderDashPhase", ["number"]), Ut(t.borderLineCap, "options.borderLineCap", Dr), Gt(t.borderOpacity, "options.borderOpacity", 0, 1), Ut(t.blendMode, "options.blendMode", $t);
		var m = this.maybeEmbedGraphicsState({
			opacity: t.opacity,
			borderOpacity: t.borderOpacity,
			blendMode: t.blendMode
		});
		!("color" in t) && !("borderColor" in t) && (t.borderColor = it(0, 0, 0));
		var y = this.getContentStream();
		y.push.apply(y, pu(e, {
			x: (n = t.x) !== null && n !== void 0 ? n : this.x,
			y: (i = t.y) !== null && i !== void 0 ? i : this.y,
			scale: t.scale,
			rotate: (o = t.rotate) !== null && o !== void 0 ? o : Ce(0),
			color: (l = t.color) !== null && l !== void 0 ? l : void 0,
			borderColor: (h = t.borderColor) !== null && h !== void 0 ? h : void 0,
			borderWidth: (c = t.borderWidth) !== null && c !== void 0 ? c : 0,
			borderDashArray: (u = t.borderDashArray) !== null && u !== void 0 ? u : void 0,
			borderDashPhase: (v = t.borderDashPhase) !== null && v !== void 0 ? v : void 0,
			borderLineCap: (g = t.borderLineCap) !== null && g !== void 0 ? g : void 0,
			graphicsState: m
		}));
	}, r.prototype.drawLine = function(e) {
		var t, n, i, o, l;
		G(e.start, "options.start", [[Object, "{ x: number, y: number }"]]), G(e.end, "options.end", [[Object, "{ x: number, y: number }"]]), G(e.start.x, "options.start.x", ["number"]), G(e.start.y, "options.start.y", ["number"]), G(e.end.x, "options.end.x", ["number"]), G(e.end.y, "options.end.y", ["number"]), ae(e.thickness, "options.thickness", ["number"]), ae(e.color, "options.color", [[Object, "Color"]]), ae(e.dashArray, "options.dashArray", [Array]), ae(e.dashPhase, "options.dashPhase", ["number"]), Ut(e.lineCap, "options.lineCap", Dr), Gt(e.opacity, "opacity.opacity", 0, 1), Ut(e.blendMode, "options.blendMode", $t);
		var h = this.maybeEmbedGraphicsState({
			borderOpacity: e.opacity,
			blendMode: e.blendMode
		});
		"color" in e || (e.color = it(0, 0, 0));
		var c = this.getContentStream();
		c.push.apply(c, cu({
			start: e.start,
			end: e.end,
			thickness: (t = e.thickness) !== null && t !== void 0 ? t : 1,
			color: (n = e.color) !== null && n !== void 0 ? n : void 0,
			dashArray: (i = e.dashArray) !== null && i !== void 0 ? i : void 0,
			dashPhase: (o = e.dashPhase) !== null && o !== void 0 ? o : void 0,
			lineCap: (l = e.lineCap) !== null && l !== void 0 ? l : void 0,
			graphicsState: h
		}));
	}, r.prototype.drawRectangle = function(e) {
		var t, n, i, o, l, h, c, u, v, g, m, y, k;
		e === void 0 && (e = {}), ae(e.x, "options.x", ["number"]), ae(e.y, "options.y", ["number"]), ae(e.width, "options.width", ["number"]), ae(e.height, "options.height", ["number"]), ae(e.rotate, "options.rotate", [[Object, "Rotation"]]), ae(e.xSkew, "options.xSkew", [[Object, "Rotation"]]), ae(e.ySkew, "options.ySkew", [[Object, "Rotation"]]), ae(e.borderWidth, "options.borderWidth", ["number"]), ae(e.color, "options.color", [[Object, "Color"]]), Gt(e.opacity, "opacity.opacity", 0, 1), ae(e.borderColor, "options.borderColor", [[Object, "Color"]]), ae(e.borderDashArray, "options.borderDashArray", [Array]), ae(e.borderDashPhase, "options.borderDashPhase", ["number"]), Ut(e.borderLineCap, "options.borderLineCap", Dr), Gt(e.borderOpacity, "options.borderOpacity", 0, 1), Ut(e.blendMode, "options.blendMode", $t);
		var _ = this.maybeEmbedGraphicsState({
			opacity: e.opacity,
			borderOpacity: e.borderOpacity,
			blendMode: e.blendMode
		});
		!("color" in e) && !("borderColor" in e) && (e.color = it(0, 0, 0));
		var N = this.getContentStream();
		N.push.apply(N, Pr({
			x: (t = e.x) !== null && t !== void 0 ? t : this.x,
			y: (n = e.y) !== null && n !== void 0 ? n : this.y,
			width: (i = e.width) !== null && i !== void 0 ? i : 150,
			height: (o = e.height) !== null && o !== void 0 ? o : 100,
			rotate: (l = e.rotate) !== null && l !== void 0 ? l : Ce(0),
			xSkew: (h = e.xSkew) !== null && h !== void 0 ? h : Ce(0),
			ySkew: (c = e.ySkew) !== null && c !== void 0 ? c : Ce(0),
			borderWidth: (u = e.borderWidth) !== null && u !== void 0 ? u : 0,
			color: (v = e.color) !== null && v !== void 0 ? v : void 0,
			borderColor: (g = e.borderColor) !== null && g !== void 0 ? g : void 0,
			borderDashArray: (m = e.borderDashArray) !== null && m !== void 0 ? m : void 0,
			borderDashPhase: (y = e.borderDashPhase) !== null && y !== void 0 ? y : void 0,
			graphicsState: _,
			borderLineCap: (k = e.borderLineCap) !== null && k !== void 0 ? k : void 0
		}));
	}, r.prototype.drawSquare = function(e) {
		e === void 0 && (e = {});
		var t = e.size;
		ae(t, "size", ["number"]), this.drawRectangle(ze(ze({}, e), {
			width: t,
			height: t
		}));
	}, r.prototype.drawEllipse = function(e) {
		var t, n, i, o, l, h, c, u, v, g, m;
		e === void 0 && (e = {}), ae(e.x, "options.x", ["number"]), ae(e.y, "options.y", ["number"]), ae(e.xScale, "options.xScale", ["number"]), ae(e.yScale, "options.yScale", ["number"]), ae(e.rotate, "options.rotate", [[Object, "Rotation"]]), ae(e.color, "options.color", [[Object, "Color"]]), Gt(e.opacity, "opacity.opacity", 0, 1), ae(e.borderColor, "options.borderColor", [[Object, "Color"]]), Gt(e.borderOpacity, "options.borderOpacity", 0, 1), ae(e.borderWidth, "options.borderWidth", ["number"]), ae(e.borderDashArray, "options.borderDashArray", [Array]), ae(e.borderDashPhase, "options.borderDashPhase", ["number"]), Ut(e.borderLineCap, "options.borderLineCap", Dr), Ut(e.blendMode, "options.blendMode", $t);
		var y = this.maybeEmbedGraphicsState({
			opacity: e.opacity,
			borderOpacity: e.borderOpacity,
			blendMode: e.blendMode
		});
		!("color" in e) && !("borderColor" in e) && (e.color = it(0, 0, 0));
		var k = this.getContentStream();
		k.push.apply(k, Fi({
			x: (t = e.x) !== null && t !== void 0 ? t : this.x,
			y: (n = e.y) !== null && n !== void 0 ? n : this.y,
			xScale: (i = e.xScale) !== null && i !== void 0 ? i : 100,
			yScale: (o = e.yScale) !== null && o !== void 0 ? o : 100,
			rotate: (l = e.rotate) !== null && l !== void 0 ? l : void 0,
			color: (h = e.color) !== null && h !== void 0 ? h : void 0,
			borderColor: (c = e.borderColor) !== null && c !== void 0 ? c : void 0,
			borderWidth: (u = e.borderWidth) !== null && u !== void 0 ? u : 0,
			borderDashArray: (v = e.borderDashArray) !== null && v !== void 0 ? v : void 0,
			borderDashPhase: (g = e.borderDashPhase) !== null && g !== void 0 ? g : void 0,
			borderLineCap: (m = e.borderLineCap) !== null && m !== void 0 ? m : void 0,
			graphicsState: y
		}));
	}, r.prototype.drawCircle = function(e) {
		e === void 0 && (e = {});
		var t = e.size, n = t === void 0 ? 100 : t;
		ae(n, "size", ["number"]), this.drawEllipse(ze(ze({}, e), {
			xScale: n,
			yScale: n
		}));
	}, r.prototype.setOrEmbedFont = function(e) {
		var t = this.font, n = this.fontKey;
		return e ? this.setFont(e) : this.getFont(), {
			oldFont: t,
			oldFontKey: n,
			newFont: this.font,
			newFontKey: this.fontKey
		};
	}, r.prototype.getFont = function() {
		if (!this.font || !this.fontKey) {
			var e = this.doc.embedStandardFont(fn.Helvetica);
			this.setFont(e);
		}
		return [this.font, this.fontKey];
	}, r.prototype.resetFont = function() {
		this.font = void 0, this.fontKey = void 0;
	}, r.prototype.getContentStream = function(e) {
		return e === void 0 && (e = !0), e && this.contentStream ? this.contentStream : (this.contentStream = this.createContentStream(), this.contentStreamRef = this.doc.context.register(this.contentStream), this.node.addContentStream(this.contentStreamRef), this.contentStream);
	}, r.prototype.createContentStream = function() {
		for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
		var n = this.doc.context.obj({});
		return Jr.of(n, e);
	}, r.prototype.maybeEmbedGraphicsState = function(e) {
		var t = e.opacity, n = e.borderOpacity, i = e.blendMode;
		if (!(t === void 0 && n === void 0 && i === void 0)) {
			var o = this.doc.context.obj({
				Type: "ExtGState",
				ca: t,
				CA: n,
				BM: i
			});
			return this.node.newExtGState("GS", o);
		}
	}, r.prototype.scaleAnnot = function(e, t, n) {
		for (var i = [
			"RD",
			"CL",
			"Vertices",
			"QuadPoints",
			"L",
			"Rect"
		], o = 0, l = i.length; o < l; o++) {
			var h = e.lookup(O.of(i[o]));
			h instanceof tt && h.scalePDFNumbers(t, n);
		}
		var c = e.lookup(O.of("InkList"));
		if (c instanceof tt) for (var o = 0, l = c.size(); o < l; o++) {
			var u = c.lookup(o);
			u instanceof tt && u.scalePDFNumbers(t, n);
		}
	}, r.of = function(e, t, n) {
		return new r(e, t, n);
	}, r.create = function(e) {
		G(e, "doc", [[Zt, "PDFDocument"]]);
		var t = lt.of(-1), n = rr.withContextAndParent(e.context, t);
		return new r(n, e.context.register(n), e);
	}, r;
})(), Pn = (function(r) {
	le(e, r);
	function e(t, n, i) {
		var o = r.call(this, t, n, i) || this;
		return G(t, "acroButton", [[ei, "PDFAcroPushButton"]]), o.acroField = t, o;
	}
	return e.prototype.setImage = function(t, n) {
		n === void 0 && (n = ur.Center);
		for (var i = this.acroField.getWidgets(), o = 0, l = i.length; o < l; o++) {
			var h = i[o], c = this.createImageAppearanceStream(h, t, n);
			this.updateWidgetAppearances(h, { normal: c });
		}
		this.markAsClean();
	}, e.prototype.setFontSize = function(t) {
		Xn(t, "fontSize"), this.acroField.setFontSize(t), this.markAsDirty();
	}, e.prototype.addToPage = function(t, n, i) {
		var o, l, h, c, u, v, g, m, y, k, _;
		ae(t, "text", ["string"]), ae(n, "page", [[Lt, "PDFPage"]]), Ir(i);
		var N = this.createWidget({
			x: ((o = i?.x) !== null && o !== void 0 ? o : 0) - ((l = i?.borderWidth) !== null && l !== void 0 ? l : 0) / 2,
			y: ((h = i?.y) !== null && h !== void 0 ? h : 0) - ((c = i?.borderWidth) !== null && c !== void 0 ? c : 0) / 2,
			width: (u = i?.width) !== null && u !== void 0 ? u : 100,
			height: (v = i?.height) !== null && v !== void 0 ? v : 50,
			textColor: (g = i?.textColor) !== null && g !== void 0 ? g : it(0, 0, 0),
			backgroundColor: (m = i?.backgroundColor) !== null && m !== void 0 ? m : it(.75, .75, .75),
			borderColor: i?.borderColor,
			borderWidth: (y = i?.borderWidth) !== null && y !== void 0 ? y : 0,
			rotate: (k = i?.rotate) !== null && k !== void 0 ? k : Ce(0),
			caption: t,
			hidden: i?.hidden,
			page: n.ref
		}), T = this.doc.context.register(N.dict);
		this.acroField.addWidget(T);
		var B = (_ = i?.font) !== null && _ !== void 0 ? _ : this.doc.getForm().getDefaultFont();
		this.updateWidgetAppearance(N, B), n.node.addAnnot(T);
	}, e.prototype.needsAppearancesUpdate = function() {
		var t;
		if (this.isDirty()) return !0;
		for (var n = this.acroField.getWidgets(), i = 0, o = n.length; i < o; i++) if (!(((t = n[i].getAppearances()) === null || t === void 0 ? void 0 : t.normal) instanceof It)) return !0;
		return !1;
	}, e.prototype.defaultUpdateAppearances = function(t) {
		G(t, "font", [[Mt, "PDFFont"]]), this.updateAppearances(t);
	}, e.prototype.updateAppearances = function(t, n) {
		G(t, "font", [[Mt, "PDFFont"]]), ae(n, "provider", [Function]);
		for (var i = this.acroField.getWidgets(), o = 0, l = i.length; o < l; o++) {
			var h = i[o];
			this.updateWidgetAppearance(h, t, n);
		}
	}, e.prototype.updateWidgetAppearance = function(t, n, i) {
		var o = Nr((i ?? Nu)(this, t, n));
		this.updateWidgetAppearanceWithFont(t, n, o);
	}, e.of = function(t, n, i) {
		return new e(t, n, i);
	}, e;
})(_r);
const Zu = 274;
function ta(r) {
	return r.length > 2 && r[0] === 255 && r[1] === 216;
}
function $o(r) {
	return r.length >= 8 && r[0] === 137 && r[1] === 80 && r[2] === 78 && r[3] === 71;
}
function el(r, e, t) {
	return t >= 5 && t <= 8 ? {
		width: e,
		height: r
	} : {
		width: r,
		height: e
	};
}
function tl(r) {
	if (!ta(r)) return null;
	let e = 2, t = 1;
	for (; e + 3 < r.length;) {
		const n = Yu(r, e);
		if (!n || n.marker === 217) return null;
		if (n.marker === 225 && (t = eh(r, n.start, n.length) ?? t), $u(n.marker)) return Ju(r, n, t);
		e = n.next;
	}
	return null;
}
function Hu(r) {
	if (!$o(r) || r.length < 24) return null;
	const e = new DataView(r.buffer, r.byteOffset + 16, 8), t = e.getUint32(0), n = e.getUint32(4);
	return t === 0 || n === 0 ? null : {
		width: t,
		height: n
	};
}
function Gu(r) {
	if (r.length < 30 || vi(r, 0) !== "RIFF" || vi(r, 8) !== "WEBP") return null;
	const e = vi(r, 12);
	return e === "VP8X" ? nh(r) : e === "VP8 " ? ih(r) : e === "VP8L" ? ah(r) : null;
}
async function Xu(r, e) {
	const t = Math.min(Math.max(0, r.size), e);
	return t === 0 ? /* @__PURE__ */ new Uint8Array() : new Uint8Array(await r.slice(0, t).arrayBuffer());
}
function Yu(r, e) {
	if (r[e] !== 255) return null;
	let t = e, n = r[t + 1] ?? 0;
	for (; n === 255 && t + 3 < r.length;) t += 1, n = r[t + 1] ?? 0;
	if (Qu(n)) return {
		next: t + 2,
		marker: n,
		start: t,
		length: 0
	};
	const i = Ci(r, t + 2);
	return i < 2 || t + 2 + i > r.length ? null : {
		next: t + 2 + i,
		marker: n,
		start: t + 4,
		length: i - 2
	};
}
function Ju(r, e, t) {
	if (e.length < 6) return null;
	const n = Ci(r, e.start + 3), i = Ci(r, e.start + 1);
	return n < 1 || i < 1 ? null : {
		width: n,
		height: i,
		orientation: t,
		bits: r[e.start] ?? 0,
		components: r[e.start + 5] ?? 0
	};
}
function Qu(r) {
	return r === 216 || r === 217 || r === 1 || r >= 208 && r <= 215;
}
function $u(r) {
	return r >= 192 && r <= 207 && r !== 196 && r !== 200 && r !== 204;
}
function Ci(r, e) {
	return (r[e] ?? 0) << 8 | (r[e + 1] ?? 0);
}
function vi(r, e) {
	return String.fromCharCode(r[e] ?? 0, r[e + 1] ?? 0, r[e + 2] ?? 0, r[e + 3] ?? 0);
}
function eh(r, e, t) {
	try {
		return t < 16 || !th(r, e) ? null : rh(r, e + 6, t - 6);
	} catch {
		return null;
	}
}
function th(r, e) {
	return r[e] === 69 && r[e + 1] === 120 && r[e + 2] === 105 && r[e + 3] === 102 && r[e + 4] === 0 && r[e + 5] === 0;
}
function rh(r, e, t) {
	const n = new DataView(r.buffer, r.byteOffset + e, t), i = n.getUint16(0) === 18761;
	if (!i && n.getUint16(0) !== 19789 || n.getUint16(2, i) !== 42) return null;
	const o = n.getUint32(4, i), l = n.getUint16(o, i);
	for (let h = 0; h < l; h += 1) {
		const c = o + 2 + h * 12;
		if (n.getUint16(c, i) !== Zu) continue;
		const u = n.getUint16(c + 8, i);
		return u >= 1 && u <= 8 ? u : 1;
	}
	return null;
}
function nh(r) {
	const e = 1 + ((r[24] ?? 0) | (r[25] ?? 0) << 8 | (r[26] ?? 0) << 16), t = 1 + ((r[27] ?? 0) | (r[28] ?? 0) << 8 | (r[29] ?? 0) << 16);
	return e <= 1 || t <= 1 ? null : {
		width: e,
		height: t
	};
}
function ih(r) {
	const e = Ra(r, 26) & 16383, t = Ra(r, 28) & 16383;
	return e === 0 || t === 0 ? null : {
		width: e,
		height: t
	};
}
function ah(r) {
	if (r[20] !== 47) return null;
	const e = (r[21] ?? 0) | (r[22] ?? 0) << 8 | (r[23] ?? 0) << 16 | (r[24] ?? 0) << 24;
	return {
		width: (e & 16383) + 1,
		height: (e >> 14 & 16383) + 1
	};
}
function Ra(r, e) {
	return (r[e] ?? 0) | (r[e + 1] ?? 0) << 8;
}
const oh = 1920, lh = .72, Zn = .92, rl = {
	mode: "original",
	pageSize: "Original",
	orientation: "auto",
	marginMm: 0
}, Ti = 72 / 25.4, fh = {
	width: 210,
	height: 297
}, sh = {
	width: 215.9,
	height: 279.4
};
function uh(r, e, t, n) {
	const i = el(r, e, t);
	if (i.width < 1 || i.height < 1) throw new Error("Image has no pixels");
	const o = hh(i.width, i.height, n), l = ch(o.width, o.height, n.marginMm), h = ph(t, vh(dh(i.width, i.height, o.width - l * 2, o.height - l * 2), l));
	return {
		pageWidth: o.width,
		pageHeight: o.height,
		...h
	};
}
function hh(r, e, t) {
	if (t.pageSize === "Original") return {
		width: r,
		height: e
	};
	const n = t.pageSize === "Letter" ? sh : fh, i = t.orientation === "landscape" || t.orientation === "auto" && r > e;
	return {
		width: (i ? n.height : n.width) * Ti,
		height: (i ? n.width : n.height) * Ti
	};
}
function ch(r, e, t) {
	const n = Math.max(0, t) * Ti;
	return n * 2 + 1 >= r || n * 2 + 1 >= e ? 0 : n;
}
function dh(r, e, t, n) {
	const i = Math.min(t / r, n / e), o = r * i, l = e * i;
	return {
		x: (t - o) / 2,
		y: (n - l) / 2,
		width: o,
		height: l
	};
}
function vh(r, e) {
	return {
		x: r.x + e,
		y: r.y + e,
		width: r.width,
		height: r.height
	};
}
function ph(r, e) {
	return r === 6 ? {
		x: e.x,
		y: e.y + e.height,
		width: e.height,
		height: e.width,
		rotate: -90
	} : r === 8 ? {
		x: e.x + e.width,
		y: e.y,
		width: e.height,
		height: e.width,
		rotate: 90
	} : r === 3 ? {
		x: e.x + e.width,
		y: e.y + e.height,
		width: e.width,
		height: e.height,
		rotate: 180
	} : {
		x: e.x,
		y: e.y,
		width: e.width,
		height: e.height,
		rotate: 0
	};
}
async function gh(r, e, t) {
	const n = await bh(r, e);
	try {
		return await wh(n, t);
	} finally {
		n.close();
	}
}
async function bh(r, e) {
	const t = e ? await yh(r, e) : null;
	if (t) return createImageBitmap(r, t);
	const n = await createImageBitmap(r, { imageOrientation: "from-image" });
	if (!e) return n;
	const i = nl(n.width, n.height, e);
	return i ? (n.close(), createImageBitmap(r, i)) : n;
}
async function yh(r, e) {
	const t = mh(await Xu(r, 2097152));
	return t ? nl(t.width, t.height, e) : null;
}
function mh(r) {
	if (ta(r)) {
		const e = tl(r);
		return e ? el(e.width, e.height, e.orientation) : null;
	}
	return Hu(r) ?? Gu(r);
}
function nl(r, e, t) {
	const n = Math.max(r, e);
	if (n <= t || r < 1 || e < 1) return null;
	const i = t / n;
	return {
		resizeWidth: Math.max(1, Math.round(r * i)),
		resizeHeight: Math.max(1, Math.round(e * i)),
		resizeQuality: "medium",
		imageOrientation: "from-image"
	};
}
async function wh(r, e) {
	const t = new OffscreenCanvas(r.width, r.height), n = t.getContext("2d", { alpha: !1 });
	if (!n) throw new Error("Canvas is not available in this browser");
	return n.fillStyle = "#ffffff", n.fillRect(0, 0, r.width, r.height), n.drawImage(r, 0, 0), t.convertToBlob({
		type: "image/jpeg",
		quality: e
	});
}
async function il(r, e, t) {
	const n = await Fh(r, e, t.mode), i = uh(n.image.width, n.image.height, n.orientation, t);
	r.addPage([i.pageWidth, i.pageHeight]).drawImage(n.image, {
		x: i.x,
		y: i.y,
		width: i.width,
		height: i.height,
		rotate: Ce(i.rotate)
	});
}
async function Sh(r, e) {
	if (r.length === 0) throw new Error("No images to convert");
	const t = await Zt.create();
	for (const [n, i] of r.entries()) await kh(t, i, e, n);
	return t.save();
}
async function kh(r, e, t, n) {
	if (e.byteLength === 0) throw new Error(`Image ${n + 1} is empty`);
	try {
		await il(r, e, t);
	} catch (i) {
		const o = i instanceof Error ? i.message : "Unknown error";
		throw new Error(`Could not add image ${n + 1}: ${o}`);
	}
}
async function Fh(r, e, t) {
	return t === "compressed" ? sn(r, e, oh, lh) : _h(r, e);
}
async function _h(r, e) {
	return ta(e) ? xh(r, e) : $o(e) ? Eh(r, e) : sn(r, e, null, Zn);
}
async function xh(r, e) {
	const t = tl(e)?.orientation ?? 1;
	if (!Ch(t)) return sn(r, e, null, Zn);
	try {
		return {
			image: await r.embedJpg(al(e)),
			orientation: t
		};
	} catch {
		return sn(r, e, null, Zn);
	}
}
async function Eh(r, e) {
	try {
		return {
			image: await r.embedPng(al(e)),
			orientation: 1
		};
	} catch {
		return sn(r, e, null, Zn);
	}
}
async function sn(r, e, t, n) {
	const i = await gh(Th(e), t, n), o = new Uint8Array(await i.arrayBuffer());
	return {
		image: await r.embedJpg(o),
		orientation: 1
	};
}
function Ch(r) {
	return r === 1 || r === 3 || r === 6 || r === 8;
}
function Th(r) {
	const e = new ArrayBuffer(r.byteLength);
	return new Uint8Array(e).set(r), new Blob([e]);
}
function al(r) {
	return r.byteOffset === 0 && r.byteLength === r.buffer.byteLength ? r : r.slice();
}
var Ah = class {
	async process(r, e) {
		try {
			const t = await Sh([new Uint8Array(r)], rl);
			return t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength);
		} catch (t) {
			const n = t instanceof Error ? t.message : "Unknown error";
			throw new Error(`Failed to convert image ${e} to PDF: ${n}`);
		}
	}
}, Dh = class {
	async process(r, e) {
		const t = await Zt.create();
		try {
			const n = await t.embedFont(fn.Helvetica), i = new TextDecoder("utf-8").decode(r), o = 595.28, l = 841.89, h = 50, c = 12, u = c * 1.5, v = 495.28, g = i.split(/\r?\n/), m = [];
			for (const _ of g) {
				if (_.trim() === "") {
					m.push("");
					continue;
				}
				const N = _.split(" ");
				let T = "";
				for (let B = 0; B < N.length; B++) {
					const C = N[B], R = T ? `${T} ${C}` : C;
					n.widthOfTextAtSize(R, c) > v ? T ? (m.push(T), T = C) : (m.push(C), T = "") : T = R;
				}
				T && m.push(T);
			}
			const y = Math.floor(741.89 / u);
			for (let _ = 0; _ < m.length; _ += y) {
				const N = t.addPage([o, l]), T = m.slice(_, _ + y);
				let B = 779.89;
				for (const C of T) N.drawText(C, {
					x: h,
					y: B,
					size: c,
					font: n,
					color: it(0, 0, 0)
				}), B -= u;
			}
			m.length === 0 && t.addPage([o, l]);
			const k = await t.save({ useObjectStreams: !1 });
			return k.buffer.slice(k.byteOffset, k.byteOffset + k.byteLength);
		} catch (n) {
			throw console.error("Text processing failed for file:", e, n), /* @__PURE__ */ new Error(`Failed to convert text file ${e} to PDF`);
		}
	}
}, Oh = class {
	async process(r) {
		return r;
	}
}, Rh = class {
	getProcessor(r) {
		return r === "image" ? new Ah() : r === "text" ? new Dh() : new Oh();
	}
	async processFiles(r) {
		const e = [];
		for (const t of r) {
			console.log(`Orchestrator: Routing ${t.name} (type: ${t.type || "pdf"}) to specific processor.`);
			const n = await this.getProcessor(t.type).process(t.buffer, t.name);
			e.push({
				buffer: n,
				name: t.name
			});
		}
		return e;
	}
};
self.onmessage = async (r) => {
	const { type: e, payload: t, id: n } = r.data;
	console.log(`Worker received: ${e}`, n);
	try {
		switch (e) {
			case "merge": {
				console.log("Worker starting merge...");
				const i = await Mh(t);
				console.log("Worker merge result:", i.success), i.success && i.data ? self.postMessage({
					id: n,
					type: "merge",
					result: i
				}, [i.data]) : self.postMessage({
					id: n,
					type: "merge",
					result: i
				});
				break;
			}
			case "getPageCount": {
				console.log("Worker getting page count...");
				const i = await Uh(t);
				console.log("Worker page count result:", i.success, i.pageCount), self.postMessage({
					id: n,
					type: "getPageCount",
					result: i
				});
				break;
			}
			default: console.warn("Worker unknown message type:", e), self.postMessage({
				id: n,
				type: e,
				result: {
					success: !1,
					error: `Unknown message type: ${e}`
				}
			});
		}
	} catch (i) {
		console.error("Worker top-level error:", i), self.postMessage({
			id: n,
			type: e,
			result: {
				success: !1,
				error: i instanceof Error ? i.message : "Unknown worker error occurred"
			}
		});
	}
};
async function Ph(r, e) {
	const t = new Rh();
	for (const n of e) {
		const i = n.type === "image" ? await Bh(r, n.buffer, n.name) : await zh(r, t, n);
		if (i) return i;
	}
	return null;
}
async function zh(r, e, t) {
	const [n] = await e.processFiles([{
		buffer: t.buffer,
		name: t.name,
		type: t.type
	}]);
	return n ? Nh(r, n.buffer, n.name) : `Failed to process "${t.name}"`;
}
async function Bh(r, e, t) {
	try {
		return await il(r, new Uint8Array(e), rl), null;
	} catch (n) {
		return `Failed to process "${t}": ${n instanceof Error ? n.message : "Unknown error"}`;
	}
}
async function Nh(r, e, t) {
	try {
		if (e.byteLength === 0) throw new Error("File buffer is empty");
		const n = await Ih(e, t), i = await r.embedPdf(n, n.getPageIndices());
		for (const o of i) r.addPage([o.width, o.height]).drawPage(o, {
			x: 0,
			y: 0,
			width: o.width,
			height: o.height
		});
		return null;
	} catch (n) {
		return n instanceof Error ? n.message : `Failed to process "${t}"`;
	}
}
async function Ih(r, e) {
	try {
		return await Zt.load(new Uint8Array(r));
	} catch (t) {
		const n = t instanceof Error ? t.message : String(t);
		throw n.toLowerCase().includes("encrypted") || n.toLowerCase().includes("password") ? /* @__PURE__ */ new Error(`"${e}" is password protected. Please remove the password and try again.`) : /* @__PURE__ */ new Error(`Failed to load "${e}". standard PDF library could not open it (Error: ${n})`);
	}
}
async function Mh(r) {
	const { files: e } = r;
	if (e.length === 0) return {
		success: !1,
		error: "No files to merge"
	};
	try {
		const t = await Zt.create(), n = await Ph(t, e);
		if (n) return {
			success: !1,
			error: n
		};
		const i = await t.save({
			useObjectStreams: !1,
			addDefaultPage: !1
		});
		return {
			success: !0,
			data: i.buffer.slice(i.byteOffset, i.byteOffset + i.byteLength),
			pageCount: t.getPageCount()
		};
	} catch (t) {
		return console.error("Merge process fatal error:", t), {
			success: !1,
			error: t instanceof Error ? t.message : "PDF merge failed unexpectedly"
		};
	}
}
async function Uh(r) {
	if (r.type === "image") return {
		success: !0,
		pageCount: 1
	};
	if (r.type === "text") return {
		success: !0,
		pageCount: 1
	};
	try {
		return {
			success: !0,
			pageCount: (await Zt.load(new Uint8Array(r.buffer), { ignoreEncryption: !0 })).getPageCount()
		};
	} catch (e) {
		const t = e instanceof Error ? e.message : "Unknown error";
		return t.includes("encrypt") ? {
			success: !1,
			error: "PDF is encrypted"
		} : {
			success: !1,
			error: `Failed to read PDF: ${t}`
		};
	}
}

//# sourceMappingURL=pdfWorker-kPTjCMBi.js.map