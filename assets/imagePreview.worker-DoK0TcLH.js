const o = self;
let r = Promise.resolve();
o.onmessage = (t) => {
	r = r.then(() => a(t.data)).catch(() => {});
};
async function a(t) {
	const e = c(t);
	if (e) try {
		const i = await s(e);
		o.postMessage({
			id: e.id,
			blob: i
		});
	} catch {
		o.postMessage({
			id: e.id,
			blob: null
		});
	}
}
async function s(t) {
	const e = await createImageBitmap(t.blob, l(t.width, t.height));
	try {
		const i = new OffscreenCanvas(e.width, e.height), n = i.getContext("2d", { alpha: !1 });
		if (!n) throw new Error("Canvas is not available");
		return n.fillStyle = "#ffffff", n.fillRect(0, 0, e.width, e.height), n.drawImage(e, 0, 0), await i.convertToBlob({
			type: "image/jpeg",
			quality: .7
		});
	} finally {
		e.close();
	}
}
function l(t, e) {
	const i = {
		resizeQuality: "low",
		imageOrientation: "from-image"
	};
	return t > 0 && e > 0 ? {
		...i,
		resizeWidth: t,
		resizeHeight: e
	} : {
		...i,
		resizeWidth: 160
	};
}
function c(t) {
	if (!t || typeof t != "object") return null;
	const e = t;
	if (typeof e.id != "number" || !(e.blob instanceof Blob)) return null;
	const i = typeof e.width == "number" ? e.width : 0, n = typeof e.height == "number" ? e.height : 0;
	return {
		id: e.id,
		blob: e.blob,
		width: i,
		height: n
	};
}

//# sourceMappingURL=imagePreview.worker-DoK0TcLH.js.map