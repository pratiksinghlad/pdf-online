var Dt = Object.create, qr = Object.defineProperty, Rt = Object.getOwnPropertyDescriptor, Tt = Object.getOwnPropertyNames, Ft = Object.getPrototypeOf, Ir = Object.prototype.hasOwnProperty, Lr = (g, y) => () => (y || (g((y = { exports: {} }).exports, y, y.exports), g = null), y.exports), Mt = (g, y, j, z) => {
	if (y && typeof y == "object" || typeof y == "function") for (let I of Tt(y)) !Ir.call(g, I) && I !== j && (z = Rt(y, I), qr(g, I, {
		get: z && z.get && !z.configurable ? z.get : () => y[I],
		enumerable: !z || z.enumerable
	}));
	return g;
}, Pt = (g, y, j) => (j = g != null ? Dt(Ft(g)) : {}, Mt(y || !g || !g.__esModule || !Ir.call(g, "default") ? qr(j, "default", {
	value: g,
	enumerable: !0
}) : j, g)), Je = Lr(((g, y) => {
	y.exports = {};
})), qt = Pt(Lr(((g, y) => {
	var j, z = (() => {
		var I = typeof document < "u" ? document.currentScript?.src : void 0;
		return typeof __filename < "u" && (I = I || __filename), (function(ie = {}) {
			var K, d = ie, se, ee, Ee = new Promise((e, r) => {
				se = e, ee = r;
			}), ge = typeof window == "object", le = typeof WorkerGlobalScope < "u", ce = typeof process == "object" && typeof process.versions == "object" && typeof process.versions.node == "string" && process.type != "renderer";
			d.noInitialRun = !0;
			var er = Object.assign({}, d), rr = [], Ie = "./this.program", Le = (e, r) => {
				throw r;
			}, G = "", Oe, we;
			if (ce) {
				var A = Je();
				Je(), G = __dirname + "/", we = (e) => (e = be(e) ? new URL(e) : e, A.readFileSync(e)), Oe = async (e) => (e = be(e) ? new URL(e) : e, A.readFileSync(e, void 0)), !d.thisProgram && 1 < process.argv.length && (Ie = process.argv[1].replace(/\\/g, "/")), rr = process.argv.slice(2), Le = (e, r) => {
					throw process.exitCode = e, r;
				};
			} else (ge || le) && (le ? G = self.location.href : typeof document < "u" && document.currentScript && (G = document.currentScript.src), I && (G = I), G.startsWith("blob:") ? G = "" : G = G.substr(0, G.replace(/[?#].*/, "").lastIndexOf("/") + 1), le && (we = (e) => {
				var r = new XMLHttpRequest();
				return r.open("GET", e, !1), r.responseType = "arraybuffer", r.send(null), new Uint8Array(r.response);
			}), Oe = async (e) => {
				if (be(e)) return new Promise((t, n) => {
					var o = new XMLHttpRequest();
					o.open("GET", e, !0), o.responseType = "arraybuffer", o.onload = () => {
						o.status == 200 || o.status == 0 && o.response ? t(o.response) : n(o.status);
					}, o.onerror = n, o.send(null);
				});
				var r = await fetch(e, { credentials: "same-origin" });
				if (r.ok) return r.arrayBuffer();
				throw Error(r.status + " : " + r.url);
			});
			var Ue = console.log.bind(console), re = console.error.bind(console);
			Object.assign(d, er), er = null;
			var ke, xe = !1, ze, F, L, Ne, v, O, te;
			function tr() {
				var e = ke.buffer;
				d.HEAP8 = F = new Int8Array(e), d.HEAP16 = Ne = new Int16Array(e), d.HEAPU8 = L = new Uint8Array(e), d.HEAPU16 = new Uint16Array(e), d.HEAP32 = v = new Int32Array(e), d.HEAPU32 = O = new Uint32Array(e), d.HEAPF32 = new Float32Array(e), d.HEAPF64 = new Float64Array(e), d.HEAP64 = te = new BigInt64Array(e), d.HEAPU64 = new BigUint64Array(e);
			}
			var nr = [], or = [], Ur = [], xr = [], fe = 0, he = null;
			function Be() {
				if (fe--, fe == 0 && he) {
					var e = he;
					he = null, e();
				}
			}
			function W(e) {
				throw e = "Aborted(" + e + ")", re(e), xe = !0, e = new WebAssembly.RuntimeError(e + ". Build with -sASSERTIONS for more info."), ee(e), e;
			}
			var ar = (e) => e.startsWith("data:application/octet-stream;base64,"), be = (e) => e.startsWith("file://"), ir;
			async function zr(e) {
				try {
					var r = await Oe(e);
					return new Uint8Array(r);
				} catch {}
				if (we) e = we(e);
				else throw "both async and sync fetching of the wasm failed";
				return e;
			}
			async function Br(e, r) {
				try {
					var t = await zr(e);
					return await WebAssembly.instantiate(t, r);
				} catch (n) {
					re(`failed to asynchronously prepare wasm: ${n}`), W(n);
				}
			}
			async function Hr(e) {
				var r = ir;
				if (!(typeof WebAssembly.instantiateStreaming != "function" || ar(r) || be(r) || ce) && typeof fetch == "function") try {
					var t = fetch(r, { credentials: "same-origin" });
					return await WebAssembly.instantiateStreaming(t, e);
				} catch (n) {
					re(`wasm streaming compile failed: ${n}`), re("falling back to ArrayBuffer instantiation");
				}
				return Br(r, e);
			}
			class sr {
				name = "ExitStatus";
				constructor(r) {
					this.message = `Program terminated with exit(${r})`, this.status = r;
				}
			}
			var Ae = (e) => {
				for (; 0 < e.length;) e.shift()(d);
			}, fr = typeof TextDecoder < "u" ? new TextDecoder() : void 0, B = (e, r = 0) => {
				for (var t = r + NaN, n = r; e[n] && !(n >= t);) ++n;
				if (16 < n - r && e.buffer && fr) return fr.decode(e.subarray(r, n));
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
			}, Se = [], De = 0, J = 0;
			class He {
				constructor(r) {
					this.nb = r, this.wa = r - 24;
				}
				Pa(r, t) {
					O[this.wa + 16 >> 2] = 0, O[this.wa + 4 >> 2] = r, O[this.wa + 8 >> 2] = t;
				}
			}
			var _e = (e) => {
				var r = J;
				if (!r) return ye(0), 0;
				var t = new He(r);
				O[t.wa + 16 >> 2] = r;
				var n = O[t.wa + 4 >> 2];
				if (!n) return ye(0), r;
				for (var o of e) {
					if (o === 0 || o === n) break;
					if (Tr(o, n, t.wa + 16)) return ye(o), r;
				}
				return ye(n), r;
			}, X = () => {
				var e = v[+me >> 2];
				return me += 4, e;
			}, ur = (e, r) => {
				for (var t = 0, n = e.length - 1; 0 <= n; n--) {
					var o = e[n];
					o === "." ? e.splice(n, 1) : o === ".." ? (e.splice(n, 1), t++) : t && (e.splice(n, 1), t--);
				}
				if (r) for (; t; t--) e.unshift("..");
				return e;
			}, V = (e) => {
				var r = e.charAt(0) === "/", t = e.substr(-1) === "/";
				return (e = ur(e.split("/").filter((n) => !!n), !r).join("/")) || r || (e = "."), e && t && (e += "/"), (r ? "/" : "") + e;
			}, Re = (e) => {
				var r = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1);
				return e = r[0], r = r[1], !e && !r ? "." : (r &&= r.substr(0, r.length - 1), e + r);
			}, ne = (e) => {
				if (e === "/") return "/";
				e = V(e), e = e.replace(/\/$/, "");
				var r = e.lastIndexOf("/");
				return r === -1 ? e : e.substr(r + 1);
			}, _r = (...e) => V(e.join("/")), de = (e, r) => V(e + "/" + r), jr = () => {
				if (typeof crypto == "object" && typeof crypto.getRandomValues == "function") return (t) => crypto.getRandomValues(t);
				if (ce) try {
					var e = Je();
					if (e.randomFillSync) return (t) => e.randomFillSync(t);
					var r = e.randomBytes;
					return (t) => (t.set(r(t.byteLength)), t);
				} catch {}
				W("initRandomDevice");
			}, lr = (e) => (lr = jr())(e), Te = (...e) => {
				for (var r = "", t = !1, n = e.length - 1; -1 <= n && !t; n--) {
					if (t = 0 <= n ? e[n] : a.cwd(), typeof t != "string") throw new TypeError("Arguments to path.resolve must be strings");
					if (!t) return "";
					r = t + "/" + r, t = t.charAt(0) === "/";
				}
				return r = ur(r.split("/").filter((o) => !!o), !t).join("/"), (t ? "/" : "") + r || ".";
			}, cr = (e, r) => {
				function t(s) {
					for (var f = 0; f < s.length && s[f] === ""; f++);
					for (var u = s.length - 1; 0 <= u && s[u] === ""; u--);
					return f > u ? [] : s.slice(f, u - f + 1);
				}
				e = Te(e).substr(1), r = Te(r).substr(1), e = t(e.split("/")), r = t(r.split("/"));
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
			}, oe = (e, r, t, n) => {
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
			function wr(e) {
				var r = Array(Ge(e) + 1);
				return e = oe(e, r, 0, r.length), r.length = e, r;
			}
			var hr = [];
			function dr(e, r) {
				hr[e] = {
					input: [],
					output: [],
					Ea: r
				}, $e(e, Gr);
			}
			var Gr = {
				open(e) {
					var r = hr[e.node.rdev];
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
			}, Wr = {
				pb() {
					e: {
						if (!je.length) {
							var e = null;
							if (ce) {
								var r = Buffer.alloc(256), t = 0, n = process.stdin.fd;
								try {
									t = A.readSync(n, r, 0, 256);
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
							je = wr(e);
						}
						e = je.shift();
					}
					return e;
				},
				eb(e, r) {
					r === null || r === 10 ? (Ue(B(e.output)), e.output = []) : r != 0 && e.output.push(r);
				},
				fsync(e) {
					e.output && 0 < e.output.length && (Ue(B(e.output)), e.output = []);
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
			}, $r = {
				eb(e, r) {
					r === null || r === 10 ? (re(B(e.output)), e.output = []) : r != 0 && e.output.push(r);
				},
				fsync(e) {
					e.output && 0 < e.output.length && (re(B(e.output)), e.output = []);
				}
			};
			function pr(e, r) {
				var t = e.ra ? e.ra.length : 0;
				t >= r || (r = Math.max(r, t * (1048576 > t ? 2 : 1.125) >>> 0), t != 0 && (r = Math.max(r, 256)), t = e.ra, e.ra = new Uint8Array(r), 0 < e.ta && e.ra.set(t.subarray(0, e.ta), 0));
			}
			var w = {
				Da: null,
				sa() {
					return w.createNode(null, "/", 16895, 0);
				},
				createNode(e, r, t, n) {
					if ((t & 61440) === 24576 || a.isFIFO(t)) throw new a.oa(63);
					return w.Da || (w.Da = {
						dir: {
							node: {
								ya: w.pa.ya,
								ua: w.pa.ua,
								lookup: w.pa.lookup,
								Aa: w.pa.Aa,
								rename: w.pa.rename,
								unlink: w.pa.unlink,
								rmdir: w.pa.rmdir,
								readdir: w.pa.readdir,
								symlink: w.pa.symlink
							},
							stream: { va: w.qa.va }
						},
						file: {
							node: {
								ya: w.pa.ya,
								ua: w.pa.ua
							},
							stream: {
								va: w.qa.va,
								read: w.qa.read,
								write: w.qa.write,
								Oa: w.qa.Oa,
								Ia: w.qa.Ia,
								La: w.qa.La
							}
						},
						link: {
							node: {
								ya: w.pa.ya,
								ua: w.pa.ua,
								readlink: w.pa.readlink
							},
							stream: {}
						},
						jb: {
							node: {
								ya: w.pa.ya,
								ua: w.pa.ua
							},
							stream: a.Db
						}
					}), t = a.createNode(e, r, t, n), R(t.mode) ? (t.pa = w.Da.dir.node, t.qa = w.Da.dir.stream, t.ra = {}) : a.isFile(t.mode) ? (t.pa = w.Da.file.node, t.qa = w.Da.file.stream, t.ta = 0, t.ra = null) : (t.mode & 61440) === 40960 ? (t.pa = w.Da.link.node, t.qa = w.Da.link.stream) : (t.mode & 61440) === 8192 && (t.pa = w.Da.jb.node, t.qa = w.Da.jb.stream), t.atime = t.mtime = t.ctime = Date.now(), e && (e.ra[r] = t, e.atime = e.mtime = e.ctime = t.atime), t;
				},
				hc(e) {
					return e.ra ? e.ra.subarray ? e.ra.subarray(0, e.ta) : new Uint8Array(e.ra) : /* @__PURE__ */ new Uint8Array(0);
				},
				pa: {
					ya(e) {
						var r = {};
						return r.dev = (e.mode & 61440) === 8192 ? e.id : 1, r.ino = e.id, r.mode = e.mode, r.nlink = 1, r.uid = 0, r.gid = 0, r.rdev = e.rdev, R(e.mode) ? r.size = 4096 : a.isFile(e.mode) ? r.size = e.ta : (e.mode & 61440) === 40960 ? r.size = e.link.length : r.size = 0, r.atime = new Date(e.atime), r.mtime = new Date(e.mtime), r.ctime = new Date(e.ctime), r.Fa = 4096, r.blocks = Math.ceil(r.size / r.Fa), r;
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
						throw w.mb;
					},
					Aa(e, r, t, n) {
						return w.createNode(e, r, t, n);
					},
					rename(e, r, t) {
						try {
							var n = Q(r, t);
						} catch {}
						if (n) {
							if (R(e.mode)) for (var o in n.ra) throw new a.oa(55);
							pe(n);
						}
						delete e.parent.ra[e.name], r.ra[t] = e, e.name = t, r.ctime = r.mtime = e.parent.ctime = e.parent.mtime = Date.now();
					},
					unlink(e, r) {
						delete e.ra[r], e.ctime = e.mtime = Date.now();
					},
					rmdir(e, r) {
						var t = Q(e, r), n;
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
						return e = w.createNode(e, r, 41471, 0), e.link = t, e;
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
						if (r.buffer === F.buffer && (i = !1), !n) return 0;
						if (e = e.node, e.mtime = e.ctime = Date.now(), r.subarray && (!e.ra || e.ra.subarray)) {
							if (i) return e.ra = r.subarray(t, t + n), e.ta = n;
							if (e.ta === 0 && o === 0) return e.ra = r.slice(t, t + n), e.ta = n;
							if (o + n <= e.ta) return e.ra.set(r.subarray(t, t + n), o), n;
						}
						if (pr(e, o + n), e.ra.subarray && r.subarray) e.ra.set(r.subarray(t, t + n), o);
						else for (i = 0; i < n; i++) e.ra[o + i] = r[t + i];
						return e.ta = Math.max(e.ta, o + n), n;
					},
					va(e, r, t) {
						if (t === 1 ? r += e.position : t === 2 && a.isFile(e.node.mode) && (r += e.node.ta), 0 > r) throw new a.oa(28);
						return r;
					},
					Oa(e, r, t) {
						pr(e.node, r + t), e.node.ta = Math.max(e.node.ta, r + t);
					},
					Ia(e, r, t, n, o) {
						if (!a.isFile(e.node.mode)) throw new a.oa(43);
						if (e = e.node.ra, o & 2 || !e || e.buffer !== F.buffer) {
							if (n = !0, W(), o = void 0, !o) throw new a.oa(48);
							e && ((0 < t || t + r < e.length) && (e.subarray ? e = e.subarray(t, t + r) : e = Array.prototype.slice.call(e, t, t + r)), F.set(e, o));
						} else n = !1, o = e.byteOffset;
						return {
							wa: o,
							Ab: n
						};
					},
					La(e, r, t, n) {
						return w.qa.write(e, r, 0, n, t, !1), 0;
					}
				}
			}, Yr = async (e) => (e = await Oe(e), new Uint8Array(e)), Xr = [], Vr = (e, r, t, n) => {
				typeof Browser < "u" && Browser.Pa();
				var o = !1;
				return Xr.forEach((i) => {
					!o && i.canHandle(r) && (i.handle(e, r, t, n), o = !0);
				}), o;
			}, We = (e, r) => {
				var t = 0;
				return e && (t |= 365), r && (t |= 146), t;
			}, Qr = {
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
			function C(e) {
				try {
					return e();
				} catch (r) {
					throw r.code ? r.code === "UNKNOWN" ? new a.oa(28) : new a.oa(Qr[r.code]) : r;
				}
			}
			function mr(e) {
				return C(() => {
					var r = A.lstatSync(e).mode;
					return M.Ta && (r |= (r & 292) >> 2), r;
				});
			}
			function _(e) {
				for (var r = []; e.parent !== e;) r.push(e.name), e = e.parent;
				return r.push(e.sa.Ma.root), r.reverse(), _r(...r);
			}
			var M = {
				Ta: !1,
				ib() {
					M.Ta = !!process.platform.match(/^win/);
					var e = process.binding("constants");
					e.fs && (e = e.fs), M.ob = {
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
					return M.createNode(null, "/", mr(e.Ma.root), 0);
				},
				createNode(e, r, t) {
					if (!R(t) && !a.isFile(t) && (t & 61440) !== 40960) throw new a.oa(28);
					return e = a.createNode(e, r, t), e.pa = M.pa, e.qa = M.qa, e;
				},
				pa: {
					ya(e) {
						var r = _(e), t;
						return C(() => t = A.lstatSync(r)), M.Ta && (t.Fa || (t.Fa = 4096), t.blocks || (t.blocks = (t.size + t.Fa - 1) / t.Fa | 0), t.mode |= (t.mode & 292) >> 2), {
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
						var t = _(e);
						C(() => {
							if (r.mode !== void 0) {
								var n = r.mode;
								M.Ta && (n &= 384), A.chmodSync(t, n), e.mode = r.mode;
							}
							r.size !== void 0 && A.truncateSync(t, r.size);
						});
					},
					lookup(e, r) {
						var t = _(e);
						return t = V(t + "/" + r), t = mr(t), M.createNode(e, r, t);
					},
					Aa(e, r, t, n) {
						var o = M.createNode(e, r, t, n), i = _(o);
						return C(() => {
							R(o.mode) ? A.mkdirSync(i, o.mode) : A.writeFileSync(i, "", { mode: o.mode });
						}), o;
					},
					rename(e, r, t) {
						var n = _(e), o = de(_(r), t);
						try {
							a.unlink(o);
						} catch {}
						C(() => A.renameSync(n, o)), e.name = t;
					},
					unlink(e, r) {
						var t = de(_(e), r);
						C(() => A.unlinkSync(t));
					},
					rmdir(e, r) {
						var t = de(_(e), r);
						C(() => A.rmdirSync(t));
					},
					readdir(e) {
						var r = _(e);
						return C(() => A.readdirSync(r));
					},
					symlink(e, r, t) {
						var n = de(_(e), r);
						C(() => A.symlinkSync(t, n));
					},
					readlink(e) {
						var r = _(e);
						return C(() => A.readlinkSync(r));
					},
					hb(e) {
						var r = C(() => A.mc(e));
						return r.Ib = r.Bb, r;
					}
				},
				qa: {
					open(e) {
						var r = _(e.node);
						C(() => {
							if (a.isFile(e.node.mode)) {
								e.Ka.tb = 1;
								var t = A, n = t.openSync, o = e.flags;
								o &= -2721793;
								var i = 0, s;
								for (s in M.ob) o & s && (i |= M.ob[s], o ^= s);
								if (o) throw new a.oa(28);
								e.Ra = n.call(t, r, i);
							}
						});
					},
					close(e) {
						C(() => {
							a.isFile(e.node.mode) && e.Ra && --e.Ka.tb === 0 && A.closeSync(e.Ra);
						});
					},
					Fb(e) {
						e.Ka.tb++;
					},
					read(e, r, t, n, o) {
						return n === 0 ? 0 : C(() => A.readSync(e.Ra, new Int8Array(r.buffer, t, n), 0, n, o));
					},
					write(e, r, t, n, o) {
						return C(() => A.writeSync(e.Ra, new Int8Array(r.buffer, t, n), 0, n, o));
					},
					va(e, r, t) {
						var n = r;
						if (t === 1 ? n += e.position : t === 2 && a.isFile(e.node.mode) && C(() => {
							n += A.fstatSync(e.Ra).size;
						}), 0 > n) throw new a.oa(28);
						return n;
					},
					Ia(e, r, t) {
						if (!a.isFile(e.node.mode)) throw new a.oa(43);
						return W(), M.qa.read(e, F, void 0, r, t), {
							wa: void 0,
							Ab: !0
						};
					},
					La(e, r, t, n) {
						return M.qa.write(e, r, 0, n, t, !1), 0;
					}
				}
			}, D = {
				Wa: 16895,
				Na: 33279,
				gb: null,
				sa(e) {
					function r(i) {
						i = i.split("/");
						for (var s = n, f = 0; f < i.length - 1; f++) {
							var u = i.slice(0, f + 1).join("/");
							let l, h;
							(l = o)[h = u] || (l[h] = D.createNode(s, i[f], D.Wa, 0)), s = o[u];
						}
						return s;
					}
					function t(i) {
						return i = i.split("/"), i[i.length - 1];
					}
					le || W(), D.gb ?? (D.gb = new FileReaderSync());
					var n = D.createNode(null, "/", D.Wa, 0), o = {};
					return Array.prototype.forEach.call(e.Ma.files || [], function(i) {
						D.createNode(r(i.name), t(i.name), D.Na, 0, i, i.lastModifiedDate);
					}), (e.Ma.blobs || []).forEach((i) => {
						D.createNode(r(i.name), t(i.name), D.Na, 0, i.data);
					}), (e.Ma.packages || []).forEach((i) => {
						i.metadata.files.forEach((s) => {
							var f = s.filename.substr(1);
							D.createNode(r(f), t(f), D.Na, 0, i.blob.slice(s.start, s.end));
						});
					}), n;
				},
				createNode(e, r, t, n, o, i) {
					return n = a.createNode(e, r, t), n.mode = t, n.pa = D.pa, n.qa = D.qa, n.atime = n.mtime = n.ctime = (i || /* @__PURE__ */ new Date()).getTime(), D.Na !== D.Wa || W(), t === D.Na ? (n.size = o.size, n.ra = o) : (n.size = 4096, n.ra = {}), e && (e.ra[r] = n), n;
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
						return o >= e.node.size ? 0 : (e = e.node.ra.slice(o, o + n), n = D.gb.readAsArrayBuffer(e), r.set(new Uint8Array(n), t), e.size);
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
			function R(e) {
				return (e & 61440) === 16384;
			}
			function Q(e, r) {
				var t = R(e.mode) ? (t = ae(e, "x")) ? t : e.pa.lookup ? 0 : 2 : 54;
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
			function S(e, r = {}) {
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
						if (e[i] === "..") o = Re(o), n = n.parent;
						else {
							o = V(o + "/" + e[i]);
							try {
								n = Q(n, e[i]);
							} catch (f) {
								if (f?.xa === 44 && s && r.Qb) return { path: o };
								throw f;
							}
							if (!n.Ba || s && !r.Sa || (n = n.Ba.root), (n.mode & 61440) === 40960 && (!s || r.za)) {
								if (!n.pa.readlink) throw new a.oa(52);
								n = n.pa.readlink(n), n.charAt(0) === "/" || (n = Re(o) + "/" + n), e = n + "/" + e.slice(i + 1).join("/");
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
			function yr(e) {
				var r = [
					"r",
					"w",
					"rw"
				][e & 3];
				return e & 512 && (r += "w"), r;
			}
			function ae(e, r) {
				if (a.Ya) return 0;
				if (!r.includes("r") || e.mode & 292) {
					if (r.includes("w") && !(e.mode & 146) || r.includes("x") && !(e.mode & 73)) return 2;
				} else return 2;
				return 0;
			}
			function Xe(e, r) {
				if (!R(e.mode)) return 54;
				try {
					return Q(e, r), 20;
				} catch {}
				return ae(e, "wx");
			}
			function Fe(e, r, t) {
				try {
					var n = Q(e, r);
				} catch (o) {
					return o.xa;
				}
				if (e = ae(e, "wx")) return e;
				if (t) {
					if (!R(n.mode)) return 54;
					if (a.qb(n) || ue(n) === a.cwd()) return 10;
				} else if (R(n.mode)) return 31;
				return 0;
			}
			function $(e) {
				if (e = a.Kb(e), !e) throw new a.oa(8);
				return e;
			}
			function Er(e, r = -1) {
				if (e = Object.assign(new a.yb(), e), r == -1) e: {
					for (r = 0; r <= a.zb; r++) if (!a.streams[r]) break e;
					throw new a.oa(33);
				}
				return e.fd = r, a.streams[r] = e;
			}
			function Kr(e, r = -1) {
				return e = Er(e, r), e.qa?.Fb?.(e), e;
			}
			function gr(e) {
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
			function Jr() {
				a.mkdir("/dev"), $e(a.Ha(1, 3), {
					read: () => 0,
					write: (n, o, i, s) => s,
					va: () => 0
				}), Me("/dev/null", a.Ha(1, 3)), dr(a.Ha(5, 0), Wr), dr(a.Ha(6, 0), $r), Me("/dev/tty", a.Ha(5, 0)), Me("/dev/tty1", a.Ha(6, 0));
				var e = /* @__PURE__ */ new Uint8Array(1024), r = 0, t = () => (r === 0 && (r = lr(e).byteLength), e[--r]);
				a.Ga("/dev", "random", t), a.Ga("/dev", "urandom", t), a.mkdir("/dev/shm"), a.mkdir("/dev/shm/tmp");
			}
			function Zr() {
				a.mkdir("/proc");
				var e = a.mkdir("/proc/self");
				a.mkdir("/proc/self/fd"), a.sa({ sa() {
					var r = a.createNode(e, "fd", 16895, 73);
					return r.qa = { va: w.qa.va }, r.pa = {
						lookup(t, n) {
							t = +n;
							var o = $(t);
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
			function et(e, r, t, n) {
				return e = typeof e == "string" ? e : ue(e), r = V(e + "/" + r), a.create(r, We(t, n));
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
						return R(this.mode);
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
					typeof e == "function" && (r = e, e = !1), a.Va++, 1 < a.Va && re(`warning: ${a.Va} FS.syncfs operations in flight at once, probably just doing extra work`);
					var o = gr(a.root.sa), i = 0;
					o.forEach((s) => {
						if (!s.type.vb) return n(null);
						s.type.vb(s, e, n);
					});
				},
				sa(e, r, t) {
					var n = t === "/";
					if (n && a.root) throw new a.oa(10);
					if (!n && t) {
						var o = S(t, { Sa: !1 });
						if (t = o.path, o = o.node, o.Ba) throw new a.oa(10);
						if (!R(o.mode)) throw new a.oa(54);
					}
					return r = {
						type: e,
						Ma: r,
						rb: t,
						Qa: []
					}, e = e.sa(r), e.sa = r, r.root = e, n ? a.root = e : o && (o.Ba = r, o.sa && o.sa.Qa.push(r)), e;
				},
				Tb(e) {
					if (e = S(e, { Sa: !1 }), !e.node.Ba) throw new a.oa(28);
					e = e.node;
					var r = e.Ba, t = gr(r);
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
					var n = S(e, { parent: !0 }).node;
					if (e = ne(e), !e || e === "." || e === "..") throw new a.oa(28);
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
					return e = S(e, { za: !0 }).node, e?.pa.hb && Object.assign(r, e.pa.hb(e.sa.Ma.root)), r;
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
					if (!Te(e)) throw new a.oa(44);
					var t = S(r, { parent: !0 }).node;
					if (!t) throw new a.oa(44);
					r = ne(r);
					var n = Xe(t, r);
					if (n) throw new a.oa(n);
					if (!t.pa.symlink) throw new a.oa(63);
					return t.pa.symlink(t, r, e);
				},
				rename(e, r) {
					var t = Re(e), n = Re(r), o = ne(e), i = ne(r), s = S(e, { parent: !0 }), f = s.node;
					if (s = S(r, { parent: !0 }), s = s.node, !f || !s) throw new a.oa(44);
					if (f.sa !== s.sa) throw new a.oa(75);
					var u = Q(f, o);
					if (e = cr(e, n), e.charAt(0) !== ".") throw new a.oa(28);
					if (e = cr(r, t), e.charAt(0) !== ".") throw new a.oa(55);
					try {
						var l = Q(s, i);
					} catch {}
					if (u !== l) {
						if (r = R(u.mode), o = Fe(f, o, r)) throw new a.oa(o);
						if (o = l ? Fe(s, i, r) : Xe(s, i)) throw new a.oa(o);
						if (!f.pa.rename) throw new a.oa(63);
						if (u.Ba || l && l.Ba) throw new a.oa(10);
						if (s !== f && (o = ae(f, "w"))) throw new a.oa(o);
						pe(u);
						try {
							f.pa.rename(u, s, i), u.parent = s;
						} catch (h) {
							throw h;
						} finally {
							vr(u);
						}
					}
				},
				rmdir(e) {
					var r = S(e, { parent: !0 }).node;
					e = ne(e);
					var t = Q(r, e), n = Fe(r, e, !0);
					if (n) throw new a.oa(n);
					if (!r.pa.rmdir) throw new a.oa(63);
					if (t.Ba) throw new a.oa(10);
					r.pa.rmdir(r, e), pe(t);
				},
				readdir(e) {
					if (e = S(e, { za: !0 }).node, !e.pa.readdir) throw new a.oa(54);
					return e.pa.readdir(e);
				},
				unlink(e) {
					var r = S(e, { parent: !0 }).node;
					if (!r) throw new a.oa(44);
					e = ne(e);
					var t = Q(r, e), n = Fe(r, e, !1);
					if (n) throw new a.oa(n);
					if (!r.pa.unlink) throw new a.oa(63);
					if (t.Ba) throw new a.oa(10);
					r.pa.unlink(r, e), pe(t);
				},
				readlink(e) {
					if (e = S(e).node, !e) throw new a.oa(44);
					if (!e.pa.readlink) throw new a.oa(28);
					return e.pa.readlink(e);
				},
				stat(e, r) {
					if (e = S(e, { za: !r }).node, !e) throw new a.oa(44);
					if (!e.pa.ya) throw new a.oa(63);
					return e.pa.ya(e);
				},
				lstat(e) {
					return a.stat(e, !0);
				},
				chmod(e, r, t) {
					if (e = typeof e == "string" ? S(e, { za: !t }).node : e, !e.pa.ua) throw new a.oa(63);
					e.pa.ua(e, {
						mode: r & 4095 | e.mode & -4096,
						ctime: Date.now()
					});
				},
				lchmod(e, r) {
					a.chmod(e, r, !0);
				},
				fchmod(e, r) {
					e = $(e), a.chmod(e.node, r);
				},
				chown(e, r, t, n) {
					if (e = typeof e == "string" ? S(e, { za: !n }).node : e, !e.pa.ua) throw new a.oa(63);
					e.pa.ua(e, { timestamp: Date.now() });
				},
				lchown(e, r, t) {
					a.chown(e, r, t, !0);
				},
				fchown(e, r, t) {
					e = $(e), a.chown(e.node, r, t);
				},
				truncate(e, r) {
					if (0 > r) throw new a.oa(28);
					if (e = typeof e == "string" ? S(e, { za: !0 }).node : e, !e.pa.ua) throw new a.oa(63);
					if (R(e.mode)) throw new a.oa(31);
					if (!a.isFile(e.mode)) throw new a.oa(28);
					var t = ae(e, "w");
					if (t) throw new a.oa(t);
					e.pa.ua(e, {
						size: r,
						timestamp: Date.now()
					});
				},
				fc(e, r) {
					if (e = $(e), (e.flags & 2097155) === 0) throw new a.oa(28);
					a.truncate(e.node, r);
				},
				oc(e, r, t) {
					e = S(e, { za: !0 }).node, e.pa.ua(e, {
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
					t = r & 64 ? t & 4095 | 32768 : 0, typeof e == "object" ? n = e : (e = S(e, {
						za: !(r & 131072),
						Qb: !0
					}), n = e.node, e = e.path);
					var o = !1;
					if (r & 64) if (n) {
						if (r & 128) throw new a.oa(20);
					} else n = a.Aa(e, t, 0), o = !0;
					if (!n) throw new a.oa(44);
					if ((n.mode & 61440) === 8192 && (r &= -513), r & 65536 && !R(n.mode)) throw new a.oa(54);
					if (!o && (t = n ? (n.mode & 61440) === 40960 ? 32 : R(n.mode) && (yr(r) !== "r" || r & 512) ? 31 : ae(n, yr(r)) : 44)) throw new a.oa(t);
					return r & 512 && !o && a.truncate(n, 0), r &= -131713, r = Er({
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
					if (R(e.node.mode)) throw new a.oa(31);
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
					if (R(e.node.mode)) throw new a.oa(31);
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
					if (!a.isFile(e.node.mode) && !R(e.node.mode)) throw new a.oa(43);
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
					return a.read(n, o, 0, e, 0), r.encoding === "utf8" ? t = B(o) : r.encoding === "binary" && (t = o), a.close(n), t;
				},
				writeFile(e, r, t = {}) {
					if (t.flags = t.flags || 577, e = a.open(e, t.flags, t.mode), typeof r == "string") {
						var n = new Uint8Array(Ge(r) + 1);
						r = oe(r, n, 0, n.length), a.write(e, n, 0, r, void 0, t.Cb);
					} else if (ArrayBuffer.isView(r)) a.write(e, r, 0, r.byteLength, void 0, t.Cb);
					else throw Error("Unsupported data type");
					a.close(e);
				},
				cwd: () => a.kb,
				chdir(e) {
					if (e = S(e, { za: !0 }), e.node === null) throw new a.oa(44);
					if (!R(e.node.mode)) throw new a.oa(54);
					var r = ae(e.node, "x");
					if (r) throw new a.oa(r);
					a.kb = e.path;
				},
				ib() {
					a.Ca = Array(4096), a.sa(w, {}, "/"), a.mkdir("/tmp"), a.mkdir("/home"), a.mkdir("/home/web_user"), Jr(), Zr(), a.Hb = {
						MEMFS: w,
						NODEFS: M,
						WORKERFS: D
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
						var t = S(e, { za: !r });
						e = t.path;
					} catch {}
					var n = !1, o = null;
					try {
						t = S(e, { parent: !0 }), ne(e), t = S(e, { za: !r }), n = !0, o = t.node;
					} catch {}
					return n ? o : null;
				},
				ac(e, r) {
					for (e = typeof e == "string" ? e : ue(e), r = r.split("/").reverse(); r.length;) {
						var t = r.pop();
						if (t) {
							var n = V(e + "/" + t);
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
							for (var l = 0, h = 0; h < u; h++) {
								try {
									var c = t();
								} catch {
									throw new a.oa(29);
								}
								if (c === void 0 && l === 0) throw new a.oa(6);
								if (c == null) break;
								l++, s[f + h] = c;
							}
							return l && (i.node.atime = Date.now()), l;
						},
						write(i, s, f, u) {
							for (var l = 0; l < u; l++) try {
								n(s[f + l]);
							} catch {
								throw new a.oa(29);
							}
							return u && (i.node.mtime = i.node.ctime = Date.now()), l;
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
						get(c) {
							if (!(c > this.length - 1 || 0 > c)) {
								var m = c % this.chunkSize;
								return this.cb(c / this.chunkSize | 0)[m];
							}
						}
						Rb(c) {
							this.cb = c;
						}
						wb() {
							var c = new XMLHttpRequest();
							if (c.open("HEAD", t, !1), c.send(null), !(200 <= c.status && 300 > c.status || c.status === 304)) throw Error("Couldn't load " + t + ". Status: " + c.status);
							var m = Number(c.getResponseHeader("Content-length")), T, P = (T = c.getResponseHeader("Accept-Ranges")) && T === "bytes";
							c = (T = c.getResponseHeader("Content-Encoding")) && T === "gzip";
							var p = 1048576;
							P || (p = m);
							var x = this;
							x.Rb((q) => {
								var Y = q * p, Z = (q + 1) * p - 1;
								if (Z = Math.min(Z, m - 1), typeof x.Ua[q] > "u") {
									var St = x.Ua;
									if (Y > Z) throw Error("invalid range (" + Y + ", " + Z + ") or no bytes requested!");
									if (Z > m - 1) throw Error("only " + m + " bytes available! programmer error!");
									var H = new XMLHttpRequest();
									if (H.open("GET", t, !1), m !== p && H.setRequestHeader("Range", "bytes=" + Y + "-" + Z), H.responseType = "arraybuffer", H.overrideMimeType && H.overrideMimeType("text/plain; charset=x-user-defined"), H.send(null), !(200 <= H.status && 300 > H.status || H.status === 304)) throw Error("Couldn't load " + t + ". Status: " + H.status);
									Y = H.response !== void 0 ? new Uint8Array(H.response || []) : wr(H.responseText || ""), St[q] = Y;
								}
								if (typeof x.Ua[q] > "u") throw Error("doXHR failed!");
								return x.Ua[q];
							}), (c || !m) && (p = m = 1, p = m = this.cb(0).length, Ue("LazyFiles on gzip forces download of the whole file when length is accessed")), this.ub = m, this.sb = p, this.fb = !0;
						}
						get length() {
							return this.fb || this.wb(), this.ub;
						}
						get chunkSize() {
							return this.fb || this.wb(), this.sb;
						}
					}
					if (typeof XMLHttpRequest < "u") {
						if (!le) throw "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";
						var s = new i(), f = void 0;
					} else f = t, s = void 0;
					var u = et(e, r, n, o);
					s ? u.ra = s : f && (u.ra = null, u.url = f), Object.defineProperties(u, { ta: { get: function() {
						return this.ra.length;
					} } });
					var l = {};
					return Object.keys(u.qa).forEach((h) => {
						var c = u.qa[h];
						l[h] = (...m) => (Ve(u), c(...m));
					}), l.read = (h, c, m, T, P) => {
						if (Ve(u), h = h.node.ra, P >= h.length) c = 0;
						else {
							if (T = Math.min(h.length - P, T), h.slice) for (var p = 0; p < T; p++) c[m + p] = h[P + p];
							else for (p = 0; p < T; p++) c[m + p] = h.get(P + p);
							c = T;
						}
						return c;
					}, l.Ia = () => {
						throw Ve(u), W(), new a.oa(48);
					}, u.qa = l, u;
				}
			};
			function Pe(e, r) {
				if (r.charAt(0) === "/") return r;
				if (e = e === -100 ? a.cwd() : $(e).path, r.length == 0) throw new a.oa(44);
				return e + "/" + r;
			}
			var me = void 0, rt = [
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
			], tt = [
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
			], ve = {}, Or = (e) => {
				if (e instanceof sr || e == "unwind") return ze;
				Le(1, e);
			}, kr = (e) => {
				ze = e, Le(e, new sr(e));
			}, Nr = (e) => {
				ze = e, kr(e);
			}, nt = (e) => {
				if (!xe) try {
					e();
				} catch (r) {
					Or(r);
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
						_: Ie || "./this.program"
					}, r;
					for (r in Ce) Ce[r] === void 0 ? delete e[r] : e[r] = Ce[r];
					var t = [];
					for (r in e) t.push(`${r}=${e[r]}`);
					Qe = t;
				}
				return Qe;
			}, Qe, k;
			a.bc = (e, r, t, n, o, i, s, f, u, l) => {
				function h(m) {
					function T(P) {
						if (l?.(), !f) {
							var p = e, x = r;
							if (p && (p = typeof p == "string" ? p : ue(p), x = r ? V(p + "/" + r) : p), p = We(n, o), x = a.create(x, p), P) {
								if (typeof P == "string") {
									for (var q = Array(P.length), Y = 0, Z = P.length; Y < Z; ++Y) q[Y] = P.charCodeAt(Y);
									P = q;
								}
								a.chmod(x, p | 146), q = a.open(x, 577), a.write(q, P, 0, P.length, 0, u), a.close(q), a.chmod(x, p);
							}
						}
						i?.(), Be();
					}
					Vr(m, c, T, () => {
						s?.(), Be();
					}) || T(m);
				}
				var c = r ? Te(V(e + "/" + r)) : e;
				fe++, typeof t == "string" ? Yr(t).then(h, s) : h(t);
			}, a.ib(), w.mb = new a.oa(44), w.mb.stack = "<generic error, no stack>", ce && M.ib();
			var ot = {
				o: (e, r, t, n) => W(`Assertion failed: ${e ? B(L, e) : ""}, at: ` + [
					r ? r ? B(L, r) : "" : "unknown filename",
					t,
					n ? n ? B(L, n) : "" : "unknown function"
				]),
				n: (e) => {
					var r = new He(e);
					return F[r.wa + 12] == 0 && (F[r.wa + 12] = 1, De--), F[r.wa + 13] = 0, Se.push(r), Rr(e), Fr(e);
				},
				q: () => {
					E(0, 0);
					var e = Se.pop();
					Dr(e.nb), J = 0;
				},
				d: () => _e([]),
				j: (e) => _e([e]),
				K: (e, r) => _e([e, r]),
				B: () => {
					var e = Se.pop();
					e || W("no exception to throw");
					var r = e.nb;
					throw F[e.wa + 13] == 0 && (Se.push(e), F[e.wa + 13] = 1, F[e.wa + 12] = 0, De++), J = r, J;
				},
				a: (e, r, t) => {
					throw new He(e).Pa(r, t), J = e, De++, J;
				},
				R: () => De,
				g: (e) => {
					throw J ||= e, J;
				},
				w: function(e, r, t) {
					me = t;
					try {
						var n = $(e);
						switch (r) {
							case 0:
								var o = X();
								if (0 > o) break;
								for (; a.streams[o];) o++;
								return Kr(n, o).fd;
							case 1:
							case 2: return 0;
							case 3: return n.flags;
							case 4: return o = X(), n.flags |= o, 0;
							case 12: return o = X(), Ne[o + 0 >> 1] = 2, 0;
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
						var n = $(e);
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
									var o = X();
									v[o >> 2] = 25856, v[o + 4 >> 2] = 5, v[o + 8 >> 2] = 191, v[o + 12 >> 2] = 35387;
									for (var i = 0; 32 > i; i++) F[o + i + 17] = e[i] || 0;
								}
								return 0;
							case 21510:
							case 21511:
							case 21512: return n.tty ? 0 : -59;
							case 21506:
							case 21507:
							case 21508:
								if (!n.tty) return -59;
								if (n.tty.Ea.Mb) for (o = X(), e = [], i = 0; 32 > i; i++) e.push(F[o + i + 17]);
								return 0;
							case 21519: return n.tty ? (o = X(), v[o >> 2] = 0) : -59;
							case 21520: return n.tty ? -28 : -59;
							case 21531: return o = X(), a.$a(n, r, o);
							case 21523: return n.tty ? (n.tty.Ea.Nb && (i = [24, 80], o = X(), Ne[o >> 1] = i[0], Ne[o + 2 >> 1] = i[1]), 0) : -59;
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
						r = r ? B(L, r) : "", r = Pe(e, r);
						var o = n ? X() : 0;
						return a.open(r, t, o).fd;
					} catch (i) {
						if (typeof a > "u" || i.name !== "ErrnoError") throw i;
						return -i.xa;
					}
				},
				V: function(e, r, t, n) {
					try {
						return r = r ? B(L, r) : "", n = n ? B(L, n) : "", r = Pe(e, r), n = Pe(t, n), a.rename(r, n), 0;
					} catch (o) {
						if (typeof a > "u" || o.name !== "ErrnoError") throw o;
						return -o.xa;
					}
				},
				U: function(e, r) {
					try {
						e = e ? B(L, e) : "";
						var t = (0, a.stat)(e);
						v[r >> 2] = t.dev, v[r + 4 >> 2] = t.mode, O[r + 8 >> 2] = t.nlink, v[r + 12 >> 2] = t.uid, v[r + 16 >> 2] = t.gid, v[r + 20 >> 2] = t.rdev, te[r + 24 >> 3] = BigInt(t.size), v[r + 32 >> 2] = 4096, v[r + 36 >> 2] = t.blocks;
						var n = t.atime.getTime(), o = t.mtime.getTime(), i = t.ctime.getTime();
						return te[r + 40 >> 3] = BigInt(Math.floor(n / 1e3)), O[r + 48 >> 2] = n % 1e3 * 1e6, te[r + 56 >> 3] = BigInt(Math.floor(o / 1e3)), O[r + 64 >> 2] = o % 1e3 * 1e6, te[r + 72 >> 3] = BigInt(Math.floor(i / 1e3)), O[r + 80 >> 2] = i % 1e3 * 1e6, te[r + 88 >> 3] = BigInt(t.ino), 0;
					} catch (s) {
						if (typeof a > "u" || s.name !== "ErrnoError") throw s;
						return -s.xa;
					}
				},
				T: function(e, r, t) {
					try {
						return r = r ? B(L, r) : "", r = Pe(e, r), t === 0 ? a.unlink(r) : t === 512 ? a.rmdir(r) : W("Invalid flags passed to unlinkat"), 0;
					} catch (n) {
						if (typeof a > "u" || n.name !== "ErrnoError") throw n;
						return -n.xa;
					}
				},
				Q: () => W(""),
				O: () => {},
				M: () => {
					throw 1 / 0;
				},
				W: function(e, r) {
					e = -0x20000000000000 > e || 0x20000000000000 < e ? NaN : Number(e), e = /* @__PURE__ */ new Date(1e3 * e), v[r >> 2] = e.getSeconds(), v[r + 4 >> 2] = e.getMinutes(), v[r + 8 >> 2] = e.getHours(), v[r + 12 >> 2] = e.getDate(), v[r + 16 >> 2] = e.getMonth(), v[r + 20 >> 2] = e.getFullYear() - 1900, v[r + 24 >> 2] = e.getDay();
					var t = e.getFullYear();
					v[r + 28 >> 2] = (t % 4 !== 0 || t % 100 === 0 && t % 400 !== 0 ? tt : rt)[e.getMonth()] + e.getDate() - 1 | 0, v[r + 36 >> 2] = -(60 * e.getTimezoneOffset()), t = new Date(e.getFullYear(), 6, 1).getTimezoneOffset();
					var n = new Date(e.getFullYear(), 0, 1).getTimezoneOffset();
					v[r + 32 >> 2] = (t != n && e.getTimezoneOffset() == Math.min(n, t)) | 0;
				},
				P: (e, r) => (ve[e] && (clearTimeout(ve[e].id), delete ve[e]), r && (ve[e] = {
					id: setTimeout(() => {
						delete ve[e], nt(() => Sr(e, performance.now()));
					}, r),
					nc: r
				}), 0),
				H: (e, r, t, n) => {
					var o = (/* @__PURE__ */ new Date()).getFullYear(), i = new Date(o, 0, 1).getTimezoneOffset();
					o = new Date(o, 6, 1).getTimezoneOffset(), O[e >> 2] = 60 * Math.max(i, o), v[r >> 2] = +(i != o), r = (s) => {
						var f = Math.abs(s);
						return `UTC${0 <= s ? "-" : "+"}${String(Math.floor(f / 60)).padStart(2, "0")}${String(f % 60).padStart(2, "0")}`;
					}, e = r(i), r = r(o), o < i ? (oe(e, L, t, 17), oe(r, L, n, 17)) : (oe(e, L, n, 17), oe(r, L, t, 17));
				},
				F: () => Date.now(),
				S: (e) => {
					var r = L.length;
					if (e >>>= 0, 0x80000000 < e) return !1;
					for (var t = 1; 4 >= t; t *= 2) {
						var n = r * (1 + .2 / t);
						n = Math.min(n, e + 0x6000000);
						e: {
							n = (Math.min(0x80000000, 65536 * Math.ceil(Math.max(e, n) / 65536)) - ke.buffer.byteLength + 65535) / 65536 | 0;
							try {
								ke.grow(n), tr();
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
						for (o = O[e + 4 * o >> 2] = i, i = 0; i < n.length; ++i) F[o++] = n.charCodeAt(i);
						F[o] = 0, t += n.length + 1;
					}), 0;
				},
				Z: (e, r) => {
					var t = br();
					O[e >> 2] = t.length;
					var n = 0;
					return t.forEach((o) => n += o.length + 1), O[r >> 2] = n, 0;
				},
				t: Nr,
				C: function(e) {
					try {
						var r = $(e);
						return a.close(r), 0;
					} catch (t) {
						if (typeof a > "u" || t.name !== "ErrnoError") throw t;
						return t.xa;
					}
				},
				$: function(e, r, t, n) {
					try {
						e: {
							var o = $(e);
							e = r;
							for (var i, s = r = 0; s < t; s++) {
								var f = O[e >> 2], u = O[e + 4 >> 2];
								e += 8;
								var l = a.read(o, F, f, u, i);
								if (0 > l) {
									var h = -1;
									break e;
								}
								if (r += l, l < u) break;
								typeof i < "u" && (i += l);
							}
							h = r;
						}
						return O[n >> 2] = h, 0;
					} catch (c) {
						if (typeof a > "u" || c.name !== "ErrnoError") throw c;
						return c.xa;
					}
				},
				X: function(e, r, t, n) {
					r = -0x20000000000000 > r || 0x20000000000000 < r ? NaN : Number(r);
					try {
						if (isNaN(r)) return 61;
						var o = $(e);
						return a.va(o, r, t), te[n >> 3] = BigInt(o.position), o.Xa && r === 0 && t === 0 && (o.Xa = null), 0;
					} catch (i) {
						if (typeof a > "u" || i.name !== "ErrnoError") throw i;
						return i.xa;
					}
				},
				_: function(e, r, t, n) {
					try {
						e: {
							var o = $(e);
							e = r;
							for (var i, s = r = 0; s < t; s++) {
								var f = O[e >> 2], u = O[e + 4 >> 2];
								e += 8;
								var l = a.write(o, F, f, u, i);
								if (0 > l) {
									var h = -1;
									break e;
								}
								if (r += l, l < u) break;
								typeof i < "u" && (i += l);
							}
							h = r;
						}
						return O[n >> 2] = h, 0;
					} catch (c) {
						if (typeof a > "u" || c.name !== "ErrnoError") throw c;
						return c.xa;
					}
				},
				G: At,
				b: it,
				c: at,
				h: ct,
				m: dt,
				J: yt,
				z: mt,
				p: st,
				x: gt,
				v: kt,
				y: vt,
				I: Et,
				i: lt,
				e: ut,
				f: ft,
				k: ht,
				l: pt,
				L: wt,
				r: Ot,
				s: Nt,
				u: bt,
				A: (e) => e,
				N: kr
			}, U;
			(async function() {
				fe++;
				var e = { a: ot };
				ir ??= ar("qpdf.wasm") ? "qpdf.wasm" : d.locateFile ? d.locateFile("qpdf.wasm", G) : G + "qpdf.wasm";
				try {
					var r = await Hr(e);
					return U = r.instance.exports, ke = U.aa, tr(), k = U.da, or.unshift(U.ba), Be(), r;
				} catch (t) {
					ee(t);
				}
			})();
			var Ar = d._main = (e, r) => (Ar = d._main = U.ca)(e, r), Sr = (e, r) => (Sr = U.ea)(e, r), E = (e, r) => (E = U.fa)(e, r), ye = (e) => (ye = U.ga)(e), N = (e) => (N = U.ha)(e), Ke = (e) => (Ke = U.ia)(e), b = () => (b = U.ja)(), Dr = (e) => (Dr = U.ka)(e), Rr = (e) => (Rr = U.la)(e), Tr = (e, r, t) => (Tr = U.ma)(e, r, t), Fr = (e) => (Fr = U.na)(e);
			function at(e, r, t) {
				var n = b();
				try {
					return k.get(e)(r, t);
				} catch (o) {
					if (N(n), o !== o + 0) throw o;
					E(1, 0);
				}
			}
			function it(e, r) {
				var t = b();
				try {
					return k.get(e)(r);
				} catch (n) {
					if (N(t), n !== n + 0) throw n;
					E(1, 0);
				}
			}
			function st(e, r, t, n, o, i, s) {
				var f = b();
				try {
					return k.get(e)(r, t, n, o, i, s);
				} catch (u) {
					if (N(f), u !== u + 0) throw u;
					E(1, 0);
				}
			}
			function ft(e, r, t) {
				var n = b();
				try {
					k.get(e)(r, t);
				} catch (o) {
					if (N(n), o !== o + 0) throw o;
					E(1, 0);
				}
			}
			function ut(e, r) {
				var t = b();
				try {
					k.get(e)(r);
				} catch (n) {
					if (N(t), n !== n + 0) throw n;
					E(1, 0);
				}
			}
			function lt(e) {
				var r = b();
				try {
					k.get(e)();
				} catch (t) {
					if (N(r), t !== t + 0) throw t;
					E(1, 0);
				}
			}
			function ct(e, r, t, n) {
				var o = b();
				try {
					return k.get(e)(r, t, n);
				} catch (i) {
					if (N(o), i !== i + 0) throw i;
					E(1, 0);
				}
			}
			function wt(e, r, t, n, o, i) {
				var s = b();
				try {
					k.get(e)(r, t, n, o, i);
				} catch (f) {
					if (N(s), f !== f + 0) throw f;
					E(1, 0);
				}
			}
			function ht(e, r, t, n) {
				var o = b();
				try {
					k.get(e)(r, t, n);
				} catch (i) {
					if (N(o), i !== i + 0) throw i;
					E(1, 0);
				}
			}
			function dt(e, r, t, n, o) {
				var i = b();
				try {
					return k.get(e)(r, t, n, o);
				} catch (s) {
					if (N(i), s !== s + 0) throw s;
					E(1, 0);
				}
			}
			function pt(e, r, t, n, o) {
				var i = b();
				try {
					k.get(e)(r, t, n, o);
				} catch (s) {
					if (N(i), s !== s + 0) throw s;
					E(1, 0);
				}
			}
			function mt(e, r, t, n, o, i) {
				var s = b();
				try {
					return k.get(e)(r, t, n, o, i);
				} catch (f) {
					if (N(s), f !== f + 0) throw f;
					E(1, 0);
				}
			}
			function vt(e, r, t, n, o, i) {
				var s = b();
				try {
					return k.get(e)(r, t, n, o, i);
				} catch (f) {
					if (N(s), f !== f + 0) throw f;
					E(1, 0);
				}
			}
			function yt(e, r, t, n, o, i) {
				var s = b();
				try {
					return k.get(e)(r, t, n, o, i);
				} catch (f) {
					if (N(s), f !== f + 0) throw f;
					E(1, 0);
				}
			}
			function Et(e, r, t) {
				var n = b();
				try {
					return k.get(e)(r, t);
				} catch (o) {
					if (N(n), o !== o + 0) throw o;
					E(1, 0);
				}
			}
			function gt(e, r, t, n, o, i, s, f) {
				var u = b();
				try {
					return k.get(e)(r, t, n, o, i, s, f);
				} catch (l) {
					if (N(u), l !== l + 0) throw l;
					E(1, 0);
				}
			}
			function Ot(e, r, t, n, o, i, s, f) {
				var u = b();
				try {
					k.get(e)(r, t, n, o, i, s, f);
				} catch (l) {
					if (N(u), l !== l + 0) throw l;
					E(1, 0);
				}
			}
			function kt(e, r, t, n, o, i, s, f, u, l, h, c) {
				var m = b();
				try {
					return k.get(e)(r, t, n, o, i, s, f, u, l, h, c);
				} catch (T) {
					if (N(m), T !== T + 0) throw T;
					E(1, 0);
				}
			}
			function Nt(e, r, t, n, o, i, s, f, u, l, h) {
				var c = b();
				try {
					k.get(e)(r, t, n, o, i, s, f, u, l, h);
				} catch (m) {
					if (N(c), m !== m + 0) throw m;
					E(1, 0);
				}
			}
			function bt(e, r, t, n, o, i, s, f, u, l, h, c, m, T, P, p) {
				var x = b();
				try {
					k.get(e)(r, t, n, o, i, s, f, u, l, h, c, m, T, P, p);
				} catch (q) {
					if (N(x), q !== q + 0) throw q;
					E(1, 0);
				}
			}
			function At(e, r, t) {
				var n = b();
				try {
					return k.get(e)(r, t);
				} catch (o) {
					if (N(n), o !== o + 0) throw o;
					E(1, 0);
				}
			}
			d.callMain = Mr, d.ENV = Ce, d.FS = a, d.NODEFS = M, d.WORKERFS = D;
			var qe;
			he = function e() {
				qe || Pr(), qe || (he = e);
			};
			function Mr(e = []) {
				var r = Ar;
				e.unshift(Ie);
				var t = e.length, n = Ke(4 * (t + 1)), o = n;
				e.forEach((s) => {
					var f = O, u = o >> 2, l = Ge(s) + 1, h = Ke(l);
					oe(s, L, h, l), f[u] = h, o += 4;
				}), O[o >> 2] = 0;
				try {
					var i = r(t, n);
					return Nr(i, !0), i;
				} catch (s) {
					return Or(s);
				}
			}
			function Pr() {
				var e = rr;
				if (!(0 < fe)) {
					if (d.preRun) for (typeof d.preRun == "function" && (d.preRun = [d.preRun]); d.preRun.length;) {
						var r = d.preRun.shift();
						nr.unshift(r);
					}
					Ae(nr), 0 < fe || qe || (qe = !0, d.calledRun = !0, xe || (d.noFSInit || a.Za || a.Pa(), a.Ya = !1, Ae(or), Ae(Ur), se(d), Cr && Mr(e), Ae(xr)));
				}
			}
			var Cr = !0;
			return d.noInitialRun && (Cr = !1), Pr(), Object.assign(a, {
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
			}), K = Ee, K;
		});
	})();
	typeof g == "object" && typeof y == "object" ? (y.exports = z, y.exports.default = z) : typeof j == "function" && j.amd && j([], () => z);
}))(), 1), It = "/pdf-online/assets/qpdf-B7vamGNu.wasm";
let Ze = null;
function Lt() {
	return Ze || (Ze = (0, qt.default)({ locateFile: (g) => g.endsWith(".wasm") ? It : g })), Ze;
}
self.onmessage = async (g) => {
	const { id: y, type: j, payload: z } = g.data;
	if (j === "unlock") try {
		const { buffer: I, password: ie } = z, K = await Lt(), d = "/input.pdf", se = "/output.pdf";
		K.FS.writeFile(d, new Uint8Array(I));
		const ee = ["--decrypt"];
		ie && ee.push(`--password=${ie}`), ee.push(d, se);
		const Ee = K.callMain(ee);
		try {
			K.FS.unlink(d);
		} catch {}
		if (Ee !== 0) throw new Error(`QPDF process exited with code ${Ee}. Please verify the password is correct.`);
		const ge = K.FS.readFile(se);
		try {
			K.FS.unlink(se);
		} catch {}
		self.postMessage({
			id: y,
			result: {
				success: !0,
				data: ge.buffer
			}
		}, { transfer: [ge.buffer] });
	} catch (I) {
		const ie = I instanceof Error ? I.message : "Failed to unlock the PDF.";
		self.postMessage({
			id: y,
			result: {
				success: !1,
				error: ie
			}
		});
	}
};

//# sourceMappingURL=qpdf.worker-DL6z2RV0.js.map