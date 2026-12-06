var Rt = Object.create, Ir = Object.defineProperty, Tt = Object.getOwnPropertyDescriptor, Mt = Object.getOwnPropertyNames, Pt = Object.getPrototypeOf, Ur = Object.prototype.hasOwnProperty, xr = (d, m) => () => (m || (d((m = { exports: {} }).exports, m, m.exports), d = null), m.exports), Ct = (d, m, v, g) => {
	if (m && typeof m == "object" || typeof m == "function") for (let N of Mt(m)) !Ur.call(d, N) && N !== v && (g = Tt(m, N), Ir(d, N, {
		get: g && g.get && !g.configurable ? g.get : () => m[N],
		enumerable: !g || g.enumerable
	}));
	return d;
}, qt = (d, m, v) => (v = d != null ? Rt(Pt(d)) : {}, Ct(m || !d || !d.__esModule || !Ur.call(d, "default") ? Ir(v, "default", {
	value: d,
	enumerable: !0
}) : v, d)), Je = xr(((d, m) => {
	m.exports = {};
})), It = qt(xr(((d, m) => {
	var v, g = (() => {
		var N = typeof document < "u" ? document.currentScript?.src : void 0;
		return typeof __filename < "u" && (N = N || __filename), (function(ee = {}) {
			var G, w = ee, Q, X, Ee = new Promise((e, r) => {
				Q = e, X = r;
			}), ge = typeof window == "object", ce = typeof WorkerGlobalScope < "u", le = typeof process == "object" && typeof process.versions == "object" && typeof process.versions.node == "string" && process.type != "renderer";
			w.noInitialRun = !0;
			var rr = Object.assign({}, w), tr = [], Le = "./this.program", Ie = (e, r) => {
				throw r;
			}, W = "", Oe, we;
			if (le) {
				var F = Je();
				Je(), W = __dirname + "/", we = (e) => (e = Ae(e) ? new URL(e) : e, F.readFileSync(e)), Oe = async (e) => (e = Ae(e) ? new URL(e) : e, F.readFileSync(e, void 0)), !w.thisProgram && 1 < process.argv.length && (Le = process.argv[1].replace(/\\/g, "/")), tr = process.argv.slice(2), Ie = (e, r) => {
					throw process.exitCode = e, r;
				};
			} else (ge || ce) && (ce ? W = self.location.href : typeof document < "u" && document.currentScript && (W = document.currentScript.src), N && (W = N), W.startsWith("blob:") ? W = "" : W = W.substr(0, W.replace(/[?#].*/, "").lastIndexOf("/") + 1), ce && (we = (e) => {
				var r = new XMLHttpRequest();
				return r.open("GET", e, !1), r.responseType = "arraybuffer", r.send(null), new Uint8Array(r.response);
			}), Oe = async (e) => {
				if (Ae(e)) return new Promise((t, n) => {
					var o = new XMLHttpRequest();
					o.open("GET", e, !0), o.responseType = "arraybuffer", o.onload = () => {
						o.status == 200 || o.status == 0 && o.response ? t(o.response) : n(o.status);
					}, o.onerror = n, o.send(null);
				});
				var r = await fetch(e, { credentials: "same-origin" });
				if (r.ok) return r.arrayBuffer();
				throw Error(r.status + " : " + r.url);
			});
			var Ue = console.log.bind(console), ne = console.error.bind(console);
			Object.assign(w, rr), rr = null;
			var ke, xe = !1, Be, C, x, Ne, O, A, oe;
			function nr() {
				var e = ke.buffer;
				w.HEAP8 = C = new Int8Array(e), w.HEAP16 = Ne = new Int16Array(e), w.HEAPU8 = x = new Uint8Array(e), w.HEAPU16 = new Uint16Array(e), w.HEAP32 = O = new Int32Array(e), w.HEAPU32 = A = new Uint32Array(e), w.HEAPF32 = new Float32Array(e), w.HEAPF64 = new Float64Array(e), w.HEAP64 = oe = new BigInt64Array(e), w.HEAPU64 = new BigUint64Array(e);
			}
			var or = [], ar = [], Br = [], zr = [], fe = 0, he = null;
			function ze() {
				if (fe--, fe == 0 && he) {
					var e = he;
					he = null, e();
				}
			}
			function $(e) {
				throw e = "Aborted(" + e + ")", ne(e), xe = !0, e = new WebAssembly.RuntimeError(e + ". Build with -sASSERTIONS for more info."), X(e), e;
			}
			var ir = (e) => e.startsWith("data:application/octet-stream;base64,"), Ae = (e) => e.startsWith("file://"), sr;
			async function Hr(e) {
				try {
					var r = await Oe(e);
					return new Uint8Array(r);
				} catch {}
				if (we) e = we(e);
				else throw "both async and sync fetching of the wasm failed";
				return e;
			}
			async function _r(e, r) {
				try {
					var t = await Hr(e);
					return await WebAssembly.instantiate(t, r);
				} catch (n) {
					ne(`failed to asynchronously prepare wasm: ${n}`), $(n);
				}
			}
			async function jr(e) {
				var r = sr;
				if (!(typeof WebAssembly.instantiateStreaming != "function" || ir(r) || Ae(r) || le) && typeof fetch == "function") try {
					var t = fetch(r, { credentials: "same-origin" });
					return await WebAssembly.instantiateStreaming(t, e);
				} catch (n) {
					ne(`wasm streaming compile failed: ${n}`), ne("falling back to ArrayBuffer instantiation");
				}
				return _r(r, e);
			}
			class fr {
				name = "ExitStatus";
				constructor(r) {
					this.message = `Program terminated with exit(${r})`, this.status = r;
				}
			}
			var be = (e) => {
				for (; 0 < e.length;) e.shift()(w);
			}, ur = typeof TextDecoder < "u" ? new TextDecoder() : void 0, H = (e, r = 0) => {
				for (var t = r + NaN, n = r; e[n] && !(n >= t);) ++n;
				if (16 < n - r && e.buffer && ur) return ur.decode(e.subarray(r, n));
				for (t = ""; r < n;) {
					var o = e[r++];
					if (o & 128) {
						var i = e[r++] & 63;
						if ((o & 224) == 192) t += String.fromCharCode((o & 31) << 6 | i);
						else {
							var s = e[r++] & 63;
							o = (o & 240) == 224 ? (o & 15) << 12 | i << 6 | s : (o & 7) << 18 | i << 12 | s << 6 | e[r++] & 63, 65536 > o ? t += String.fromCharCode(o) : (o -= 65536, t += String.fromCharCode(55296 | o >> 10, 56320 | o & 1023));
						}
					} else t += String.fromCharCode(o);
				}
				return t;
			}, Se = [], De = 0, re = 0;
			class He {
				constructor(r) {
					this.nb = r, this.wa = r - 24;
				}
				Pa(r, t) {
					A[this.wa + 16 >> 2] = 0, A[this.wa + 4 >> 2] = r, A[this.wa + 8 >> 2] = t;
				}
			}
			var _e = (e) => {
				var r = re;
				if (!r) return ve(0), 0;
				var t = new He(r);
				A[t.wa + 16 >> 2] = r;
				var n = A[t.wa + 4 >> 2];
				if (!n) return ve(0), r;
				for (var o of e) {
					if (o === 0 || o === n) break;
					if (Tr(o, n, t.wa + 16)) return ve(o), r;
				}
				return ve(n), r;
			}, K = () => {
				var e = O[+me >> 2];
				return me += 4, e;
			}, cr = (e, r) => {
				for (var t = 0, n = e.length - 1; 0 <= n; n--) {
					var o = e[n];
					o === "." ? e.splice(n, 1) : o === ".." ? (e.splice(n, 1), t++) : t && (e.splice(n, 1), t--);
				}
				if (r) for (; t; t--) e.unshift("..");
				return e;
			}, J = (e) => {
				var r = e.charAt(0) === "/", t = e.substr(-1) === "/";
				return (e = cr(e.split("/").filter((n) => !!n), !r).join("/")) || r || (e = "."), e && t && (e += "/"), (r ? "/" : "") + e;
			}, Fe = (e) => {
				var r = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1);
				return e = r[0], r = r[1], !e && !r ? "." : (r &&= r.substr(0, r.length - 1), e + r);
			}, ae = (e) => {
				if (e === "/") return "/";
				e = J(e), e = e.replace(/\/$/, "");
				var r = e.lastIndexOf("/");
				return r === -1 ? e : e.substr(r + 1);
			}, Gr = (...e) => J(e.join("/")), de = (e, r) => J(e + "/" + r), Wr = () => {
				if (typeof crypto == "object" && typeof crypto.getRandomValues == "function") return (t) => crypto.getRandomValues(t);
				if (le) try {
					var e = Je();
					if (e.randomFillSync) return (t) => e.randomFillSync(t);
					var r = e.randomBytes;
					return (t) => (t.set(r(t.byteLength)), t);
				} catch {}
				$("initRandomDevice");
			}, lr = (e) => (lr = Wr())(e), Re = (...e) => {
				for (var r = "", t = !1, n = e.length - 1; -1 <= n && !t; n--) {
					if (t = 0 <= n ? e[n] : a.cwd(), typeof t != "string") throw new TypeError("Arguments to path.resolve must be strings");
					if (!t) return "";
					r = t + "/" + r, t = t.charAt(0) === "/";
				}
				return r = cr(r.split("/").filter((o) => !!o), !t).join("/"), (t ? "/" : "") + r || ".";
			}, wr = (e, r) => {
				function t(s) {
					for (var f = 0; f < s.length && s[f] === ""; f++);
					for (var u = s.length - 1; 0 <= u && s[u] === ""; u--);
					return f > u ? [] : s.slice(f, u - f + 1);
				}
				e = Re(e).substr(1), r = Re(r).substr(1), e = t(e.split("/")), r = t(r.split("/"));
				for (var n = Math.min(e.length, r.length), o = n, i = 0; i < n; i++) if (e[i] !== r[i]) {
					o = i;
					break;
				}
				for (n = [], i = o; i < e.length; i++) n.push("..");
				return n = n.concat(r.slice(o)), n.join("/");
			}, je = [], Ge = (e) => {
				for (var r = 0, t = 0; t < e.length; ++t) {
					var n = e.charCodeAt(t);
					127 >= n ? r++ : 2047 >= n ? r += 2 : 55296 <= n && 57343 >= n ? (r += 4, ++t) : r += 3;
				}
				return r;
			}, ie = (e, r, t, n) => {
				if (!(0 < n)) return 0;
				var o = t;
				n = t + n - 1;
				for (var i = 0; i < e.length; ++i) {
					var s = e.charCodeAt(i);
					if (55296 <= s && 57343 >= s) {
						var f = e.charCodeAt(++i);
						s = 65536 + ((s & 1023) << 10) | f & 1023;
					}
					if (127 >= s) {
						if (t >= n) break;
						r[t++] = s;
					} else {
						if (2047 >= s) {
							if (t + 1 >= n) break;
							r[t++] = 192 | s >> 6;
						} else {
							if (65535 >= s) {
								if (t + 2 >= n) break;
								r[t++] = 224 | s >> 12;
							} else {
								if (t + 3 >= n) break;
								r[t++] = 240 | s >> 18, r[t++] = 128 | s >> 12 & 63;
							}
							r[t++] = 128 | s >> 6 & 63;
						}
						r[t++] = 128 | s & 63;
					}
				}
				return r[t] = 0, t - o;
			};
			function hr(e) {
				var r = Array(Ge(e) + 1);
				return e = ie(e, r, 0, r.length), r.length = e, r;
			}
			var dr = [];
			function pr(e, r) {
				dr[e] = {
					input: [],
					output: [],
					Ea: r
				}, $e(e, $r);
			}
			var $r = {
				open(e) {
					var r = dr[e.node.rdev];
					if (!r) throw new a.oa(43);
					e.tty = r, e.seekable = !1;
				},
				close(e) {
					e.tty.Ea.fsync(e.tty);
				},
				fsync(e) {
					e.tty.Ea.fsync(e.tty);
				},
				read(e, r, t, n) {
					if (!e.tty || !e.tty.Ea.pb) throw new a.oa(60);
					for (var o = 0, i = 0; i < n; i++) {
						try {
							var s = e.tty.Ea.pb(e.tty);
						} catch {
							throw new a.oa(29);
						}
						if (s === void 0 && o === 0) throw new a.oa(6);
						if (s == null) break;
						o++, r[t + i] = s;
					}
					return o && (e.node.atime = Date.now()), o;
				},
				write(e, r, t, n) {
					if (!e.tty || !e.tty.Ea.eb) throw new a.oa(60);
					try {
						for (var o = 0; o < n; o++) e.tty.Ea.eb(e.tty, r[t + o]);
					} catch {
						throw new a.oa(29);
					}
					return n && (e.node.mtime = e.node.ctime = Date.now()), o;
				}
			}, Yr = {
				pb() {
					e: {
						if (!je.length) {
							var e = null;
							if (le) {
								var r = Buffer.alloc(256), t = 0, n = process.stdin.fd;
								try {
									t = F.readSync(n, r, 0, 256);
								} catch (o) {
									if (o.toString().includes("EOF")) t = 0;
									else throw o;
								}
								0 < t && (e = r.slice(0, t).toString("utf-8"));
							} else typeof window < "u" && typeof window.prompt == "function" && (e = window.prompt("Input: "), e !== null && (e += `
`));
							if (!e) {
								e = null;
								break e;
							}
							je = hr(e);
						}
						e = je.shift();
					}
					return e;
				},
				eb(e, r) {
					r === null || r === 10 ? (Ue(H(e.output)), e.output = []) : r != 0 && e.output.push(r);
				},
				fsync(e) {
					e.output && 0 < e.output.length && (Ue(H(e.output)), e.output = []);
				},
				Lb() {
					return {
						Yb: 25856,
						$b: 5,
						Xb: 191,
						Zb: 35387,
						Wb: [
							3,
							28,
							127,
							21,
							4,
							0,
							1,
							0,
							17,
							19,
							26,
							0,
							18,
							15,
							23,
							22,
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
						]
					};
				},
				Mb() {
					return 0;
				},
				Nb() {
					return [24, 80];
				}
			}, Xr = {
				eb(e, r) {
					r === null || r === 10 ? (ne(H(e.output)), e.output = []) : r != 0 && e.output.push(r);
				},
				fsync(e) {
					e.output && 0 < e.output.length && (ne(H(e.output)), e.output = []);
				}
			};
			function mr(e, r) {
				var t = e.ra ? e.ra.length : 0;
				t >= r || (r = Math.max(r, t * (1048576 > t ? 2 : 1.125) >>> 0), t != 0 && (r = Math.max(r, 256)), t = e.ra, e.ra = new Uint8Array(r), 0 < e.ta && e.ra.set(t.subarray(0, e.ta), 0));
			}
			var h = {
				Da: null,
				sa() {
					return h.createNode(null, "/", 16895, 0);
				},
				createNode(e, r, t, n) {
					if ((t & 61440) === 24576 || a.isFIFO(t)) throw new a.oa(63);
					return h.Da || (h.Da = {
						dir: {
							node: {
								ya: h.pa.ya,
								ua: h.pa.ua,
								lookup: h.pa.lookup,
								Aa: h.pa.Aa,
								rename: h.pa.rename,
								unlink: h.pa.unlink,
								rmdir: h.pa.rmdir,
								readdir: h.pa.readdir,
								symlink: h.pa.symlink
							},
							stream: { va: h.qa.va }
						},
						file: {
							node: {
								ya: h.pa.ya,
								ua: h.pa.ua
							},
							stream: {
								va: h.qa.va,
								read: h.qa.read,
								write: h.qa.write,
								Oa: h.qa.Oa,
								Ia: h.qa.Ia,
								La: h.qa.La
							}
						},
						link: {
							node: {
								ya: h.pa.ya,
								ua: h.pa.ua,
								readlink: h.pa.readlink
							},
							stream: {}
						},
						jb: {
							node: {
								ya: h.pa.ya,
								ua: h.pa.ua
							},
							stream: a.Db
						}
					}), t = a.createNode(e, r, t, n), M(t.mode) ? (t.pa = h.Da.dir.node, t.qa = h.Da.dir.stream, t.ra = {}) : a.isFile(t.mode) ? (t.pa = h.Da.file.node, t.qa = h.Da.file.stream, t.ta = 0, t.ra = null) : (t.mode & 61440) === 40960 ? (t.pa = h.Da.link.node, t.qa = h.Da.link.stream) : (t.mode & 61440) === 8192 && (t.pa = h.Da.jb.node, t.qa = h.Da.jb.stream), t.atime = t.mtime = t.ctime = Date.now(), e && (e.ra[r] = t, e.atime = e.mtime = e.ctime = t.atime), t;
				},
				hc(e) {
					return e.ra ? e.ra.subarray ? e.ra.subarray(0, e.ta) : new Uint8Array(e.ra) : /* @__PURE__ */ new Uint8Array(0);
				},
				pa: {
					ya(e) {
						var r = {};
						return r.dev = (e.mode & 61440) === 8192 ? e.id : 1, r.ino = e.id, r.mode = e.mode, r.nlink = 1, r.uid = 0, r.gid = 0, r.rdev = e.rdev, M(e.mode) ? r.size = 4096 : a.isFile(e.mode) ? r.size = e.ta : (e.mode & 61440) === 40960 ? r.size = e.link.length : r.size = 0, r.atime = new Date(e.atime), r.mtime = new Date(e.mtime), r.ctime = new Date(e.ctime), r.Fa = 4096, r.blocks = Math.ceil(r.size / r.Fa), r;
					},
					ua(e, r) {
						for (var t of [
							"mode",
							"atime",
							"mtime",
							"ctime"
						]) r[t] && (e[t] = r[t]);
						r.size !== void 0 && (r = r.size, e.ta != r && (r == 0 ? (e.ra = null, e.ta = 0) : (t = e.ra, e.ra = new Uint8Array(r), t && e.ra.set(t.subarray(0, Math.min(r, e.ta))), e.ta = r)));
					},
					lookup() {
						throw h.mb;
					},
					Aa(e, r, t, n) {
						return h.createNode(e, r, t, n);
					},
					rename(e, r, t) {
						try {
							var n = Z(r, t);
						} catch {}
						if (n) {
							if (M(e.mode)) for (var o in n.ra) throw new a.oa(55);
							pe(n);
						}
						delete e.parent.ra[e.name], r.ra[t] = e, e.name = t, r.ctime = r.mtime = e.parent.ctime = e.parent.mtime = Date.now();
					},
					unlink(e, r) {
						delete e.ra[r], e.ctime = e.mtime = Date.now();
					},
					rmdir(e, r) {
						var t = Z(e, r), n;
						for (n in t.ra) throw new a.oa(55);
						delete e.ra[r], e.ctime = e.mtime = Date.now();
					},
					readdir(e) {
						return [
							".",
							"..",
							...Object.keys(e.ra)
						];
					},
					symlink(e, r, t) {
						return e = h.createNode(e, r, 41471, 0), e.link = t, e;
					},
					readlink(e) {
						if ((e.mode & 61440) !== 40960) throw new a.oa(28);
						return e.link;
					}
				},
				qa: {
					read(e, r, t, n, o) {
						var i = e.node.ra;
						if (o >= e.node.ta) return 0;
						if (e = Math.min(e.node.ta - o, n), 8 < e && i.subarray) r.set(i.subarray(o, o + e), t);
						else for (n = 0; n < e; n++) r[t + n] = i[o + n];
						return e;
					},
					write(e, r, t, n, o, i) {
						if (r.buffer === C.buffer && (i = !1), !n) return 0;
						if (e = e.node, e.mtime = e.ctime = Date.now(), r.subarray && (!e.ra || e.ra.subarray)) {
							if (i) return e.ra = r.subarray(t, t + n), e.ta = n;
							if (e.ta === 0 && o === 0) return e.ra = r.slice(t, t + n), e.ta = n;
							if (o + n <= e.ta) return e.ra.set(r.subarray(t, t + n), o), n;
						}
						if (mr(e, o + n), e.ra.subarray && r.subarray) e.ra.set(r.subarray(t, t + n), o);
						else for (i = 0; i < n; i++) e.ra[o + i] = r[t + i];
						return e.ta = Math.max(e.ta, o + n), n;
					},
					va(e, r, t) {
						if (t === 1 ? r += e.position : t === 2 && a.isFile(e.node.mode) && (r += e.node.ta), 0 > r) throw new a.oa(28);
						return r;
					},
					Oa(e, r, t) {
						mr(e.node, r + t), e.node.ta = Math.max(e.node.ta, r + t);
					},
					Ia(e, r, t, n, o) {
						if (!a.isFile(e.node.mode)) throw new a.oa(43);
						if (e = e.node.ra, o & 2 || !e || e.buffer !== C.buffer) {
							if (n = !0, $(), o = void 0, !o) throw new a.oa(48);
							e && ((0 < t || t + r < e.length) && (e.subarray ? e = e.subarray(t, t + r) : e = Array.prototype.slice.call(e, t, t + r)), C.set(e, o));
						} else n = !1, o = e.byteOffset;
						return {
							wa: o,
							Ab: n
						};
					},
					La(e, r, t, n) {
						return h.qa.write(e, r, 0, n, t, !1), 0;
					}
				}
			}, Vr = async (e) => (e = await Oe(e), new Uint8Array(e)), Qr = [], Kr = (e, r, t, n) => {
				typeof Browser < "u" && Browser.Pa();
				var o = !1;
				return Qr.forEach((i) => {
					!o && i.canHandle(r) && (i.handle(e, r, t, n), o = !0);
				}), o;
			}, We = (e, r) => {
				var t = 0;
				return e && (t |= 365), r && (t |= 146), t;
			}, Jr = {
				EPERM: 63,
				ENOENT: 44,
				ESRCH: 71,
				EINTR: 27,
				EIO: 29,
				ENXIO: 60,
				E2BIG: 1,
				ENOEXEC: 45,
				EBADF: 8,
				ECHILD: 12,
				EAGAIN: 6,
				EWOULDBLOCK: 6,
				ENOMEM: 48,
				EACCES: 2,
				EFAULT: 21,
				ENOTBLK: 105,
				EBUSY: 10,
				EEXIST: 20,
				EXDEV: 75,
				ENODEV: 43,
				ENOTDIR: 54,
				EISDIR: 31,
				EINVAL: 28,
				ENFILE: 41,
				EMFILE: 33,
				ENOTTY: 59,
				ETXTBSY: 74,
				EFBIG: 22,
				ENOSPC: 51,
				ESPIPE: 70,
				EROFS: 69,
				EMLINK: 34,
				EPIPE: 64,
				EDOM: 18,
				ERANGE: 68,
				ENOMSG: 49,
				EIDRM: 24,
				ECHRNG: 106,
				EL2NSYNC: 156,
				EL3HLT: 107,
				EL3RST: 108,
				ELNRNG: 109,
				EUNATCH: 110,
				ENOCSI: 111,
				EL2HLT: 112,
				EDEADLK: 16,
				ENOLCK: 46,
				EBADE: 113,
				EBADR: 114,
				EXFULL: 115,
				ENOANO: 104,
				EBADRQC: 103,
				EBADSLT: 102,
				EDEADLOCK: 16,
				EBFONT: 101,
				ENOSTR: 100,
				ENODATA: 116,
				ETIME: 117,
				ENOSR: 118,
				ENONET: 119,
				ENOPKG: 120,
				EREMOTE: 121,
				ENOLINK: 47,
				EADV: 122,
				ESRMNT: 123,
				ECOMM: 124,
				EPROTO: 65,
				EMULTIHOP: 36,
				EDOTDOT: 125,
				EBADMSG: 9,
				ENOTUNIQ: 126,
				EBADFD: 127,
				EREMCHG: 128,
				ELIBACC: 129,
				ELIBBAD: 130,
				ELIBSCN: 131,
				ELIBMAX: 132,
				ELIBEXEC: 133,
				ENOSYS: 52,
				ENOTEMPTY: 55,
				ENAMETOOLONG: 37,
				ELOOP: 32,
				EOPNOTSUPP: 138,
				EPFNOSUPPORT: 139,
				ECONNRESET: 15,
				ENOBUFS: 42,
				EAFNOSUPPORT: 5,
				EPROTOTYPE: 67,
				ENOTSOCK: 57,
				ENOPROTOOPT: 50,
				ESHUTDOWN: 140,
				ECONNREFUSED: 14,
				EADDRINUSE: 3,
				ECONNABORTED: 13,
				ENETUNREACH: 40,
				ENETDOWN: 38,
				ETIMEDOUT: 73,
				EHOSTDOWN: 142,
				EHOSTUNREACH: 23,
				EINPROGRESS: 26,
				EALREADY: 7,
				EDESTADDRREQ: 17,
				EMSGSIZE: 35,
				EPROTONOSUPPORT: 66,
				ESOCKTNOSUPPORT: 137,
				EADDRNOTAVAIL: 4,
				ENETRESET: 39,
				EISCONN: 30,
				ENOTCONN: 53,
				ETOOMANYREFS: 141,
				EUSERS: 136,
				EDQUOT: 19,
				ESTALE: 72,
				ENOTSUP: 138,
				ENOMEDIUM: 148,
				EILSEQ: 25,
				EOVERFLOW: 61,
				ECANCELED: 11,
				ENOTRECOVERABLE: 56,
				EOWNERDEAD: 62,
				ESTRPIPE: 135
			};
			function I(e) {
				try {
					return e();
				} catch (r) {
					throw r.code ? r.code === "UNKNOWN" ? new a.oa(28) : new a.oa(Jr[r.code]) : r;
				}
			}
			function yr(e) {
				return I(() => {
					var r = F.lstatSync(e).mode;
					return q.Ta && (r |= (r & 292) >> 2), r;
				});
			}
			function j(e) {
				for (var r = []; e.parent !== e;) r.push(e.name), e = e.parent;
				return r.push(e.sa.Ma.root), r.reverse(), Gr(...r);
			}
			var q = {
				Ta: !1,
				ib() {
					q.Ta = !!process.platform.match(/^win/);
					var e = process.binding("constants");
					e.fs && (e = e.fs), q.ob = {
						1024: e.O_APPEND,
						64: e.O_CREAT,
						128: e.O_EXCL,
						256: e.O_NOCTTY,
						0: e.O_RDONLY,
						2: e.O_RDWR,
						4096: e.O_SYNC,
						512: e.O_TRUNC,
						1: e.O_WRONLY,
						131072: e.O_NOFOLLOW
					};
				},
				sa(e) {
					return q.createNode(null, "/", yr(e.Ma.root), 0);
				},
				createNode(e, r, t) {
					if (!M(t) && !a.isFile(t) && (t & 61440) !== 40960) throw new a.oa(28);
					return e = a.createNode(e, r, t), e.pa = q.pa, e.qa = q.qa, e;
				},
				pa: {
					ya(e) {
						var r = j(e), t;
						return I(() => t = F.lstatSync(r)), q.Ta && (t.Fa || (t.Fa = 4096), t.blocks || (t.blocks = (t.size + t.Fa - 1) / t.Fa | 0), t.mode |= (t.mode & 292) >> 2), {
							dev: t.dev,
							ino: t.ino,
							mode: t.mode,
							nlink: t.nlink,
							uid: t.uid,
							gid: t.gid,
							rdev: t.rdev,
							size: t.size,
							atime: t.atime,
							mtime: t.mtime,
							ctime: t.ctime,
							Fa: t.Fa,
							blocks: t.blocks
						};
					},
					ua(e, r) {
						var t = j(e);
						I(() => {
							if (r.mode !== void 0) {
								var n = r.mode;
								q.Ta && (n &= 384), F.chmodSync(t, n), e.mode = r.mode;
							}
							r.size !== void 0 && F.truncateSync(t, r.size);
						});
					},
					lookup(e, r) {
						var t = j(e);
						return t = J(t + "/" + r), t = yr(t), q.createNode(e, r, t);
					},
					Aa(e, r, t, n) {
						var o = q.createNode(e, r, t, n), i = j(o);
						return I(() => {
							M(o.mode) ? F.mkdirSync(i, o.mode) : F.writeFileSync(i, "", { mode: o.mode });
						}), o;
					},
					rename(e, r, t) {
						var n = j(e), o = de(j(r), t);
						try {
							a.unlink(o);
						} catch {}
						I(() => F.renameSync(n, o)), e.name = t;
					},
					unlink(e, r) {
						var t = de(j(e), r);
						I(() => F.unlinkSync(t));
					},
					rmdir(e, r) {
						var t = de(j(e), r);
						I(() => F.rmdirSync(t));
					},
					readdir(e) {
						var r = j(e);
						return I(() => F.readdirSync(r));
					},
					symlink(e, r, t) {
						var n = de(j(e), r);
						I(() => F.symlinkSync(t, n));
					},
					readlink(e) {
						var r = j(e);
						return I(() => F.readlinkSync(r));
					},
					hb(e) {
						var r = I(() => F.mc(e));
						return r.Ib = r.Bb, r;
					}
				},
				qa: {
					open(e) {
						var r = j(e.node);
						I(() => {
							if (a.isFile(e.node.mode)) {
								e.Ka.tb = 1;
								var t = F, n = t.openSync, o = e.flags;
								o &= -2721793;
								var i = 0, s;
								for (s in q.ob) o & s && (i |= q.ob[s], o ^= s);
								if (o) throw new a.oa(28);
								e.Ra = n.call(t, r, i);
							}
						});
					},
					close(e) {
						I(() => {
							a.isFile(e.node.mode) && e.Ra && --e.Ka.tb === 0 && F.closeSync(e.Ra);
						});
					},
					Fb(e) {
						e.Ka.tb++;
					},
					read(e, r, t, n, o) {
						return n === 0 ? 0 : I(() => F.readSync(e.Ra, new Int8Array(r.buffer, t, n), 0, n, o));
					},
					write(e, r, t, n, o) {
						return I(() => F.writeSync(e.Ra, new Int8Array(r.buffer, t, n), 0, n, o));
					},
					va(e, r, t) {
						var n = r;
						if (t === 1 ? n += e.position : t === 2 && a.isFile(e.node.mode) && I(() => {
							n += F.fstatSync(e.Ra).size;
						}), 0 > n) throw new a.oa(28);
						return n;
					},
					Ia(e, r, t) {
						if (!a.isFile(e.node.mode)) throw new a.oa(43);
						return $(), q.qa.read(e, C, void 0, r, t), {
							wa: void 0,
							Ab: !0
						};
					},
					La(e, r, t, n) {
						return q.qa.write(e, r, 0, n, t, !1), 0;
					}
				}
			}, T = {
				Wa: 16895,
				Na: 33279,
				gb: null,
				sa(e) {
					function r(i) {
						i = i.split("/");
						for (var s = n, f = 0; f < i.length - 1; f++) {
							var u = i.slice(0, f + 1).join("/");
							let c, p;
							(c = o)[p = u] || (c[p] = T.createNode(s, i[f], T.Wa, 0)), s = o[u];
						}
						return s;
					}
					function t(i) {
						return i = i.split("/"), i[i.length - 1];
					}
					ce || $(), T.gb ?? (T.gb = new FileReaderSync());
					var n = T.createNode(null, "/", T.Wa, 0), o = {};
					return Array.prototype.forEach.call(e.Ma.files || [], function(i) {
						T.createNode(r(i.name), t(i.name), T.Na, 0, i, i.lastModifiedDate);
					}), (e.Ma.blobs || []).forEach((i) => {
						T.createNode(r(i.name), t(i.name), T.Na, 0, i.data);
					}), (e.Ma.packages || []).forEach((i) => {
						i.metadata.files.forEach((s) => {
							var f = s.filename.substr(1);
							T.createNode(r(f), t(f), T.Na, 0, i.blob.slice(s.start, s.end));
						});
					}), n;
				},
				createNode(e, r, t, n, o, i) {
					return n = a.createNode(e, r, t), n.mode = t, n.pa = T.pa, n.qa = T.qa, n.atime = n.mtime = n.ctime = (i || /* @__PURE__ */ new Date()).getTime(), T.Na !== T.Wa || $(), t === T.Na ? (n.size = o.size, n.ra = o) : (n.size = 4096, n.ra = {}), e && (e.ra[r] = n), n;
				},
				pa: {
					ya(e) {
						return {
							dev: 1,
							ino: e.id,
							mode: e.mode,
							nlink: 1,
							uid: 0,
							gid: 0,
							rdev: 0,
							size: e.size,
							atime: new Date(e.atime),
							mtime: new Date(e.mtime),
							ctime: new Date(e.ctime),
							Fa: 4096,
							blocks: Math.ceil(e.size / 4096)
						};
					},
					ua(e, r) {
						for (const t of [
							"mode",
							"atime",
							"mtime",
							"ctime"
						]) r[t] && (e[t] = r[t]);
					},
					lookup() {
						throw new a.oa(44);
					},
					Aa() {
						throw new a.oa(63);
					},
					rename() {
						throw new a.oa(63);
					},
					unlink() {
						throw new a.oa(63);
					},
					rmdir() {
						throw new a.oa(63);
					},
					readdir(e) {
						var r = [".", ".."], t;
						for (t of Object.keys(e.ra)) r.push(t);
						return r;
					},
					symlink() {
						throw new a.oa(63);
					}
				},
				qa: {
					read(e, r, t, n, o) {
						return o >= e.node.size ? 0 : (e = e.node.ra.slice(o, o + n), n = T.gb.readAsArrayBuffer(e), r.set(new Uint8Array(n), t), e.size);
					},
					write() {
						throw new a.oa(29);
					},
					va(e, r, t) {
						if (t === 1 ? r += e.position : t === 2 && a.isFile(e.node.mode) && (r += e.node.size), 0 > r) throw new a.oa(28);
						return r;
					}
				}
			};
			function $e(e, r) {
				a.lb[e] = { qa: r };
			}
			function M(e) {
				return (e & 61440) === 16384;
			}
			function Z(e, r) {
				var t = M(e.mode) ? (t = se(e, "x")) ? t : e.pa.lookup ? 0 : 2 : 54;
				if (t) throw new a.oa(t);
				for (t = a.Ca[Ye(e.id, r)]; t; t = t.Ja) {
					var n = t.name;
					if (t.parent.id === e.id && n === r) return t;
				}
				return a.lookup(e, r);
			}
			function pe(e) {
				var r = Ye(e.parent.id, e.name);
				if (a.Ca[r] === e) a.Ca[r] = e.Ja;
				else for (r = a.Ca[r]; r;) {
					if (r.Ja === e) {
						r.Ja = e.Ja;
						break;
					}
					r = r.Ja;
				}
			}
			function R(e, r = {}) {
				if (!e) return {
					path: "",
					node: null
				};
				r.Sa ?? (r.Sa = !0), e.charAt(0) === "/" || (e = a.cwd() + "/" + e);
				var t = 0;
				e: for (; 40 > t; t++) {
					e = e.split("/").filter((f) => !!f && f !== ".");
					for (var n = a.root, o = "/", i = 0; i < e.length; i++) {
						var s = i === e.length - 1;
						if (s && r.parent) break;
						if (e[i] === "..") o = Fe(o), n = n.parent;
						else {
							o = J(o + "/" + e[i]);
							try {
								n = Z(n, e[i]);
							} catch (f) {
								if (f?.xa === 44 && s && r.Qb) return { path: o };
								throw f;
							}
							if (!n.Ba || s && !r.Sa || (n = n.Ba.root), (n.mode & 61440) === 40960 && (!s || r.za)) {
								if (!n.pa.readlink) throw new a.oa(52);
								n = n.pa.readlink(n), n.charAt(0) === "/" || (n = Fe(o) + "/" + n), e = n + "/" + e.slice(i + 1).join("/");
								continue e;
							}
						}
					}
					return {
						path: o,
						node: n
					};
				}
				throw new a.oa(32);
			}
			function ue(e) {
				for (var r;;) {
					if (a.qb(e)) return e = e.sa.rb, r ? e[e.length - 1] !== "/" ? `${e}/${r}` : e + r : e;
					r = r ? `${e.name}/${r}` : e.name, e = e.parent;
				}
			}
			function Ye(e, r) {
				for (var t = 0, n = 0; n < r.length; n++) t = (t << 5) - t + r.charCodeAt(n) | 0;
				return (e + t >>> 0) % a.Ca.length;
			}
			function vr(e) {
				var r = Ye(e.parent.id, e.name);
				e.Ja = a.Ca[r], a.Ca[r] = e;
			}
			function Er(e) {
				var r = [
					"r",
					"w",
					"rw"
				][e & 3];
				return e & 512 && (r += "w"), r;
			}
			function se(e, r) {
				if (a.Ya) return 0;
				if (!r.includes("r") || e.mode & 292) {
					if (r.includes("w") && !(e.mode & 146) || r.includes("x") && !(e.mode & 73)) return 2;
				} else return 2;
				return 0;
			}
			function Xe(e, r) {
				if (!M(e.mode)) return 54;
				try {
					return Z(e, r), 20;
				} catch {}
				return se(e, "wx");
			}
			function Te(e, r, t) {
				try {
					var n = Z(e, r);
				} catch (o) {
					return o.xa;
				}
				if (e = se(e, "wx")) return e;
				if (t) {
					if (!M(n.mode)) return 54;
					if (a.qb(n) || ue(n) === a.cwd()) return 10;
				} else if (M(n.mode)) return 31;
				return 0;
			}
			function Y(e) {
				if (e = a.Kb(e), !e) throw new a.oa(8);
				return e;
			}
			function gr(e, r = -1) {
				if (e = Object.assign(new a.yb(), e), r == -1) e: {
					for (r = 0; r <= a.zb; r++) if (!a.streams[r]) break e;
					throw new a.oa(33);
				}
				return e.fd = r, a.streams[r] = e;
			}
			function Zr(e, r = -1) {
				return e = gr(e, r), e.qa?.Fb?.(e), e;
			}
			function Or(e) {
				var r = [];
				for (e = [e]; e.length;) {
					var t = e.pop();
					r.push(t), e.push(...t.Qa);
				}
				return r;
			}
			function Me(e, r, t) {
				return typeof t > "u" && (t = r, r = 438), a.Aa(e, r | 8192, t);
			}
			function et() {
				a.mkdir("/dev"), $e(a.Ha(1, 3), {
					read: () => 0,
					write: (n, o, i, s) => s,
					va: () => 0
				}), Me("/dev/null", a.Ha(1, 3)), pr(a.Ha(5, 0), Yr), pr(a.Ha(6, 0), Xr), Me("/dev/tty", a.Ha(5, 0)), Me("/dev/tty1", a.Ha(6, 0));
				var e = /* @__PURE__ */ new Uint8Array(1024), r = 0, t = () => (r === 0 && (r = lr(e).byteLength), e[--r]);
				a.Ga("/dev", "random", t), a.Ga("/dev", "urandom", t), a.mkdir("/dev/shm"), a.mkdir("/dev/shm/tmp");
			}
			function rt() {
				a.mkdir("/proc");
				var e = a.mkdir("/proc/self");
				a.mkdir("/proc/self/fd"), a.sa({ sa() {
					var r = a.createNode(e, "fd", 16895, 73);
					return r.qa = { va: h.qa.va }, r.pa = {
						lookup(t, n) {
							t = +n;
							var o = Y(t);
							return t = {
								parent: null,
								sa: { rb: "fake" },
								pa: { readlink: () => o.path },
								id: t + 1
							}, t.parent = t;
						},
						readdir() {
							return Array.from(a.streams.entries()).filter(([, t]) => t).map(([t]) => t.toString());
						}
					}, r;
				} }, {}, "/proc/self/fd");
			}
			function tt(e, r, t, n) {
				return e = typeof e == "string" ? e : ue(e), r = J(e + "/" + r), a.create(r, We(t, n));
			}
			function Ve(e) {
				if (!(e.Ob || e.Pb || e.link || e.ra)) {
					if (typeof XMLHttpRequest < "u") throw Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
					try {
						e.ra = we(e.url), e.ta = e.ra.length;
					} catch {
						throw new a.oa(29);
					}
				}
			}
			var a = {
				root: null,
				Qa: [],
				lb: {},
				streams: [],
				bb: 1,
				Ca: null,
				kb: "/",
				Za: !1,
				Ya: !0,
				oa: class {
					name = "ErrnoError";
					constructor(e) {
						this.xa = e;
					}
				},
				Hb: null,
				Va: 0,
				yb: class {
					Ka = {};
					node = null;
					get object() {
						return this.node;
					}
					set object(e) {
						this.node = e;
					}
					get flags() {
						return this.Ka.flags;
					}
					set flags(e) {
						this.Ka.flags = e;
					}
					get position() {
						return this.Ka.position;
					}
					set position(e) {
						this.Ka.position = e;
					}
				},
				xb: class {
					pa = {};
					qa = {};
					Ba = null;
					constructor(e, r, t, n) {
						e ||= this, this.parent = e, this.sa = e.sa, this.id = a.bb++, this.name = r, this.mode = t, this.rdev = n, this.atime = this.mtime = this.ctime = Date.now();
					}
					get read() {
						return (this.mode & 365) === 365;
					}
					set read(e) {
						e ? this.mode |= 365 : this.mode &= -366;
					}
					get write() {
						return (this.mode & 146) === 146;
					}
					set write(e) {
						e ? this.mode |= 146 : this.mode &= -147;
					}
					get Pb() {
						return M(this.mode);
					}
					get Ob() {
						return (this.mode & 61440) === 8192;
					}
				},
				createNode(e, r, t, n) {
					return e = new a.xb(e, r, t, n), vr(e), e;
				},
				qb(e) {
					return e === e.parent;
				},
				isFile(e) {
					return (e & 61440) === 32768;
				},
				isFIFO(e) {
					return (e & 61440) === 4096;
				},
				isSocket(e) {
					return (e & 49152) === 49152;
				},
				zb: 4096,
				Kb: (e) => a.streams[e],
				Db: {
					open(e) {
						e.qa = a.Jb(e.node.rdev).qa, e.qa.open?.(e);
					},
					va() {
						throw new a.oa(70);
					}
				},
				ab: (e) => e >> 8,
				ic: (e) => e & 255,
				Ha: (e, r) => e << 8 | r,
				Jb: (e) => a.lb[e],
				vb(e, r) {
					function t(s) {
						return a.Va--, r(s);
					}
					function n(s) {
						if (s) {
							if (!n.Gb) return n.Gb = !0, t(s);
						} else ++i >= o.length && t(null);
					}
					typeof e == "function" && (r = e, e = !1), a.Va++, 1 < a.Va && ne(`warning: ${a.Va} FS.syncfs operations in flight at once, probably just doing extra work`);
					var o = Or(a.root.sa), i = 0;
					o.forEach((s) => {
						if (!s.type.vb) return n(null);
						s.type.vb(s, e, n);
					});
				},
				sa(e, r, t) {
					var n = t === "/";
					if (n && a.root) throw new a.oa(10);
					if (!n && t) {
						var o = R(t, { Sa: !1 });
						if (t = o.path, o = o.node, o.Ba) throw new a.oa(10);
						if (!M(o.mode)) throw new a.oa(54);
					}
					return r = {
						type: e,
						Ma: r,
						rb: t,
						Qa: []
					}, e = e.sa(r), e.sa = r, r.root = e, n ? a.root = e : o && (o.Ba = r, o.sa && o.sa.Qa.push(r)), e;
				},
				Tb(e) {
					if (e = R(e, { Sa: !1 }), !e.node.Ba) throw new a.oa(28);
					e = e.node;
					var r = e.Ba, t = Or(r);
					Object.keys(a.Ca).forEach((n) => {
						for (n = a.Ca[n]; n;) {
							var o = n.Ja;
							t.includes(n.sa) && pe(n), n = o;
						}
					}), e.Ba = null, e.sa.Qa.splice(e.sa.Qa.indexOf(r), 1);
				},
				lookup(e, r) {
					return e.pa.lookup(e, r);
				},
				Aa(e, r, t) {
					var n = R(e, { parent: !0 }).node;
					if (e = ae(e), !e || e === "." || e === "..") throw new a.oa(28);
					var o = Xe(n, e);
					if (o) throw new a.oa(o);
					if (!n.pa.Aa) throw new a.oa(63);
					return n.pa.Aa(n, e, r, t);
				},
				hb(e) {
					var r = {
						Bb: 4096,
						Ib: 4096,
						blocks: 1e6,
						Vb: 5e5,
						Ub: 5e5,
						files: a.bb,
						cc: a.bb - 1,
						ec: 42,
						flags: 2,
						kc: 255
					};
					return e = R(e, { za: !0 }).node, e?.pa.hb && Object.assign(r, e.pa.hb(e.sa.Ma.root)), r;
				},
				create(e, r = 438) {
					return a.Aa(e, r & 4095 | 32768, 0);
				},
				mkdir(e, r = 511) {
					return a.Aa(e, r & 1023 | 16384, 0);
				},
				jc(e, r) {
					e = e.split("/");
					for (var t = "", n = 0; n < e.length; ++n) if (e[n]) {
						t += "/" + e[n];
						try {
							a.mkdir(t, r);
						} catch (o) {
							if (o.xa != 20) throw o;
						}
					}
				},
				symlink(e, r) {
					if (!Re(e)) throw new a.oa(44);
					var t = R(r, { parent: !0 }).node;
					if (!t) throw new a.oa(44);
					r = ae(r);
					var n = Xe(t, r);
					if (n) throw new a.oa(n);
					if (!t.pa.symlink) throw new a.oa(63);
					return t.pa.symlink(t, r, e);
				},
				rename(e, r) {
					var t = Fe(e), n = Fe(r), o = ae(e), i = ae(r), s = R(e, { parent: !0 }), f = s.node;
					if (s = R(r, { parent: !0 }), s = s.node, !f || !s) throw new a.oa(44);
					if (f.sa !== s.sa) throw new a.oa(75);
					var u = Z(f, o);
					if (e = wr(e, n), e.charAt(0) !== ".") throw new a.oa(28);
					if (e = wr(r, t), e.charAt(0) !== ".") throw new a.oa(55);
					try {
						var c = Z(s, i);
					} catch {}
					if (u !== c) {
						if (r = M(u.mode), o = Te(f, o, r)) throw new a.oa(o);
						if (o = c ? Te(s, i, r) : Xe(s, i)) throw new a.oa(o);
						if (!f.pa.rename) throw new a.oa(63);
						if (u.Ba || c && c.Ba) throw new a.oa(10);
						if (s !== f && (o = se(f, "w"))) throw new a.oa(o);
						pe(u);
						try {
							f.pa.rename(u, s, i), u.parent = s;
						} catch (p) {
							throw p;
						} finally {
							vr(u);
						}
					}
				},
				rmdir(e) {
					var r = R(e, { parent: !0 }).node;
					e = ae(e);
					var t = Z(r, e), n = Te(r, e, !0);
					if (n) throw new a.oa(n);
					if (!r.pa.rmdir) throw new a.oa(63);
					if (t.Ba) throw new a.oa(10);
					r.pa.rmdir(r, e), pe(t);
				},
				readdir(e) {
					if (e = R(e, { za: !0 }).node, !e.pa.readdir) throw new a.oa(54);
					return e.pa.readdir(e);
				},
				unlink(e) {
					var r = R(e, { parent: !0 }).node;
					if (!r) throw new a.oa(44);
					e = ae(e);
					var t = Z(r, e), n = Te(r, e, !1);
					if (n) throw new a.oa(n);
					if (!r.pa.unlink) throw new a.oa(63);
					if (t.Ba) throw new a.oa(10);
					r.pa.unlink(r, e), pe(t);
				},
				readlink(e) {
					if (e = R(e).node, !e) throw new a.oa(44);
					if (!e.pa.readlink) throw new a.oa(28);
					return e.pa.readlink(e);
				},
				stat(e, r) {
					if (e = R(e, { za: !r }).node, !e) throw new a.oa(44);
					if (!e.pa.ya) throw new a.oa(63);
					return e.pa.ya(e);
				},
				lstat(e) {
					return a.stat(e, !0);
				},
				chmod(e, r, t) {
					if (e = typeof e == "string" ? R(e, { za: !t }).node : e, !e.pa.ua) throw new a.oa(63);
					e.pa.ua(e, {
						mode: r & 4095 | e.mode & -4096,
						ctime: Date.now()
					});
				},
				lchmod(e, r) {
					a.chmod(e, r, !0);
				},
				fchmod(e, r) {
					e = Y(e), a.chmod(e.node, r);
				},
				chown(e, r, t, n) {
					if (e = typeof e == "string" ? R(e, { za: !n }).node : e, !e.pa.ua) throw new a.oa(63);
					e.pa.ua(e, { timestamp: Date.now() });
				},
				lchown(e, r, t) {
					a.chown(e, r, t, !0);
				},
				fchown(e, r, t) {
					e = Y(e), a.chown(e.node, r, t);
				},
				truncate(e, r) {
					if (0 > r) throw new a.oa(28);
					if (e = typeof e == "string" ? R(e, { za: !0 }).node : e, !e.pa.ua) throw new a.oa(63);
					if (M(e.mode)) throw new a.oa(31);
					if (!a.isFile(e.mode)) throw new a.oa(28);
					var t = se(e, "w");
					if (t) throw new a.oa(t);
					e.pa.ua(e, {
						size: r,
						timestamp: Date.now()
					});
				},
				fc(e, r) {
					if (e = Y(e), (e.flags & 2097155) === 0) throw new a.oa(28);
					a.truncate(e.node, r);
				},
				oc(e, r, t) {
					e = R(e, { za: !0 }).node, e.pa.ua(e, {
						atime: r,
						mtime: t
					});
				},
				open(e, r, t = 438) {
					if (e === "") throw new a.oa(44);
					if (typeof r == "string") {
						var n = {
							r: 0,
							"r+": 2,
							w: 577,
							"w+": 578,
							a: 1089,
							"a+": 1090
						}[r];
						if (typeof n > "u") throw Error(`Unknown file open mode: ${r}`);
						r = n;
					}
					t = r & 64 ? t & 4095 | 32768 : 0, typeof e == "object" ? n = e : (e = R(e, {
						za: !(r & 131072),
						Qb: !0
					}), n = e.node, e = e.path);
					var o = !1;
					if (r & 64) if (n) {
						if (r & 128) throw new a.oa(20);
					} else n = a.Aa(e, t, 0), o = !0;
					if (!n) throw new a.oa(44);
					if ((n.mode & 61440) === 8192 && (r &= -513), r & 65536 && !M(n.mode)) throw new a.oa(54);
					if (!o && (t = n ? (n.mode & 61440) === 40960 ? 32 : M(n.mode) && (Er(r) !== "r" || r & 512) ? 31 : se(n, Er(r)) : 44)) throw new a.oa(t);
					return r & 512 && !o && a.truncate(n, 0), r &= -131713, r = gr({
						node: n,
						path: ue(n),
						flags: r,
						seekable: !0,
						position: 0,
						qa: n.qa,
						Sb: [],
						error: !1
					}), r.qa.open && r.qa.open(r), r;
				},
				close(e) {
					if (e.fd === null) throw new a.oa(8);
					e.Xa && (e.Xa = null);
					try {
						e.qa.close && e.qa.close(e);
					} catch (r) {
						throw r;
					} finally {
						a.streams[e.fd] = null;
					}
					e.fd = null;
				},
				va(e, r, t) {
					if (e.fd === null) throw new a.oa(8);
					if (!e.seekable || !e.qa.va) throw new a.oa(70);
					if (t != 0 && t != 1 && t != 2) throw new a.oa(28);
					return e.position = e.qa.va(e, r, t), e.Sb = [], e.position;
				},
				read(e, r, t, n, o) {
					if (0 > n || 0 > o) throw new a.oa(28);
					if (e.fd === null) throw new a.oa(8);
					if ((e.flags & 2097155) === 1) throw new a.oa(8);
					if (M(e.node.mode)) throw new a.oa(31);
					if (!e.qa.read) throw new a.oa(28);
					var i = typeof o < "u";
					if (!i) o = e.position;
					else if (!e.seekable) throw new a.oa(70);
					return r = e.qa.read(e, r, t, n, o), i || (e.position += r), r;
				},
				write(e, r, t, n, o, i) {
					if (0 > n || 0 > o) throw new a.oa(28);
					if (e.fd === null) throw new a.oa(8);
					if ((e.flags & 2097155) === 0) throw new a.oa(8);
					if (M(e.node.mode)) throw new a.oa(31);
					if (!e.qa.write) throw new a.oa(28);
					e.seekable && e.flags & 1024 && a.va(e, 0, 2);
					var s = typeof o < "u";
					if (!s) o = e.position;
					else if (!e.seekable) throw new a.oa(70);
					return r = e.qa.write(e, r, t, n, o, i), s || (e.position += r), r;
				},
				Oa(e, r, t) {
					if (e.fd === null) throw new a.oa(8);
					if (0 > r || 0 >= t) throw new a.oa(28);
					if ((e.flags & 2097155) === 0) throw new a.oa(8);
					if (!a.isFile(e.node.mode) && !M(e.node.mode)) throw new a.oa(43);
					if (!e.qa.Oa) throw new a.oa(138);
					e.qa.Oa(e, r, t);
				},
				Ia(e, r, t, n, o) {
					if ((n & 2) !== 0 && (o & 2) === 0 && (e.flags & 2097155) !== 2) throw new a.oa(2);
					if ((e.flags & 2097155) === 1) throw new a.oa(2);
					if (!e.qa.Ia) throw new a.oa(43);
					if (!r) throw new a.oa(28);
					return e.qa.Ia(e, r, t, n, o);
				},
				La(e, r, t, n, o) {
					return e.qa.La ? e.qa.La(e, r, t, n, o) : 0;
				},
				$a(e, r, t) {
					if (!e.qa.$a) throw new a.oa(59);
					return e.qa.$a(e, r, t);
				},
				readFile(e, r = {}) {
					if (r.flags = r.flags || 0, r.encoding = r.encoding || "binary", r.encoding !== "utf8" && r.encoding !== "binary") throw Error(`Invalid encoding type "${r.encoding}"`);
					var t, n = a.open(e, r.flags);
					e = a.stat(e).size;
					var o = new Uint8Array(e);
					return a.read(n, o, 0, e, 0), r.encoding === "utf8" ? t = H(o) : r.encoding === "binary" && (t = o), a.close(n), t;
				},
				writeFile(e, r, t = {}) {
					if (t.flags = t.flags || 577, e = a.open(e, t.flags, t.mode), typeof r == "string") {
						var n = new Uint8Array(Ge(r) + 1);
						r = ie(r, n, 0, n.length), a.write(e, n, 0, r, void 0, t.Cb);
					} else if (ArrayBuffer.isView(r)) a.write(e, r, 0, r.byteLength, void 0, t.Cb);
					else throw Error("Unsupported data type");
					a.close(e);
				},
				cwd: () => a.kb,
				chdir(e) {
					if (e = R(e, { za: !0 }), e.node === null) throw new a.oa(44);
					if (!M(e.node.mode)) throw new a.oa(54);
					var r = se(e.node, "x");
					if (r) throw new a.oa(r);
					a.kb = e.path;
				},
				ib() {
					a.Ca = Array(4096), a.sa(h, {}, "/"), a.mkdir("/tmp"), a.mkdir("/home"), a.mkdir("/home/web_user"), et(), rt(), a.Hb = {
						MEMFS: h,
						NODEFS: q,
						WORKERFS: T
					};
				},
				Pa(e, r, t) {
					a.Za = !0, e ? a.Ga("/dev", "stdin", e) : a.symlink("/dev/tty", "/dev/stdin"), r ? a.Ga("/dev", "stdout", null, r) : a.symlink("/dev/tty", "/dev/stdout"), t ? a.Ga("/dev", "stderr", null, t) : a.symlink("/dev/tty1", "/dev/stderr"), a.open("/dev/stdin", 0), a.open("/dev/stdout", 1), a.open("/dev/stderr", 1);
				},
				lc() {
					a.Za = !1;
					for (var e = 0; e < a.streams.length; e++) {
						var r = a.streams[e];
						r && a.close(r);
					}
				},
				dc(e, r) {
					try {
						var t = R(e, { za: !r });
						e = t.path;
					} catch {}
					var n = !1, o = null;
					try {
						t = R(e, { parent: !0 }), ae(e), t = R(e, { za: !r }), n = !0, o = t.node;
					} catch {}
					return n ? o : null;
				},
				ac(e, r) {
					for (e = typeof e == "string" ? e : ue(e), r = r.split("/").reverse(); r.length;) {
						var t = r.pop();
						if (t) {
							var n = J(e + "/" + t);
							try {
								a.mkdir(n);
							} catch {}
							e = n;
						}
					}
					return n;
				},
				Ga(e, r, t, n) {
					e = de(typeof e == "string" ? e : ue(e), r), r = We(!!t, !!n);
					var o;
					return (o = a.Ga).ab ?? (o.ab = 64), o = a.Ha(a.Ga.ab++, 0), $e(o, {
						open(i) {
							i.seekable = !1;
						},
						close() {
							n?.buffer?.length && n(10);
						},
						read(i, s, f, u) {
							for (var c = 0, p = 0; p < u; p++) {
								try {
									var l = t();
								} catch {
									throw new a.oa(29);
								}
								if (l === void 0 && c === 0) throw new a.oa(6);
								if (l == null) break;
								c++, s[f + p] = l;
							}
							return c && (i.node.atime = Date.now()), c;
						},
						write(i, s, f, u) {
							for (var c = 0; c < u; c++) try {
								n(s[f + c]);
							} catch {
								throw new a.oa(29);
							}
							return u && (i.node.mtime = i.node.ctime = Date.now()), c;
						}
					}), Me(e, r, o);
				},
				Eb(e, r, t, n, o) {
					class i {
						fb = !1;
						Ua = [];
						cb = void 0;
						ub = 0;
						sb = 0;
						get(l) {
							if (!(l > this.length - 1 || 0 > l)) {
								var E = l % this.chunkSize;
								return this.cb(l / this.chunkSize | 0)[E];
							}
						}
						Rb(l) {
							this.cb = l;
						}
						wb() {
							var l = new XMLHttpRequest();
							if (l.open("HEAD", t, !1), l.send(null), !(200 <= l.status && 300 > l.status || l.status === 304)) throw Error("Couldn't load " + t + ". Status: " + l.status);
							var E = Number(l.getResponseHeader("Content-length")), P, L = (P = l.getResponseHeader("Accept-Ranges")) && P === "bytes";
							l = (P = l.getResponseHeader("Content-Encoding")) && P === "gzip";
							var y = 1048576;
							L || (y = E);
							var z = this;
							z.Rb((U) => {
								var V = U * y, te = (U + 1) * y - 1;
								if (te = Math.min(te, E - 1), typeof z.Ua[U] > "u") {
									var Ft = z.Ua;
									if (V > te) throw Error("invalid range (" + V + ", " + te + ") or no bytes requested!");
									if (te > E - 1) throw Error("only " + E + " bytes available! programmer error!");
									var _ = new XMLHttpRequest();
									if (_.open("GET", t, !1), E !== y && _.setRequestHeader("Range", "bytes=" + V + "-" + te), _.responseType = "arraybuffer", _.overrideMimeType && _.overrideMimeType("text/plain; charset=x-user-defined"), _.send(null), !(200 <= _.status && 300 > _.status || _.status === 304)) throw Error("Couldn't load " + t + ". Status: " + _.status);
									V = _.response !== void 0 ? new Uint8Array(_.response || []) : hr(_.responseText || ""), Ft[U] = V;
								}
								if (typeof z.Ua[U] > "u") throw Error("doXHR failed!");
								return z.Ua[U];
							}), (l || !E) && (y = E = 1, y = E = this.cb(0).length, Ue("LazyFiles on gzip forces download of the whole file when length is accessed")), this.ub = E, this.sb = y, this.fb = !0;
						}
						get length() {
							return this.fb || this.wb(), this.ub;
						}
						get chunkSize() {
							return this.fb || this.wb(), this.sb;
						}
					}
					if (typeof XMLHttpRequest < "u") {
						if (!ce) throw "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";
						var s = new i(), f = void 0;
					} else f = t, s = void 0;
					var u = tt(e, r, n, o);
					s ? u.ra = s : f && (u.ra = null, u.url = f), Object.defineProperties(u, { ta: { get: function() {
						return this.ra.length;
					} } });
					var c = {};
					return Object.keys(u.qa).forEach((p) => {
						var l = u.qa[p];
						c[p] = (...E) => (Ve(u), l(...E));
					}), c.read = (p, l, E, P, L) => {
						if (Ve(u), p = p.node.ra, L >= p.length) l = 0;
						else {
							if (P = Math.min(p.length - L, P), p.slice) for (var y = 0; y < P; y++) l[E + y] = p[L + y];
							else for (y = 0; y < P; y++) l[E + y] = p.get(L + y);
							l = P;
						}
						return l;
					}, c.Ia = () => {
						throw Ve(u), $(), new a.oa(48);
					}, u.qa = c, u;
				}
			};
			function Pe(e, r) {
				if (r.charAt(0) === "/") return r;
				if (e = e === -100 ? a.cwd() : Y(e).path, r.length == 0) throw new a.oa(44);
				return e + "/" + r;
			}
			var me = void 0, nt = [
				0,
				31,
				60,
				91,
				121,
				152,
				182,
				213,
				244,
				274,
				305,
				335
			], ot = [
				0,
				31,
				59,
				90,
				120,
				151,
				181,
				212,
				243,
				273,
				304,
				334
			], ye = {}, kr = (e) => {
				if (e instanceof fr || e == "unwind") return Be;
				Ie(1, e);
			}, Nr = (e) => {
				Be = e, Ie(e, new fr(e));
			}, Ar = (e) => {
				Be = e, Nr(e);
			}, at = (e) => {
				if (!xe) try {
					e();
				} catch (r) {
					kr(r);
				}
			}, Ce = {}, br = () => {
				if (!Qe) {
					var e = {
						USER: "web_user",
						LOGNAME: "web_user",
						PATH: "/",
						PWD: "/",
						HOME: "/home/web_user",
						LANG: (typeof navigator == "object" && navigator.languages && navigator.languages[0] || "C").replace("-", "_") + ".UTF-8",
						_: Le || "./this.program"
					}, r;
					for (r in Ce) Ce[r] === void 0 ? delete e[r] : e[r] = Ce[r];
					var t = [];
					for (r in e) t.push(`${r}=${e[r]}`);
					Qe = t;
				}
				return Qe;
			}, Qe, b;
			a.bc = (e, r, t, n, o, i, s, f, u, c) => {
				function p(E) {
					function P(L) {
						if (c?.(), !f) {
							var y = e, z = r;
							if (y && (y = typeof y == "string" ? y : ue(y), z = r ? J(y + "/" + r) : y), y = We(n, o), z = a.create(z, y), L) {
								if (typeof L == "string") {
									for (var U = Array(L.length), V = 0, te = L.length; V < te; ++V) U[V] = L.charCodeAt(V);
									L = U;
								}
								a.chmod(z, y | 146), U = a.open(z, 577), a.write(U, L, 0, L.length, 0, u), a.close(U), a.chmod(z, y);
							}
						}
						i?.(), ze();
					}
					Kr(E, l, P, () => {
						s?.(), ze();
					}) || P(E);
				}
				var l = r ? Re(J(e + "/" + r)) : e;
				fe++, typeof t == "string" ? Vr(t).then(p, s) : p(t);
			}, a.ib(), h.mb = new a.oa(44), h.mb.stack = "<generic error, no stack>", le && q.ib();
			var it = {
				o: (e, r, t, n) => $(`Assertion failed: ${e ? H(x, e) : ""}, at: ` + [
					r ? r ? H(x, r) : "" : "unknown filename",
					t,
					n ? n ? H(x, n) : "" : "unknown function"
				]),
				n: (e) => {
					var r = new He(e);
					return C[r.wa + 12] == 0 && (C[r.wa + 12] = 1, De--), C[r.wa + 13] = 0, Se.push(r), Rr(e), Mr(e);
				},
				q: () => {
					k(0, 0);
					var e = Se.pop();
					Fr(e.nb), re = 0;
				},
				d: () => _e([]),
				j: (e) => _e([e]),
				K: (e, r) => _e([e, r]),
				B: () => {
					var e = Se.pop();
					e || $("no exception to throw");
					var r = e.nb;
					throw C[e.wa + 13] == 0 && (Se.push(e), C[e.wa + 13] = 1, C[e.wa + 12] = 0, De++), re = r, re;
				},
				a: (e, r, t) => {
					throw new He(e).Pa(r, t), re = e, De++, re;
				},
				R: () => De,
				g: (e) => {
					throw re ||= e, re;
				},
				w: function(e, r, t) {
					me = t;
					try {
						var n = Y(e);
						switch (r) {
							case 0:
								var o = K();
								if (0 > o) break;
								for (; a.streams[o];) o++;
								return Zr(n, o).fd;
							case 1:
							case 2: return 0;
							case 3: return n.flags;
							case 4: return o = K(), n.flags |= o, 0;
							case 12: return o = K(), Ne[o + 0 >> 1] = 2, 0;
							case 13:
							case 14: return 0;
						}
						return -28;
					} catch (i) {
						if (typeof a > "u" || i.name !== "ErrnoError") throw i;
						return -i.xa;
					}
				},
				D: function(e, r, t) {
					me = t;
					try {
						var n = Y(e);
						switch (r) {
							case 21509: return n.tty ? 0 : -59;
							case 21505:
								if (!n.tty) return -59;
								if (n.tty.Ea.Lb) {
									e = [
										3,
										28,
										127,
										21,
										4,
										0,
										1,
										0,
										17,
										19,
										26,
										0,
										18,
										15,
										23,
										22,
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
									];
									var o = K();
									O[o >> 2] = 25856, O[o + 4 >> 2] = 5, O[o + 8 >> 2] = 191, O[o + 12 >> 2] = 35387;
									for (var i = 0; 32 > i; i++) C[o + i + 17] = e[i] || 0;
								}
								return 0;
							case 21510:
							case 21511:
							case 21512: return n.tty ? 0 : -59;
							case 21506:
							case 21507:
							case 21508:
								if (!n.tty) return -59;
								if (n.tty.Ea.Mb) for (o = K(), e = [], i = 0; 32 > i; i++) e.push(C[o + i + 17]);
								return 0;
							case 21519: return n.tty ? (o = K(), O[o >> 2] = 0) : -59;
							case 21520: return n.tty ? -28 : -59;
							case 21531: return o = K(), a.$a(n, r, o);
							case 21523: return n.tty ? (n.tty.Ea.Nb && (i = [24, 80], o = K(), Ne[o >> 1] = i[0], Ne[o + 2 >> 1] = i[1]), 0) : -59;
							case 21524: return n.tty ? 0 : -59;
							case 21515: return n.tty ? 0 : -59;
							default: return -28;
						}
					} catch (s) {
						if (typeof a > "u" || s.name !== "ErrnoError") throw s;
						return -s.xa;
					}
				},
				E: function(e, r, t, n) {
					me = n;
					try {
						r = r ? H(x, r) : "", r = Pe(e, r);
						var o = n ? K() : 0;
						return a.open(r, t, o).fd;
					} catch (i) {
						if (typeof a > "u" || i.name !== "ErrnoError") throw i;
						return -i.xa;
					}
				},
				V: function(e, r, t, n) {
					try {
						return r = r ? H(x, r) : "", n = n ? H(x, n) : "", r = Pe(e, r), n = Pe(t, n), a.rename(r, n), 0;
					} catch (o) {
						if (typeof a > "u" || o.name !== "ErrnoError") throw o;
						return -o.xa;
					}
				},
				U: function(e, r) {
					try {
						e = e ? H(x, e) : "";
						var t = (0, a.stat)(e);
						O[r >> 2] = t.dev, O[r + 4 >> 2] = t.mode, A[r + 8 >> 2] = t.nlink, O[r + 12 >> 2] = t.uid, O[r + 16 >> 2] = t.gid, O[r + 20 >> 2] = t.rdev, oe[r + 24 >> 3] = BigInt(t.size), O[r + 32 >> 2] = 4096, O[r + 36 >> 2] = t.blocks;
						var n = t.atime.getTime(), o = t.mtime.getTime(), i = t.ctime.getTime();
						return oe[r + 40 >> 3] = BigInt(Math.floor(n / 1e3)), A[r + 48 >> 2] = n % 1e3 * 1e6, oe[r + 56 >> 3] = BigInt(Math.floor(o / 1e3)), A[r + 64 >> 2] = o % 1e3 * 1e6, oe[r + 72 >> 3] = BigInt(Math.floor(i / 1e3)), A[r + 80 >> 2] = i % 1e3 * 1e6, oe[r + 88 >> 3] = BigInt(t.ino), 0;
					} catch (s) {
						if (typeof a > "u" || s.name !== "ErrnoError") throw s;
						return -s.xa;
					}
				},
				T: function(e, r, t) {
					try {
						return r = r ? H(x, r) : "", r = Pe(e, r), t === 0 ? a.unlink(r) : t === 512 ? a.rmdir(r) : $("Invalid flags passed to unlinkat"), 0;
					} catch (n) {
						if (typeof a > "u" || n.name !== "ErrnoError") throw n;
						return -n.xa;
					}
				},
				Q: () => $(""),
				O: () => {},
				M: () => {
					throw 1 / 0;
				},
				W: function(e, r) {
					e = -0x20000000000000 > e || 0x20000000000000 < e ? NaN : Number(e), e = /* @__PURE__ */ new Date(1e3 * e), O[r >> 2] = e.getSeconds(), O[r + 4 >> 2] = e.getMinutes(), O[r + 8 >> 2] = e.getHours(), O[r + 12 >> 2] = e.getDate(), O[r + 16 >> 2] = e.getMonth(), O[r + 20 >> 2] = e.getFullYear() - 1900, O[r + 24 >> 2] = e.getDay();
					var t = e.getFullYear();
					O[r + 28 >> 2] = (t % 4 !== 0 || t % 100 === 0 && t % 400 !== 0 ? ot : nt)[e.getMonth()] + e.getDate() - 1 | 0, O[r + 36 >> 2] = -(60 * e.getTimezoneOffset()), t = new Date(e.getFullYear(), 6, 1).getTimezoneOffset();
					var n = new Date(e.getFullYear(), 0, 1).getTimezoneOffset();
					O[r + 32 >> 2] = (t != n && e.getTimezoneOffset() == Math.min(n, t)) | 0;
				},
				P: (e, r) => (ye[e] && (clearTimeout(ye[e].id), delete ye[e]), r && (ye[e] = {
					id: setTimeout(() => {
						delete ye[e], at(() => Dr(e, performance.now()));
					}, r),
					nc: r
				}), 0),
				H: (e, r, t, n) => {
					var o = (/* @__PURE__ */ new Date()).getFullYear(), i = new Date(o, 0, 1).getTimezoneOffset();
					o = new Date(o, 6, 1).getTimezoneOffset(), A[e >> 2] = 60 * Math.max(i, o), O[r >> 2] = +(i != o), r = (s) => {
						var f = Math.abs(s);
						return `UTC${0 <= s ? "-" : "+"}${String(Math.floor(f / 60)).padStart(2, "0")}${String(f % 60).padStart(2, "0")}`;
					}, e = r(i), r = r(o), o < i ? (ie(e, x, t, 17), ie(r, x, n, 17)) : (ie(e, x, n, 17), ie(r, x, t, 17));
				},
				F: () => Date.now(),
				S: (e) => {
					var r = x.length;
					if (e >>>= 0, 0x80000000 < e) return !1;
					for (var t = 1; 4 >= t; t *= 2) {
						var n = r * (1 + .2 / t);
						n = Math.min(n, e + 0x6000000);
						e: {
							n = (Math.min(0x80000000, 65536 * Math.ceil(Math.max(e, n) / 65536)) - ke.buffer.byteLength + 65535) / 65536 | 0;
							try {
								ke.grow(n), nr();
								var o = 1;
								break e;
							} catch {}
							o = void 0;
						}
						if (o) return !0;
					}
					return !1;
				},
				Y: (e, r) => {
					var t = 0;
					return br().forEach((n, o) => {
						var i = r + t;
						for (o = A[e + 4 * o >> 2] = i, i = 0; i < n.length; ++i) C[o++] = n.charCodeAt(i);
						C[o] = 0, t += n.length + 1;
					}), 0;
				},
				Z: (e, r) => {
					var t = br();
					A[e >> 2] = t.length;
					var n = 0;
					return t.forEach((o) => n += o.length + 1), A[r >> 2] = n, 0;
				},
				t: Ar,
				C: function(e) {
					try {
						var r = Y(e);
						return a.close(r), 0;
					} catch (t) {
						if (typeof a > "u" || t.name !== "ErrnoError") throw t;
						return t.xa;
					}
				},
				$: function(e, r, t, n) {
					try {
						e: {
							var o = Y(e);
							e = r;
							for (var i, s = r = 0; s < t; s++) {
								var f = A[e >> 2], u = A[e + 4 >> 2];
								e += 8;
								var c = a.read(o, C, f, u, i);
								if (0 > c) {
									var p = -1;
									break e;
								}
								if (r += c, c < u) break;
								typeof i < "u" && (i += c);
							}
							p = r;
						}
						return A[n >> 2] = p, 0;
					} catch (l) {
						if (typeof a > "u" || l.name !== "ErrnoError") throw l;
						return l.xa;
					}
				},
				X: function(e, r, t, n) {
					r = -0x20000000000000 > r || 0x20000000000000 < r ? NaN : Number(r);
					try {
						if (isNaN(r)) return 61;
						var o = Y(e);
						return a.va(o, r, t), oe[n >> 3] = BigInt(o.position), o.Xa && r === 0 && t === 0 && (o.Xa = null), 0;
					} catch (i) {
						if (typeof a > "u" || i.name !== "ErrnoError") throw i;
						return i.xa;
					}
				},
				_: function(e, r, t, n) {
					try {
						e: {
							var o = Y(e);
							e = r;
							for (var i, s = r = 0; s < t; s++) {
								var f = A[e >> 2], u = A[e + 4 >> 2];
								e += 8;
								var c = a.write(o, C, f, u, i);
								if (0 > c) {
									var p = -1;
									break e;
								}
								if (r += c, c < u) break;
								typeof i < "u" && (i += c);
							}
							p = r;
						}
						return A[n >> 2] = p, 0;
					} catch (l) {
						if (typeof a > "u" || l.name !== "ErrnoError") throw l;
						return l.xa;
					}
				},
				G: Dt,
				b: ft,
				c: st,
				h: ht,
				m: mt,
				J: gt,
				z: vt,
				p: ut,
				x: kt,
				v: At,
				y: Et,
				I: Ot,
				i: wt,
				e: lt,
				f: ct,
				k: pt,
				l: yt,
				L: dt,
				r: Nt,
				s: bt,
				u: St,
				A: (e) => e,
				N: Nr
			}, B;
			(async function() {
				fe++;
				var e = { a: it };
				sr ??= ir("qpdf.wasm") ? "qpdf.wasm" : w.locateFile ? w.locateFile("qpdf.wasm", W) : W + "qpdf.wasm";
				try {
					var r = await jr(e);
					return B = r.instance.exports, ke = B.aa, nr(), b = B.da, ar.unshift(B.ba), ze(), r;
				} catch (t) {
					X(t);
				}
			})();
			var Sr = w._main = (e, r) => (Sr = w._main = B.ca)(e, r), Dr = (e, r) => (Dr = B.ea)(e, r), k = (e, r) => (k = B.fa)(e, r), ve = (e) => (ve = B.ga)(e), S = (e) => (S = B.ha)(e), Ke = (e) => (Ke = B.ia)(e), D = () => (D = B.ja)(), Fr = (e) => (Fr = B.ka)(e), Rr = (e) => (Rr = B.la)(e), Tr = (e, r, t) => (Tr = B.ma)(e, r, t), Mr = (e) => (Mr = B.na)(e);
			function st(e, r, t) {
				var n = D();
				try {
					return b.get(e)(r, t);
				} catch (o) {
					if (S(n), o !== o + 0) throw o;
					k(1, 0);
				}
			}
			function ft(e, r) {
				var t = D();
				try {
					return b.get(e)(r);
				} catch (n) {
					if (S(t), n !== n + 0) throw n;
					k(1, 0);
				}
			}
			function ut(e, r, t, n, o, i, s) {
				var f = D();
				try {
					return b.get(e)(r, t, n, o, i, s);
				} catch (u) {
					if (S(f), u !== u + 0) throw u;
					k(1, 0);
				}
			}
			function ct(e, r, t) {
				var n = D();
				try {
					b.get(e)(r, t);
				} catch (o) {
					if (S(n), o !== o + 0) throw o;
					k(1, 0);
				}
			}
			function lt(e, r) {
				var t = D();
				try {
					b.get(e)(r);
				} catch (n) {
					if (S(t), n !== n + 0) throw n;
					k(1, 0);
				}
			}
			function wt(e) {
				var r = D();
				try {
					b.get(e)();
				} catch (t) {
					if (S(r), t !== t + 0) throw t;
					k(1, 0);
				}
			}
			function ht(e, r, t, n) {
				var o = D();
				try {
					return b.get(e)(r, t, n);
				} catch (i) {
					if (S(o), i !== i + 0) throw i;
					k(1, 0);
				}
			}
			function dt(e, r, t, n, o, i) {
				var s = D();
				try {
					b.get(e)(r, t, n, o, i);
				} catch (f) {
					if (S(s), f !== f + 0) throw f;
					k(1, 0);
				}
			}
			function pt(e, r, t, n) {
				var o = D();
				try {
					b.get(e)(r, t, n);
				} catch (i) {
					if (S(o), i !== i + 0) throw i;
					k(1, 0);
				}
			}
			function mt(e, r, t, n, o) {
				var i = D();
				try {
					return b.get(e)(r, t, n, o);
				} catch (s) {
					if (S(i), s !== s + 0) throw s;
					k(1, 0);
				}
			}
			function yt(e, r, t, n, o) {
				var i = D();
				try {
					b.get(e)(r, t, n, o);
				} catch (s) {
					if (S(i), s !== s + 0) throw s;
					k(1, 0);
				}
			}
			function vt(e, r, t, n, o, i) {
				var s = D();
				try {
					return b.get(e)(r, t, n, o, i);
				} catch (f) {
					if (S(s), f !== f + 0) throw f;
					k(1, 0);
				}
			}
			function Et(e, r, t, n, o, i) {
				var s = D();
				try {
					return b.get(e)(r, t, n, o, i);
				} catch (f) {
					if (S(s), f !== f + 0) throw f;
					k(1, 0);
				}
			}
			function gt(e, r, t, n, o, i) {
				var s = D();
				try {
					return b.get(e)(r, t, n, o, i);
				} catch (f) {
					if (S(s), f !== f + 0) throw f;
					k(1, 0);
				}
			}
			function Ot(e, r, t) {
				var n = D();
				try {
					return b.get(e)(r, t);
				} catch (o) {
					if (S(n), o !== o + 0) throw o;
					k(1, 0);
				}
			}
			function kt(e, r, t, n, o, i, s, f) {
				var u = D();
				try {
					return b.get(e)(r, t, n, o, i, s, f);
				} catch (c) {
					if (S(u), c !== c + 0) throw c;
					k(1, 0);
				}
			}
			function Nt(e, r, t, n, o, i, s, f) {
				var u = D();
				try {
					b.get(e)(r, t, n, o, i, s, f);
				} catch (c) {
					if (S(u), c !== c + 0) throw c;
					k(1, 0);
				}
			}
			function At(e, r, t, n, o, i, s, f, u, c, p, l) {
				var E = D();
				try {
					return b.get(e)(r, t, n, o, i, s, f, u, c, p, l);
				} catch (P) {
					if (S(E), P !== P + 0) throw P;
					k(1, 0);
				}
			}
			function bt(e, r, t, n, o, i, s, f, u, c, p) {
				var l = D();
				try {
					b.get(e)(r, t, n, o, i, s, f, u, c, p);
				} catch (E) {
					if (S(l), E !== E + 0) throw E;
					k(1, 0);
				}
			}
			function St(e, r, t, n, o, i, s, f, u, c, p, l, E, P, L, y) {
				var z = D();
				try {
					b.get(e)(r, t, n, o, i, s, f, u, c, p, l, E, P, L, y);
				} catch (U) {
					if (S(z), U !== U + 0) throw U;
					k(1, 0);
				}
			}
			function Dt(e, r, t) {
				var n = D();
				try {
					return b.get(e)(r, t);
				} catch (o) {
					if (S(n), o !== o + 0) throw o;
					k(1, 0);
				}
			}
			w.callMain = Pr, w.ENV = Ce, w.FS = a, w.NODEFS = q, w.WORKERFS = T;
			var qe;
			he = function e() {
				qe || Cr(), qe || (he = e);
			};
			function Pr(e = []) {
				var r = Sr;
				e.unshift(Le);
				var t = e.length, n = Ke(4 * (t + 1)), o = n;
				e.forEach((s) => {
					var f = A, u = o >> 2, c = Ge(s) + 1, p = Ke(c);
					ie(s, x, p, c), f[u] = p, o += 4;
				}), A[o >> 2] = 0;
				try {
					var i = r(t, n);
					return Ar(i, !0), i;
				} catch (s) {
					return kr(s);
				}
			}
			function Cr() {
				var e = tr;
				if (!(0 < fe)) {
					if (w.preRun) for (typeof w.preRun == "function" && (w.preRun = [w.preRun]); w.preRun.length;) {
						var r = w.preRun.shift();
						or.unshift(r);
					}
					be(or), 0 < fe || qe || (qe = !0, w.calledRun = !0, xe || (w.noFSInit || a.Za || a.Pa(), a.Ya = !1, be(ar), be(Br), Q(w), qr && Pr(e), be(zr)));
				}
			}
			var qr = !0;
			return w.noInitialRun && (qr = !1), Cr(), Object.assign(a, {
				init: a.Pa,
				mkdir: a.mkdir,
				mount: a.sa,
				unlink: a.unlink,
				unmount: a.Tb,
				chdir: a.chdir,
				writeFile: a.writeFile,
				readFile: a.readFile,
				createLazyFile: a.Eb,
				setIgnorePermissions: function(e) {
					a.Ya = e;
				}
			}), G = Ee, G;
		});
	})();
	typeof d == "object" && typeof m == "object" ? (m.exports = g, m.exports.default = g) : typeof v == "function" && v.amd && v([], () => g);
}))(), 1), Ut = "/pdf-online/assets/qpdf-B7vamGNu.wasm";
let Ze = null;
function er() {
	return Ze || (Ze = (0, It.default)({ locateFile: (d) => d.endsWith(".wasm") ? Ut : d })), Ze;
}
self.onmessage = async (d) => {
	const { id: m, type: v, payload: g } = d.data;
	if (v === "merge") {
		await xt(m, g.blobs ?? []);
		return;
	}
	if (v === "unlock") try {
		const { buffer: N, password: ee } = g;
		if (!N) throw new Error("Missing PDF data");
		const G = await er(), w = "/input.pdf", Q = "/output.pdf";
		G.FS.writeFile(w, new Uint8Array(N));
		const X = ["--decrypt"];
		ee && X.push(`--password=${ee}`), X.push(w, Q);
		const Ee = G.callMain(X);
		try {
			G.FS.unlink(w);
		} catch {}
		if (Ee !== 0) throw new Error(`QPDF process exited with code ${Ee}. Please verify the password is correct.`);
		const ge = G.FS.readFile(Q);
		try {
			G.FS.unlink(Q);
		} catch {}
		self.postMessage({
			id: m,
			result: {
				success: !0,
				data: ge.buffer
			}
		}, { transfer: [ge.buffer] });
	} catch (N) {
		const ee = N instanceof Error ? N.message : "Failed to unlock the PDF.";
		self.postMessage({
			id: m,
			result: {
				success: !1,
				error: ee
			}
		});
	}
};
async function xt(d, m) {
	const v = [];
	try {
		if (m.length === 0) throw new Error("No files to merge");
		const g = await er();
		for (let w = 0; w < m.length; w += 1) {
			const Q = `/in-${w}.pdf`, X = m[w];
			if (!X) throw new Error(`File ${w + 1} is missing`);
			g.FS.writeFile(Q, new Uint8Array(await X.arrayBuffer())), v.push(Q);
		}
		const N = "/merged.pdf";
		await Bt(g, [
			"--empty",
			"--pages",
			...v.flatMap((w) => [w, "1-z"]),
			"--",
			N
		]);
		const ee = g.FS.readFile(N);
		Lr(g, [...v, N]);
		const G = Ht(ee);
		self.postMessage({
			id: d,
			result: {
				success: !0,
				data: G
			}
		}, { transfer: [G] });
	} catch (g) {
		try {
			Lr(await er(), v);
		} catch {}
		const N = g instanceof Error ? g.message : "Could not merge these PDFs";
		self.postMessage({
			id: d,
			result: {
				success: !1,
				error: N
			}
		});
	}
}
async function Bt(d, m) {
	try {
		const v = d.callMain(m);
		if (typeof v == "number" && v !== 0 && v !== 3) throw new Error(`Could not merge these PDFs (${v})`);
	} catch (v) {
		const g = zt(v);
		if (g === 0 || g === 3) return;
		throw v instanceof Error ? v : /* @__PURE__ */ new Error("Could not merge these PDFs");
	}
}
function zt(d) {
	if (!d || typeof d != "object" || !("status" in d)) return null;
	const m = d.status;
	return typeof m == "number" ? m : null;
}
function Lr(d, m) {
	for (const v of m) try {
		d.FS.unlink(v);
	} catch {}
}
function Ht(d) {
	if (d.buffer instanceof ArrayBuffer && d.byteOffset === 0 && d.byteLength === d.buffer.byteLength) return d.buffer;
	const m = new ArrayBuffer(d.byteLength);
	return new Uint8Array(m).set(d), m;
}

//# sourceMappingURL=qpdf.worker-Drt35hgP.js.map