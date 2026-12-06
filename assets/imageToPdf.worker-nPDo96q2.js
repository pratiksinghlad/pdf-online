function p(t) {
	return t.length > 2 && t[0] === 255 && t[1] === 216;
}
function P(t) {
	return t.length >= 8 && t[0] === 137 && t[1] === 80 && t[2] === 78 && t[3] === 71;
}
function U(t, e, n) {
	return n >= 5 && n <= 8 ? {
		width: e,
		height: t
	} : {
		width: t,
		height: e
	};
}
function m(t) {
	if (!p(t)) return null;
	let e = 2, n = 1;
	for (; e + 3 < t.length;) {
		const r = N(t, e);
		if (!r || r.marker === 217) return null;
		if (r.marker === 225 && (n = V(t, r.start, r.length) ?? n), q(r.marker)) return W(t, r, n);
		e = r.next;
	}
	return null;
}
function G(t) {
	if (!P(t) || t.length < 24) return null;
	const e = new DataView(t.buffer, t.byteOffset + 16, 8), n = e.getUint32(0), r = e.getUint32(4);
	return n === 0 || r === 0 ? null : {
		width: n,
		height: r
	};
}
function _(t) {
	if (t.length < 30 || w(t, 0) !== "RIFF" || w(t, 8) !== "WEBP") return null;
	const e = w(t, 12);
	return e === "VP8X" ? K(t) : e === "VP8 " ? Q(t) : e === "VP8L" ? Y(t) : null;
}
async function y(t, e) {
	const n = Math.min(Math.max(0, t.size), e);
	return n === 0 ? /* @__PURE__ */ new Uint8Array() : new Uint8Array(await t.slice(0, n).arrayBuffer());
}
function N(t, e) {
	if (t[e] !== 255) return null;
	let n = e, r = t[n + 1] ?? 0;
	for (; r === 255 && n + 3 < t.length;) n += 1, r = t[n + 1] ?? 0;
	if (X(r)) return {
		next: n + 2,
		marker: r,
		start: n,
		length: 0
	};
	const i = S(t, n + 2);
	return i < 2 || n + 2 + i > t.length ? null : {
		next: n + 2 + i,
		marker: r,
		start: n + 4,
		length: i - 2
	};
}
function W(t, e, n) {
	if (e.length < 6) return null;
	const r = S(t, e.start + 3), i = S(t, e.start + 1);
	return r < 1 || i < 1 ? null : {
		width: r,
		height: i,
		orientation: n,
		bits: t[e.start] ?? 0,
		components: t[e.start + 5] ?? 0
	};
}
function X(t) {
	return t === 216 || t === 217 || t === 1 || t >= 208 && t <= 215;
}
function q(t) {
	return t >= 192 && t <= 207 && t !== 196 && t !== 200 && t !== 204;
}
function S(t, e) {
	return (t[e] ?? 0) << 8 | (t[e + 1] ?? 0);
}
function w(t, e) {
	return String.fromCharCode(t[e] ?? 0, t[e + 1] ?? 0, t[e + 2] ?? 0, t[e + 3] ?? 0);
}
function V(t, e, n) {
	try {
		return n < 16 || !b(t, e) ? null : J(t, e + 6, n - 6);
	} catch {
		return null;
	}
}
function b(t, e) {
	return t[e] === 69 && t[e + 1] === 120 && t[e + 2] === 105 && t[e + 3] === 102 && t[e + 4] === 0 && t[e + 5] === 0;
}
function J(t, e, n) {
	const r = new DataView(t.buffer, t.byteOffset + e, n), i = r.getUint16(0) === 18761;
	if (!i && r.getUint16(0) !== 19789 || r.getUint16(2, i) !== 42) return null;
	const o = r.getUint32(4, i), a = r.getUint16(o, i);
	for (let c = 0; c < a; c += 1) {
		const h = o + 2 + c * 12;
		if (r.getUint16(h, i) !== 274) continue;
		const s = r.getUint16(h + 8, i);
		return s >= 1 && s <= 8 ? s : 1;
	}
	return null;
}
function K(t) {
	const e = 1 + ((t[24] ?? 0) | (t[25] ?? 0) << 8 | (t[26] ?? 0) << 16), n = 1 + ((t[27] ?? 0) | (t[28] ?? 0) << 8 | (t[29] ?? 0) << 16);
	return e <= 1 || n <= 1 ? null : {
		width: e,
		height: n
	};
}
function Q(t) {
	const e = T(t, 26) & 16383, n = T(t, 28) & 16383;
	return e === 0 || n === 0 ? null : {
		width: e,
		height: n
	};
}
function Y(t) {
	if (t[20] !== 47) return null;
	const e = (t[21] ?? 0) | (t[22] ?? 0) << 8 | (t[23] ?? 0) << 16 | (t[24] ?? 0) << 24;
	return {
		width: (e & 16383) + 1,
		height: (e >> 14 & 16383) + 1
	};
}
function T(t, e) {
	return (t[e] ?? 0) | (t[e + 1] ?? 0) << 8;
}
const I = 72 / 25.4, Z = {
	width: 210,
	height: 297
}, tt = {
	width: 215.9,
	height: 279.4
};
function et(t, e, n, r) {
	const i = U(t, e, n);
	if (i.width < 1 || i.height < 1) throw new Error("Image has no pixels");
	const o = nt(i.width, i.height, r), a = rt(o.width, o.height, r.marginMm), c = at(n, ot(it(i.width, i.height, o.width - a * 2, o.height - a * 2), a));
	return {
		pageWidth: o.width,
		pageHeight: o.height,
		...c
	};
}
function nt(t, e, n) {
	if (n.pageSize === "Original") return {
		width: t,
		height: e
	};
	const r = n.pageSize === "Letter" ? tt : Z, i = n.orientation === "landscape" || n.orientation === "auto" && t > e;
	return {
		width: (i ? r.height : r.width) * I,
		height: (i ? r.width : r.height) * I
	};
}
function rt(t, e, n) {
	const r = Math.max(0, n) * I;
	return r * 2 + 1 >= t || r * 2 + 1 >= e ? 0 : r;
}
function it(t, e, n, r) {
	const i = Math.min(n / t, r / e), o = t * i, a = e * i;
	return {
		x: (n - o) / 2,
		y: (r - a) / 2,
		width: o,
		height: a
	};
}
function ot(t, e) {
	return {
		x: t.x + e,
		y: t.y + e,
		width: t.width,
		height: t.height
	};
}
function at(t, e) {
	return t === 6 ? {
		x: e.x,
		y: e.y + e.height,
		width: e.height,
		height: e.width,
		rotate: -90
	} : t === 8 ? {
		x: e.x + e.width,
		y: e.y,
		width: e.height,
		height: e.width,
		rotate: 90
	} : t === 3 ? {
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
var ct = class {
	parts = [];
	offset = 0;
	nextId = 1;
	offsets = [0];
	pageIds = [];
	pagesId;
	catalogId;
	constructor() {
		this.pushAscii(`%PDF-1.4
`), this.pagesId = this.reserve(), this.catalogId = this.reserve();
	}
	addFilledJpeg(t, e, n) {
		const r = this.addStream(st(e), t), i = `q
${u(n.width)} 0 0 ${u(n.height)} 0 0 cm
/Im0 Do
Q
`, o = this.addStream("", new Blob([i])), a = {
			pageWidth: n.width,
			pageHeight: n.height,
			x: 0,
			y: 0,
			width: n.width,
			height: n.height,
			rotate: 0
		};
		this.pageIds.push(this.writePage(a, o, r));
	}
	addPage(t, e) {
		const n = et(t.storedWidth, t.storedHeight, t.orientation, e), r = t.smask ? this.addStream(ht(t), t.smask) : 0, i = this.addStream(ut(t, r), t.stream), o = ft(n), a = this.addStream("", new Blob([o]));
		this.pageIds.push(this.writePage(n, a, i));
	}
	finish() {
		const t = this.pageIds.map((n) => `${n} 0 R`).join(" ");
		this.writeObject(this.pagesId, `<< /Type /Pages /Kids [${t}] /Count ${this.pageIds.length} >>`), this.writeObject(this.catalogId, `<< /Type /Catalog /Pages ${this.pagesId} 0 R >>`);
		const e = this.offset;
		return this.pushAscii(lt(this.offsets, this.nextId, this.catalogId, e)), new Blob(this.parts, { type: "application/pdf" });
	}
	addStream(t, e) {
		const n = this.reserve(), r = t.length > 0 ? `${t} ` : "";
		return this.offsets[n] = this.offset, this.pushAscii(`${n} 0 obj
<< ${r}/Length ${e.size} >>
stream
`), this.parts.push(e), this.offset += e.size, this.pushAscii(`
endstream
endobj
`), n;
	}
	writePage(t, e, n) {
		const r = this.reserve(), i = `${u(t.pageWidth)} ${u(t.pageHeight)}`, o = `<< /Type /Page /Parent ${this.pagesId} 0 R /MediaBox [0 0 ${i}] /Contents ${e} 0 R /Resources << /XObject << /Im0 ${n} 0 R >> >> >>`;
		return this.writeObject(r, o), r;
	}
	writeObject(t, e) {
		this.offsets[t] = this.offset, this.pushAscii(`${t} 0 obj
${e}
endobj
`);
	}
	reserve() {
		const t = this.nextId;
		return this.nextId += 1, t;
	}
	pushAscii(t) {
		this.parts.push(t), this.offset += t.length;
	}
};
function st(t) {
	return [
		"/Type /XObject",
		"/Subtype /Image",
		`/Width ${Math.max(1, Math.round(t.width))}`,
		`/Height ${Math.max(1, Math.round(t.height))}`,
		"/ColorSpace /DeviceRGB",
		"/BitsPerComponent 8",
		"/Filter /DCTDecode"
	].join(" ");
}
function ut(t, e) {
	const n = [
		"/Type /XObject",
		"/Subtype /Image",
		`/Width ${t.storedWidth}`,
		`/Height ${t.storedHeight}`,
		`/ColorSpace /${t.colorSpace}`,
		`/BitsPerComponent ${t.bits}`,
		`/Filter /${t.filter}`
	];
	return t.decodeParms && n.push(`/DecodeParms << ${t.decodeParms} >>`), t.decode && n.push(`/Decode [${t.decode}]`), e > 0 && n.push(`/SMask ${e} 0 R`), n.join(" ");
}
function ht(t) {
	return [
		"/Type /XObject",
		"/Subtype /Image",
		`/Width ${t.storedWidth}`,
		`/Height ${t.storedHeight}`,
		"/ColorSpace /DeviceGray",
		"/BitsPerComponent 8",
		"/Filter /FlateDecode"
	].join(" ");
}
function ft(t) {
	const e = dt(t.rotate);
	return `q
${`1 0 0 1 ${u(t.x)} ${u(t.y)} cm
`}${e}${`${u(t.width)} 0 0 ${u(t.height)} 0 0 cm
`}/Im0 Do
Q
`;
}
function dt(t) {
	return t === -90 ? `0 -1 1 0 0 0 cm
` : t === 90 ? `0 1 -1 0 0 0 cm
` : t === 180 ? `-1 0 0 -1 0 0 cm
` : "";
}
function u(t) {
	const e = Math.round(t * 1e3) / 1e3;
	return Object.is(e, -0) ? "0" : String(e);
}
function lt(t, e, n, r) {
	let i = `xref
0 ${e}
`;
	i += M(0, "f", 65535);
	for (let o = 1; o < e; o += 1) i += M(t[o] ?? 0, "n", 0);
	return i += `trailer
<< /Size ${e} /Root ${n} 0 R >>
startxref
${r}
%%EOF
`, i;
}
function M(t, e, n) {
	return `${String(t).padStart(10, "0")} ${String(n).padStart(5, "0")} ${e} 
`;
}
const gt = 1920, pt = .72, mt = .92;
const wt = /* @__PURE__ */ new Set([
	1,
	3,
	6,
	8
]);
function E(t, e) {
	const n = yt(e.components);
	return !n || !wt.has(e.orientation) || e.bits !== 8 && e.bits !== 12 ? null : {
		storedWidth: e.width,
		storedHeight: e.height,
		orientation: e.orientation,
		stream: t,
		colorSpace: n,
		bits: e.bits,
		filter: "DCTDecode",
		decodeParms: null,
		decode: n === "DeviceCMYK" ? "1 0 1 0 1 0 1 0" : null,
		smask: null
	};
}
async function v(t) {
	const n = m(new Uint8Array(await t.slice(0, Math.min(t.size, 524288)).arrayBuffer())), r = n ? E(t, n) : null;
	if (!r) throw new Error("Could not read the converted image");
	return r;
}
async function R(t) {
	const e = await A(t.color), n = t.alpha ? await A(t.alpha) : null;
	return {
		storedWidth: t.width,
		storedHeight: t.height,
		orientation: 1,
		stream: e,
		colorSpace: t.colorSpace,
		bits: 8,
		filter: "FlateDecode",
		decodeParms: null,
		decode: null,
		smask: n
	};
}
function yt(t) {
	return t === 1 ? "DeviceGray" : t === 3 ? "DeviceRGB" : t === 4 ? "DeviceCMYK" : null;
}
async function A(t) {
	if (typeof CompressionStream != "function") throw new Error("This browser cannot compress image data");
	const e = St(t).stream().pipeThrough(new CompressionStream("deflate"));
	return new Response(e).blob();
}
function St(t) {
	const e = new ArrayBuffer(t.byteLength);
	return new Uint8Array(e).set(t), new Blob([e]);
}
async function x(t, e, n) {
	const r = await Pt(t, e);
	try {
		return await Ct(r, n);
	} finally {
		r.close();
	}
}
function It(t) {
	return createImageBitmap(t, {
		imageOrientation: "from-image",
		premultiplyAlpha: "none",
		colorSpaceConversion: "none"
	});
}
async function Pt(t, e) {
	const n = e ? await $t(t, e) : null;
	if (n) return createImageBitmap(t, n);
	const r = await createImageBitmap(t, { imageOrientation: "from-image" });
	if (!e) return r;
	const i = z(r.width, r.height, e);
	return i ? (r.close(), createImageBitmap(t, i)) : r;
}
async function $t(t, e) {
	const n = Dt(await y(t, 2097152));
	return n ? z(n.width, n.height, e) : null;
}
function Dt(t) {
	if (p(t)) {
		const e = m(t);
		return e ? U(e.width, e.height, e.orientation) : null;
	}
	return G(t) ?? _(t);
}
function z(t, e, n) {
	const r = Math.max(t, e);
	if (r <= n || t < 1 || e < 1) return null;
	const i = n / r;
	return {
		resizeWidth: Math.max(1, Math.round(t * i)),
		resizeHeight: Math.max(1, Math.round(e * i)),
		resizeQuality: "medium",
		imageOrientation: "from-image"
	};
}
async function Ct(t, e) {
	const n = new OffscreenCanvas(t.width, t.height), r = n.getContext("2d", { alpha: !1 });
	if (!r) throw new Error("Canvas is not available in this browser");
	return r.fillStyle = "#ffffff", r.fillRect(0, 0, t.width, t.height), r.drawImage(t, 0, 0), n.convertToBlob({
		type: "image/jpeg",
		quality: e
	});
}
const g = "This image is too large to re-encode. Save it as a JPEG, or choose Compress.";
async function Tt(t, e) {
	if (e.bitDepth === 8 && e.interlace === 0 && (e.colorType === 4 || e.colorType === 6)) try {
		return await Mt(t, e);
	} catch (n) {
		if (O(n)) throw n;
	}
	try {
		return await vt(t);
	} catch (n) {
		if (O(n)) throw n;
		return null;
	}
}
async function Mt(t, e) {
	F(e.width, e.height, e.colorType === 6 ? 4 : 2);
	const n = e.colorType === 6 ? 4 : 2, r = Rt(await xt(t, e, At(e, n)), e.width, e.height, n);
	return R({
		width: e.width,
		height: e.height,
		color: r.color,
		colorSpace: r.colorSpace,
		alpha: r.alpha
	});
}
async function vt(t) {
	const e = await It(t);
	try {
		F(e.width, e.height, 4);
		const n = Et((await Ut(e)).data, e.width * e.height);
		return R({
			width: e.width,
			height: e.height,
			color: n.rgb,
			colorSpace: "DeviceRGB",
			alpha: n.alpha
		});
	} finally {
		e.close();
	}
}
function F(t, e, n) {
	const r = t * e;
	if (t < 1 || e < 1 || !Number.isSafeInteger(r) || r > 4e7) throw new Error(g);
	if (r * n > 2e8) throw new Error(g);
}
function At(t, e) {
	return t.height * (t.width * e + 1);
}
async function xt(t, e, n) {
	if (typeof DecompressionStream != "function") throw new Error("This browser cannot read this PNG");
	return Ot(new Blob(e.ranges.map((r) => t.slice(r.start, r.end))).stream().pipeThrough(new DecompressionStream("deflate")), n);
}
async function Ot(t, e) {
	const n = t.getReader(), r = [];
	let i = 0;
	for (;;) {
		const o = await n.read();
		if (o.done) break;
		if (i += o.value.byteLength, i > e) throw await n.cancel(), /* @__PURE__ */ new Error(g);
		r.push(o.value);
	}
	return Bt(r, i);
}
function Bt(t, e) {
	const n = new Uint8Array(e);
	let r = 0;
	for (const i of t) n.set(i, r), r += i.byteLength;
	return n;
}
async function Ut(t) {
	const e = new OffscreenCanvas(t.width, t.height).getContext("2d", { alpha: !0 });
	if (!e) throw new Error("Canvas is not available in this browser");
	return e.drawImage(t, 0, 0), e.getImageData(0, 0, t.width, t.height);
}
function Et(t, e) {
	const n = new Uint8Array(e * 3), r = new Uint8Array(e);
	let i = !0;
	for (let o = 0; o < e; o += 1) {
		const a = o * 4;
		n[o * 3] = t[a] ?? 0, n[o * 3 + 1] = t[a + 1] ?? 0, n[o * 3 + 2] = t[a + 2] ?? 0;
		const c = t[a + 3] ?? 255;
		r[o] = c, c !== 255 && (i = !1);
	}
	return {
		rgb: n,
		alpha: i ? null : r
	};
}
function Rt(t, e, n, r) {
	const i = e * r;
	if (t.length !== n * (i + 1)) throw new Error("Could not read this PNG");
	const o = r === 4 ? 3 : r === 2 ? 1 : r, a = new Uint8Array(e * n * o), c = r === 4 || r === 2 ? new Uint8Array(e * n) : null;
	let h = new Uint8Array(i), s = new Uint8Array(i), D = !0;
	for (let l = 0; l < n; l += 1) {
		const C = l * (i + 1);
		zt({
			filter: t[C] ?? 0,
			src: t,
			srcOffset: C + 1,
			prior: h,
			current: s,
			bpp: r
		}), Ht({
			current: s,
			color: a,
			alpha: c,
			y: l,
			width: e,
			channels: r
		}) || (D = !1);
		const k = h;
		h = s, s = k;
	}
	return {
		color: a,
		alpha: D ? null : c,
		colorSpace: o === 1 ? "DeviceGray" : "DeviceRGB"
	};
}
function zt(t) {
	for (let e = 0; e < t.current.length; e += 1) t.current[e] = Ft(t, e);
}
function Ft(t, e) {
	const n = e >= t.bpp ? t.current[e - t.bpp] ?? 0 : 0, r = t.prior[e] ?? 0, i = e >= t.bpp ? t.prior[e - t.bpp] ?? 0 : 0, o = t.src[t.srcOffset + e] ?? 0;
	if (t.filter === 0) return o;
	if (t.filter === 1) return o + n & 255;
	if (t.filter === 2) return o + r & 255;
	if (t.filter === 3) return o + Math.floor((n + r) / 2) & 255;
	if (t.filter === 4) return o + jt(n, r, i) & 255;
	throw new Error("Could not read this PNG");
}
function jt(t, e, n) {
	const r = t + e - n, i = Math.abs(r - t), o = Math.abs(r - e), a = Math.abs(r - n);
	return i <= o && i <= a ? t : o <= a ? e : n;
}
function Ht(t) {
	return t.channels === 4 ? Lt(t) : t.channels === 2 ? kt(t) : (t.color.set(t.current, t.y * t.current.length), !0);
}
function Lt(t) {
	let e = !0;
	for (let n = 0; n < t.width; n += 1) {
		const r = n * 4, i = (t.y * t.width + n) * 3;
		t.color[i] = t.current[r] ?? 0, t.color[i + 1] = t.current[r + 1] ?? 0, t.color[i + 2] = t.current[r + 2] ?? 0;
		const o = t.current[r + 3] ?? 255;
		t.alpha && (t.alpha[t.y * t.width + n] = o), o !== 255 && (e = !1);
	}
	return e;
}
function kt(t) {
	let e = !0;
	for (let n = 0; n < t.width; n += 1) {
		t.color[t.y * t.width + n] = t.current[n * 2] ?? 0;
		const r = t.current[n * 2 + 1] ?? 255;
		t.alpha && (t.alpha[t.y * t.width + n] = r), r !== 255 && (e = !1);
	}
	return e;
}
function O(t) {
	return t instanceof Error && t.message === g;
}
const Gt = 1e5;
async function _t(t) {
	if (t.size < 8) return null;
	return P(new Uint8Array(await t.slice(0, 8).arrayBuffer())) ? Nt(t) : null;
}
async function Nt(t) {
	const e = Wt();
	let n = 8, r = 0;
	for (; n + 12 <= t.size && r < Gt;) {
		const i = await Xt(t, n);
		if (!i) return null;
		if (r += 1, i.type === "IHDR" && qt(e, await j(t, n + 8, 13)), i.type === "tRNS" && (e.hasTransparency = !0), i.type === "IDAT" && e.ranges.push({
			start: n + 8,
			end: n + 8 + i.length
		}), n += 12 + i.length, i.type === "IEND") return e.width > 0 ? e : null;
	}
	return null;
}
function Wt() {
	return {
		width: 0,
		height: 0,
		bitDepth: 0,
		colorType: 0,
		interlace: 1,
		ranges: [],
		hasTransparency: !1
	};
}
async function Xt(t, e) {
	const n = await j(t, e, 8);
	if (n.length < 8) return null;
	const r = new DataView(n.buffer, n.byteOffset, 4).getUint32(0);
	return e + 12 + r > t.size ? null : {
		length: r,
		type: String.fromCharCode(n[4] ?? 0, n[5] ?? 0, n[6] ?? 0, n[7] ?? 0)
	};
}
function qt(t, e) {
	if (e.length < 13) return;
	const n = new DataView(e.buffer, e.byteOffset, 13);
	t.width = n.getUint32(0), t.height = n.getUint32(4), t.bitDepth = e[8] ?? 0, t.colorType = e[9] ?? 0, t.interlace = e[12] ?? 1, ((e[10] ?? 1) !== 0 || (e[11] ?? 1) !== 0) && (t.width = 0);
}
async function j(t, e, n) {
	return new Uint8Array(await t.slice(e, e + n).arrayBuffer());
}
const Vt = /* @__PURE__ */ new Set([
	1,
	2,
	4,
	8,
	16
]);
async function bt(t, e) {
	if (t.size === 0) throw new Error("Image is empty");
	if (e === "compressed") return v(await x(t, gt, pt));
	return await Jt(t) || v(await x(t, null, mt));
}
async function Jt(t) {
	const e = await Kt(t);
	if (p(e)) return Qt(t, e);
	if (!P(e)) return null;
	const n = await _t(t);
	return !n || n.ranges.length === 0 ? null : Yt(t, n) ?? Tt(t, n);
}
async function Kt(t) {
	const e = await y(t, 262144);
	return !p(e) || m(e) ? e : y(t, Math.min(t.size, 8388608));
}
function Qt(t, e) {
	const n = m(e);
	return n ? E(t, n) : null;
}
function Yt(t, e) {
	if (!Zt(e)) return null;
	const n = e.colorType === 2 ? 3 : 1, r = new Blob(e.ranges.map((i) => t.slice(i.start, i.end)));
	return {
		storedWidth: e.width,
		storedHeight: e.height,
		orientation: 1,
		stream: r,
		colorSpace: n === 1 ? "DeviceGray" : "DeviceRGB",
		bits: e.bitDepth,
		filter: "FlateDecode",
		decodeParms: `/Predictor 15 /Colors ${n} /BitsPerComponent ${e.bitDepth} /Columns ${e.width}`,
		decode: null,
		smask: null
	};
}
function Zt(t) {
	return t.interlace !== 0 || t.hasTransparency || t.colorType !== 0 && t.colorType !== 2 ? !1 : Vt.has(t.bitDepth) && t.width > 0 && t.height > 0;
}
const H = self;
let f = null, B = Promise.resolve();
H.onmessage = (t) => {
	B = B.then(() => te(t.data)).catch(() => {});
};
async function te(t) {
	const e = ie(t);
	if (!e) {
		$("", "Invalid conversion request");
		return;
	}
	if (e.type === "start") {
		ee(e);
		return;
	}
	if (e.type === "page") {
		await ne(e);
		return;
	}
	re(e.id);
}
function ee(t) {
	f = {
		id: t.id,
		total: t.total,
		received: 0,
		layout: {
			mode: t.mode,
			pageSize: t.pageSize,
			orientation: t.orientation,
			marginMm: t.marginMm
		},
		assembler: new ct()
	}, d({
		id: t.id,
		type: "ack"
	});
}
async function ne(t) {
	const e = f;
	if (!(!e || e.id !== t.id)) {
		L(e, !1);
		try {
			const n = await bt(t.blob, e.layout.mode);
			e.assembler.addPage(n, e.layout), e.received += 1, d({
				id: e.id,
				type: "ack"
			});
		} catch (n) {
			f = null;
			const r = n instanceof Error ? n.message : "Unknown error";
			$(e.id, `Could not add image ${e.received + 1}: ${r}`);
		}
	}
}
function re(t) {
	const e = f;
	if (!e || e.id !== t) return;
	if (e.received !== e.total) {
		f = null, $(t, "Could not build the PDF");
		return;
	}
	L(e, !0);
	const n = e.assembler.finish();
	f = null, d({
		id: t,
		type: "done",
		blob: n
	});
}
function L(t, e) {
	const n = e ? 96 : 8 + Math.round(t.received / t.total * 84), r = e ? "Writing PDF…" : `Adding image ${t.received + 1} of ${t.total}…`;
	d({
		id: t.id,
		type: "progress",
		progress: n,
		message: r
	});
}
function $(t, e) {
	d({
		id: t,
		type: "error",
		message: e
	});
}
function d(t) {
	H.postMessage(t);
}
function ie(t) {
	if (!t || typeof t != "object") return null;
	const e = t;
	return typeof e.id != "string" || typeof e.type != "string" ? null : e.type === "finish" ? {
		type: "finish",
		id: e.id
	} : e.type === "page" ? oe(e) : e.type === "start" ? ae(e) : null;
}
function oe(t) {
	return !(t.blob instanceof Blob) || typeof t.id != "string" ? null : {
		type: "page",
		id: t.id,
		blob: t.blob
	};
}
function ae(t) {
	const e = t.id, n = t.total;
	return typeof e != "string" || typeof n != "number" || n < 1 || !Number.isFinite(n) ? null : {
		type: "start",
		id: e,
		total: n,
		mode: t.mode === "compressed" ? "compressed" : "original",
		pageSize: ce(t.pageSize),
		orientation: se(t.orientation),
		marginMm: ue(t.marginMm)
	};
}
function ce(t) {
	return t === "Letter" || t === "Original" || t === "A4" ? t : "A4";
}
function se(t) {
	return t === "portrait" || t === "landscape" || t === "auto" ? t : "auto";
}
function ue(t) {
	return typeof t != "number" || !Number.isFinite(t) ? 0 : t;
}

//# sourceMappingURL=imageToPdf.worker-nPDo96q2.js.map