//#region ../ext/cgr/node_modules/chess.js/dist/esm/chess.js
function e(e) {
	return e === null ? { variations: [] } : {
		comment: e,
		variations: []
	};
}
function t(e, t, n, r, i) {
	let a = {
		move: e,
		variations: i
	};
	return t && (a.suffix = t), n && (a.nag = n), r !== null && (a.comment = r), a;
}
function n(...e) {
	let [t, ...n] = e, r = t;
	for (let e of n) e !== null && (r.variations = [e, ...e.variations], e.variations = [], r = e);
	return t;
}
function r(e, t) {
	if (t.marker && t.marker.comment) {
		let e = t.root;
		for (;;) {
			let n = e.variations[0];
			if (!n) {
				e.comment = t.marker.comment;
				break;
			}
			e = n;
		}
	}
	return {
		headers: e,
		root: t.root,
		result: (t.marker && t.marker.result) ?? void 0
	};
}
function i(e, t) {
	function n() {
		this.constructor = e;
	}
	n.prototype = t.prototype, e.prototype = new n();
}
function a(e, t, n, r) {
	var i = Error.call(this, e);
	return Object.setPrototypeOf && Object.setPrototypeOf(i, a.prototype), i.expected = t, i.found = n, i.location = r, i.name = "SyntaxError", i;
}
i(a, Error);
function o(e, t, n) {
	return n ||= " ", e.length > t ? e : (t -= e.length, n += n.repeat(t), e + n.slice(0, t));
}
a.prototype.format = function(e) {
	var t = "Error: " + this.message;
	if (this.location) {
		var n = null, r;
		for (r = 0; r < e.length; r++) if (e[r].source === this.location.source) {
			n = e[r].text.split(/\r\n|\n|\r/g);
			break;
		}
		var i = this.location.start, a = this.location.source && typeof this.location.source.offset == "function" ? this.location.source.offset(i) : i, s = this.location.source + ":" + a.line + ":" + a.column;
		if (n) {
			var c = this.location.end, l = o("", a.line.toString().length, " "), u = n[i.line - 1], d = (i.line === c.line ? c.column : u.length + 1) - i.column || 1;
			t += "\n --> " + s + "\n" + l + " |\n" + a.line + " | " + u + "\n" + l + " | " + o("", i.column - 1, " ") + o("", d, "^");
		} else t += "\n at " + s;
	}
	return t;
}, a.buildMessage = function(e, t) {
	var n = {
		literal: function(e) {
			return "\"" + i(e.text) + "\"";
		},
		class: function(e) {
			var t = e.parts.map(function(e) {
				return Array.isArray(e) ? a(e[0]) + "-" + a(e[1]) : a(e);
			});
			return "[" + (e.inverted ? "^" : "") + t.join("") + "]";
		},
		any: function() {
			return "any character";
		},
		end: function() {
			return "end of input";
		},
		other: function(e) {
			return e.description;
		}
	};
	function r(e) {
		return e.charCodeAt(0).toString(16).toUpperCase();
	}
	function i(e) {
		return e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(e) {
			return "\\x0" + r(e);
		}).replace(/[\x10-\x1F\x7F-\x9F]/g, function(e) {
			return "\\x" + r(e);
		});
	}
	function a(e) {
		return e.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(e) {
			return "\\x0" + r(e);
		}).replace(/[\x10-\x1F\x7F-\x9F]/g, function(e) {
			return "\\x" + r(e);
		});
	}
	function o(e) {
		return n[e.type](e);
	}
	function s(e) {
		var t = e.map(o), n, r;
		if (t.sort(), t.length > 0) {
			for (n = 1, r = 1; n < t.length; n++) t[n - 1] !== t[n] && (t[r] = t[n], r++);
			t.length = r;
		}
		switch (t.length) {
			case 1: return t[0];
			case 2: return t[0] + " or " + t[1];
			default: return t.slice(0, -1).join(", ") + ", or " + t[t.length - 1];
		}
	}
	function c(e) {
		return e ? "\"" + i(e) + "\"" : "end of input";
	}
	return "Expected " + s(e) + " but " + c(t) + " found.";
};
function s(i, o) {
	o = o === void 0 ? {} : o;
	var s = {}, c = o.grammarSource, l = { pgn: bt }, u = bt, d = "[", f = "\"", p = "]", m = ".", h = "O-O-O", g = "O-O", _ = "0-0-0", v = "0-0", y = "$", b = "{", x = "}", ee = ";", te = "(", ne = ")", S = "1-0", re = "0-1", ie = "1/2-1/2", ae = "*", oe = /^[a-zA-Z]/, se = /^[^"]/, ce = /^[0-9]/, le = /^[.]/, ue = /^[a-zA-Z1-8\-=]/, de = /^[+#]/, fe = /^[!?]/, pe = /^[^}]/, me = /^[^\r\n]/, he = /^[ \t\r\n]/, ge = gt("tag pair"), _e = pt("[", !1), ve = pt("\"", !1), ye = pt("]", !1), be = gt("tag name"), C = mt([["a", "z"], ["A", "Z"]], !1, !1), xe = gt("tag value"), Se = mt(["\""], !0, !1), Ce = gt("move number"), we = mt([["0", "9"]], !1, !1), Te = pt(".", !1), Ee = mt(["."], !1, !1), w = gt("standard algebraic notation"), De = pt("O-O-O", !1), T = pt("O-O", !1), Oe = pt("0-0-0", !1), ke = pt("0-0", !1), E = mt([
		["a", "z"],
		["A", "Z"],
		["1", "8"],
		"-",
		"="
	], !1, !1), Ae = mt(["+", "#"], !1, !1), je = gt("suffix annotation"), Me = mt(["!", "?"], !1, !1), Ne = gt("NAG"), Pe = pt("$", !1), Fe = gt("brace comment"), Ie = pt("{", !1), Le = mt(["}"], !0, !1), Re = pt("}", !1), ze = gt("rest of line comment"), Be = pt(";", !1), Ve = mt(["\r", "\n"], !0, !1), He = gt("variation"), Ue = pt("(", !1), We = pt(")", !1), Ge = gt("game termination marker"), Ke = pt("1-0", !1), qe = pt("0-1", !1), Je = pt("1/2-1/2", !1), Ye = pt("*", !1), Xe = gt("whitespace"), Ze = mt([
		" ",
		"	",
		"\r",
		"\n"
	], !1, !1), Qe = function(e, t) {
		return r(e, t);
	}, $e = function(e) {
		return Object.fromEntries(e);
	}, et = function(e, t) {
		return [e, t];
	}, tt = function(e, t) {
		return {
			root: e,
			marker: t
		};
	}, nt = function(t, r) {
		return n(e(t), ...r.flat());
	}, rt = function(e, n, r, i, a) {
		return t(e, n, r, i, a);
	}, it = function(e) {
		return e;
	}, at = function(e) {
		return e.replace(/[\r\n]+/g, " ");
	}, ot = function(e) {
		return e.trim();
	}, st = function(e) {
		return e;
	}, ct = function(e, t) {
		return {
			result: e,
			comment: t
		};
	}, D = o.peg$currPos | 0, lt = [{
		line: 1,
		column: 1
	}], ut = D, dt = o.peg$maxFailExpected || [], O = o.peg$silentFails | 0, ft;
	if (o.startRule) {
		if (!(o.startRule in l)) throw Error("Can't start parsing from rule \"" + o.startRule + "\".");
		u = l[o.startRule];
	}
	function pt(e, t) {
		return {
			type: "literal",
			text: e,
			ignoreCase: t
		};
	}
	function mt(e, t, n) {
		return {
			type: "class",
			parts: e,
			inverted: t,
			ignoreCase: n
		};
	}
	function ht() {
		return { type: "end" };
	}
	function gt(e) {
		return {
			type: "other",
			description: e
		};
	}
	function _t(e) {
		var t = lt[e], n;
		if (t) return t;
		if (e >= lt.length) n = lt.length - 1;
		else for (n = e; !lt[--n];);
		for (t = lt[n], t = {
			line: t.line,
			column: t.column
		}; n < e;) i.charCodeAt(n) === 10 ? (t.line++, t.column = 1) : t.column++, n++;
		return lt[e] = t, t;
	}
	function vt(e, t, n) {
		var r = _t(e), i = _t(t);
		return {
			source: c,
			start: {
				offset: e,
				line: r.line,
				column: r.column
			},
			end: {
				offset: t,
				line: i.line,
				column: i.column
			}
		};
	}
	function k(e) {
		D < ut || (D > ut && (ut = D, dt = []), dt.push(e));
	}
	function yt(e, t, n) {
		return new a(a.buildMessage(e, t), e, t, n);
	}
	function bt() {
		var e = D;
		return e = Qe(xt(), Tt()), e;
	}
	function xt() {
		for (var e = D, t = [], n = St(); n !== s;) t.push(n), n = St();
		return n = It(), e = $e(t), e;
	}
	function St() {
		var e, t, n, r, a, o, c;
		return O++, e = D, It(), i.charCodeAt(D) === 91 ? (t = d, D++) : (t = s, O === 0 && k(_e)), t === s ? (D = e, e = s) : (It(), n = Ct(), n === s ? (D = e, e = s) : (It(), i.charCodeAt(D) === 34 ? (r = f, D++) : (r = s, O === 0 && k(ve)), r === s ? (D = e, e = s) : (a = wt(), i.charCodeAt(D) === 34 ? (o = f, D++) : (o = s, O === 0 && k(ve)), o === s ? (D = e, e = s) : (It(), i.charCodeAt(D) === 93 ? (c = p, D++) : (c = s, O === 0 && k(ye)), c === s ? (D = e, e = s) : e = et(n, a))))), O--, e === s && O === 0 && k(ge), e;
	}
	function Ct() {
		var e, t, n;
		if (O++, e = D, t = [], n = i.charAt(D), oe.test(n) ? D++ : (n = s, O === 0 && k(C)), n !== s) for (; n !== s;) t.push(n), n = i.charAt(D), oe.test(n) ? D++ : (n = s, O === 0 && k(C));
		else t = s;
		return e = t === s ? t : i.substring(e, D), O--, e === s && (t = s, O === 0 && k(be)), e;
	}
	function wt() {
		var e, t, n;
		for (O++, e = D, t = [], n = i.charAt(D), se.test(n) ? D++ : (n = s, O === 0 && k(Se)); n !== s;) t.push(n), n = i.charAt(D), se.test(n) ? D++ : (n = s, O === 0 && k(Se));
		return e = i.substring(e, D), O--, t = s, O === 0 && k(xe), e;
	}
	function Tt() {
		var e = D, t = Et(), n;
		return It(), n = Ft(), n === s && (n = null), It(), e = tt(t, n), e;
	}
	function Et() {
		var e = D, t = jt(), n, r;
		for (t === s && (t = null), n = [], r = Dt(); r !== s;) n.push(r), r = Dt();
		return e = nt(t, n), e;
	}
	function Dt() {
		var e = D, t, n, r, i, a, o, c;
		if (It(), A(), It(), t = Ot(), t !== s) {
			for (n = kt(), n === s && (n = null), r = [], i = At(); i !== s;) r.push(i), i = At();
			for (i = It(), a = jt(), a === s && (a = null), o = [], c = Pt(); c !== s;) o.push(c), c = Pt();
			e = rt(t, n, r, a, o);
		} else D = e, e = s;
		return e;
	}
	function A() {
		var e, t, n, r, a, o;
		for (O++, e = D, t = [], n = i.charAt(D), ce.test(n) ? D++ : (n = s, O === 0 && k(we)); n !== s;) t.push(n), n = i.charAt(D), ce.test(n) ? D++ : (n = s, O === 0 && k(we));
		if (i.charCodeAt(D) === 46 ? (n = m, D++) : (n = s, O === 0 && k(Te)), n !== s) {
			for (r = It(), a = [], o = i.charAt(D), le.test(o) ? D++ : (o = s, O === 0 && k(Ee)); o !== s;) a.push(o), o = i.charAt(D), le.test(o) ? D++ : (o = s, O === 0 && k(Ee));
			t = [
				t,
				n,
				r,
				a
			], e = t;
		} else D = e, e = s;
		return O--, e === s && (t = s, O === 0 && k(Ce)), e;
	}
	function Ot() {
		var e, t, n, r, a, o;
		if (O++, e = D, t = D, i.substr(D, 5) === h ? (n = h, D += 5) : (n = s, O === 0 && k(De)), n === s && (i.substr(D, 3) === g ? (n = g, D += 3) : (n = s, O === 0 && k(T)), n === s && (i.substr(D, 5) === _ ? (n = _, D += 5) : (n = s, O === 0 && k(Oe)), n === s && (i.substr(D, 3) === v ? (n = v, D += 3) : (n = s, O === 0 && k(ke)), n === s)))) if (n = D, r = i.charAt(D), oe.test(r) ? D++ : (r = s, O === 0 && k(C)), r !== s) {
			if (a = [], o = i.charAt(D), ue.test(o) ? D++ : (o = s, O === 0 && k(E)), o !== s) for (; o !== s;) a.push(o), o = i.charAt(D), ue.test(o) ? D++ : (o = s, O === 0 && k(E));
			else a = s;
			a === s ? (D = n, n = s) : (r = [r, a], n = r);
		} else D = n, n = s;
		return n === s ? (D = t, t = s) : (r = i.charAt(D), de.test(r) ? D++ : (r = s, O === 0 && k(Ae)), r === s && (r = null), n = [n, r], t = n), e = t === s ? t : i.substring(e, D), O--, e === s && (t = s, O === 0 && k(w)), e;
	}
	function kt() {
		var e, t, n;
		for (O++, e = D, t = [], n = i.charAt(D), fe.test(n) ? D++ : (n = s, O === 0 && k(Me)); n !== s;) t.push(n), t.length >= 2 ? n = s : (n = i.charAt(D), fe.test(n) ? D++ : (n = s, O === 0 && k(Me)));
		return t.length < 1 ? (D = e, e = s) : e = t, O--, e === s && (t = s, O === 0 && k(je)), e;
	}
	function At() {
		var e, t, n, r, a;
		if (O++, e = D, It(), i.charCodeAt(D) === 36 ? (t = y, D++) : (t = s, O === 0 && k(Pe)), t !== s) {
			if (n = D, r = [], a = i.charAt(D), ce.test(a) ? D++ : (a = s, O === 0 && k(we)), a !== s) for (; a !== s;) r.push(a), a = i.charAt(D), ce.test(a) ? D++ : (a = s, O === 0 && k(we));
			else r = s;
			n = r === s ? r : i.substring(n, D), n === s ? (D = e, e = s) : e = it(n);
		} else D = e, e = s;
		return O--, e === s && O === 0 && k(Ne), e;
	}
	function jt() {
		var e = Mt();
		return e === s && (e = Nt()), e;
	}
	function Mt() {
		var e, t, n, r, a;
		if (O++, e = D, i.charCodeAt(D) === 123 ? (t = b, D++) : (t = s, O === 0 && k(Ie)), t !== s) {
			for (n = D, r = [], a = i.charAt(D), pe.test(a) ? D++ : (a = s, O === 0 && k(Le)); a !== s;) r.push(a), a = i.charAt(D), pe.test(a) ? D++ : (a = s, O === 0 && k(Le));
			n = i.substring(n, D), i.charCodeAt(D) === 125 ? (r = x, D++) : (r = s, O === 0 && k(Re)), r === s ? (D = e, e = s) : e = at(n);
		} else D = e, e = s;
		return O--, e === s && (t = s, O === 0 && k(Fe)), e;
	}
	function Nt() {
		var e, t, n, r, a;
		if (O++, e = D, i.charCodeAt(D) === 59 ? (t = ee, D++) : (t = s, O === 0 && k(Be)), t !== s) {
			for (n = D, r = [], a = i.charAt(D), me.test(a) ? D++ : (a = s, O === 0 && k(Ve)); a !== s;) r.push(a), a = i.charAt(D), me.test(a) ? D++ : (a = s, O === 0 && k(Ve));
			n = i.substring(n, D), e = ot(n);
		} else D = e, e = s;
		return O--, e === s && (t = s, O === 0 && k(ze)), e;
	}
	function Pt() {
		var e, t, n, r;
		return O++, e = D, It(), i.charCodeAt(D) === 40 ? (t = te, D++) : (t = s, O === 0 && k(Ue)), t === s ? (D = e, e = s) : (n = Et(), n === s ? (D = e, e = s) : (It(), i.charCodeAt(D) === 41 ? (r = ne, D++) : (r = s, O === 0 && k(We)), r === s ? (D = e, e = s) : e = st(n))), O--, e === s && O === 0 && k(He), e;
	}
	function Ft() {
		var e, t, n;
		return O++, e = D, i.substr(D, 3) === S ? (t = S, D += 3) : (t = s, O === 0 && k(Ke)), t === s && (i.substr(D, 3) === re ? (t = re, D += 3) : (t = s, O === 0 && k(qe)), t === s && (i.substr(D, 7) === ie ? (t = ie, D += 7) : (t = s, O === 0 && k(Je)), t === s && (i.charCodeAt(D) === 42 ? (t = ae, D++) : (t = s, O === 0 && k(Ye))))), t === s ? (D = e, e = s) : (It(), n = jt(), n === s && (n = null), e = ct(t, n)), O--, e === s && (t = s, O === 0 && k(Ge)), e;
	}
	function It() {
		var e, t;
		for (O++, e = [], t = i.charAt(D), he.test(t) ? D++ : (t = s, O === 0 && k(Ze)); t !== s;) e.push(t), t = i.charAt(D), he.test(t) ? D++ : (t = s, O === 0 && k(Ze));
		return O--, t = s, O === 0 && k(Xe), e;
	}
	if (ft = u(), o.peg$library) return {
		peg$result: ft,
		peg$currPos: D,
		peg$FAILED: s,
		peg$maxFailExpected: dt,
		peg$maxFailPos: ut
	};
	if (ft !== s && D === i.length) return ft;
	throw ft !== s && D < i.length && k(ht()), yt(dt, ut < i.length ? i.charAt(ut) : null, ut < i.length ? vt(ut, ut + 1) : vt(ut, ut));
}
var c = 18446744073709551615n;
function l(e, t) {
	return (e << t | e >> 64n - t) & 18446744073709551615n;
}
function u(e, t) {
	return e * t & c;
}
function d(e) {
	return function() {
		let t = BigInt(e & c), n = BigInt(e >> 64n & c), r = u(l(u(t, 5n), 7n), 9n);
		return n ^= t, t = (l(t, 24n) ^ n ^ n << 16n) & c, n = l(n, 37n), e = n << 64n | t, r;
	};
}
var f = d(214711438343225530594246349426526445598n), p = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => f()))), m = Array.from({ length: 8 }, () => f()), h = Array.from({ length: 16 }, () => f()), g = f(), _ = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", v = class {
	color;
	from;
	to;
	piece;
	captured;
	promotion;
	flags;
	san;
	lan;
	before;
	after;
	constructor(e, t) {
		let { color: n, piece: r, from: i, to: a, flags: o, captured: s, promotion: c } = t, l = C(i), u = C(a);
		this.color = n, this.piece = r, this.from = l, this.to = u, this.san = e._moveToSan(t, e._moves({ legal: !0 })), this.lan = l + u, this.before = e.fen(), e._makeMove(t), this.after = e.fen(), e._undoMove(), this.flags = "";
		for (let e in x) x[e] & o && (this.flags += b[e]);
		s && (this.captured = s), c && (this.promotion = c, this.lan += c);
	}
	isCapture() {
		return this.flags.indexOf(b.CAPTURE) > -1;
	}
	isPromotion() {
		return this.flags.indexOf(b.PROMOTION) > -1;
	}
	isEnPassant() {
		return this.flags.indexOf(b.EP_CAPTURE) > -1;
	}
	isKingsideCastle() {
		return this.flags.indexOf(b.KSIDE_CASTLE) > -1;
	}
	isQueensideCastle() {
		return this.flags.indexOf(b.QSIDE_CASTLE) > -1;
	}
	isBigPawn() {
		return this.flags.indexOf(b.BIG_PAWN) > -1;
	}
}, y = -1, b = {
	NORMAL: "n",
	CAPTURE: "c",
	BIG_PAWN: "b",
	EP_CAPTURE: "e",
	PROMOTION: "p",
	KSIDE_CASTLE: "k",
	QSIDE_CASTLE: "q",
	NULL_MOVE: "-"
}, x = {
	NORMAL: 1,
	CAPTURE: 2,
	BIG_PAWN: 4,
	EP_CAPTURE: 8,
	PROMOTION: 16,
	KSIDE_CASTLE: 32,
	QSIDE_CASTLE: 64,
	NULL_MOVE: 128
}, ee = {
	Event: "?",
	Site: "?",
	Date: "????.??.??",
	Round: "?",
	White: "?",
	Black: "?",
	Result: "*"
}, te = {
	WhiteTitle: null,
	BlackTitle: null,
	WhiteElo: null,
	BlackElo: null,
	WhiteUSCF: null,
	BlackUSCF: null,
	WhiteNA: null,
	BlackNA: null,
	WhiteType: null,
	BlackType: null,
	EventDate: null,
	EventSponsor: null,
	Section: null,
	Stage: null,
	Board: null,
	Opening: null,
	Variation: null,
	SubVariation: null,
	ECO: null,
	NIC: null,
	Time: null,
	UTCTime: null,
	UTCDate: null,
	TimeControl: null,
	SetUp: null,
	FEN: null,
	Termination: null,
	Annotator: null,
	Mode: null,
	PlyCount: null
}, ne = {
	...ee,
	...te
}, S = {
	a8: 0,
	b8: 1,
	c8: 2,
	d8: 3,
	e8: 4,
	f8: 5,
	g8: 6,
	h8: 7,
	a7: 16,
	b7: 17,
	c7: 18,
	d7: 19,
	e7: 20,
	f7: 21,
	g7: 22,
	h7: 23,
	a6: 32,
	b6: 33,
	c6: 34,
	d6: 35,
	e6: 36,
	f6: 37,
	g6: 38,
	h6: 39,
	a5: 48,
	b5: 49,
	c5: 50,
	d5: 51,
	e5: 52,
	f5: 53,
	g5: 54,
	h5: 55,
	a4: 64,
	b4: 65,
	c4: 66,
	d4: 67,
	e4: 68,
	f4: 69,
	g4: 70,
	h4: 71,
	a3: 80,
	b3: 81,
	c3: 82,
	d3: 83,
	e3: 84,
	f3: 85,
	g3: 86,
	h3: 87,
	a2: 96,
	b2: 97,
	c2: 98,
	d2: 99,
	e2: 100,
	f2: 101,
	g2: 102,
	h2: 103,
	a1: 112,
	b1: 113,
	c1: 114,
	d1: 115,
	e1: 116,
	f1: 117,
	g1: 118,
	h1: 119
}, re = {
	b: [
		16,
		32,
		17,
		15
	],
	w: [
		-16,
		-32,
		-17,
		-15
	]
}, ie = {
	n: [
		-18,
		-33,
		-31,
		-14,
		18,
		33,
		31,
		14
	],
	b: [
		-17,
		-15,
		17,
		15
	],
	r: [
		-16,
		1,
		16,
		-1
	],
	q: [
		-17,
		-16,
		-15,
		1,
		17,
		16,
		15,
		-1
	],
	k: [
		-17,
		-16,
		-15,
		1,
		17,
		16,
		15,
		-1
	]
}, ae = [
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	24,
	0,
	0,
	20,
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
	20,
	2,
	24,
	2,
	20,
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
	53,
	56,
	53,
	2,
	0,
	0,
	0,
	0,
	0,
	0,
	24,
	24,
	24,
	24,
	24,
	24,
	56,
	0,
	56,
	24,
	24,
	24,
	24,
	24,
	24,
	0,
	0,
	0,
	0,
	0,
	0,
	2,
	53,
	56,
	53,
	2,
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
	20,
	2,
	24,
	2,
	20,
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
	20,
	0,
	0,
	24,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	0,
	0,
	0,
	20
], oe = [
	17,
	0,
	0,
	0,
	0,
	0,
	0,
	16,
	0,
	0,
	0,
	0,
	0,
	0,
	15,
	0,
	0,
	17,
	0,
	0,
	0,
	0,
	0,
	16,
	0,
	0,
	0,
	0,
	0,
	15,
	0,
	0,
	0,
	0,
	17,
	0,
	0,
	0,
	0,
	16,
	0,
	0,
	0,
	0,
	15,
	0,
	0,
	0,
	0,
	0,
	0,
	17,
	0,
	0,
	0,
	16,
	0,
	0,
	0,
	15,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	17,
	0,
	0,
	16,
	0,
	0,
	15,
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
	17,
	0,
	16,
	0,
	15,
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
	17,
	16,
	15,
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
	1,
	1,
	1,
	0,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	-15,
	-16,
	-17,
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
	-15,
	0,
	-16,
	0,
	-17,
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
	-15,
	0,
	0,
	-16,
	0,
	0,
	-17,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	-15,
	0,
	0,
	0,
	-16,
	0,
	0,
	0,
	-17,
	0,
	0,
	0,
	0,
	0,
	0,
	-15,
	0,
	0,
	0,
	0,
	-16,
	0,
	0,
	0,
	0,
	-17,
	0,
	0,
	0,
	0,
	-15,
	0,
	0,
	0,
	0,
	0,
	-16,
	0,
	0,
	0,
	0,
	0,
	-17,
	0,
	0,
	-15,
	0,
	0,
	0,
	0,
	0,
	0,
	-16,
	0,
	0,
	0,
	0,
	0,
	0,
	-17
], se = {
	p: 1,
	n: 2,
	b: 4,
	r: 8,
	q: 16,
	k: 32
}, ce = "pnbrqkPNBRQK", le = [
	"n",
	"b",
	"r",
	"q"
], ue = 7, de = 6, fe = 1, pe = 0, me = {
	k: x.KSIDE_CASTLE,
	q: x.QSIDE_CASTLE
}, he = {
	w: [{
		square: S.a1,
		flag: x.QSIDE_CASTLE
	}, {
		square: S.h1,
		flag: x.KSIDE_CASTLE
	}],
	b: [{
		square: S.a8,
		flag: x.QSIDE_CASTLE
	}, {
		square: S.h8,
		flag: x.KSIDE_CASTLE
	}]
}, ge = {
	b: fe,
	w: de
}, _e = "--";
function ve(e) {
	return e >> 4;
}
function ye(e) {
	return e & 15;
}
function be(e) {
	return "0123456789".indexOf(e) !== -1;
}
function C(e) {
	let t = ye(e), n = ve(e);
	return "abcdefgh".substring(t, t + 1) + "87654321".substring(n, n + 1);
}
function xe(e) {
	return e === "w" ? "b" : "w";
}
function Se(e) {
	let t = e.split(/\s+/);
	if (t.length !== 6) return {
		ok: !1,
		error: "Invalid FEN: must contain six space-delimited fields"
	};
	let n = parseInt(t[5], 10);
	if (isNaN(n) || n <= 0) return {
		ok: !1,
		error: "Invalid FEN: move number must be a positive integer"
	};
	let r = parseInt(t[4], 10);
	if (isNaN(r) || r < 0) return {
		ok: !1,
		error: "Invalid FEN: half move counter number must be a non-negative integer"
	};
	if (!/^(-|[abcdefgh][36])$/.test(t[3])) return {
		ok: !1,
		error: "Invalid FEN: en-passant square is invalid"
	};
	if (/[^kKqQ-]/.test(t[2])) return {
		ok: !1,
		error: "Invalid FEN: castling availability is invalid"
	};
	if (!/^(w|b)$/.test(t[1])) return {
		ok: !1,
		error: "Invalid FEN: side-to-move is invalid"
	};
	let i = t[0].split("/");
	if (i.length !== 8) return {
		ok: !1,
		error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows"
	};
	for (let e = 0; e < i.length; e++) {
		let t = 0, n = !1;
		for (let r = 0; r < i[e].length; r++) if (be(i[e][r])) {
			if (n) return {
				ok: !1,
				error: "Invalid FEN: piece data is invalid (consecutive number)"
			};
			t += parseInt(i[e][r], 10), n = !0;
		} else {
			if (!/^[prnbqkPRNBQK]$/.test(i[e][r])) return {
				ok: !1,
				error: "Invalid FEN: piece data is invalid (invalid piece)"
			};
			t += 1, n = !1;
		}
		if (t !== 8) return {
			ok: !1,
			error: "Invalid FEN: piece data is invalid (too many squares in rank)"
		};
	}
	if (t[3][1] == "3" && t[1] == "w" || t[3][1] == "6" && t[1] == "b") return {
		ok: !1,
		error: "Invalid FEN: illegal en-passant square"
	};
	for (let { color: e, regex: n } of [{
		color: "white",
		regex: /K/g
	}, {
		color: "black",
		regex: /k/g
	}]) {
		if (!n.test(t[0])) return {
			ok: !1,
			error: `Invalid FEN: missing ${e} king`
		};
		if ((t[0].match(n) || []).length > 1) return {
			ok: !1,
			error: `Invalid FEN: too many ${e} kings`
		};
	}
	return Array.from(i[0] + i[7]).some((e) => e.toUpperCase() === "P") ? {
		ok: !1,
		error: "Invalid FEN: some pawns are on the edge rows"
	} : { ok: !0 };
}
function Ce(e, t) {
	let n = e.from, r = e.to, i = e.piece, a = 0, o = 0, s = 0;
	for (let e = 0, c = t.length; e < c; e++) {
		let c = t[e].from, l = t[e].to;
		i === t[e].piece && n !== c && r === l && (a++, ve(n) === ve(c) && o++, ye(n) === ye(c) && s++);
	}
	return a > 0 ? o > 0 && s > 0 ? C(n) : s > 0 ? C(n).charAt(1) : C(n).charAt(0) : "";
}
function we(e, t, n, r, i, a = void 0, o = x.NORMAL) {
	let s = ve(r);
	if (i === "p" && (s === ue || s === pe)) for (let s = 0; s < le.length; s++) {
		let c = le[s];
		e.push({
			color: t,
			from: n,
			to: r,
			piece: i,
			captured: a,
			promotion: c,
			flags: o | x.PROMOTION
		});
	}
	else e.push({
		color: t,
		from: n,
		to: r,
		piece: i,
		captured: a,
		flags: o
	});
}
function Te(e) {
	let t = e.charAt(0);
	return t >= "a" && t <= "h" ? e.match(/[a-h]\d.*[a-h]\d/) ? void 0 : "p" : (t = t.toLowerCase(), t === "o" ? "k" : t);
}
function Ee(e) {
	return e.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
}
var w = class {
	_board = Array(128);
	_turn = "w";
	_header = {};
	_kings = {
		w: y,
		b: y
	};
	_epSquare = -1;
	_halfMoves = 0;
	_moveNumber = 0;
	_history = [];
	_comments = {};
	_castling = {
		w: 0,
		b: 0
	};
	_hash = 0n;
	_positionCount = /* @__PURE__ */ new Map();
	constructor(e = _, { skipValidation: t = !1 } = {}) {
		this.load(e, { skipValidation: t });
	}
	clear({ preserveHeaders: e = !1 } = {}) {
		this._board = Array(128), this._kings = {
			w: y,
			b: y
		}, this._turn = "w", this._castling = {
			w: 0,
			b: 0
		}, this._epSquare = y, this._halfMoves = 0, this._moveNumber = 1, this._history = [], this._comments = {}, this._header = e ? this._header : { ...ne }, this._hash = this._computeHash(), this._positionCount = /* @__PURE__ */ new Map(), this._header.SetUp = null, this._header.FEN = null;
	}
	load(e, { skipValidation: t = !1, preserveHeaders: n = !1 } = {}) {
		let r = e.split(/\s+/);
		if (r.length >= 2 && r.length < 6 && (e = r.concat([
			"-",
			"-",
			"0",
			"1"
		].slice(-(6 - r.length))).join(" ")), r = e.split(/\s+/), !t) {
			let { ok: t, error: n } = Se(e);
			if (!t) throw Error(n);
		}
		let i = r[0], a = 0;
		this.clear({ preserveHeaders: n });
		for (let e = 0; e < i.length; e++) {
			let t = i.charAt(e);
			if (t === "/") a += 8;
			else if (be(t)) a += parseInt(t, 10);
			else {
				let e = t < "a" ? "w" : "b";
				this._put({
					type: t.toLowerCase(),
					color: e
				}, C(a)), a++;
			}
		}
		this._turn = r[1], r[2].indexOf("K") > -1 && (this._castling.w |= x.KSIDE_CASTLE), r[2].indexOf("Q") > -1 && (this._castling.w |= x.QSIDE_CASTLE), r[2].indexOf("k") > -1 && (this._castling.b |= x.KSIDE_CASTLE), r[2].indexOf("q") > -1 && (this._castling.b |= x.QSIDE_CASTLE), this._epSquare = r[3] === "-" ? y : S[r[3]], this._halfMoves = parseInt(r[4], 10), this._moveNumber = parseInt(r[5], 10), this._hash = this._computeHash(), this._updateSetup(e), this._incPositionCount();
	}
	fen({ forceEnpassantSquare: e = !1 } = {}) {
		let t = 0, n = "";
		for (let e = S.a8; e <= S.h1; e++) {
			if (this._board[e]) {
				t > 0 && (n += t, t = 0);
				let { color: r, type: i } = this._board[e];
				n += r === "w" ? i.toUpperCase() : i.toLowerCase();
			} else t++;
			e + 1 & 136 && (t > 0 && (n += t), e !== S.h1 && (n += "/"), t = 0, e += 8);
		}
		let r = "";
		this._castling.w & x.KSIDE_CASTLE && (r += "K"), this._castling.w & x.QSIDE_CASTLE && (r += "Q"), this._castling.b & x.KSIDE_CASTLE && (r += "k"), this._castling.b & x.QSIDE_CASTLE && (r += "q"), r ||= "-";
		let i = "-";
		if (this._epSquare !== y) if (e) i = C(this._epSquare);
		else {
			let e = this._epSquare + (this._turn === "w" ? 16 : -16), t = [e + 1, e - 1];
			for (let e of t) {
				if (e & 136) continue;
				let t = this._turn;
				if (this._board[e]?.color === t && this._board[e]?.type === "p") {
					this._makeMove({
						color: t,
						from: e,
						to: this._epSquare,
						piece: "p",
						captured: "p",
						flags: x.EP_CAPTURE
					});
					let n = !this._isKingAttacked(t);
					if (this._undoMove(), n) {
						i = C(this._epSquare);
						break;
					}
				}
			}
		}
		return [
			n,
			this._turn,
			r,
			i,
			this._halfMoves,
			this._moveNumber
		].join(" ");
	}
	_pieceKey(e) {
		if (!this._board[e]) return 0n;
		let { color: t, type: n } = this._board[e], r = {
			w: 0,
			b: 1
		}[t], i = {
			p: 0,
			n: 1,
			b: 2,
			r: 3,
			q: 4,
			k: 5
		}[n];
		return p[r][i][e];
	}
	_epKey() {
		return this._epSquare === y ? 0n : m[this._epSquare & 7];
	}
	_castlingKey() {
		return h[this._castling.w >> 5 | this._castling.b >> 3];
	}
	_computeHash() {
		let e = 0n;
		for (let t = S.a8; t <= S.h1; t++) {
			if (t & 136) {
				t += 7;
				continue;
			}
			this._board[t] && (e ^= this._pieceKey(t));
		}
		return e ^= this._epKey(), e ^= this._castlingKey(), this._turn === "b" && (e ^= g), e;
	}
	_updateSetup(e) {
		this._history.length > 0 || (e === "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" ? (this._header.SetUp = null, this._header.FEN = null) : (this._header.SetUp = "1", this._header.FEN = e));
	}
	reset() {
		this.load(_);
	}
	get(e) {
		return this._board[S[e]];
	}
	findPiece(e) {
		let t = [];
		for (let n = S.a8; n <= S.h1; n++) {
			if (n & 136) {
				n += 7;
				continue;
			}
			!this._board[n] || this._board[n]?.color !== e.color || this._board[n].color === e.color && this._board[n].type === e.type && t.push(C(n));
		}
		return t;
	}
	put({ type: e, color: t }, n) {
		return this._put({
			type: e,
			color: t
		}, n) ? (this._updateCastlingRights(), this._updateEnPassantSquare(), this._updateSetup(this.fen()), !0) : !1;
	}
	_set(e, t) {
		this._hash ^= this._pieceKey(e), this._board[e] = t, this._hash ^= this._pieceKey(e);
	}
	_put({ type: e, color: t }, n) {
		if (ce.indexOf(e.toLowerCase()) === -1 || !(n in S)) return !1;
		let r = S[n];
		if (e == "k" && !(this._kings[t] == y || this._kings[t] == r)) return !1;
		let i = this._board[r];
		return i && i.type === "k" && (this._kings[i.color] = y), this._set(r, {
			type: e,
			color: t
		}), e === "k" && (this._kings[t] = r), !0;
	}
	_clear(e) {
		this._hash ^= this._pieceKey(e), delete this._board[e];
	}
	remove(e) {
		let t = this.get(e);
		return this._clear(S[e]), t && t.type === "k" && (this._kings[t.color] = y), this._updateCastlingRights(), this._updateEnPassantSquare(), this._updateSetup(this.fen()), t;
	}
	_updateCastlingRights() {
		this._hash ^= this._castlingKey();
		let e = this._board[S.e1]?.type === "k" && this._board[S.e1]?.color === "w", t = this._board[S.e8]?.type === "k" && this._board[S.e8]?.color === "b";
		(!e || this._board[S.a1]?.type !== "r" || this._board[S.a1]?.color !== "w") && (this._castling.w &= -65), (!e || this._board[S.h1]?.type !== "r" || this._board[S.h1]?.color !== "w") && (this._castling.w &= -33), (!t || this._board[S.a8]?.type !== "r" || this._board[S.a8]?.color !== "b") && (this._castling.b &= -65), (!t || this._board[S.h8]?.type !== "r" || this._board[S.h8]?.color !== "b") && (this._castling.b &= -33), this._hash ^= this._castlingKey();
	}
	_updateEnPassantSquare() {
		if (this._epSquare === y) return;
		let e = this._epSquare + (this._turn === "w" ? -16 : 16), t = this._epSquare + (this._turn === "w" ? 16 : -16), n = [t + 1, t - 1];
		if (this._board[e] !== null || this._board[this._epSquare] !== null || this._board[t]?.color !== xe(this._turn) || this._board[t]?.type !== "p") {
			this._hash ^= this._epKey(), this._epSquare = y;
			return;
		}
		n.some((e) => !(e & 136) && this._board[e]?.color === this._turn && this._board[e]?.type === "p") || (this._hash ^= this._epKey(), this._epSquare = y);
	}
	_attacked(e, t, n) {
		let r = [];
		for (let i = S.a8; i <= S.h1; i++) {
			if (i & 136) {
				i += 7;
				continue;
			}
			if (this._board[i] === void 0 || this._board[i].color !== e) continue;
			let a = this._board[i], o = i - t;
			if (o === 0) continue;
			let s = o + 119;
			if (ae[s] & se[a.type]) {
				if (a.type === "p") {
					if (o > 0 && a.color === "w" || o <= 0 && a.color === "b") if (n) r.push(C(i));
					else return !0;
					continue;
				}
				if (a.type === "n" || a.type === "k") if (n) {
					r.push(C(i));
					continue;
				} else return !0;
				let e = oe[s], c = i + e, l = !1;
				for (; c !== t;) {
					if (this._board[c] != null) {
						l = !0;
						break;
					}
					c += e;
				}
				if (!l) if (n) {
					r.push(C(i));
					continue;
				} else return !0;
			}
		}
		return n ? r : !1;
	}
	attackers(e, t) {
		return t ? this._attacked(t, S[e], !0) : this._attacked(this._turn, S[e], !0);
	}
	_isKingAttacked(e) {
		let t = this._kings[e];
		return t === -1 ? !1 : this._attacked(xe(e), t);
	}
	hash() {
		return this._hash.toString(16);
	}
	isAttacked(e, t) {
		return this._attacked(t, S[e]);
	}
	isCheck() {
		return this._isKingAttacked(this._turn);
	}
	inCheck() {
		return this.isCheck();
	}
	isCheckmate() {
		return this.isCheck() && this._moves().length === 0;
	}
	isStalemate() {
		return !this.isCheck() && this._moves().length === 0;
	}
	isInsufficientMaterial() {
		let e = {
			b: 0,
			n: 0,
			r: 0,
			q: 0,
			k: 0,
			p: 0
		}, t = [], n = 0, r = 0;
		for (let i = S.a8; i <= S.h1; i++) {
			if (r = (r + 1) % 2, i & 136) {
				i += 7;
				continue;
			}
			let a = this._board[i];
			a && (e[a.type] = a.type in e ? e[a.type] + 1 : 1, a.type === "b" && t.push(r), n++);
		}
		if (n === 2 || n === 3 && (e.b === 1 || e.n === 1)) return !0;
		if (n === e.b + 2) {
			let e = 0, n = t.length;
			for (let r = 0; r < n; r++) e += t[r];
			if (e === 0 || e === n) return !0;
		}
		return !1;
	}
	isThreefoldRepetition() {
		return this._getPositionCount(this._hash) >= 3;
	}
	isDrawByFiftyMoves() {
		return this._halfMoves >= 100;
	}
	isDraw() {
		return this.isDrawByFiftyMoves() || this.isStalemate() || this.isInsufficientMaterial() || this.isThreefoldRepetition();
	}
	isGameOver() {
		return this.isCheckmate() || this.isDraw();
	}
	moves({ verbose: e = !1, square: t = void 0, piece: n = void 0 } = {}) {
		let r = this._moves({
			square: t,
			piece: n
		});
		return e ? r.map((e) => new v(this, e)) : r.map((e) => this._moveToSan(e, r));
	}
	_moves({ legal: e = !0, piece: t = void 0, square: n = void 0 } = {}) {
		let r = n ? n.toLowerCase() : void 0, i = t?.toLowerCase(), a = [], o = this._turn, s = xe(o), c = S.a8, l = S.h1, u = !1;
		if (r) if (r in S) c = l = S[r], u = !0;
		else return [];
		for (let e = c; e <= l; e++) {
			if (e & 136) {
				e += 7;
				continue;
			}
			if (!this._board[e] || this._board[e].color === s) continue;
			let { type: t } = this._board[e], n;
			if (t === "p") {
				if (i && i !== t) continue;
				n = e + re[o][0], this._board[n] || (we(a, o, e, n, "p"), n = e + re[o][1], ge[o] === ve(e) && !this._board[n] && we(a, o, e, n, "p", void 0, x.BIG_PAWN));
				for (let t = 2; t < 4; t++) n = e + re[o][t], !(n & 136) && (this._board[n]?.color === s ? we(a, o, e, n, "p", this._board[n].type, x.CAPTURE) : n === this._epSquare && we(a, o, e, n, "p", "p", x.EP_CAPTURE));
			} else {
				if (i && i !== t) continue;
				for (let r = 0, i = ie[t].length; r < i; r++) {
					let i = ie[t][r];
					for (n = e; n += i, !(n & 136);) {
						if (!this._board[n]) we(a, o, e, n, t);
						else {
							if (this._board[n].color === o) break;
							we(a, o, e, n, t, this._board[n].type, x.CAPTURE);
							break;
						}
						if (t === "n" || t === "k") break;
					}
				}
			}
		}
		if ((i === void 0 || i === "k") && (!u || l === this._kings[o])) {
			if (this._castling[o] & x.KSIDE_CASTLE) {
				let e = this._kings[o], t = e + 2;
				!this._board[e + 1] && !this._board[t] && !this._attacked(s, this._kings[o]) && !this._attacked(s, e + 1) && !this._attacked(s, t) && we(a, o, this._kings[o], t, "k", void 0, x.KSIDE_CASTLE);
			}
			if (this._castling[o] & x.QSIDE_CASTLE) {
				let e = this._kings[o], t = e - 2;
				!this._board[e - 1] && !this._board[e - 2] && !this._board[e - 3] && !this._attacked(s, this._kings[o]) && !this._attacked(s, e - 1) && !this._attacked(s, t) && we(a, o, this._kings[o], t, "k", void 0, x.QSIDE_CASTLE);
			}
		}
		if (!e || this._kings[o] === -1) return a;
		let d = [];
		for (let e = 0, t = a.length; e < t; e++) this._makeMove(a[e]), this._isKingAttacked(o) || d.push(a[e]), this._undoMove();
		return d;
	}
	move(e, { strict: t = !1 } = {}) {
		let n = null;
		if (typeof e == "string") n = this._moveFromSan(e, t);
		else if (e === null) n = this._moveFromSan(_e, t);
		else if (typeof e == "object") {
			let t = this._moves();
			for (let r = 0, i = t.length; r < i; r++) if (e.from === C(t[r].from) && e.to === C(t[r].to) && (!("promotion" in t[r]) || e.promotion === t[r].promotion)) {
				n = t[r];
				break;
			}
		}
		if (!n) throw Error(typeof e == "string" ? `Invalid move: ${e}` : `Invalid move: ${JSON.stringify(e)}`);
		if (this.isCheck() && n.flags & x.NULL_MOVE) throw Error("Null move not allowed when in check");
		let r = new v(this, n);
		return this._makeMove(n), this._incPositionCount(), r;
	}
	_push(e) {
		this._history.push({
			move: e,
			kings: {
				b: this._kings.b,
				w: this._kings.w
			},
			turn: this._turn,
			castling: {
				b: this._castling.b,
				w: this._castling.w
			},
			epSquare: this._epSquare,
			halfMoves: this._halfMoves,
			moveNumber: this._moveNumber
		});
	}
	_movePiece(e, t) {
		this._hash ^= this._pieceKey(e), this._board[t] = this._board[e], delete this._board[e], this._hash ^= this._pieceKey(t);
	}
	_makeMove(e) {
		let t = this._turn, n = xe(t);
		if (this._push(e), e.flags & x.NULL_MOVE) {
			t === "b" && this._moveNumber++, this._halfMoves++, this._turn = n, this._epSquare = y;
			return;
		}
		if (this._hash ^= this._epKey(), this._hash ^= this._castlingKey(), e.captured && (this._hash ^= this._pieceKey(e.to)), this._movePiece(e.from, e.to), e.flags & x.EP_CAPTURE && (this._turn === "b" ? this._clear(e.to - 16) : this._clear(e.to + 16)), e.promotion && (this._clear(e.to), this._set(e.to, {
			type: e.promotion,
			color: t
		})), this._board[e.to].type === "k") {
			if (this._kings[t] = e.to, e.flags & x.KSIDE_CASTLE) {
				let t = e.to - 1, n = e.to + 1;
				this._movePiece(n, t);
			} else if (e.flags & x.QSIDE_CASTLE) {
				let t = e.to + 1, n = e.to - 2;
				this._movePiece(n, t);
			}
			this._castling[t] = 0;
		}
		if (this._castling[t]) {
			for (let n = 0, r = he[t].length; n < r; n++) if (e.from === he[t][n].square && this._castling[t] & he[t][n].flag) {
				this._castling[t] ^= he[t][n].flag;
				break;
			}
		}
		if (this._castling[n]) {
			for (let t = 0, r = he[n].length; t < r; t++) if (e.to === he[n][t].square && this._castling[n] & he[n][t].flag) {
				this._castling[n] ^= he[n][t].flag;
				break;
			}
		}
		if (this._hash ^= this._castlingKey(), e.flags & x.BIG_PAWN) {
			let r;
			r = t === "b" ? e.to - 16 : e.to + 16, !(e.to - 1 & 136) && this._board[e.to - 1]?.type === "p" && this._board[e.to - 1]?.color === n || !(e.to + 1 & 136) && this._board[e.to + 1]?.type === "p" && this._board[e.to + 1]?.color === n ? (this._epSquare = r, this._hash ^= this._epKey()) : this._epSquare = y;
		} else this._epSquare = y;
		e.piece === "p" || e.flags & (x.CAPTURE | x.EP_CAPTURE) ? this._halfMoves = 0 : this._halfMoves++, t === "b" && this._moveNumber++, this._turn = n, this._hash ^= g;
	}
	undo() {
		let e = this._hash, t = this._undoMove();
		if (t) {
			let n = new v(this, t);
			return this._decPositionCount(e), n;
		}
		return null;
	}
	_undoMove() {
		let e = this._history.pop();
		if (e === void 0) return null;
		this._hash ^= this._epKey(), this._hash ^= this._castlingKey();
		let t = e.move;
		this._kings = e.kings, this._turn = e.turn, this._castling = e.castling, this._epSquare = e.epSquare, this._halfMoves = e.halfMoves, this._moveNumber = e.moveNumber, this._hash ^= this._epKey(), this._hash ^= this._castlingKey(), this._hash ^= g;
		let n = this._turn, r = xe(n);
		if (t.flags & x.NULL_MOVE) return t;
		if (this._movePiece(t.to, t.from), t.piece && (this._clear(t.from), this._set(t.from, {
			type: t.piece,
			color: n
		})), t.captured) if (t.flags & x.EP_CAPTURE) {
			let e;
			e = n === "b" ? t.to - 16 : t.to + 16, this._set(e, {
				type: "p",
				color: r
			});
		} else this._set(t.to, {
			type: t.captured,
			color: r
		});
		if (t.flags & (x.KSIDE_CASTLE | x.QSIDE_CASTLE)) {
			let e, n;
			t.flags & x.KSIDE_CASTLE ? (e = t.to + 1, n = t.to - 1) : (e = t.to - 2, n = t.to + 1), this._movePiece(n, e);
		}
		return t;
	}
	pgn({ newline: e = "\n", maxWidth: t = 0 } = {}) {
		let n = [], r = !1;
		for (let t in this._header) this._header[t] && n.push(`[${t} "${this._header[t]}"]` + e), r = !0;
		r && this._history.length && n.push(e);
		let i = (e) => {
			let t = this._comments[this.fen()];
			if (t !== void 0) {
				let n = e.length > 0 ? " " : "";
				e = `${e}${n}{${t}}`;
			}
			return e;
		}, a = [];
		for (; this._history.length > 0;) a.push(this._undoMove());
		let o = [], s = "";
		for (a.length === 0 && o.push(i("")); a.length > 0;) {
			s = i(s);
			let e = a.pop();
			if (!e) break;
			if (!this._history.length && e.color === "b") {
				let e = `${this._moveNumber}. ...`;
				s = s ? `${s} ${e}` : e;
			} else e.color === "w" && (s.length && o.push(s), s = this._moveNumber + ".");
			s = s + " " + this._moveToSan(e, this._moves({ legal: !0 })), this._makeMove(e);
		}
		if (s.length && o.push(i(s)), o.push(this._header.Result || "*"), t === 0) return n.join("") + o.join(" ");
		let c = function() {
			return n.length > 0 && n[n.length - 1] === " " ? (n.pop(), !0) : !1;
		}, l = function(r, i) {
			for (let a of i.split(" ")) if (a) {
				if (r + a.length > t) {
					for (; c();) r--;
					n.push(e), r = 0;
				}
				n.push(a), r += a.length, n.push(" "), r++;
			}
			return c() && r--, r;
		}, u = 0;
		for (let r = 0; r < o.length; r++) {
			if (u + o[r].length > t && o[r].includes("{")) {
				u = l(u, o[r]);
				continue;
			}
			u + o[r].length > t && r !== 0 ? (n[n.length - 1] === " " && n.pop(), n.push(e), u = 0) : r !== 0 && (n.push(" "), u++), n.push(o[r]), u += o[r].length;
		}
		return n.join("");
	}
	header(...e) {
		for (let t = 0; t < e.length; t += 2) typeof e[t] == "string" && typeof e[t + 1] == "string" && (this._header[e[t]] = e[t + 1]);
		return this._header;
	}
	setHeader(e, t) {
		return this._header[e] = t ?? ee[e] ?? null, this.getHeaders();
	}
	removeHeader(e) {
		return e in this._header ? (this._header[e] = ee[e] || null, !0) : !1;
	}
	getHeaders() {
		let e = {};
		for (let [t, n] of Object.entries(this._header)) n !== null && (e[t] = n);
		return e;
	}
	loadPgn(e, { strict: t = !1, newlineChar: n = "\r?\n" } = {}) {
		n !== "\r?\n" && (e = e.replace(new RegExp(n, "g"), "\n"));
		let r = s(e);
		this.reset();
		let i = r.headers, a = "";
		for (let e in i) e.toLowerCase() === "fen" && (a = i[e]), this.header(e, i[e]);
		if (!t) a && this.load(a, { preserveHeaders: !0 });
		else if (i.SetUp === "1") {
			if (!("FEN" in i)) throw Error("Invalid PGN: FEN tag must be supplied with SetUp tag");
			this.load(i.FEN, { preserveHeaders: !0 });
		}
		let o = r.root;
		for (; o;) {
			if (o.move) {
				let e = this._moveFromSan(o.move, t);
				if (e == null) throw Error(`Invalid move in PGN: ${o.move}`);
				this._makeMove(e), this._incPositionCount();
			}
			o.comment !== void 0 && (this._comments[this.fen()] = o.comment), o = o.variations[0];
		}
		let c = r.result;
		c && Object.keys(this._header).length && this._header.Result !== c && this.setHeader("Result", c);
	}
	_moveToSan(e, t) {
		let n = "";
		if (e.flags & x.KSIDE_CASTLE) n = "O-O";
		else if (e.flags & x.QSIDE_CASTLE) n = "O-O-O";
		else if (e.flags & x.NULL_MOVE) return _e;
		else {
			if (e.piece !== "p") {
				let r = Ce(e, t);
				n += e.piece.toUpperCase() + r;
			}
			e.flags & (x.CAPTURE | x.EP_CAPTURE) && (e.piece === "p" && (n += C(e.from)[0]), n += "x"), n += C(e.to), e.promotion && (n += "=" + e.promotion.toUpperCase());
		}
		return this._makeMove(e), this.isCheck() && (this.isCheckmate() ? n += "#" : n += "+"), this._undoMove(), n;
	}
	_moveFromSan(e, t = !1) {
		let n = Ee(e);
		if (t || (n === "0-0" ? n = "O-O" : n === "0-0-0" && (n = "O-O-O")), n == _e) return {
			color: this._turn,
			from: 0,
			to: 0,
			piece: "k",
			flags: x.NULL_MOVE
		};
		let r = Te(n), i = this._moves({
			legal: !0,
			piece: r
		});
		for (let e = 0, t = i.length; e < t; e++) if (n === Ee(this._moveToSan(i[e], i))) return i[e];
		if (t) return null;
		let a, o, s, c, l, u = !1;
		if (o = n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/), o ? (a = o[1], s = o[2], c = o[3], l = o[4], s.length == 1 && (u = !0)) : (o = n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/), o && (a = o[1], s = o[2], c = o[3], l = o[4], s.length == 1 && (u = !0))), r = Te(n), i = this._moves({
			legal: !0,
			piece: a || r
		}), !c) return null;
		for (let e = 0, t = i.length; e < t; e++) if (!s) {
			if (n === Ee(this._moveToSan(i[e], i)).replace("x", "")) return i[e];
		} else if ((!a || a.toLowerCase() == i[e].piece) && S[s] == i[e].from && S[c] == i[e].to && (!l || l.toLowerCase() == i[e].promotion)) return i[e];
		else if (u) {
			let t = C(i[e].from);
			if ((!a || a.toLowerCase() == i[e].piece) && S[c] == i[e].to && (s == t[0] || s == t[1]) && (!l || l.toLowerCase() == i[e].promotion)) return i[e];
		}
		return null;
	}
	ascii() {
		let e = "   +------------------------+\n";
		for (let t = S.a8; t <= S.h1; t++) {
			if (ye(t) === 0 && (e += " " + "87654321"[ve(t)] + " |"), this._board[t]) {
				let n = this._board[t].type, r = this._board[t].color === "w" ? n.toUpperCase() : n.toLowerCase();
				e += " " + r + " ";
			} else e += " . ";
			t + 1 & 136 && (e += "|\n", t += 8);
		}
		return e += "   +------------------------+\n", e += "     a  b  c  d  e  f  g  h", e;
	}
	perft(e) {
		let t = this._moves({ legal: !1 }), n = 0, r = this._turn;
		for (let i = 0, a = t.length; i < a; i++) this._makeMove(t[i]), this._isKingAttacked(r) || (e - 1 > 0 ? n += this.perft(e - 1) : n++), this._undoMove();
		return n;
	}
	setTurn(e) {
		return this._turn == e ? !1 : (this.move("--"), !0);
	}
	turn() {
		return this._turn;
	}
	board() {
		let e = [], t = [];
		for (let n = S.a8; n <= S.h1; n++) this._board[n] == null ? t.push(null) : t.push({
			square: C(n),
			type: this._board[n].type,
			color: this._board[n].color
		}), n + 1 & 136 && (e.push(t), t = [], n += 8);
		return e;
	}
	squareColor(e) {
		if (e in S) {
			let t = S[e];
			return (ve(t) + ye(t)) % 2 == 0 ? "light" : "dark";
		}
		return null;
	}
	history({ verbose: e = !1 } = {}) {
		let t = [], n = [];
		for (; this._history.length > 0;) t.push(this._undoMove());
		for (;;) {
			let r = t.pop();
			if (!r) break;
			e ? n.push(new v(this, r)) : n.push(this._moveToSan(r, this._moves())), this._makeMove(r);
		}
		return n;
	}
	_getPositionCount(e) {
		return this._positionCount.get(e) ?? 0;
	}
	_incPositionCount() {
		this._positionCount.set(this._hash, (this._positionCount.get(this._hash) ?? 0) + 1);
	}
	_decPositionCount(e) {
		let t = this._positionCount.get(e) ?? 0;
		t === 1 ? this._positionCount.delete(e) : this._positionCount.set(e, t - 1);
	}
	_pruneComments() {
		let e = [], t = {}, n = (e) => {
			e in this._comments && (t[e] = this._comments[e]);
		};
		for (; this._history.length > 0;) e.push(this._undoMove());
		for (n(this.fen());;) {
			let t = e.pop();
			if (!t) break;
			this._makeMove(t), n(this.fen());
		}
		this._comments = t;
	}
	getComment() {
		return this._comments[this.fen()];
	}
	setComment(e) {
		this._comments[this.fen()] = e.replace("{", "[").replace("}", "]");
	}
	deleteComment() {
		return this.removeComment();
	}
	removeComment() {
		let e = this._comments[this.fen()];
		return delete this._comments[this.fen()], e;
	}
	getComments() {
		return this._pruneComments(), Object.keys(this._comments).map((e) => ({
			fen: e,
			comment: this._comments[e]
		}));
	}
	deleteComments() {
		return this.removeComments();
	}
	removeComments() {
		return this._pruneComments(), Object.keys(this._comments).map((e) => {
			let t = this._comments[e];
			return delete this._comments[e], {
				fen: e,
				comment: t
			};
		});
	}
	setCastlingRights(e, t) {
		for (let n of ["k", "q"]) t[n] !== void 0 && (t[n] ? this._castling[e] |= me[n] : this._castling[e] &= ~me[n]);
		this._updateCastlingRights();
		let n = this.getCastlingRights(e);
		return (t.k === void 0 || t.k === n.k) && (t.q === void 0 || t.q === n.q);
	}
	getCastlingRights(e) {
		return {
			k: (this._castling[e] & me.k) !== 0,
			q: (this._castling[e] & me.q) !== 0
		};
	}
	moveNumber() {
		return this._moveNumber;
	}
}, De = ".gr{z-index:200;color:var(--ink);background:var(--bgimg),var(--bg);font:400 15px/1.2 var(--font);-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;padding:env(safe-area-inset-top) env(safe-area-inset-right) 0 env(safe-area-inset-left);flex-direction:column;animation:.34s cubic-bezier(.2,.8,.2,1) grin;display:flex;position:fixed;inset:0;overflow:hidden}.gr.bye{animation:.24s ease-in forwards grout}@keyframes grin{0%{transform:translateY(100%)}}@keyframes grout{to{transform:translateY(100%)}}.gr *{box-sizing:border-box;letter-spacing:normal;margin:0}.gr button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;min-height:0;box-shadow:none;background:0 0;border:0;border-radius:0;padding:0}.gr button:disabled{cursor:default}.gr button:focus-visible{outline:2px solid var(--g);outline-offset:2px}.gr svg{display:block}.gr [hidden]{display:none!important}.gr .bub{--fb:var(--bub)}.gr .fig{vertical-align:-.13em;width:1.02em;height:1.02em;margin-right:.02em;display:inline-block}.gr .mk{flex:none;width:24px;height:24px}.gr .hd{flex:none;grid-template-columns:104px 1fr 104px;align-items:center;height:44px;padding-top:0;display:grid;position:relative}.gr .hd h1{font:800 23.3px/1 var(--font);letter-spacing:.012em;text-align:center;white-space:nowrap;justify-content:center;align-items:center;gap:8px;display:flex}.gr .hd h1 svg{width:24px;height:24px;color:var(--mute)}.gr .hd button{width:48px;height:44px;color:var(--mute);place-items:center;display:grid}.gr .hd button svg{width:22px;height:22px}.gr .hd>button{margin-left:4px}.gr .hd h1{padding-top:3px}.gr .hd div{color:var(--t2);justify-content:flex-end;padding-right:15px;display:flex}.gr .hd div button{color:var(--t2);width:44px}.gr .hd div button svg{width:24px;height:24px}.gr .hd [data-a=lens] svg{width:27px;height:27px}.gr .chip32{font:700 11px/20px var(--font);background:var(--raise);color:var(--ink);border-radius:4px;align-self:center;padding:0 6px}.gr .ev{background:var(--evb);border-radius:2.5px;flex:none;height:20px;margin:8px 16px 0;position:relative;overflow:hidden}.gr .ev i{background:var(--evw);transform-origin:0;transition:transform .5s cubic-bezier(.3,.7,.3,1);position:absolute;inset:0}.gr .ev b{font:700 12.5px/20px var(--font);color:var(--evwt);letter-spacing:.02em;position:absolute;top:0;left:4.5px}.gr .ev.blk b{color:var(--evbt);left:auto;right:5px}.gr.flip .ev,.gr.flip .ev b{transform:scaleX(-1)}.gr .coach{z-index:3;pointer-events:none;flex:1 1 0;min-height:112px;transition:transform .25s;position:relative}.gr .face{width:var(--cw);pointer-events:auto;position:absolute;bottom:16px;left:16px}.gr .face svg{width:var(--cw);height:calc(var(--cw)*.968);display:block;overflow:visible}.gr .bub{left:calc(var(--cw) + 30px);background:var(--bub);min-height:64px;color:var(--bubt);font-family:var(--cfont);border-radius:max(var(--rad),6px);pointer-events:auto;touch-action:none;flex-direction:column;justify-content:safe center;padding:14px 16px;display:flex;position:absolute;bottom:16px;right:16px;overflow:visible;box-shadow:0 2px 6px #0005}.gr .bub>.bt{scrollbar-width:none;flex:0 auto;min-height:36px;overflow-y:auto}.gr .bub>.bh,.gr .bub>.bl,.gr .bub>.bopen{flex:none}.gr .noface .bub{left:16px}.gr .noface .face,.gr .noface .bub:before{display:none}.gr .bub:before{content:\"\";background:var(--bub);width:15px;height:26px;clip-path:path(\"M15 0C14 11 8 16 0 18c4 6 9 7.500 15 7.500z\");position:absolute;bottom:22px;left:-14px}.gr .bub.pop{animation:.22s cubic-bezier(.2,.9,.3,1.15) pop}@keyframes pop{0%{opacity:.3;transform-origin:0 100%;transform:scale(.94)}}.gr .bh{font-weight:700;font-size:calc(15.5px*var(--cs));align-items:center;gap:8px;margin:-4px 0 9px;line-height:20px;display:flex}.gr .bh span{flex:1;min-width:0}.gr .bh .fig{width:1.1em;height:1.1em}.gr .bh em{font:700 14px/25px var(--cfont);letter-spacing:.02em;background:var(--bub1);color:var(--bubt);border-radius:3px;flex:none;padding:0 8px}.gr .bh em.blk{color:#fff;background:#312e2b}.gr .bt{font-size:calc(15.5px*var(--cs));font-weight:500;line-height:1.27}.gr .bt.ch{line-height:1.45}.gr .bt .hi{cursor:pointer;-webkit-box-decoration-break:clone;box-decoration-break:clone;background:var(--bub1);box-shadow:0 1.5px 0 var(--bub2);font-weight:inherit;border-radius:3px;margin:0 1px;padding:2px 4px;line-height:1.2;display:inline}.gr .bt .hi.on{background:#ffe3a8;box-shadow:0 1.5px #d39b1d}.gr .bl{touch-action:pan-y;flex-wrap:wrap;align-items:baseline;gap:0 4px;max-height:92px;margin-top:12px;font-size:16.5px;line-height:28px;display:flex;overflow:auto}.gr .bl span{font-size:14.5px;font-weight:600}.gr .bl button{border-radius:3px;padding:0 1px;line-height:23px}.gr .bl button.on{background:var(--bub1);box-shadow:0 1.5px 0 var(--bub2)}.gr .bub.t1{padding:11px 14px}.gr .t1 .bh{margin:-1px 0 6px}.gr .t1 .bt.ch{line-height:1.32}.gr .t1 .bt .hi{padding:1px 4px}.gr .t1 .bl{margin-top:7px;font-size:15.5px;line-height:24px}.gr .t1 .bopen{display:none}.gr .t2 .bt,.gr .t2 .bt.ch{font-size:14px;line-height:1.24}.gr .t2 .bt .hi{padding:0 3px;line-height:16px}.gr .t3 .bl~*{display:none}.gr .bub.t3:has(.bl) .bt{display:none}.gr .t4 .bt,.gr .t4 .bt.ch{font-size:13px;line-height:15.5px}.gr .bub.t4{padding:8px 12px}.gr .t4 .bh{margin:0 0 4px;font-size:14px}.gr .t4 .bh .mk{width:20px;height:20px}.gr .t4 .bh em{font-size:13px;line-height:21px}.gr .bopen{background:var(--bub1);color:var(--bub3);text-align:left;border-radius:5px;margin-top:10px;padding:8px 10px;font-size:13px;line-height:17px}.gr .bopen u{color:var(--bubt);text-underline-offset:2px;font-weight:700;display:block}.gr .dots{gap:4px;padding:6px 0;display:inline-flex}.gr .dots i{background:var(--bub3);border-radius:50%;width:7px;height:7px;animation:1s infinite dot}.gr .dots i:nth-child(2){animation-delay:.15s}.gr .dots i:nth-child(3){animation-delay:.3s}@keyframes dot{30%{transform:translateY(-4px)}60%{transform:none}}.gr .time{color:var(--bub3);font-size:12.5px;font-weight:500}.gr .bdw{flex:none;justify-items:center;width:100%;display:grid}.gr .bd{width:min(100%,var(--bs,100vw));aspect-ratio:1;-webkit-user-select:none;user-select:none;position:relative;container-type:inline-size}.gr .grid{aspect-ratio:1;touch-action:none;background:var(--bdimg);grid-template-columns:repeat(8,minmax(0,1fr));display:grid;overflow:hidden}.gr .sq{background:var(--sqlt);cursor:default;aspect-ratio:1;-webkit-tap-highlight-color:transparent;border:0;border-radius:0;place-items:center;margin:0;padding:0;display:grid;position:relative}.gr .sq.d{background:var(--sqdk)}.gr .sq.can,.gr .sq.dot,.gr .sq.hit{cursor:pointer}.gr .sq:focus-visible{outline:3px solid var(--acc);outline-offset:-3px;z-index:4}.gr .sq.last:after,.gr .sq.sel:after,.gr .sq.noted:after{content:\"\";background:var(--hl);z-index:1;position:absolute;inset:0}.gr .sq.sel:after{background:var(--hl2)}.gr .sq.noted:after{background:#eb6150cc}.gr .sq.chk{background:radial-gradient(circle,#ff6a48 0,#d4442c 38%,transparent 72%),var(--sqlt)}.gr .sq.d.chk{background:radial-gradient(circle,#ff6a48 0,#d4442c 38%,transparent 72%),var(--sqdk)}.gr .sq.dot:before{content:\"\";z-index:3;background:#00000024;border-radius:50%;width:32%;height:32%;animation:.14s ease-out bpop;position:absolute}.gr .sq.hit:before{content:\"\";z-index:3;border:1.1cqi solid #00000024;border-radius:50%;animation:.14s ease-out bpop;position:absolute;inset:4%}.gr .sq>b{opacity:.6;z-index:1;position:absolute;inset:0}.gr .pc{z-index:2;pointer-events:none;background:50%/contain no-repeat;width:100%;height:100%;transition:transform .12s ease-out,filter .12s;display:block;position:relative}.gr .sq.sel .pc{filter:drop-shadow(0 .6cqi .5cqi #00000059);transform:translateY(-4%)scale(1.08)}.gr .pc.lift{opacity:.25}.gr .co{font:700 2.2cqi/1 var(--font);z-index:2;pointer-events:none;color:var(--dk);position:absolute}.gr .sq.d .co{color:var(--lt)}.gr .co.r{top:4%;left:5%}.gr .co.f{bottom:4%;right:6%}.gr .ghost{z-index:50;pointer-events:none;filter:drop-shadow(0 6px 8px #00000059);position:fixed;transform:translate(-50%,-50%)scale(1.12)}.gr .ghost[hidden],.gr .badge[hidden]{display:none}.gr .arrows{pointer-events:none;z-index:5;width:100%;height:100%;position:absolute;inset:0}.gr .badge{z-index:7;aspect-ratio:1;pointer-events:none;width:6.6%;position:absolute}.gr .badge svg{filter:drop-shadow(0 2px 3px #00000059);width:100%;height:100%;display:block}.gr .badge.anim{animation:.28s cubic-bezier(.3,1.6,.5,1) bpop}.gr .promo{z-index:8;background:#140c0680;place-items:center;display:none;position:absolute;inset:0}.gr .promo.on{animation:.15s ease-out fin;display:grid}.gr .promo div{background:var(--panel);border-radius:12px;gap:8px;padding:10px;animation:.18s ease-out bzoom;display:flex;box-shadow:0 10px 30px #00000059}.gr .promo button{background:var(--lt);border-radius:8px;place-items:center;width:16cqi;height:16cqi;display:grid}.gr .promo button .pc{width:13cqi;height:13cqi}@keyframes bpop{0%{opacity:0;transform:scale(.5)}}@keyframes bzoom{0%{opacity:0;transform:scale(.85)}}@keyframes fin{0%{opacity:0}}.gr .strip{flex:none;grid-template-columns:48px 1fr 48px;align-items:center;height:92px;display:grid}.gr .strip>button{height:56px;color:var(--t2);place-items:center;display:grid}.gr .strip>button svg{width:22px;height:22px}.gr .strip>button:disabled{opacity:.35}.gr .st{white-space:nowrap;touch-action:pan-y;height:40px;position:relative;overflow:hidden;-webkit-mask:linear-gradient(90deg,#0000,#000 14% 86%,#0000);mask:linear-gradient(90deg,#0000,#000 14% 86%,#0000)}.gr .st>div{will-change:transform;align-items:center;height:40px;transition:transform .25s ease-out;display:inline-flex}.gr .st span{color:var(--mute);margin:0 4px 0 18px;font-size:16px}.gr .st span:first-child{margin-left:0}.gr .mv{color:var(--ink);align-items:center;height:26px;font-size:16px;font-weight:600;display:inline-flex}.gr .mv .mk{width:16px;height:16px;margin:0 4px 0 9px}.gr .mv b{border-radius:3px;padding:2px 4px 3px;font-weight:600;line-height:20px}.gr .mv.on b{background:var(--hover);box-shadow:0 2px 0 var(--mute)}.gr .st .mv.var b{font-style:italic}.gr .acts{padding:0 16px max(22px,calc(env(safe-area-inset-bottom) + 4px)) 16px;flex:none;grid-template-columns:repeat(3,1fr) 118px;align-items:center;min-height:80px;display:grid}.gr .ab{height:56px;color:var(--t2);flex-direction:column;justify-content:center;align-items:center;gap:7px;font-size:13px;font-weight:600;display:flex}.gr .ab svg{width:22px;height:22px;color:var(--mute)}.gr .ab:disabled,.gr .ab:disabled svg{color:var(--dim)}.gr .go{border-radius:var(--rad);height:56px;font:800 21.5px/54px var(--font);color:var(--on);background:var(--go);box-shadow:var(--goS);width:100%}.gr button.go{border-radius:var(--rad);color:var(--on);background:var(--go);box-shadow:var(--goS);font:800 21.5px/54px var(--font)}.gr .go:active{filter:brightness(.92);transform:translateY(1px)}@media (hover:hover){.gr .go:hover{filter:brightness(1.07)}}.gr button.sec{border-radius:var(--rad);height:48px;font:700 16px/48px var(--font);background:var(--raise);box-shadow:var(--secS);justify-content:center;align-items:center;gap:9px;width:100%;display:flex}.gr button.sec svg{width:18px;height:18px;color:var(--t2)}.gr .pane{-webkit-overflow-scrolling:touch;overscroll-behavior:contain;scrollbar-width:none;flex:1;min-height:0;padding:0 16px 18px;overflow-y:auto}.gr .pane::-webkit-scrollbar{display:none}.gr .pane .cr{min-height:max(78px,calc(var(--cw)*.968 + 8px));flex-direction:column;justify-content:flex-end;margin:4px -16px 16px;padding-top:21px;display:flex;position:relative}.gr .pane .cr .face{bottom:0}.gr .pane .cr .bub{margin:0 16px 0 calc(var(--cw) + 30px);touch-action:auto;position:relative;bottom:auto;left:auto;right:auto}.gr .pane .noface .bub{margin-left:16px}.gr .graph{background:var(--evb);touch-action:none;cursor:pointer;border-radius:4px;height:70px;position:relative;overflow:hidden}.gr .graph svg{width:100%;height:100%;overflow:visible}.gr .graph .gd{pointer-events:none;border-radius:50%;width:8px;height:8px;position:absolute;transform:translate(-50%,-50%)}.gr .graph .gl{pointer-events:none;background:#fff;width:2px;position:absolute;top:0;bottom:0;transform:translate(-50%)}.gr .graph.wipe{animation:.7s ease-out wipe}@keyframes wipe{0%{clip-path:inset(0 100% 0 0 round 4px)}to{clip-path:inset(0 round 4px)}}.gr .row{grid-template-columns:1fr 88px 31.5px 88px 15.5px;align-items:center;min-height:43px;font-size:14px;font-weight:600;display:grid}.gr .row>*{justify-self:center}.gr .row>:first-child{justify-self:start}.gr .row .n{font:800 21px/1 var(--font)}.gr .row.cl{grid-template-columns:1fr 88px 31.5px 88px 15.5px}.gr .row.cl .mk{width:24px;height:24px}.gr .who{align-items:end;min-height:92px;padding-top:0}.gr .who>:first-child{padding-bottom:28px}.gr .who div{justify-items:center;gap:7px;max-width:112px;font-size:14px;display:grid}.gr .who div span{text-overflow:ellipsis;white-space:nowrap;max-width:112px;overflow:hidden}.gr .av{background:var(--lt);border-radius:7px;place-items:center;width:75px;height:75px;display:grid;overflow:hidden}.gr .av.me{border:3px solid var(--g)}.gr .av i{background-repeat:no-repeat;background-size:contain;width:58px;height:58px}.gr .pill{font:800 21px/48px var(--font);text-align:center;color:#000;background:#fff;border-radius:5px;width:88px;height:48px}.gr .pill.b{color:#fff;background:#34312f;box-shadow:inset 0 0 0 1px #ffffff08}.gr .hr{background:var(--line);height:1px;margin:16px 0 8px}.gr .chev{width:100%;height:36px;color:var(--mute);place-items:center;display:grid}.gr .chev svg{width:20px;height:20px;transition:transform .25s}.gr .chev.up svg{transform:rotate(180deg)}.gr .fold{grid-template-rows:0fr;transition:grid-template-rows .28s;display:grid}.gr .fold>div{min-height:0;overflow:hidden}.gr .fold.op{grid-template-rows:1fr}.gr .foot{padding:16px 16px max(32px,calc(env(safe-area-inset-bottom) + 14px));background:var(--bg0);flex:none;gap:10px;display:grid}.gr .pg{background:var(--raise);border-radius:4px;height:8px;margin-top:14px;overflow:hidden}.gr .pg i{background:var(--g);transform-origin:0;border-radius:4px;width:100%;height:100%;transition:transform .3s;display:block}.gr .tk{gap:10px;margin-top:4px;display:grid}.gr .tc{background:var(--hover);border-radius:var(--rad);text-align:left;width:100%;padding:14px}.gr .tc h3{font:800 17px/1.2 var(--font);align-items:center;gap:10px;display:flex}.gr .tc h3 em{font:800 15px/1 var(--font);color:var(--t2);margin-left:auto}.gr .tc p{color:var(--t2);margin:8px 0 0;font-size:14px;line-height:19px}.gr .tb{grid-auto-columns:1fr;grid-auto-flow:column;gap:8px;margin-top:12px;display:grid}.gr button.sm{border-radius:var(--rs);height:38px;font:700 14px/38px var(--font);background:var(--raise);box-shadow:var(--secS);padding:0 10px}.gr button.sm.p{background:var(--go);color:var(--on);box-shadow:var(--goS)}.gr .ml{border-radius:7px;gap:1px;margin-top:10px;display:grid;overflow:hidden}.gr .ml button{background:var(--card);text-align:left;align-items:center;gap:10px;width:100%;padding:11px 12px;font-size:14.5px;font-weight:600;display:flex}.gr .ml button span{color:var(--t2);flex:1;font-size:13.5px;font-weight:400;line-height:17px}.gr .ml .mk{width:20px;height:20px}.gr .ml svg:last-child:not(.mk){width:13px;height:13px;color:var(--dim)}.gr .seg{background:var(--bg0);border-radius:7px;margin:0 0 12px;padding:3px;display:flex}.gr .seg button{height:34px;font:700 14px/1 var(--font);color:var(--mute);border-radius:5px;flex:1}.gr .seg button.on{background:var(--raise);color:var(--ink)}.gr .lines{flex:none;align-content:start;gap:6px;min-height:70px;padding:8px 16px 6px;display:grid}.gr .ln{white-space:nowrap;align-items:center;gap:8px;height:26px;font-size:15px;font-weight:500;display:flex;overflow:hidden}.gr .ln em{font:700 13px/25px var(--font);color:#312e2b;text-align:center;background:#fff;border-radius:3px;flex:none;min-width:56px;padding:0 6px}.gr .ln em.blk{color:#fff;background:#403d39}.gr .ln div{scrollbar-width:none;color:var(--t2);align-items:center;gap:5px;display:flex;overflow-x:auto}.gr .ln div::-webkit-scrollbar{display:none}.gr .ln span{color:var(--mute);margin-left:4px}.gr .oname{text-align:center;color:var(--t2);text-overflow:ellipsis;white-space:nowrap;flex:none;height:24px;padding:0 16px;font-size:13.5px;font-weight:600;line-height:22px;overflow:hidden}.gr .list{flex:1;min-height:70px;padding:0 16px;font-size:15px;font-weight:600;overflow-y:auto}.gr .lr{border-radius:4px;grid-template-columns:42px 1fr 1fr;align-items:center;min-height:35px;display:grid}.gr .lr.alt{background:var(--faint)}.gr .lr>span{color:var(--mute);padding-left:10px;font-weight:500}.gr .list .mv{font-size:15px}.gr .list .mv .mk{margin:0 5px 0 0}.gr .vr{border-left:1px solid var(--dim);color:var(--t2);flex-wrap:wrap;align-items:center;gap:3px 4px;margin-left:12px;padding:5px 8px 7px 14px;font-weight:500;display:flex}.gr .vr span{color:var(--mute);margin-left:4px;font-size:13px}.gr .vr .mv{color:var(--t2);font-size:14px;font-weight:500}.gr .tabs5{padding:8px 16px max(16px,calc(env(safe-area-inset-bottom) + 2px));background:var(--panel);flex:none;grid-template-columns:1fr 1fr 78px 1fr 1fr;align-items:center;gap:2px;display:grid}.gr .tabs5 .go{place-items:center;height:48px;display:grid}.gr .tabs5 .go svg{width:24px;height:24px;color:var(--ink)}.gr .tabs5 .ab{font-size:12px}.gr .ex{text-align:left;border-radius:4px;grid-template-columns:64px 1fr 48px;align-items:center;gap:8px;width:100%;min-height:40px;padding:4px 10px;font-size:14.5px;font-weight:600;display:grid}.gr .ex:nth-child(odd){background:var(--faint)}.gr .ex span{color:var(--t2);font-size:13px;font-weight:400}.gr .ex em{color:var(--mute);text-align:right;font-size:13px;font-style:normal}.gr .shade{z-index:20;background:#000a;justify-content:center;align-items:flex-end;animation:.2s fin;display:flex;position:absolute;inset:0}.gr .sheet{background:var(--panel);width:100%;max-height:92%;padding:0 16px max(28px,env(safe-area-inset-bottom));overscroll-behavior:contain;border-radius:12px 12px 0 0;animation:.28s cubic-bezier(.2,.8,.2,1) shup;position:relative;overflow:auto}.gr .sheet,.gr .list,.gr .bl{scrollbar-width:none}.gr .sheet:focus,.gr:focus{outline:none}.gr .sheet.full{height:calc(100% - 24px);max-height:none}@keyframes shup{0%{transform:translateY(100%)}}.gr .sheet>h2{height:64px;color:var(--ink);background:inherit;z-index:2;justify-content:space-between;align-items:center;font-size:16px;font-weight:600;display:flex;position:sticky;top:0}.gr .sheet>h2.big{font:800 21px/1 var(--font);color:var(--ink)}.gr .sheet>h2 button{width:44px;height:44px;color:var(--t2);place-items:center;margin-right:-12px;display:grid}.gr .sheet>h2 svg{width:18px;height:18px}.gr .set{min-height:56px;color:var(--t2);text-align:left;justify-content:space-between;align-items:center;gap:12px;width:100%;font-size:16px;font-weight:600;display:flex;position:relative}.gr .set select{opacity:0;cursor:pointer;width:100%;height:100%;font-size:16px;position:absolute;inset:0}.gr .set em{color:var(--g);text-align:right;align-items:center;gap:6px;font-style:normal;display:flex}.gr .set em svg{flex:none;width:16px;height:16px}.gr .set:focus-within em{text-decoration:underline}.gr .tg{background:var(--raise);border-radius:16px;flex:none;width:51px;height:31px;transition:background .2s;position:relative}.gr .tg:after{content:\"\";background:#fff;border-radius:50%;width:27px;height:27px;transition:transform .2s;position:absolute;top:2px;left:2px;box-shadow:0 2px 4px #0005}.gr [aria-checked=true] .tg{background:var(--g)}.gr [aria-checked=true] .tg:after{transform:translate(20px)}.gr .opt{width:100%;min-height:54px;color:var(--ink);text-align:left;align-items:center;gap:14px;font-size:16px;font-weight:600;display:flex}.gr .opt svg{width:22px;height:22px;color:var(--mute);flex:none}.gr .coaches{grid-template-columns:1fr 1fr;gap:12px;display:grid}.gr .cc{background:var(--card);font:700 16px/1 var(--font);border:3px solid #0000;border-radius:10px;justify-items:center;gap:6px;padding:14px 10px;display:grid}.gr .cc.on{border-color:var(--g)}.gr .cc svg{width:84px;height:82px}.gr .cc span{font:400 12.5px/1.2 var(--font);color:var(--mute)}.gr .fld{background:var(--bg0);border:1px solid var(--raise);width:100%;color:var(--ink);font:400 16px/1.35 var(--font);-webkit-user-select:text;user-select:text;border-radius:7px;padding:12px}.gr .fld::placeholder{color:var(--mute)}.gr textarea.fld{resize:none;height:112px}.gr label.lb{color:var(--t2);margin:18px 0 8px;font-size:14px;font-weight:600;display:block}.gr .err{color:var(--err);margin-top:10px;font-size:14px;line-height:19px}.gr .gm{border-bottom:1px solid var(--line);text-align:left;align-items:center;gap:10px;width:100%;padding:11px 0;font-size:15px;font-weight:600;display:flex}.gr .gm span{flex:1;min-width:0;line-height:19px}.gr .gm small{color:var(--mute);font-size:13px;font-weight:400;display:block}.gr .gm i{width:22px;height:22px;font:800 14px/1 var(--font);background:var(--raise);border-radius:4px;place-items:center;display:grid}.gr .gm i.w{background:var(--g)}.gr .gm i.l{background:#fa412d}.gr .conf{z-index:40;pointer-events:none;width:9px;height:14px;position:absolute}.gr .toast{z-index:40;color:#312e2b;white-space:nowrap;background:#fff;border-radius:7px;padding:10px 16px;font-size:14px;font-weight:600;animation:.2s fin;position:absolute;bottom:150px;left:50%;transform:translate(-50%);box-shadow:0 4px 16px #0008}.gr .pb,.gr .nav,.gr .evv,.gr .deskg,.gr[data-v=sum] :is(.ev,.coach,.lines,.bdw,.strip,.oname,.list,.acts,.tabs5),.gr[data-v=rev] :is(.pane,.foot,.lines,.oname,.list,.tabs5),.gr[data-v=ana] :is(.pane,.foot,.coach,.strip,.acts),.gr[data-v=drill] :is(.pane,.foot,.lines,.oname,.list,.tabs5){display:none}.gr[data-v=ana] .ev{margin-top:0}@media (height<=700px) and (width<=899px){.gr{--bs:min(100vw,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 268px))}.gr .hd,.gr .hd button{height:40px}.gr .ev{margin-top:2px}.gr .strip,.gr .strip>button{height:42px}.gr .acts{min-height:54px;padding-bottom:max(6px,env(safe-area-inset-bottom))}.gr .go,.gr button.go{height:44px;line-height:42px}.gr .coach{min-height:106px}.gr .bub,.gr .face{bottom:8px}}@media (width>=900px),(orientation:landscape) and (height<=560px){.gr{background:var(--bg);--bs:min(calc(100dvh - 120px),calc(100vw - min(400px,42vw) - 90px));grid-template-rows:auto auto auto auto minmax(0,1fr) auto auto auto;grid-template-columns:minmax(0,1fr) min(400px,42vw);animation:.25s fin;display:grid}.gr>*{background:var(--panel);grid-column:2}.gr .hd{background:var(--bg0);grid-row:1;height:52px;padding:0}.gr .hd h1{font-size:18px}.gr .hd button svg,.gr .hd div button svg{width:19px;height:19px}.gr .bdw{grid-area:1/1/-1;grid-template-columns:28px var(--bs);background:0 0;place-content:center;align-self:center;column-gap:8px;padding:0 18px;display:grid!important}.gr .bd{width:var(--bs);border-radius:4px;grid-column:2}.gr .ev{display:none!important}.gr .evv{background:var(--evb);border-radius:3px;grid-column:1;width:28px;display:block;position:relative;overflow:hidden}.gr .evv i{background:var(--evw);transform-origin:bottom;transition:transform .5s cubic-bezier(.3,.7,.3,1);position:absolute;inset:0}.gr .evv b{text-align:center;font:700 10px/1 var(--font);color:var(--evwt);position:absolute;bottom:5px;left:0;right:0}.gr .evv.blk b{color:var(--evbt);top:5px;bottom:auto}.gr.flip .evv,.gr.flip .evv b{transform:scaleY(-1)}.gr .pb{grid-column:2;align-items:center;gap:10px;height:46px;font-size:14px;font-weight:600;display:flex}.gr .pb .av{border-radius:4px;width:34px;height:34px}.gr .pb .av i{width:27px;height:27px}.gr .pb small{color:var(--mute);font-weight:400}.gr .pb .cap{color:var(--mute);align-items:center;height:16px;margin-top:2px;font-size:14px;display:flex}.gr .cap span{margin-right:3px;display:flex}.gr .cap i{background:50%/contain no-repeat;width:17px;height:17px}.gr .cap i+i{margin-left:-9px}.gr .pb .cap small{margin-left:8px;font-size:12px}.gr .pb .ck{font:700 20px/34px var(--font);background:var(--panel);color:var(--t2);border-radius:4px;margin-left:auto;padding:0 12px}.gr .pb .ck.on{color:#312e2b;background:#fff}.gr .coach{flex:none;grid-row:2;align-items:flex-end;min-height:140px;padding:22px 16px 6px;display:flex}.gr .coach .face,.gr .coach .bub{position:relative;bottom:auto;left:auto;right:auto}.gr .coach .bub{touch-action:auto;flex:1;justify-content:flex-start;min-height:78px}.gr .acts{grid-row:3;grid-template-columns:repeat(4,1fr);gap:6px;min-height:0;padding:8px 16px}.gr .ab{background:var(--hover);height:40px;box-shadow:var(--secS);border-radius:6px;flex-direction:row}.gr .ab svg{width:17px;height:17px}.gr .acts .go{height:40px;font-size:16px;line-height:38px}.gr .strip{display:none!important}.gr[data-v=rev] .list{grid-row:5;padding:4px 16px;display:block}.gr[data-v=ana] .list{grid-row:5}.gr .lines{grid-row:2;padding:12px 16px}.gr .oname{grid-row:3}.gr .lr{min-height:29px}.gr .list,.gr .list .mv{font-size:14px}.gr[data-v=rev] .deskg{grid-row:6;padding:8px 16px;display:block}.gr[data-v=rev] .nav{background:var(--bg0);grid-row:7;grid-template-columns:repeat(5,1fr);gap:8px;padding:8px 16px 16px;display:grid}.gr .nav button{background:var(--hover);height:42px;box-shadow:var(--secS);color:var(--t2);border-radius:6px;place-items:center;display:grid}.gr .nav button svg{width:18px;height:18px}.gr .nav button:disabled{color:var(--dim)}.gr .pane{grid-row:2/-2;padding-top:4px}.gr .foot{grid-row:-2;padding:12px 16px 16px}.gr .tabs5{grid-row:7;padding:10px 12px}.gr .shade{background:#0009;grid-column:1/-1;align-items:center}.gr .sheet,.gr .sheet,.gr .list,.gr .bl{scrollbar-width:none}.gr .sheet:focus,.gr:focus{outline:none}.gr .sheet.full{border-radius:8px;width:460px;height:auto;max-height:82%;animation:.2s pop}.gr .toast,.gr .fly,.gr .conf{background:0 0}.gr .toast{background:#fff}}@media (orientation:landscape) and (height<=560px){.gr{--bs:min(calc(100dvh - 20px),50vw)}.gr .pb,.gr .deskg{display:none!important}.gr .coach{min-height:96px;padding:8px 10px 4px}.gr .hd,.gr .hd button{height:42px}.gr[data-v=rev] .nav{padding:4px 10px}.gr .nav button{height:34px}.gr .face,.gr .bub:before{display:none}}@media (prefers-reduced-motion:reduce){.gr,.gr *{transition-duration:10ms!important;animation-duration:10ms!important}}.gr .bt.more{padding-bottom:12px;-webkit-mask:linear-gradient(#000 calc(100% - 18px),#0000);mask:linear-gradient(#000 calc(100% - 18px),#0000)}@media (height<=700px) and (width<=899px){.gr[data-v=ana]{--bs:min(100vw,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 306px))}.gr .bub .bl{flex:0 auto;overflow-y:auto}}.gr .bub.t5:before{display:none}.gr .coach:has(.t5) .face{display:none}.gr .bub.t5{left:16px}.gr .av{color:#5c5955}.gr .av img{object-fit:cover;width:100%;height:100%}.gr .av svg{width:70%;height:70%}@media (width<=860px){.gr[data-l] .foot{padding:10px 16px calc(var(--navt) + 14px);background:0 0}.gr[data-l] .pane{-webkit-mask-image:linear-gradient(#000 calc(100% - 18px),#0000);mask-image:linear-gradient(#000 calc(100% - 18px),#0000)}}", T = window.Look, Oe = window.Sounds, { COLOR: ke, IC: E, mark: Ae, fig: je } = T, Me = (e) => `background-image:var(--${e})`, Ne = {
	get green() {
		return T.L.arrow;
	},
	red: "#eb6150",
	orange: "#ffaa00",
	blue: "#4d8fd6"
}, Pe = "abcdefgh", Fe = {
	p: "pawn",
	n: "knight",
	b: "bishop",
	r: "rook",
	q: "queen",
	k: "king"
}, Ie = (e) => `<i class="pc" style="${Me(e)}"></i>`, Le = () => !T.ms() || matchMedia("(prefers-reduced-motion: reduce)").matches;
function Re(e) {
	let t = /* @__PURE__ */ new Map();
	return e.split(" ")[0].split("/").forEach((e, n) => {
		let r = 0;
		for (let i of e) /\d/.test(i) ? r += +i : (t.set(Pe[r] + (8 - n), (i === i.toUpperCase() ? "w" : "b") + i.toLowerCase()), r++);
	}), t;
}
function ze(e, t) {
	let n = [...e].filter(([e, n]) => t.get(e) !== n), r = [...t].filter(([t, n]) => e.get(t) !== n), i = [];
	for (let [e, t] of r) {
		let r = n.findIndex((e) => e[1] === t);
		r < 0 && (r = n.findIndex((n) => n[1][0] === t[0] && (n[1][1] === "p" && /[18]/.test(e) && /[27]/.test(n[0]) || t[1] === "p" && /[18]/.test(n[0]) && /[27]/.test(e)))), r >= 0 && i.push([n.splice(r, 1)[0][0], e]);
	}
	return i.length <= 2 && n.length <= 1 ? i : [];
}
var Be = class {
	el;
	flipped = !1;
	dots = !0;
	coords = !0;
	onMove = () => {};
	grid;
	ar;
	bdg;
	box;
	ghost;
	cells = [];
	view = { fen: "" };
	pcs = /* @__PURE__ */ new Map();
	sel = null;
	legal = [];
	uArrows = /* @__PURE__ */ new Set();
	marks = /* @__PURE__ */ new Set();
	quiet = !1;
	constructor(e) {
		this.el = e, e.innerHTML = "<div class=\"grid\"></div><svg class=\"arrows\" viewBox=\"0 0 8 8\" aria-hidden=\"true\"></svg><div class=\"badge\" hidden></div><div class=\"promo\"><div></div></div>";
		let [t, n, r, i] = Array.from(e.children);
		this.grid = t, this.ar = n, this.bdg = r, this.box = i, this.ghost = document.createElement("div"), this.ghost.className = "ghost", this.ghost.hidden = !0, e.closest(".gr").append(this.ghost);
		for (let e = 0; e < 64; e++) {
			let e = document.createElement("button");
			e.type = "button", t.append(e), this.cells.push({
				el: e,
				k: "",
				c: ""
			});
		}
		t.addEventListener("pointerdown", (e) => this.down(e)), t.addEventListener("contextmenu", (e) => e.preventDefault()), t.addEventListener("click", (e) => {
			let t = e.target.closest(".sq")?.dataset.s;
			e.detail === 0 && t && this.tap(t);
		});
	}
	name(e) {
		let t = e >> 3, n = e & 7;
		return this.flipped ? Pe[7 - n] + (t + 1) : Pe[n] + (8 - t);
	}
	xy(e) {
		let t = Pe.indexOf(e[0]), n = +e[1];
		return this.flipped ? [7 - t + .5, n - .5] : [t + .5, 8 - n + .5];
	}
	at(e) {
		let t = this.grid.getBoundingClientRect(), n = Math.floor((e.clientX - t.left) / t.width * 8), r = Math.floor((e.clientY - t.top) / t.height * 8);
		return n < 0 || n > 7 || r < 0 || r > 7 ? null : this.name(r * 8 + n);
	}
	pic(e) {
		return this.cells.find((t) => t.el.dataset.s === e)?.el.querySelector(".pc") ?? null;
	}
	flip(e) {
		this.flipped = e ?? !this.flipped, this.view.fen && this.set(this.view);
	}
	set(e) {
		let t = this.pcs, n = this.view.fen !== e.fen, r = !!this.view.fen;
		this.view = e, this.pcs = Re(e.fen), n && (this.sel = null, this.uArrows.clear(), this.marks.clear(), this.box.classList.remove("on"));
		try {
			this.legal = e.movable ? new w(e.fen).moves({ verbose: !0 }) : [];
		} catch {
			this.legal = [];
		}
		let i = e.fen.split(" ")[1];
		if (e.movable && e.movable !== "both" && e.movable !== i && (this.legal = []), this.draw(), n && r && !this.quiet && !Le()) for (let [e, n] of ze(t, this.pcs)) {
			let t = this.xy(e), r = this.xy(n);
			this.pic(n)?.animate([{
				transform: `translate(${(t[0] - r[0]) * 100}%,${(t[1] - r[1]) * 100}%) scale(1.06)`,
				zIndex: 6
			}, {
				transform: "none",
				zIndex: 6
			}], {
				duration: T.ms(),
				easing: "cubic-bezier(.3,.7,.4,1)"
			});
		}
		this.badge();
	}
	draw() {
		let e = this.view, t = new Map((e.tints ?? []).map((e) => [e.sq, e.color])), n = this.sel ? this.legal.filter((e) => e.from === this.sel) : [], r = "";
		try {
			let t = new w(e.fen);
			t.isCheck() && (r = [...this.pcs].find(([, e]) => e === t.turn() + "k")?.[0] ?? "");
		} catch {}
		this.cells.forEach((i, a) => {
			let o = this.name(a), s = this.pcs.get(o) ?? "", c = a >> 3, l = a & 7, u = this.coords, d = [
				"sq",
				(c + l) % 2 ? "d" : "",
				e.last && (o === e.last.from || o === e.last.to) ? "last" : "",
				o === this.sel ? "sel" : "",
				o === r ? "chk" : "",
				this.marks.has(o) ? "noted" : "",
				this.dots && n.some((e) => e.to === o) ? s ? "hit" : "dot" : "",
				s && this.legal.some((e) => e.from === o) ? "can" : ""
			].filter(Boolean).join(" ");
			i.c !== d && (i.c = d, i.el.className = d);
			let f = o + s + (t.get(o) ?? "") + u;
			if (i.k === f) return;
			i.k = f, i.el.dataset.s = o, i.el.setAttribute("aria-label", s ? `${s[0] === "w" ? "White" : "Black"} ${Fe[s[1]]} on ${o}` : o);
			let p = i.el.querySelector(".pc"), m = p && p.dataset.t === s;
			i.el.innerHTML = (u && l === 0 ? `<span class="co r">${o[1]}</span>` : "") + (u && c === 7 ? `<span class="co f">${o[0]}</span>` : "") + (t.has(o) ? `<b style="background:${t.get(o)}"></b>` : "") + (s && !m ? Ie(s) : ""), s && (m ? i.el.append(p) : i.el.querySelector(".pc").dataset.t = s);
		}), this.arrows(e.arrows ?? []);
	}
	redraw() {
		this.bdg.dataset.k = "-", this.ar.dataset.h = "-", this.view.fen && (this.draw(), this.badge());
	}
	badge() {
		let e = this.view, t = this.bdg, n = e.mark && T.shows(e.mark) && e.last ? e.mark + e.last.to + e.fen + this.flipped : "";
		if (t.dataset.k === n || (t.dataset.k = n, t.hidden = !n, !n)) return;
		let [r, i] = this.xy(e.last.to);
		t.style.left = `${Math.min((r + .5) * 12.5 - 3.2, 93.4)}%`, t.style.top = `${Math.max((i - .5) * 12.5 - 3.4, 0)}%`, t.innerHTML = Ae(e.mark), t.classList.remove("anim"), t.offsetWidth, t.classList.add("anim");
	}
	arrow(e, t, n, r = .17, i = .85) {
		let a = this.xy(e), o = this.xy(t), s = o[0] - a[0], c = o[1] - a[1], l = [a];
		Math.abs(s) * Math.abs(c) === 2 && l.push(Math.abs(c) > Math.abs(s) ? [a[0], o[1]] : [o[0], a[1]]);
		let u = l[1] ?? o, d = Math.hypot(u[0] - a[0], u[1] - a[1]);
		l[0] = [a[0] + (u[0] - a[0]) / d * .3, a[1] + (u[1] - a[1]) / d * .3];
		let f = l[l.length - 1], p = Math.hypot(o[0] - f[0], o[1] - f[1]), m = (o[0] - f[0]) / p, h = (o[1] - f[1]) / p, g = [o[0] - m * .1, o[1] - h * .1], _ = Math.max(.3, r * 2), v = Math.max(.2, r * 1.35), y = [g[0] - m * _, g[1] - h * _];
		return `<g opacity="${i}"><polyline points="${[...l, y].map((e) => e.map((e) => +e.toFixed(3)).join(",")).join(" ")}" fill="none" stroke="${n}" stroke-width="${r}"/><polygon points="${y[0] - h * v},${y[1] + m * v} ${g} ${y[0] + h * v},${y[1] - m * v}" fill="${n}"/></g>`;
	}
	arrows(e) {
		let t = /* @__PURE__ */ new Set(), n = "";
		for (let r of e) {
			let e = r.from + r.to;
			r.from === r.to || t.has(e) || (t.add(e), n += this.arrow(r.from, r.to, Ne[r.tone]));
		}
		for (let e of this.uArrows) n += this.arrow(e.slice(0, 2), e.slice(2), "#ffaa00", .17, .8);
		this.ar.dataset.h !== n && (this.ar.dataset.h = n, this.ar.innerHTML = n);
	}
	play(e, t, n = !1) {
		let r = this.legal.filter((n) => n.from === e && n.to === t);
		return r.length ? (this.sel = null, r[0].promotion ? (this.draw(), this.promo(e, t, r[0].color)) : (this.quiet = n, this.onMove(e, t), this.quiet = !1), !0) : !1;
	}
	promo(e, t, n) {
		let r = this.box.firstElementChild;
		r.innerHTML = [
			"q",
			"r",
			"b",
			"n"
		].map((e) => `<button type="button" data-p="${e}" aria-label="Promote to ${Fe[e]}">${Ie(n + e)}</button>`).join(""), this.box.classList.add("on"), this.box.onclick = (n) => {
			n.stopPropagation();
			let r = n.target.closest("button")?.dataset.p;
			this.box.classList.remove("on"), r ? this.onMove(e, t, r) : this.draw();
		};
	}
	tap(e) {
		if (this.sel && this.sel !== e && this.play(this.sel, e)) return "moved";
		if (this.legal.some((t) => t.from === e)) {
			let t = this.sel === e;
			return this.sel = e, this.draw(), t ? "again" : "picked";
		}
		return this.sel && (this.sel = null, this.draw()), null;
	}
	down(e) {
		let t = this.at(e);
		if (!t || !e.isPrimary) return;
		if (e.button === 2) {
			addEventListener("pointerup", (e) => {
				let n = this.at(e), r = (e, t) => {
					e.delete(t) || e.add(t);
				};
				n && (n === t ? r(this.marks, n) : r(this.uArrows, t + n), this.draw());
			}, { once: !0 });
			return;
		}
		if (e.button) return;
		(this.marks.size || this.uArrows.size) && (this.marks.clear(), this.uArrows.clear(), this.draw());
		let n = this.tap(t);
		if (n !== "picked" && n !== "again") return;
		let r = e.clientX, i = e.clientY, a = e.pointerType === "mouse" ? 6 : 14, o = this.ghost, s = !1, c = (n) => {
			n.pointerId === e.pointerId && (!s && Math.hypot(n.clientX - r, n.clientY - i) > a && (s = !0, o.innerHTML = Ie(this.pcs.get(t)), o.hidden = !1, o.style.width = o.style.height = `${this.grid.clientWidth / 8}px`, this.pic(t)?.classList.add("lift")), s && (o.style.left = `${n.clientX}px`, o.style.top = `${n.clientY}px`));
		}, l = (r) => {
			if (r.pointerId === e.pointerId) if (removeEventListener("pointermove", c), removeEventListener("pointerup", l), removeEventListener("pointercancel", l), o.hidden = !0, this.pic(t)?.classList.remove("lift"), s) {
				let e = r.type === "pointerup" ? this.at(r) : null;
				e && e !== t && this.play(t, e, !0);
			} else n === "again" && (this.sel = null, this.draw());
		};
		addEventListener("pointermove", c), addEventListener("pointerup", l), addEventListener("pointercancel", l);
	}
}, Ve = {
	p: 1,
	n: 3,
	b: 3,
	r: 5,
	q: 9,
	k: 0
};
function He(e, t) {
	let n;
	try {
		n = new w(e);
	} catch {
		return 0;
	}
	return Ue(n, t);
}
function Ue(e, t) {
	let n = e.get(t);
	if (!n || n.color === e.turn()) return 0;
	let r = e.attackers(t, e.turn()).map((t) => ({
		from: t,
		value: We(e.get(t)?.type ?? "k")
	})).sort((e, t) => e.value - t.value), i = t[1] === "8" || t[1] === "1";
	for (let { from: a } of r) {
		let r = e.get(a)?.type === "p";
		try {
			e.move({
				from: a,
				to: t,
				promotion: r && i ? "q" : void 0
			});
		} catch {
			continue;
		}
		let o = (Ve[n.type] ?? 0) - Ue(e, t);
		return e.undo(), Math.max(0, o);
	}
	return 0;
}
function We(e) {
	return e === "k" ? 100 : Ve[e] ?? 0;
}
//#endregion
//#region src/lib/analysis/side.ts
function Ge(e, t) {
	return t ? t === "w" : e % 2 == 0;
}
//#endregion
//#region src/lib/analysis/classify.ts
function Ke(e) {
	let t = 103.1668 * Math.exp(-.09 * e) - 3.1669;
	return Math.min(100, Math.max(0, t));
}
var qe = .37, Je = 1;
function Ye(e) {
	if (e.length === 0) return null;
	let t = e.reduce((e, t) => e + Math.max(t.accuracy, Je) ** qe, 0);
	return Math.min(100, Math.max(0, (t / e.length) ** (1 / qe)));
}
function Xe(e, t) {
	return Ye(e.filter((e) => Ge(e.moveIndex, e.color) === (t === "white") && e.classification !== "Book" && e.classification !== "Forced"));
}
function Ze(e, t) {
	let n = (e) => Ge(e.moveIndex, e.color) === (t === "white") && e.classification !== "Book" && e.classification !== "Forced", r = (t) => Ye(e.filter((e) => n(e) && e.phase === t));
	return {
		opening: r("opening"),
		middlegame: r("middlegame"),
		endgame: r("endgame")
	};
}
function Qe(e) {
	return 50 + 50 * (2 / (1 + Math.exp(-.00368208 * e)) - 1);
}
function $e(e) {
	return e.cp === null ? e.mate === null ? 0 : e.mate > 0 ? 1e4 : -1e4 : e.cp;
}
var et = 80, tt = 55, nt = 10, rt = 45, it = 1, at = 20, ot = 20;
function st(e) {
	let t = e.split(" ")[0], n = 0;
	for (let e of t) {
		let t = e.toLowerCase();
		(t === "n" || t === "b" || t === "r" || t === "q") && (n += Ve[t]);
	}
	return n;
}
function ct(e, t, n) {
	let r = e.get(t);
	if (!r) return !1;
	let i = r.color === "w" ? "b" : "w", a = e.attackers(t, r.color), o = e.attackers(t, i).filter((t) => a.length === 0 || e.get(t)?.type !== "k").filter((r) => !n || D(e, r, t));
	if (o.length === 0) return !1;
	let s = Ve[r.type] ?? 0;
	return o.some((t) => (Ve[e.get(t)?.type ?? "k"] ?? 0) < s) ? !0 : o.length > a.length;
}
function D(e, t, n) {
	try {
		return e.move({
			from: t,
			to: n,
			promotion: "q"
		}), e.undo(), !0;
	} catch {
		return !1;
	}
}
function lt(e) {
	if (!e.color || !e.before || !e.after || e.piece === "k" || e.piece === "p") return [];
	try {
		let t = new w(e.after), n = Ve[e.piece] ?? 0;
		if (e.captured && (Ve[e.captured] ?? 0) >= n || !ct(t, e.to, !0)) return [];
		let r = new w(e.before);
		for (let i of r.board()) for (let a of i) if (!(!a || a.color !== e.color || a.square === e.from || a.type === "k" || a.type === "p") && !((Ve[a.type] ?? 0) < n) && ct(r, a.square, !1) && !ct(t, a.square, !0)) return [];
		return [e.to];
	} catch {
		return [];
	}
}
function ut(e) {
	return lt(e).length > 0;
}
function dt(e, t) {
	if (!t?.before || !e.color || !e.before || !e.after || e.captured || e.piece === "k" || e.piece === "p") return [];
	try {
		let n = new w(e.after);
		if (n.isCheck()) return [];
		let r = new w(e.before), i = new w(t.before);
		return n.board().flat().filter((t) => t != null && t.color === e.color && t.square !== e.to && t.type !== "k" && t.type !== "p").map((e) => e.square).filter((t) => n.attackers(t, e.color).length === 0 && ct(n, t, !0) && ct(r, t, !1) && !ct(i, t, !1));
	} catch {
		return [];
	}
}
function O(e, t) {
	let n = 0;
	for (let r of e.split(" ")[0]) {
		let e = Ve[r.toLowerCase()];
		e != null && (n += (r === r.toLowerCase() ? "b" : "w") === t ? e : -e);
	}
	return n;
}
function ft(e, t, n) {
	if (!t || n.length === 0 || !e.color || !e.before || !e.after) return !1;
	try {
		let r = new w(e.after), [i, a, o] = t.split(" "), s = r.move(i);
		if (!s.captured || !n.includes(s.to) || (a && r.move(a), O(r.fen(), e.color) < O(e.before, e.color))) return !1;
		let c = o ? r.move(o).captured : void 0;
		return c == null || c === "p";
	} catch {
		return !1;
	}
}
function pt(e) {
	if (!e.after || !e.piece || !e.color) return !1;
	let t = Ve[e.piece] ?? 0;
	try {
		let n = new w(e.after), r = e.color === "w" ? "b" : "w";
		for (let i of n.board()) for (let a of i) if (!(!a || a.color !== e.color || a.square === e.to) && !((Ve[a.type] ?? 0) <= t) && n.isAttacked(a.square, r) && !n.isAttacked(a.square, e.color)) return !0;
		return !1;
	} catch {
		return !1;
	}
}
function mt(e) {
	if (!e.before) return !1;
	try {
		return new w(e.before).moves().length === 1;
	} catch {
		return !1;
	}
}
var ht = 1600, gt = 2e3, _t = {
	brilliantLossMax: 2,
	greatNearBestLossMax: 1.5,
	greatHeldLossMax: Infinity,
	greatRefutationGapMin: 15,
	greatRefutationWinPctMin: 0,
	greatOnlyMoveGapMin: 30,
	greatOnlyMoveWinPctMin: 0,
	greatOnlyMoveSecondMax: 50
}, vt = {
	brilliantLossMax: 3,
	greatNearBestLossMax: 2.5,
	greatHeldLossMax: 2.5,
	greatRefutationGapMin: 5,
	greatRefutationWinPctMin: 40,
	greatOnlyMoveGapMin: 12,
	greatOnlyMoveWinPctMin: 55,
	greatOnlyMoveSecondMax: 100
}, k = {
	brilliantLossMax: 1,
	greatNearBestLossMax: 1,
	greatHeldLossMax: Infinity,
	greatRefutationGapMin: 15,
	greatRefutationWinPctMin: 0,
	greatOnlyMoveGapMin: 35,
	greatOnlyMoveWinPctMin: 0,
	greatOnlyMoveSecondMax: 50
};
function yt(e) {
	return e == null ? _t : e < ht ? vt : e > gt ? k : _t;
}
var bt = 50, xt = 85, St = 5, Ct = 620;
function wt(e, t, n, r, i, a, o, s, c, l = !1, u = !1, d = !1, f = !1, p = !1) {
	let m = r == null ? void 0 : r - e, h = yt(c), g = !l && n != null && r != null && m != null && e <= h.brilliantLossMax && m >= 50 && !u && !n.promotion && (p || ut(n)) && !pt(n), _ = !f && t && e <= h.greatHeldLossMax && i != null && r != null, v = _ && d && Qe(i) >= Math.max(h.greatRefutationGapMin, h.greatRefutationWinPctMin), y = _ && r < xt && Qe(i) >= Math.max(h.greatOnlyMoveGapMin, h.greatOnlyMoveWinPctMin), b = g || v || y, x = (e) => ({
		classification: e,
		secondLineMatters: b
	});
	if (g && !(a != null && a >= Ct && a < 1e4)) return x("Brilliant");
	if (v && a != null) {
		let e = Qe(i) - Qe(a);
		if (e >= h.greatRefutationGapMin && (r < 90 || e >= bt)) return x("Great");
	}
	if (y && a != null && Qe(i) - Qe(a) >= h.greatOnlyMoveGapMin && Qe(a) < h.greatOnlyMoveSecondMax) return x("Great");
	let ee = e <= h.greatNearBestLossMax;
	return !f && ee && r != null && s != null && (r < 50 && s >= 50 && s - r >= St || r <= 55 && s >= 75) ? x("Great") : x(t ? "Best" : r != null && m != null && r >= et && m <= tt && (o == null || o < et) || d && e > nt && r != null && r >= rt && o != null && o < et && s != null && s > it ? "Miss" : e <= 2 ? "Excellent" : e <= 5 ? "Good" : e <= 10 ? "Inaccuracy" : e <= 20 ? "Mistake" : "Blunder");
}
function Tt(e, t, n = 0, r, i) {
	return Dt(e, t, n, r, i, null);
}
function Et(e, t, n, r) {
	let i = /* @__PURE__ */ new Set();
	return {
		analyses: Dt(e, t, 0, n, r, i),
		sensitivePlies: i
	};
}
function Dt(e, t, n, r, i, a) {
	let o = [], s = /* @__PURE__ */ new Map(), c = Math.max(n, at), l = !1;
	for (let u = 0; u < e.length; u++) {
		!l && e[u].after && st(e[u].after) <= ot && (l = !0);
		let d = u < c ? "opening" : l ? "endgame" : "middlegame", f = u < n, p = e[u].color;
		if (!f && mt(e[u])) {
			o.push({
				moveIndex: u,
				color: p,
				lossInWinPct: 0,
				classification: "Forced",
				accuracy: 100,
				phase: d
			});
			continue;
		}
		let m = t[u], h = t[u + 1];
		if (!m || !h) {
			f && o.push({
				moveIndex: u,
				color: p,
				lossInWinPct: 0,
				classification: "Book",
				accuracy: 100,
				phase: d
			});
			continue;
		}
		let g = Ge(u, p), _ = g ? $e(m) : -$e(m), v = g ? $e(h) : -$e(h), y = Math.max(0, Qe(_) - Qe(v)), b = Qe(v), x = m.bestMoveSan !== null && e[u].san === m.bestMoveSan, ee = m.secondBestCp === null ? null : g ? m.secondBestCp : -m.secondBestCp, te = u > 0 ? t[u - 1] : null, ne = te ? g ? $e(te) : -$e(te) : null, S = ne == null ? void 0 : Qe(ne), re = g ? r : i, ie = lt(e[u]), ae = ie.length === 0 && x ? dt(e[u], e[u - 1]) : [], oe = [...ie, ...ae], se = ft(e[u], h.pv, oe), ce = $e(m) * (g ? 1 : -1) >= 1e4 && $e(h) * (g ? 1 : -1) < 1e4, le = s.get(u - 1), ue = le === "Mistake" || le === "Blunder" || le === "Miss", de = u > 0 ? e[u - 1] : void 0, fe = e[u].captured, pe = !!(de?.captured && fe && de.to === e[u].to && Ve[fe] <= Ve[de.captured]), { classification: me, secondLineMatters: he } = wt(y, x, e[u], Qe(_), _, ee, S, b, re, a == null && s.get(u - 2) === "Brilliant" || ce, se, ue, pe, ae.length > 0);
		if (a != null && he && a.add(u), f && me !== "Brilliant" && me !== "Great") {
			o.push({
				moveIndex: u,
				color: p,
				lossInWinPct: 0,
				classification: "Book",
				accuracy: 100,
				phase: d
			}), s.set(u, "Book");
			continue;
		}
		s.set(u, me), o.push({
			moveIndex: u,
			color: p,
			lossInWinPct: y,
			classification: me,
			accuracy: Ke(y),
			winPctAfterRaw: b,
			phase: d
		});
	}
	return o;
}
//#endregion
//#region src/app/coach.ts
var A = {
	p: "pawn",
	n: "knight",
	b: "bishop",
	r: "rook",
	q: "queen",
	k: "king"
}, Ot = (e) => e.charCodeAt(0) - 97, kt = (e) => e[1] - 1, At = (e, t) => e < 0 || e > 7 || t < 0 || t > 7 ? null : "abcdefgh"[e] + (t + 1), jt = (e) => e === "w" ? "b" : "w", Mt = (e) => e === "k" ? 100 : Ve[e] ?? 0, Nt = [
	"d4",
	"e4",
	"d5",
	"e5"
], Pt = () => ({
	arrows: [],
	squares: []
}), Ft = (e, t) => e[(t * 7919 >>> 3) % e.length], It = (e) => e.cp ?? (e.mate ? Math.sign(e.mate) * 1e4 : 0);
function Lt(e, t) {
	let n = e.split(" ");
	return n[1] = t, n[3] = "-", n.join(" ");
}
var Rt = (e) => {
	try {
		return new w(e);
	} catch {
		return null;
	}
};
function zt(e, t) {
	let n = [], r = e.color, i = jt(r), a = e.promotion ?? e.piece, o = A[e.piece], s = e.to, c = e.from, l = Rt(e.after), u = Rt(e.before);
	if (!l || !u) return n;
	let d = (e, t, r, i, a, ...o) => n.push({
		kind: e,
		theme: t,
		weight: r,
		to: i,
		hint: {
			...Pt(),
			...a
		},
		ing: o
	}), f = (e, t, n = "orange") => ({
		from: e,
		to: t,
		tone: n
	}), p = (e, t, n = [], r = "orange") => ({
		t: e,
		h: {
			arrows: t,
			squares: n.map((e) => ({
				sq: e,
				tone: r
			}))
		}
	}), m = l.board().flat().filter((e) => e && "nbrq".includes(e.type)).length <= 5, h = r === "w" ? "1" : "8", g = l.moveNumber() * 2;
	if (l.isCheckmate()) return d("mate", "mate", 100, "deliver checkmate", {}, ["Checkmate! That's the cleanest way to finish."], ["And that is checkmate. Beautifully done!"], ["Checkmate! The king has nowhere left to go."]), n;
	if (l.isStalemate()) return d("stale", "endgame", 99, "force stalemate", {}, ["Stalemate. There are no legal moves left, so the game is drawn."]), n;
	let _ = l.board().flat().filter((e) => e && e.color === i && l.attackers(e.square, r).includes(s)), v = He(e.after, s) <= 0, y = _.filter((e) => e.type === "k" || Mt(e.type) > Mt(a) || !l.attackers(e.square, i).length && e.type !== "p");
	if (v && y.length >= 2) {
		let e = [...y].sort((e, t) => Mt(t.type) - Mt(e.type)).slice(0, 2).map((e) => A[e.type]), t = e[0] === e[1] ? `both ${e[0]}s` : `the ${e[0]} and ${e[1]}`, n = y.map((e) => f(s, e.square));
		d("fork", "fork", 90, `fork ${t}`, { arrows: n }, [
			"A ",
			p("fork", n, [s]),
			`! The ${o} attacks ${t} at the same time.`
		], [
			`This ${o} `,
			p("forks", n, [s]),
			` ${t}. They can't both be saved.`
		]);
	}
	if (e.promotion && d("promote", "endgame", 88, "promote the pawn", {}, [`The pawn makes it all the way and becomes a ${A[e.promotion]}!`], [`Promotion! A brand new ${A[e.promotion]} joins the board.`]), e.captured) {
		let n = t && t.captured && t.to === s, r = Mt(e.captured) - Math.max(0, He(e.after, s)), i = A[e.captured];
		n ? d("recapture", "capture", 62, "recapture", {}, [`Taking back the ${i} and keeping the material level.`], [`Recapturing on ${s} is the natural reply.`], [`The ${o} recaptures, so nothing is lost.`]) : r >= 1 ? d("wins", "material", 84, `win ${r === 1 ? "a pawn" : `the ${i}`}`, {}, [`Winning ${r === 1 ? "a pawn" : `a ${i}`}! That was up for grabs.`], [
			`That ${i} was `,
			p("undefended", [], [s]),
			", and it gets picked up."
		], [`Free material: the ${i} on ${s} comes off the board.`]) : r === 0 ? d("trade", "capture", 48, e.captured === e.piece ? `trade ${i}s` : `trade the ${o} for the ${i}`, {}, [e.captured === e.piece ? `Offering a trade of ${i}s.` : `Trading the ${o} for the ${i}.`], ["An even exchange that simplifies the position."]) : d("sac", "material", 70, `give up the ${o} for an attack`, {}, [`Giving up the ${o} to open things up.`], [`A bold capture: the ${o} is offered for more than material.`]);
	}
	if ("brq".includes(a)) for (let [e, t] of [
		[1, 0],
		[-1, 0],
		[0, 1],
		[0, -1],
		[1, 1],
		[1, -1],
		[-1, 1],
		[-1, -1]
	]) {
		if (a === "b" && e * t === 0 || a === "r" && e * t !== 0) continue;
		let n = null;
		for (let i = 1; i < 8; i++) {
			let a = At(Ot(s) + e * i, kt(s) + t * i);
			if (!a) break;
			let o = l.get(a);
			if (o) {
				if (o.color === r) break;
				if (!n) {
					if (n = {
						sq: a,
						t: o.type
					}, o.type === "p" || o.type === "k") break;
					continue;
				}
				if ((o.type === "k" || o.type === "q" && Mt(n.t) < 9) && v) {
					let e = [f(s, a)];
					d("pin", "pin", 66, `pin the ${A[n.t]}`, { arrows: e }, [
						"This ",
						p("pins", e, [n.sq]),
						` the ${A[n.t]} to the ${A[o.type]}.`
					], [
						`The ${A[n.t]} is `,
						p("pinned", e, [n.sq]),
						`: moving it would expose the ${A[o.type]}.`
					]);
				}
				break;
			}
		}
	}
	for (let e of u.board().flat()) if (e && e.color === r && "brq".includes(e.type) && e.square !== c) {
		for (let t of l.board().flat()) if (t && t.color === i && (t.type === "k" || Mt(t.type) > Mt(e.type)) && l.attackers(t.square, r).includes(e.square) && !u.attackers(t.square, r).includes(e.square)) {
			let n = [f(e.square, t.square)];
			d("discover", "fork", 72, `uncover an attack on the ${A[t.type]}`, { arrows: n }, [
				`Moving the ${o} `,
				p("uncovers an attack", n, [e.square]),
				` on the ${A[t.type]}.`
			]);
			break;
		}
	}
	l.isCheck() && !n.some((e) => e.weight > 65) && d("check", "king", 50, "give check", {}, ["Check! The king has to respond right away."], ["Giving check keeps the initiative."], ["A check that forces the opponent's hand."]);
	let b = y.filter((e) => e.type !== "k").sort((e, t) => Mt(t.type) - Mt(e.type))[0];
	if (v && y.length === 1 && b) {
		let e = [f(s, b.square)];
		d("attack", "position", 58, `attack the ${A[b.type]}`, { arrows: e }, [
			"This attacks the ",
			p(A[b.type], e, [b.square]),
			", which now has to move or be defended."
		], [
			"Going after the ",
			p(A[b.type], e, [b.square]),
			` on ${b.square}.`
		]);
	}
	if (!e.captured && He(Lt(e.before, i), c) >= 2 && v) d("escape", "position", 60, `move the ${o} to safety`, {}, [`The ${o} was under attack, so it steps to safety.`], [`Getting the ${o} out of danger.`]);
	else for (let t of l.board().flat()) if (t && t.color === r && t.square !== s && t.type !== "k" && He(Lt(e.before, i), t.square) >= 1 && He(e.after, t.square) <= 0) {
		let e = l.attackers(t.square, r).includes(s) ? [f(s, t.square)] : [];
		d("defend", "position", 55, `protect the ${A[t.type]}`, { arrows: e }, [
			"This ",
			p("protects", e, [t.square]),
			` the ${A[t.type]} on ${t.square}.`
		], [
			`Good awareness! The ${A[t.type]} on ${t.square} needed `,
			p("defending", e, [t.square]),
			"."
		]);
		break;
	}
	if (/^O-O/.test(e.san) && d("castle", "king", 65, "castle and get the king safe", { squares: [{
		sq: s,
		tone: "orange"
	}] }, ["Castling tucks the king away and brings the rook into the game."], ["The king is safe, and the rook is ready to join in."], ["King safety first. Now the rook can help too."]), (e.piece === "n" || e.piece === "b") && c[1] === h && "bcfg".includes(c[0]) && s[1] !== h && !e.captured) {
		let t = Nt.filter((e) => l.attackers(e, r).includes(s)), n = t.slice(0, 2).map((e) => f(s, e));
		if (e.piece === "b" && /^[bg][27]$/.test(s)) {
			let e = At(s[0] === "b" ? 4 : 3, r === "w" ? 4 : 3);
			d("fianchetto", "opening", 47, "fianchetto the bishop", { arrows: [f(s, e)] }, [
				"A ",
				p("fianchetto", [f(s, e)], [s]),
				"! The bishop looks down the long diagonal."
			]);
		} else d("develop", "opening", 45, `develop the ${o}`, { arrows: n }, t.length ? [
			`Developing the ${o} and adding pressure on the `,
			p("center", n, t),
			"."
		] : [`Developing the ${o} to a useful square.`], [`Another piece joins the game. The ${o} is well placed here.`], [
			`Getting the ${o} out ${t.length ? "to fight for the " : "early"}`,
			...t.length ? [p("center", n, t)] : [],
			". Solid development!"
		]);
	}
	if (e.piece === "p") {
		let t = Ot(s), n = kt(s), a = r === "w" ? 1 : -1, o = !0;
		for (let e = n + a; e >= 0 && e < 8; e += a) for (let n of [
			t - 1,
			t,
			t + 1
		]) {
			let r = At(n, e), a = r && l.get(r);
			a && a.type === "p" && (a.color === i || n === t) && (o = !1);
		}
		o && g > 30 && d("passed", "endgame", 57, "push the passed pawn", { arrows: [f(s, At(t, r === "w" ? 7 : 0))] }, [
			"The ",
			p("passed pawn", [f(s, At(t, r === "w" ? 7 : 0))], [s]),
			" marches forward. No enemy pawn can stop it."
		], ["Pushing the passed pawn makes the opponent keep an eye on it."]), Nt.includes(s) && g < 30 && !e.captured && d("center", "opening", 46, "claim space in the center", { squares: [{
			sq: s,
			tone: "orange"
		}] }, [
			"Claiming space in the ",
			p("center", [], [s]),
			" and opening lines for the pieces."
		], [
			"A pawn in the ",
			p("center", [], [s]),
			" gives the pieces room to work."
		]);
		let u = [[
			"b",
			2,
			5
		], [
			"q",
			3,
			3
		]].some(([, e, t]) => Ot(c) >= e && Ot(c) <= t) && g < 24, m = r === "w" ? 0 : 7, h = null;
		for (let e of [2, 5]) {
			let t = At(e, m), n = l.get(t);
			n?.type === "b" && n.color === r && Math.abs(Ot(c) - e) === 1 && kt(c) === (r === "w" ? 1 : 6) && (h = t);
		}
		u && h && d("openb", "opening", 38, "prepare a bishop for development", {}, [
			"Opening the ",
			p("diagonal", [f(h, At(Ot(h) + (Ot(c) - Ot(h)) * 3, r === "w" ? 3 : 4))], [h]),
			" so the bishop can be developed."
		], ["The bishop can now get to an active square."]), (/^[ah][36]$/.test(s) || /^[gh][36]$/.test(s)) && d("luft", "position", 30, "make a useful pawn move", {}, [`A small pawn move that takes away ${/^[ah]/.test(s) ? s[0] === "a" ? "b" : "g" : "h"}${r === "w" ? 4 : 5} from the opponent's pieces.`]);
	}
	if (e.piece === "r") {
		let e = [...Array(8).keys()].some((e) => {
			let t = l.get(At(Ot(s), e));
			return t?.type === "p" && t.color === r;
		}), t = [...Array(8).keys()].some((e) => l.get(At(Ot(s), e))?.type === "p");
		kt(s) === (r === "w" ? 6 : 1) ? d("seventh", "position", 52, "bring the rook to the seventh rank", {}, [
			"A rook on the ",
			p("seventh rank", [], [s]),
			" ties the opponent down."
		]) : !e && Ot(c) !== Ot(s) && d("file", "position", 44, `put the rook on the ${t ? "half-open" : "open"} file`, { arrows: [f(s, At(Ot(s), r === "w" ? 6 : 1))] }, [
			"The rook takes over the ",
			p(t ? "half-open file" : "open file", [f(s, At(Ot(s), r === "w" ? 6 : 1))]),
			". Rooks love open lines."
		]);
	}
	if (e.piece === "k" && m) {
		let e = (e) => Math.max(Math.abs(Ot(e) - 3.5), Math.abs(kt(e) - 3.5));
		e(s) < e(c) && d("king", "endgame", 42, "activate the king", {}, ["In the endgame the king is a fighting piece. Bring it to the center!"], ["The king heads toward the action."]);
	}
	return e.piece === "n" && !e.captured && c[1] !== h && "cdef".includes(s[0]) && "3456".includes(s[1]) && v && d("outpost", "position", 34, "centralize the knight", {}, ["The knight is at its best near the center, where it reaches the most squares."]), d("improve", "position", 10, `bring the ${o} to ${s}`, {}, [`Finding a better square for the ${o}.`], [`The ${o} gets a little more active.`], ["A steady move that keeps everything under control."]), n.sort((e, t) => t.weight - e.weight);
}
var Bt = (e, t) => {
	if (!t) return null;
	try {
		return new w(e).move(t);
	} catch {
		return null;
	}
}, Vt = Bt, Ht = (e) => e?.pv?.split(" ").filter(Boolean) ?? [];
function Ut(e, t) {
	let n = Rt(e);
	if (!n) return 0;
	let r = n.turn(), i = () => n.board().flat().reduce((e, t) => e + (t && t.type !== "k" ? (t.color === r ? 1 : -1) * Mt(t.type) : 0), 0), a = i(), o = 0;
	for (let e = 0; e < Math.min(t.length, 8); e++) {
		try {
			n.move(t[e]);
		} catch {
			break;
		}
		e % 2 && (o = i() - a);
	}
	return o;
}
var Wt = (e) => e >= 8 ? "the queen" : e >= 5 ? "a rook" : e >= 3 ? "a piece" : e >= 2 ? "two pawns" : "a pawn";
function Gt(e) {
	let { m: t, cls: n, before: r, after: i, best: a, seed: o, you: s } = e, c = t.color, l = c === "w" ? 1 : -1, u = s === c, d = u ? "your" : "the", f = s ? u ? "your opponent" : "you" : c === "w" ? "Black" : "White", p = f[0].toUpperCase() + f.slice(1), m = zt(t, e.prev)[0], h = (e, t = Pt(), n = "Show Moves", r = null) => ({
		toks: e,
		hint: t,
		show: n,
		theme: r
	}), g = (e, t = 0) => e.ing[(o + t) % e.ing.length], _ = (e) => e ? h(g(e), e.hint, e.kind === "fork" ? "Show Fork" : e.kind === "mate" ? "Show Checkmate" : "Show Idea", e.theme) : h([]);
	if (e.last && !e.tried) {
		let t = e.last.result, n = t === "1-0" ? "w" : t === "0-1" ? "b" : null;
		if (s && n === s) return h([Ft([
			"A win is a win! What a way to bring it home.",
			"Victory! You saw this one through to the end.",
			"Nicely finished. Enjoy that one!"
		], o)]);
		if (s && n) return h([Ft([
			"Tough one, but every loss teaches something. You know what to work on now.",
			"Not your day, but there is plenty here to learn from.",
			"That one got away. Next time you will be ready for it."
		], o)]);
		if (t === "1/2-1/2") return h(["A draw! Both sides held their ground."]);
		if (n) return h([`${n === "w" ? "White" : "Black"} takes the game.`]);
	}
	if (n === "Book") {
		let t = e.opening?.split(":")[0];
		return e.lastBook && e.opening ? h([Ft([`This is the ${e.opening}. From here on, you're on your own.`, `That's the last book move: the ${e.opening}.`], o)], m?.hint) : t && e.ply > 1 ? h([Ft([
			`The ${t} can branch in many directions from here.`,
			`A well-known move in the ${t}.`,
			`Still in theory: this is the ${t}.`
		], o)], m?.hint) : _(m);
	}
	if (n === "Forced") return h([i && i.mate && Math.sign(i.mate) !== l ? "The only legal move, and it won't be enough." : "There was no choice here: this is the only legal move."]);
	let v = a && a.san !== t.san ? zt(a, e.prev)[0] : null, y = v && a ? [
		Ft([
			" The better move was to ",
			" It was stronger to ",
			" Instead, the idea was to "
		], o + 1),
		{
			t: v.to,
			h: {
				arrows: [{
					from: a.from,
					to: a.to,
					tone: "green"
				}],
				squares: []
			}
		},
		"."
	] : [], b = r ? Qe(l * It(r)) : 50, x = i ? Qe(l * It(i)) : 50, ee = i ? Bt(t.after, i.bestMoveSan) : null, te = ee ? [{
		from: ee.from,
		to: ee.to,
		tone: "red"
	}] : [];
	if (n === "Blunder" || n === "Mistake" || n === "Miss" || n === "Inaccuracy") {
		if (r?.mate && Math.sign(r.mate) === l && !(i?.mate && Math.sign(i.mate) === l)) {
			let e = Math.abs(r.mate), t = {
				arrows: a ? [{
					from: a.from,
					to: a.to,
					tone: "green"
				}] : [],
				squares: []
			};
			return h([
				u ? "You missed " : "This misses ",
				{
					t: e === 1 ? "checkmate in one" : `a forced checkmate in ${e}`,
					h: t
				},
				e === 1 ? "! It was right there." : ". The king had no way out."
			], t, "Show Checkmate", "mate");
		}
		if (i?.mate && Math.sign(i.mate) !== l && !(r?.mate && Math.sign(r.mate) !== l)) return h([
			`Careful! This lets ${f} `,
			{
				t: `force checkmate in ${Math.max(1, Math.abs(i.mate))}`,
				h: {
					arrows: te,
					squares: []
				}
			},
			".",
			...y
		], {
			arrows: te,
			squares: []
		}, "Show Checkmate", "mate");
		let s = r ? Ut(t.before, Ht(r)) : 0;
		if ((n === "Miss" || b > 62) && s >= 1.5 && v && a) {
			let e = {
				arrows: [{
					from: a.from,
					to: a.to,
					tone: "green"
				}],
				squares: []
			};
			if (n === "Miss") return h([
				u ? "You missed a chance to " : "This misses a chance to ",
				{
					t: [
						"fork",
						"pin",
						"discover",
						"wins",
						"mate"
					].includes(v.kind) ? v.to : `win ${Wt(s)}`,
					h: e
				},
				"."
			], e, v.kind === "fork" ? "Show Fork" : "Show Miss", v.kind === "fork" ? "fork" : "material");
		}
		if (ee) {
			let e = zt(ee, t)[0], n = Ut(t.after, Ht(i)), r = {
				arrows: te,
				squares: []
			};
			if (e?.kind === "fork") return h([
				"This allows a ",
				{
					t: "fork",
					h: {
						arrows: [...te, ...e.hint.arrows.map((e) => ({
							...e,
							tone: "red"
						}))],
						squares: []
					}
				},
				`. ${p} can attack two pieces at once.`,
				...y
			], r, "Show Fork", "fork");
			if (ee.captured && ee.to === t.to && !t.captured && He(t.after, t.to) >= 2) return h([
				`This puts ${d} `,
				{
					t: A[t.promotion ?? t.piece],
					h: {
						arrows: te,
						squares: [{
							sq: t.to,
							tone: "red"
						}]
					}
				},
				" on a square where it can simply be taken.",
				...y
			], r, "Show Lost Piece", "hanging");
			if (ee.captured && He(t.after, ee.to) >= 2) return h([
				`This leaves ${d} `,
				{
					t: `${A[ee.captured]} on ${ee.to}`,
					h: {
						arrows: te,
						squares: [{
							sq: ee.to,
							tone: "red"
						}]
					}
				},
				He(Lt(t.before, jt(c)), ee.to) >= 2 ? " hanging. It was already under attack." : " without enough protection.",
				...y
			], r, "Show Lost Piece", "hanging");
			if (n >= 1.5) return h([
				`After this, ${f} can `,
				{
					t: `win ${Wt(n)}`,
					h: r
				},
				".",
				...y
			], r, "Show Lost Piece", "material");
			if (e?.kind === "pin") return h([
				"This walks into a ",
				{
					t: "pin",
					h: {
						arrows: e.hint.arrows.map((e) => ({
							...e,
							tone: "red"
						})),
						squares: []
					}
				},
				".",
				...y
			], r, "Show Idea", "pin");
		}
		if (s >= 1.5 && a) {
			let e = {
				arrows: [{
					from: a.from,
					to: a.to,
					tone: "green"
				}],
				squares: []
			};
			return h([
				"There was a chance to ",
				{
					t: `win ${Wt(s)}`,
					h: e
				},
				" here."
			], e, "Show Miss", "material");
		}
		return t.piece === "q" && e.ply < 16 && !t.captured ? h(["The queen comes out early here, and she can be chased around while the other pieces wait.", ...y], Pt(), "Show Moves", "opening") : t.piece === "k" && e.ply < 30 && !/^O-O/.test(t.san) && /[kq]/i.test(t.before.split(" ")[2]) ? h(["Moving the king gives up castling, so it stays in the middle where it is easier to attack.", ...y], Pt(), "Show Moves", "king") : h([Ft(b > 66 && x <= 60 ? [`This lets ${u ? "your" : "the"} advantage slip.`, "Most of the advantage is gone after this."] : x < 34 && b >= 40 ? [`This hands ${f} the better position.`, `Now ${f} can take over.`] : n === "Inaccuracy" ? [
			"Not a disaster, but there was something better.",
			"This is a little slow.",
			"Playable, though it misses the point of the position.",
			`The ${A[t.piece]} could do more elsewhere.`
		] : [
			"This lets the other side get comfortable.",
			"The position needed something more active here.",
			"This move spends time without solving the main problem.",
			`The ${A[t.piece]} has less to do on ${t.to}.`
		], o), ...y], v && a ? {
			arrows: [{
				from: a.from,
				to: a.to,
				tone: "green"
			}],
			squares: []
		} : Pt(), "Show Moves", e.ply < 20 ? "opening" : "position");
	}
	if (i?.mate && Math.sign(i.mate) === l && !t.san.endsWith("#")) return h([
		r?.mate && Math.sign(r.mate) === l ? "Closing in: " : "This sets up a ",
		{
			t: `forced checkmate in ${Math.abs(i.mate)}`,
			h: {
				arrows: [{
					from: t.from,
					to: t.to,
					tone: "orange"
				}],
				squares: []
			}
		},
		". There is no escape."
	], m?.hint, "Show Checkmate", "mate");
	let ne = i?.mate && Math.sign(i.mate) !== l ? [` ${p} still ${f === "you" ? "have" : "has"} a forced checkmate, though.`] : [];
	if (n === "Brilliant") return h([Ft([
		"Wow! Giving up material like this takes real vision. ",
		"What a find! ",
		"Outstanding! Few players would even consider this. "
	], o), ...m && m.kind !== "improve" ? g(m) : ["The sacrifice works because the attack is worth more."]], m?.hint, "Show Follow-Up", m?.theme ?? "material");
	if (n === "Great") return h([Ft([
		"The only move that works here! ",
		"Great find! Everything else was worse. ",
		"Sharp eye! "
	], o), ...m && m.kind !== "improve" ? g(m) : []], m?.hint, "Show Follow-Up", m?.theme ?? null);
	if (n === "Tricky") return h([`Sneaky! ${p} now ${f === "you" ? "have" : "has"} only one good answer, and it isn't easy to spot. `, ...m && m.weight > 45 ? g(m) : []], m?.hint, "Show Idea", m?.theme ?? null);
	if (n === "Good" && v && m?.kind === "improve") return h(["A reasonable move.", ...y], Pt(), "Show Moves", "position");
	let S = _(m);
	return {
		...S,
		toks: [...S.toks, ...ne]
	};
}
function Kt(e, t) {
	return {
		Brilliant: "is brilliant!!",
		Great: "is a great move",
		Tricky: "is a tricky move",
		Book: "is a book move",
		Best: "is best",
		Excellent: t ? "is best" : "is excellent",
		Good: t ? "is best" : "is good",
		Inaccuracy: "is an inaccuracy",
		Mistake: "is a mistake",
		Miss: "is a miss",
		Blunder: "is a blunder",
		Forced: "is forced"
	}[e];
}
//#endregion
//#region src/lib/chesscom.ts
var qt = /chess\.com\/(?:[a-z]{2}\/)?(?:analysis\/)?game\/(?:(live|daily)\/)?(\d+)/i, Jt = /([\w-]{3,25})\s+\S+\s+([\w-]{3,25})\s+-\s+https?:\/\//;
function Yt(e) {
	return /^\[\w+\s+"/.test(e) || /\b1\.\s*[a-hNBRQKO]/.test(e);
}
function Xt(e) {
	let t = e.trim();
	if (Yt(t)) return null;
	if (/^\d{6,}$/.test(t)) return {
		id: t,
		type: null,
		usernames: []
	};
	let n = t.match(qt);
	if (!n) return null;
	let r = t.match(Jt);
	return {
		id: n[2],
		type: n[1]?.toLowerCase() ?? null,
		usernames: r ? [r[1], r[2]] : []
	};
}
async function Zt(e, t) {
	let n = /* @__PURE__ */ new Date();
	for (let r = 0; r < 3; r++) {
		let i = new Date(n.getFullYear(), n.getMonth() - r, 1), a = String(i.getMonth() + 1).padStart(2, "0");
		try {
			let n = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(t.toLowerCase())}/games/${i.getFullYear()}/${a}`);
			if (!n.ok) continue;
			let r = (await n.json()).games?.find((t) => t.url?.endsWith(`/${e}`));
			if (r?.pgn) return r.pgn;
		} catch {}
	}
	return null;
}
var Qt = class extends Error {};
async function $t(e, { fresh: t = !1 } = {}) {
	let n = /* @__PURE__ */ new Date(), r = [{
		year: n.getFullYear(),
		month: n.getMonth() + 1
	}, n.getMonth() === 0 ? {
		year: n.getFullYear() - 1,
		month: 12
	} : {
		year: n.getFullYear(),
		month: n.getMonth()
	}], i = `https://api.chess.com/pub/player/${encodeURIComponent(e)}`, a = await Promise.allSettled(r.map(async ({ year: e, month: n }) => {
		let r = `${i}/games/${e}/${String(n).padStart(2, "0")}`, a = await (t ? fetch(r, { cache: "no-cache" }) : fetch(r));
		if (a.status === 404) return null;
		if (!a.ok) throw Error(`HTTP ${a.status}`);
		return (await a.json()).games ?? [];
	})), o = a.filter((e) => e.status === "fulfilled").map((e) => e.value), s = o.flatMap((e) => e ?? []);
	if (s.length === 0) {
		let t = new Qt("Could not reach chess.com. Check your internet connection or try again in a few minutes.");
		if (o.length < a.length) throw t;
		if (o.every((e) => e === null)) {
			let n = await fetch(i).catch(() => {
				throw t;
			});
			if (n.status === 404) throw new Qt(`chess.com has no player named “${e}”.`);
			if (!n.ok) throw t;
		}
	}
	return s.filter((e) => typeof e.pgn == "string" && e.pgn.length > 10).sort((e, t) => t.end_time - e.end_time).slice(0, 20);
}
async function en(e, t) {
	let n = [...e.usernames, t ?? ""].map((e) => e.trim()).filter((e, t, n) => e && n.findIndex((t) => t.toLowerCase() === e.toLowerCase()) === t);
	for (let t of n) {
		let n = await Zt(e.id, t);
		if (n) return n;
	}
	return null;
}
//#endregion
//#region src/lib/pgn.ts
var tn = /(\[\s*\w+\s*"(?:\\.|[^"\\\r\n])*"\s*\])|\{[^}]*\}|;[^\r\n]*|^%[^\r\n]*/gm, nn = "";
function rn(e) {
	let t = new w();
	t.loadPgn(on(e));
	for (let [e, n] of Object.entries(t.getHeaders())) n.includes(nn) && t.setHeader(e, n.replaceAll(nn, "\""));
	return t;
}
function an(e) {
	return e && e !== "?" ? e : void 0;
}
function on(e) {
	return e.trim().replace(tn, (e, t) => t?.replace(/\\(["\\])/g, (e, t) => t === "\"" ? nn : t) ?? " ").replace(/\s+/g, " ").trim();
}
function sn(e) {
	let t = on(e).replace(/\[\s*\w+\s*"[^"]*"\s*\]/g, "[]");
	return /(?:\d\s*\.|1-0|0-1|1\/2-1\/2|\*)[^[\]]*\[\]/.test(t) || /(?:1-0|0-1|1\/2-1\/2|\*)\s+\d+\s*\./.test(t);
}
var cn = /^([pnbrqk1-8]+\/){7}[pnbrqk1-8]+(\s|$)/i;
function ln(e, t) {
	let n = e.trim();
	if (Yt(n)) {
		if (sn(n)) return "This PGN contains several games. Only one game can be loaded at a time.";
		let e = String(t).match(/Invalid move in PGN: (\S+)/)?.[1];
		return e ? `This PGN contains a move that is not possible: ${e}` : "This PGN could not be read. Check that it was copied completely.";
	}
	return /https?:\/\/|www\.|chess\.com\//i.test(n) ? "This link does not lead to a chess.com game. For games from other sites, paste the PGN." : cn.test(n) ? "This is a single position (FEN). Paste the PGN of the whole game." : "This is not a PGN or a chess.com game link.";
}
//#endregion
//#region src/lib/analysis/clocks.ts
function un(e) {
	if (!e) return null;
	let t = e.match(/^(\d+)(?:\+(\d+))?$/);
	return t ? {
		initialSeconds: parseInt(t[1], 10),
		incrementSeconds: t[2] ? parseInt(t[2], 10) : 0
	} : null;
}
function dn(e) {
	let t = e.split(":");
	return t.length === 0 || t.some((e) => e === "" || Number.isNaN(Number(e))) ? null : t.reduce((e, t) => e * 60 + Number(t), 0);
}
function fn(e) {
	let t = /\{[^}]*\[%clk\s+([\d:.]+)\][^}]*\}/g, n = [], r;
	for (; (r = t.exec(e)) !== null;) n.push(dn(r[1]));
	return n;
}
function pn(e, t) {
	return e.map((n, r) => {
		if (n === null) return null;
		let i = r >= 2 ? e[r - 2] : t?.initialSeconds ?? null;
		if (i === null) return null;
		let a = i - n + (t?.incrementSeconds ?? 0);
		return a >= 0 ? a : null;
	});
}
function mn(e) {
	let t = Math.round(e);
	return `${Math.floor(t / 60)}:${(t % 60).toString().padStart(2, "0")}`;
}
function hn(e) {
	let t = Math.max(0, Math.round(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
	return n > 0 ? `${n}:${r.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}` : `${r}:${i.toString().padStart(2, "0")}`;
}
//#endregion
//#region src/lib/analysis/puzzles.ts
var gn = /* @__PURE__ */ new Set([
	"Mistake",
	"Miss",
	"Blunder"
]);
//#endregion
//#region src/lib/analysis/candidates.ts
function _n(e, t, n, r) {
	let { analyses: i, sensitivePlies: a } = Et(e, t, n, r);
	for (let e of i) gn.has(e.classification) && a.add(e.moveIndex);
	return [...a].sort((e, t) => e - t);
}
//#endregion
//#region src/lib/analysis/gameRating.ts
var vn = [
	[200, 65.7],
	[600, 70.4],
	[1e3, 73.6],
	[1400, 76.8],
	[1800, 79.8],
	[2200, 83.2],
	[2600, 86],
	[3e3, 88]
], yn = [
	[200, 18],
	[600, 15.1],
	[1e3, 12.3],
	[1400, 11.5],
	[1800, 11],
	[2200, 9.6],
	[2600, 7.5],
	[3e3, 7.4]
], bn = .008, xn = 30, Sn = 725, Cn = 105, wn = 900, Tn = [
	[50, 250],
	[60, 600],
	[70, 950],
	[78, 1350],
	[85, 1750],
	[90, 2050],
	[94, 2350],
	[97, 2600],
	[99, 2850],
	[100, 3100]
];
function En(e, t) {
	if (t <= e[0][0]) return e[0][1];
	for (let n = 0; n < e.length - 1; n++) {
		let [r, i] = e[n], [a, o] = e[n + 1];
		if (t <= a) return i + (t - r) / (a - r) * (o - i);
	}
	return e[e.length - 1][1];
}
function Dn(e) {
	return En(vn, e);
}
function On(e, t) {
	let n = En(yn, e) * Math.sqrt(xn / Math.max(1, t)), r = Sn ** 2;
	return r * bn / (r * bn ** 2 + n ** 2);
}
var kn = {
	Blunder: -40,
	Miss: -30,
	Mistake: -20,
	Brilliant: 30,
	Great: 15
}, An = 100, jn = 4e3, Mn = 50;
function Nn(e) {
	let { analyses: t, player: n, accuracy: r, playerElo: i, opponentElo: a } = e;
	if (r == null) return null;
	let o = t.filter((e) => Ge(e.moveIndex, e.color) === (n === "white") && e.classification !== "Book" && e.classification !== "Forced"), s = i ?? a, c;
	if (s != null) {
		let e = On(s, o.length) * (r - Dn(s));
		c = s + Cn + wn * Math.tanh(e / wn);
	} else {
		let e = 0;
		if (o.length > 0) {
			let t = 0;
			for (let e of o) t += kn[e.classification] ?? 0;
			e = t / o.length;
		}
		c = En(Tn, r) + e;
	}
	return c = Math.min(jn, Math.max(An, c)), Math.round(c / Mn) * Mn;
}
//#endregion
//#region src/lib/analysis/summary.ts
var Pn = [
	"Book",
	"Brilliant",
	"Great",
	"Best",
	"Excellent",
	"Good",
	"Inaccuracy",
	"Mistake",
	"Blunder",
	"Miss",
	"Forced"
];
function Fn(e, t) {
	let n = Object.fromEntries(Pn.map((e) => [e, 0])), r = (e) => Ge(e.moveIndex, e.color) === (t === "white");
	for (let t of e) r(t) && n[t.classification]++;
	return n;
}
var In = 95, Ln = 90, Rn = 75, zn = 60, Bn = 45;
function Vn(e) {
	return e == null ? null : e >= In ? "Great" : e >= Ln ? "Excellent" : e >= Rn ? "Good" : e >= zn ? "Inaccuracy" : e >= Bn ? "Mistake" : "Blunder";
}
function Hn(e, t, n = {}) {
	let r = Xe(e, t), i = Ze(e, t), a = Nn({
		analyses: e,
		player: t,
		accuracy: r,
		...n
	});
	return {
		accuracy: r,
		phaseAccuracy: i,
		phaseGrades: {
			opening: Vn(i.opening),
			middlegame: Vn(i.middlegame),
			endgame: Vn(i.endgame)
		},
		classificationCounts: Fn(e, t),
		gameRating: a
	};
}
//#endregion
//#region src/lib/engine/uci.ts
function Un(e, t) {
	if (!e.startsWith("info") || !e.includes(" score ")) return null;
	let n = e.match(/multipv (\d+)/), r = n ? parseInt(n[1], 10) : 1, i = e.match(/score cp (-?\d+)/), a = e.match(/score mate (-?\d+)/), o = i ? parseInt(i[1], 10) : null, s = a ? parseInt(a[1], 10) : null, c = o === null ? s === null ? null : (t ? -1 : 1) * (s > 0 ? 1e4 : -1e4) : t ? -o : o, l = s !== null && s !== 0 ? t ? -s : s : null, u = e.match(/ pv (.+)$/);
	return {
		multipvIdx: r,
		cp: c,
		mate: l,
		pvUci: u ? u[1].trim().split(" ") : []
	};
}
function Wn(e, t) {
	if (!t || t === "(none)" || !e) return null;
	try {
		return new w(e).move({
			from: t.slice(0, 2),
			to: t.slice(2, 4),
			promotion: t[4] ?? void 0
		})?.san ?? null;
	} catch {
		return null;
	}
}
function Gn(e, t) {
	let n = new w(e), r = [];
	for (let e of t) try {
		let t = n.move({
			from: e.slice(0, 2),
			to: e.slice(2, 4),
			promotion: e[4]
		});
		if (t) r.push(t.san);
		else break;
	} catch {
		break;
	}
	return r.join(" ");
}
function Kn(e) {
	return {
		fen: e,
		cp: null,
		mate: null,
		pv: [],
		secondCp: null,
		secondUci: null,
		thirdCp: null,
		thirdUci: null
	};
}
function qn(e, t) {
	let n = Un(t, e.fen.split(" ")[1] === "b");
	n && (n.multipvIdx === 1 ? (e.cp = n.cp, e.mate = n.mate, n.pvUci.length > 0 && (e.pv = n.pvUci.slice(0, 10))) : n.multipvIdx === 2 && n.cp !== null ? (e.secondCp = n.cp, n.pvUci.length > 0 && (e.secondUci = n.pvUci[0])) : n.multipvIdx === 3 && n.cp !== null && (e.thirdCp = n.cp, n.pvUci.length > 0 && (e.thirdUci = n.pvUci[0])));
}
function Jn(e, t) {
	let n = t.split(" ")[1];
	return {
		cp: e.cp,
		mate: e.mate,
		bestMoveSan: Wn(e.fen, n),
		pv: e.pv.length > 0 ? Gn(e.fen, e.pv) : null,
		secondBestCp: e.secondCp,
		secondBestMoveSan: Wn(e.fen, e.secondUci),
		thirdBestCp: e.thirdCp,
		thirdBestMoveSan: Wn(e.fen, e.thirdUci)
	};
}
var Yn = ["setoption name MultiPV value 1", "setoption name Hash value 8"], Xn = {
	12: 7e3,
	15: 1e4,
	18: 2e4
};
function Zn(e) {
	return Xn[e] ?? 1e4;
}
function Qn(e, t, n, r) {
	let i = r && r.length > 0 ? ` searchmoves ${r.join(" ")}` : "";
	return [
		"ucinewgame",
		`position fen ${e}`,
		`go depth ${t} movetime ${n}${i}`
	];
}
function $n(e, t) {
	if (!t) return [];
	try {
		return new w(e).moves({ verbose: !0 }).filter((e) => e.san !== t).map((e) => e.lan);
	} catch {
		return [];
	}
}
var er = 1e4;
function tr(e, t, n) {
	return t === null || Math.abs(n) >= er ? n : e.split(" ")[1] === "b" ? Math.max(n, t) : Math.min(n, t);
}
function nr(e, t, n) {
	return !n || n.cp === null || n.bestMoveSan === null ? t : {
		...t,
		secondBestCp: tr(e, t.cp, n.cp),
		secondBestMoveSan: n.bestMoveSan
	};
}
//#endregion
//#region src/lib/engine/enginePool.ts
var rr = 2e3, ir = 15e3, ar = 4, or = 8;
function sr(e = navigator.hardwareConcurrency ?? 4) {
	return e <= 8 ? Math.min(ar, Math.max(1, e - 1)) : Math.min(or, Math.floor(e / 2));
}
var cr = [], lr = null, ur = 0;
function dr(e) {
	e.alive = !1, e.search = null, e.worker.terminate();
}
function fr(e) {
	e.stopTimer !== null && clearTimeout(e.stopTimer), e.graceTimer !== null && clearTimeout(e.graceTimer), e.stopTimer = null, e.graceTimer = null;
}
function pr(e) {
	e.settled || (e.settled = !0, lr === e && (lr = null), e.resolve(e.results));
}
function mr(e) {
	let t = lr;
	if (!t || t.aborted || !e.alive || e.search !== null || e.outstanding > 0 || t.cursor >= t.jobs.length) return;
	let n = t.cursor++, r = t.jobs[n], i = {
		batch: t,
		idx: n,
		acc: Kn(r.fen),
		stopTimer: null,
		graceTimer: null
	};
	e.search = i;
	for (let n of Qn(r.fen, t.depth, t.movetime, r.searchMoves)) e.worker.postMessage(n);
	e.outstanding++, i.stopTimer = setTimeout(() => {
		i.stopTimer = null, e.worker.postMessage("stop"), i.graceTimer = setTimeout(() => {
			i.graceTimer = null;
			let t = i.batch;
			dr(e), t === lr && !t.aborted && (t.remaining--, t.onProgress(t.done, t.jobs.length), (t.remaining === 0 || !cr.some((e) => e.alive)) && pr(t));
		}, rr);
	}, t.movetime + rr);
}
function hr(e, t) {
	let n = e.search;
	if (t.startsWith("info")) {
		n && qn(n.acc, t);
		return;
	}
	if (t.startsWith("bestmove")) {
		if (e.outstanding = Math.max(0, e.outstanding - 1), e.outstanding > 0) return;
		if (e.search = null, n) {
			fr(n);
			let e = n.batch;
			if (e === lr && !e.aborted && !e.settled && (e.results[n.idx] = Jn(n.acc, t), e.done++, e.remaining--, e.onProgress(e.done, e.jobs.length), e.remaining === 0)) {
				pr(e);
				return;
			}
		}
		mr(e);
	}
}
function gr() {
	let e = new Worker("stockfish-19-lite-single.js"), t = {
		worker: e,
		ready: Promise.resolve(),
		alive: !0,
		outstanding: 0,
		search: null
	};
	return t.ready = new Promise((n, r) => {
		let i = setTimeout(() => {
			dr(t), r(/* @__PURE__ */ Error("engine pool: init timeout"));
		}, ir), a = "uci";
		e.onmessage = (r) => {
			let o = String(r.data).trim();
			if (a === "uci" && o === "uciok") {
				a = "isready", e.postMessage("isready");
				return;
			}
			if (a === "isready" && o === "readyok") {
				clearTimeout(i);
				for (let t of Yn) e.postMessage(t);
				e.onmessage = (e) => hr(t, String(e.data).trim()), n();
			}
		}, e.onerror = () => {
			clearTimeout(i), dr(t), r(/* @__PURE__ */ Error("engine pool: worker error"));
		}, e.postMessage("uci");
	}), t;
}
function _r() {
	ur++;
	let e = lr;
	if (e) {
		e.aborted = !0, lr = null;
		for (let e of cr) e.alive && e.search !== null && e.worker.postMessage("stop");
		pr(e);
	}
}
function vr() {
	cr = cr.filter((e) => e.alive);
	let e = sr();
	for (; cr.length < e;) {
		let e = gr();
		e.ready.catch(() => {}), cr.push(e);
	}
}
async function yr(e, t, n) {
	_r();
	let r = ++ur;
	if (e.length === 0) return [];
	if (vr(), await Promise.allSettled(cr.map((e) => e.ready)), cr = cr.filter((e) => e.alive), ur !== r) return Array(e.length).fill(null);
	if (cr.length === 0) throw Error("engine pool: no worker initialized");
	return new Promise((r) => {
		lr = {
			jobs: e,
			depth: t,
			movetime: Zn(t),
			results: Array(e.length).fill(null),
			cursor: 0,
			remaining: e.length,
			done: 0,
			aborted: !1,
			settled: !1,
			onProgress: n,
			resolve: r
		};
		for (let e of cr) mr(e);
	});
}
//#endregion
//#region src/lib/engine/analysisCache.ts
var br = "chess-review-analysis", xr = "evals", Sr = "sf18-lite-single|2pass|hash8|newgame|v2", Cr = 5e4, wr = 45e3;
function Tr(e, t) {
	return `${Sr}|d${t}|${e}`;
}
var Er = null;
function Dr() {
	return Er ||= new Promise((e) => {
		try {
			let t = indexedDB.open(br, 1);
			t.onupgradeneeded = () => {
				t.result.createObjectStore(xr, { keyPath: "key" }).createIndex("ts", "ts");
			}, t.onsuccess = () => e(t.result), t.onerror = () => e(null), t.onblocked = () => e(null);
		} catch {
			e(null);
		}
	}), Er;
}
async function Or(e, t) {
	let n = () => Array(e.length).fill(null), r = await Dr();
	return r ? new Promise((i) => {
		try {
			let a = n(), o = r.transaction(xr, "readonly"), s = o.objectStore(xr);
			e.forEach((e, n) => {
				let r = s.get(Tr(e, t));
				r.onsuccess = () => {
					a[n] = r.result?.result ?? null;
				};
			}), o.oncomplete = () => i(a), o.onerror = () => i(n()), o.onabort = () => i(n());
		} catch {
			i(n());
		}
	}) : n();
}
async function kr(e, t, n) {
	let r = await Dr();
	if (r) try {
		let i = r.transaction(xr, "readwrite").objectStore(xr), a = Date.now();
		e.forEach((e, r) => {
			let o = n[r];
			o && i.put({
				key: Tr(e, t),
				result: o,
				ts: a
			});
		});
		let o = i.count();
		o.onsuccess = () => {
			let e = o.result - wr;
			if (o.result <= Cr || e <= 0) return;
			let t = i.index("ts").openCursor();
			t.onsuccess = () => {
				let n = t.result;
				!n || e <= 0 || (n.delete(), e--, n.continue());
			};
		};
	} catch {}
}
//#endregion
//#region src/lib/engine/twoPass.ts
var Ar = .3;
async function jr(e) {
	let { fens: t, known: n, selectCandidates: r, runBatch: i, isCancelled: a, onProgress: o } = e, s = [...n], c = /* @__PURE__ */ new Set(), l = 0, u = (e, t) => {
		let n = t > 0 ? Math.min(1, e / t) : 1;
		n > l && (l = n, o?.(n));
	}, d = [];
	if (s.forEach((e, t) => {
		e ?? d.push(t);
	}), d.length > 0) {
		let e = d.length + Math.round(Ar * d.length), n = await i(d.map((e) => ({ fen: t[e] })), (t) => u(t, e));
		if (a?.()) return null;
		d.forEach((e, t) => {
			let r = n[t] ?? null;
			s[e] = r, r && c.add(e);
		});
	}
	let f = [], p = [];
	for (let e of r(s)) {
		let n = s[e];
		if (!n || n.secondBestMoveSan != null) continue;
		let r = $n(t[e], n.bestMoveSan);
		r.length !== 0 && (f.push({
			fen: t[e],
			searchMoves: r
		}), p.push(e));
	}
	if (f.length > 0) {
		let e = d.length + f.length, n = await i(f, (t) => u(d.length + t, e));
		if (a?.()) return null;
		p.forEach((e, r) => {
			let i = s[e];
			if (!i) return;
			let a = nr(t[e], i, n[r] ?? null);
			a !== i && (s[e] = a, c.add(e));
		});
	}
	return {
		results: s,
		changed: [...c].sort((e, t) => e - t)
	};
}
//#endregion
//#region src/app/core.ts
var Mr = null, Nr = () => Mr ??= import("./openings.js"), Pr = (e) => {
	let t = Number(e);
	return Number.isFinite(t) && t > 0 ? t : void 0;
};
function Fr(e, t, n) {
	let r = rn(e), i = r.history({ verbose: !0 });
	if (!i.length) throw Error("This game has no moves yet.");
	let a = r.getHeaders(), o = an(a.White) ?? "White", s = an(a.Black) ?? "Black", c = n?.trim().toLowerCase();
	!t && c && (t = o.toLowerCase() === c ? "w" : s.toLowerCase() === c ? "b" : null);
	let l = fn(e);
	return {
		pgn: e,
		moves: i,
		fens: [i[0].before, ...i.map((e) => e.after)],
		white: o,
		black: s,
		wElo: Pr(a.WhiteElo),
		bElo: Pr(a.BlackElo),
		result: a.Result ?? "*",
		clocks: l,
		times: pn(l, un(a.TimeControl)),
		you: t,
		id: (a.Link ?? "") + (a.Date ?? "") + i.map((e) => e.lan).join("")
	};
}
var Ir = 0;
async function Lr(e, t, n) {
	let r = ++Ir, i = () => r !== Ir, a = await Nr(), o = a.detectOpening(e.fens), s = o?.fenPly ?? 0, c = await Or(e.fens, t);
	if (i()) return null;
	let l = c.filter(Boolean).length / e.fens.length;
	n(l);
	let u = await jr({
		fens: e.fens,
		known: c,
		selectCandidates: (t) => _n(e.moves, t, e.wElo, e.bElo),
		runBatch: (e, n) => yr(e, t, n),
		isCancelled: i,
		onProgress: (e) => n(l + e * (1 - l))
	});
	return !u || i() ? null : (kr(u.changed.map((t) => e.fens[t]), t, u.changed.map((e) => u.results[e])), Br(e, u.results, s, o?.opening.name ?? null, e.fens.map((e) => a.detectOpening([e])?.opening.name ?? null)));
}
function Rr() {
	Ir++, _r();
}
function zr(e, t, n) {
	let r = t[n + 1], i = e.moves[n];
	if (!r || r.cp == null || r.secondBestCp == null || r.mate) return !1;
	let a = i.color === "w" ? 1 : -1, o = r.bestMoveSan ?? "";
	return /[+#]/.test(i.san) || RegExp("x" + i.to).test(o) ? !1 : a * (r.secondBestCp - r.cp) >= 160 && a * r.cp > -120 && a * r.secondBestCp >= 80;
}
function Br(e, t, n, r, i) {
	let a = Tt(e.moves, t, n, e.wElo, e.bElo), o = new Map(a.map((e) => [e.moveIndex, e])), s = e.moves.map((n, r) => {
		let i = o.get(r) ?? null, a = i?.classification ?? "Good";
		return (a === "Excellent" || a === "Good" || a === "Inaccuracy") && zr(e, t, r) && (a = "Tricky"), {
			cls: a,
			a: i
		};
	}), c = (t) => Hn(a, t, t === "white" ? {
		playerElo: e.wElo,
		opponentElo: e.bElo
	} : {
		playerElo: e.bElo,
		opponentElo: e.wElo
	});
	return {
		evals: t,
		rows: s,
		bookPly: n,
		opening: r,
		names: i,
		w: c("white"),
		b: c("black")
	};
}
var Vr = new class {
	w = null;
	ready = !1;
	cur = null;
	next = null;
	lines = [];
	last = 0;
	start() {
		if (this.w) return;
		let e = this.w = new Worker("stockfish-19-lite-single.js");
		e.onmessage = (e) => this.line(String(e.data).trim()), e.onerror = () => {
			let e = this.cur ?? this.next;
			this.kill(), e?.done([]);
		}, e.postMessage("uci");
	}
	kill() {
		this.w?.terminate(), this.w = null, this.ready = !1;
		let e = this.cur, t = this.next;
		this.cur = this.next = null, e?.done([]), t?.done([]);
	}
	stop() {
		this.next?.done([]), this.next = null, this.cur && !this.cur.dead && (this.cur.dead = !0, this.w?.postMessage("stop"));
	}
	ask(e, t = {}) {
		return new Promise((n) => {
			this.start(), this.stop(), this.next = {
				fen: e,
				depth: t.depth ?? 18,
				pv: t.pv ?? 1,
				ms: t.ms ?? 1500,
				skill: t.skill ?? 20,
				info: t.info,
				done: n
			}, this.pump();
		});
	}
	pump() {
		if (!this.ready || this.cur || !this.next || !this.w) return;
		let e = this.cur = this.next;
		this.next = null, this.lines = [], this.last = 0;
		for (let t of [
			`setoption name MultiPV value ${e.pv}`,
			`setoption name Skill Level value ${e.skill}`,
			`position fen ${e.fen}`,
			`go depth ${e.depth} movetime ${e.ms}`
		]) this.w.postMessage(t);
	}
	line(e) {
		if (e === "uciok") {
			this.w?.postMessage("setoption name Hash value 16"), this.w?.postMessage("isready");
			return;
		}
		if (e === "readyok") {
			this.ready = !0, this.pump();
			return;
		}
		let t = this.cur;
		if (t) if (e.startsWith("info")) {
			if (/ (upper|lower)bound /.test(e)) return;
			let n = Un(e, t.fen.split(" ")[1] === "b");
			if (!n || !n.pvUci.length || n.cp == null) return;
			this.lines[n.multipvIdx - 1] = {
				cp: n.cp,
				mate: n.mate,
				uci: n.pvUci.slice(0, 12),
				san: []
			};
			let r = +(e.match(/ depth (\d+)/)?.[1] ?? 0), i = performance.now();
			t.info && !t.dead && n.multipvIdx === 1 && r >= 8 && i - this.last > 180 && (this.last = i, t.info(this.named(t), r));
		} else e.startsWith("bestmove") && (this.cur = null, t.done(t.dead ? [] : this.named(t, e.split(" ")[1])), this.pump());
	}
	named(e, t) {
		let n = this.lines.filter(Boolean).map((t) => ({
			...t,
			san: Gn(e.fen, t.uci).split(" ").filter(Boolean)
		}));
		return t && e.skill < 20 && t !== "(none)" && n[0]?.uci[0] !== t ? [{
			cp: n[0]?.cp ?? 0,
			mate: null,
			uci: [t],
			san: Gn(e.fen, [t]).split(" ")
		}] : n;
	}
}(), Hr = (e) => e[0] ? {
	cp: e[0].cp,
	mate: e[0].mate,
	bestMoveSan: e[0].san[0] ?? null,
	pv: e[0].san.join(" "),
	secondBestCp: e[1]?.cp ?? null,
	secondBestMoveSan: e[1]?.san[0] ?? null,
	thirdBestCp: e[2]?.cp ?? null,
	thirdBestMoveSan: e[2]?.san[0] ?? null
} : null, Ur = "chess-username";
function Wr(e) {
	try {
		return localStorage.getItem(e);
	} catch {
		return null;
	}
}
function Gr(e, t) {
	try {
		localStorage.setItem(e, t);
	} catch {}
}
//#endregion
//#region src/app/ui.ts
var Kr = {
	voice: !1,
	face: !0,
	arrows: "both",
	as: "both",
	bar: "top",
	depth: 15,
	badges: !0,
	autoShow: !0,
	delay: 1,
	time: !1,
	auto: !1,
	stops: [
		"Book",
		"Brilliant",
		"Great",
		"Tricky",
		"Mistake",
		"Miss",
		"Blunder"
	]
}, qr = "brilliancy.review", j = { ...Kr };
try {
	let e = JSON.parse(localStorage.getItem(qr) ?? "{}");
	for (let t of Object.keys(Kr)) typeof e[t] == typeof Kr[t] && (j[t] = e[t]);
} catch {}
var Jr = () => Gr(qr, JSON.stringify(j)), Yr = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]), Xr = (e) => e ? e.cp ?? (e.mate ? Math.sign(e.mate) * 1e4 : 0) : 0, Zr = (e) => {
	if (!e) return .5;
	if (e.mate) return +(e.mate > 0);
	let t = Xr(e);
	return Math.abs(t) >= 9999 ? +(t > 0) : Math.min(.95, Math.max(.05, .5 + t / 800));
}, Qr = (e, t) => {
	if (t) return t;
	if (!e) return "…";
	if (e.mate) return `${e.mate > 0 ? "+" : "-"}M${Math.abs(e.mate)}`;
	let n = Xr(e) / 100;
	return Math.abs(n) >= 99 ? n > 0 ? "1-0" : "0-1" : (n >= 0 ? "+" : "") + n.toFixed(2);
}, $r = (e) => Zr(e) < .5, M = (e, t = !1) => {
	let n = e.san, r = n[0], i = e.color;
	return "KQRBN".includes(r) ? je(r.toLowerCase(), t ? i === "b" : i === "w") + Yr(n.slice(1)) : Yr(n);
}, ei = [
	"Brilliant",
	"Great",
	"Tricky",
	"Mistake",
	"Miss",
	"Blunder"
], ti = [
	"Inaccuracy",
	"Mistake",
	"Miss",
	"Blunder"
], ni = (e) => {
	let t = new w(e);
	return t.isCheckmate() ? t.turn() === "w" ? "0-1" : "1-0" : t.isDraw() || t.isStalemate() ? "½-½" : null;
}, ri = (e) => {
	let t = ni(e);
	return t ? {
		cp: t === "1-0" ? 1e4 : t === "0-1" ? -1e4 : 0,
		mate: null,
		bestMoveSan: null,
		pv: null,
		secondBestCp: null,
		secondBestMoveSan: null,
		thirdBestCp: null,
		thirdBestMoveSan: null
	} : null;
}, ii = (e) => Oe.play(e), ai = (e) => Oe.move(e, e.color === ((I === "drill" ? U?.you : Pi()) ?? "w")), oi, N = null, si, P = null, F = null, ci, I = "load", L = 0, R = "idle", z = null, B = [], V = -1, H = 0, li = 0, ui = [], di = 0, fi = null, pi = 0, mi = 0, hi = !1, gi = 0, _i = !1, vi = "", yi = !1, bi = !1, xi = 0, Si = "w", Ci = null, wi = "", Ti = !1, U = null, Ei, W, Di = 0, Oi = [], ki = !1, Ai = "rev", ji = null, Mi = null, Ni = null, G = (e) => N.querySelector(e), Pi = () => P?.you ?? null, Fi = (e, t, n, r = !1, i = "") => `<button class="ab ${i}" data-a="${e}" ${r ? "disabled" : ""}>${t}<span>${n}</span></button>`;
function Ii() {
	if (!P || !F) return null;
	if (R === "explore" && V >= 0) {
		let e = B[V];
		return {
			m: e.m,
			prev: V ? B[V - 1].m : P.moves[H - 1],
			before: e.before,
			after: e.after,
			cls: e.cls,
			ply: H + V + 1,
			main: !1
		};
	}
	let e = R === "explore" ? H : L;
	return e ? {
		m: P.moves[e - 1],
		prev: P.moves[e - 2],
		before: F.evals[e - 1],
		after: F.evals[e],
		cls: F.rows[e - 1].cls,
		ply: e,
		main: !0
	} : null;
}
var Li = (e) => Vt(e.m.before, e.before?.bestMoveSan);
function Ri(e) {
	let t = P.moves.length;
	return Gt({
		m: e.m,
		prev: e.prev,
		cls: e.cls ?? "Good",
		before: e.before,
		after: e.after,
		best: Li(e),
		ply: e.ply,
		seed: e.ply + P.id.length % 13,
		you: Pi(),
		opening: e.main ? F.names.slice(0, e.ply + 1).filter(Boolean).pop() ?? F.opening : F.opening,
		lastBook: e.main && e.ply === F.bookPly,
		last: e.main && e.ply === t && P.result !== "*" ? { result: P.result } : null,
		tried: !e.main
	});
}
function zi(e) {
	let t = Li(e);
	return Gt({
		m: t,
		prev: e.prev,
		cls: "Best",
		before: e.before,
		after: null,
		best: t,
		ply: e.ply,
		seed: e.ply,
		you: Pi()
	});
}
var Bi = () => {
	if (I === "ana") return W.fen;
	if (I === "drill") return U.fen;
	if (!P) return new w().fen();
	let e = Ii();
	return z === "show" && ui[di] ? ui[di].fen : z === "best" && e ? Li(e).after : R === "explore" ? V >= 0 ? B[V].m.after : P.fens[H] : P.fens[L];
};
function Vi() {
	N = document.createElement("div"), N.className = "gr", N.id = "gr", N.setAttribute("role", "dialog"), N.setAttribute("aria-label", "Game Review"), N.innerHTML = "<header class=\"hd\"></header><div class=\"ev\"><i></i><b></b></div><div class=\"coach\" aria-live=\"polite\"></div><div class=\"lines\"></div>\n<div class=\"bdw\"><div class=\"pb\" data-p=\"t\"></div><div class=\"evv\"><i></i><b></b></div><div class=\"bd\"></div><div class=\"pb\" data-p=\"b\"></div></div>\n<div class=\"strip\"></div><div class=\"oname\"></div><div class=\"list\"></div><div class=\"deskg\"></div><div class=\"acts\"></div><div class=\"nav\"></div><div class=\"tabs5\"></div><div class=\"pane\"></div><div class=\"foot\"></div>", oi = document.createElement("div"), oi.id = "review";
	let e = oi.attachShadow({ mode: "open" }), t = document.createElement("style");
	t.textContent = De, e.append(t, N), document.body.append(oi), si = new Be(G(".bd")), si.onMove = za, N.addEventListener("click", vo), addEventListener("keydown", xo, !0), So(G(".strip")), Co(G(".coach"));
}
var Hi = {
	load: "Pick a Game",
	busy: "Game Review",
	sum: "Game Review",
	rev: "Game Review",
	ana: "Analysis",
	take: "Takeaways",
	drill: "Practice"
};
function K() {
	if (!N) return;
	N.dataset.v = I === "busy" || I === "load" || I === "take" ? "sum" : I, N.classList.toggle("flip", si.flipped), N.toggleAttribute("data-l", I === "load"), ko();
	let e = I === "ana" || I === "load" || I === "busy", t = I === "load" || !Oa && (I === "sum" || I === "busy"), n = I === "drill" && U ? {
		tactics: "Puzzles",
		strategy: "Strategy",
		opening: "Opening",
		endgame: "Endgame"
	}[U.kind] : Hi[I];
	q(".hd", `<button data-a="back" aria-label="${t ? "Close" : "Back"}">${t ? E.close : E.back}</button><h1>${I === "ana" ? E.lens : ""}${n}</h1><div>${e ? "" : `<button data-a="lens" aria-label="Analysis">${E.lens}</button>`}<button data-a="gear" aria-label="Settings">${E.gear}</button></div>`), I === "rev" ? Xi() : I === "ana" ? Qa() : I === "drill" ? io() : fa();
}
var Ui = /* @__PURE__ */ new Map();
function q(e, t) {
	return Ui.get(e) === t && G(e).firstChild ? !1 : (Ui.set(e, t), G(e).innerHTML = t, !0);
}
function Wi(e, t) {
	if (!e && !t) return;
	let n = t === "½-½" ? .5 : t ? +(t === "1-0") : Zr(e), r = Qr(e, t), i = t ?? (e?.mate ? "M" + Math.abs(e.mate) : Math.abs(Xr(e) / 100).toFixed(1));
	for (let [e, t, a] of [[
		".ev",
		"X",
		r
	], [
		".evv",
		"Y",
		i
	]]) {
		let r = G(e);
		r.classList.toggle("blk", n < .5), r.children[0].style.transform = `scale${t}(${n})`, r.children[1].textContent = a;
	}
}
var Gi = (e, t) => e.map((e, n) => typeof e == "string" ? Ki(e) : t ? `<span role="button" tabindex="0" class="hi ${fi === e.h ? "on" : ""}" data-hi="${n}">${Yr(e.t)}</span>` : Yr(e.t)).join(""), Ki = (e) => Yr(e);
function qi(e) {
	let t = `${j.face ? `<button class="face" data-a="coaches" aria-label="Choose your coach">${T.coach()}</button>` : ""}<div class="bub">${e.head ? `<div class="bh">${e.mk ? Ae(e.mk) : ""}<span>${e.head}</span>${e.ev ? `<em class="${e.blk ? "blk" : ""}">${e.ev}</em>` : ""}</div>` : ""}${e.body}</div>`, n = G(".coach");
	n.classList.toggle("noface", !j.face);
	let r = () => {
		let e = G(".bub"), t = n.getBoundingClientRect().bottom - G(".ev").getBoundingClientRect().bottom - parseFloat(getComputedStyle(e).bottom) - 8, r = e.querySelector(".bt");
		e.style.maxHeight = "", e.classList.remove("t1", "t2", "t3", "t4", "t5"), r?.classList.remove("more");
		for (let n of [
			"t1",
			"t2",
			"t3",
			"t4",
			"t5"
		]) {
			if (e.offsetHeight <= t) break;
			e.classList.add(n);
		}
		e.style.maxHeight = `${Math.max(56, t)}px`, r?.classList.toggle("more", r.scrollHeight > r.clientHeight + 4);
	};
	q(".coach", t) && vi !== e.key && (G(".bub").classList.add("pop"), yi = !1, n.style.transform = "", vi = e.key, j.voice && !e.dots && Ji(G(".bub"))), matchMedia("(min-width:900px)").matches || r();
}
function Ji(e) {
	try {
		speechSynthesis.cancel();
		let t = e.cloneNode(!0);
		t.querySelectorAll("em,.bl,.bopen,.time").forEach((e) => e.remove());
		let n = Ii(), r = t.textContent ?? "";
		n && t.querySelector(".bh span") && (r = `${Yi(z === "best" ? Li(n) : n.m)} ${r.replace(/^\S+\s/, "")}`);
		let i = new SpeechSynthesisUtterance(r);
		i.rate = 1.05, i.lang = "en-US", speechSynthesis.speak(i);
	} catch {}
}
var Yi = (e) => e.san.startsWith("O-O-O") ? "Castling queenside" : e.san.startsWith("O-O") ? "Castling" : `${e.piece === "p" && !e.captured ? "" : A[e.piece] + " "}${e.captured ? "takes " : e.piece === "p" ? "" : "to "}${e.to}`;
function Xi() {
	if (!P || !F) return;
	let e = Ii(), t = e ? Li(e) : null, n = !!(e && t && t.san === e.m.san), r = R === "retry", i = R === "explore", a = j.time && e?.main && P.times[e.ply - 1] != null ? ` <span class="time">${mn(P.times[e.ply - 1])}</span>` : "", o = e ? e.after : F.evals[0], s = {
		arrows: [],
		squares: []
	}, c = null, l = e ? e.m : null, u = ni(Bi()) ?? (e?.main && e.ply === P.moves.length && !z && P.result !== "*" ? P.result.replace("1/2-1/2", "½-½") : null);
	if (!e) qi({
		body: `<div class="bt">${r ? "What would you have played instead?" : i ? "Your move! Try anything and I'll tell you what I think." : "Here we go! Use Next to visit the key moments, or move a piece to try your own ideas."}</div>`,
		key: "start" + R
	});
	else if (e.cls == null) qi({
		head: `${M(e.m, !0)}`,
		body: "<div class=\"bt\"><span class=\"dots\"><i></i><i></i><i></i></span></div>",
		key: "wait" + e.ply + e.m.san,
		dots: !0
	});
	else {
		let d = z === "best" || z === "show" && Qi === "best", f = d ? zi(e) : Ri(e), p = d ? t : e.m, m = d ? e.before : e.after;
		Zi = f, c = d || n && (e.cls === "Excellent" || e.cls === "Good") ? "Best" : e.cls;
		let h = `${M(p, !0)} ${d ? "is best" : Kt(e.cls, n)}${a}`, g = `<div class="bt ${f.toks.some((e) => typeof e != "string") ? "ch" : ""}">${Gi(f.toks, !0)}</div>`;
		if (e.main && e.ply === F.bookPly && F.opening && !z && !r && (g = g.slice(0, -6) + `<button class="bopen" data-a="opening"><u>${Yr(F.opening)}</u>${na()}</button></div>`), z === "show" ? g += `<div class="bl">${ui.map((e, t) => `${e.m.color === "w" || t === 0 ? `<span>${new w(e.m.before).moveNumber()}${e.m.color === "w" ? "." : "..."}</span>` : ""}<button data-step="${t}" class="${t === di ? "on" : ""}">${M(e.m, !0)}</button>`).join("")}</div>` : i && !z && e.after?.pv && !u && (g += `<div class="bl"><span>Best line:</span>${ta(e.m.after, e.after.pv, 4).map((e, t) => `<button data-pv="${t}">${M(e, !0)}</button>`).join("")}</div>`), qi({
			head: h,
			mk: c,
			ev: Qr(m, d ? null : u && !z ? u : null),
			blk: u === "0-1" || $r(m),
			body: g,
			key: [
				e.ply,
				p.san,
				z,
				R,
				V
			].join()
		}), z === "show" ? (o = di === ui.length - 1 ? e.after ?? e.before : di === 0 && Qi !== "best" ? e.after : Qi === "best" ? e.before : e.after, l = ui[di].m, c = null) : (o = m, z === "best" && (l = t), s = fi ?? (/coach|both/.test(j.arrows) ? f.hint : s)), !z && /best|both/.test(j.arrows) && !fi) if (i && e.after) {
			let t = Vt(e.m.after, e.after.bestMoveSan);
			t && (s = {
				...s,
				arrows: [{
					from: t.from,
					to: t.to,
					tone: "green"
				}]
			});
		} else !r && !n && t && e.cls !== "Book" && e.cls !== "Forced" && (s = {
			...s,
			arrows: [...s.arrows, {
				from: t.from,
				to: t.to,
				tone: "green"
			}]
		});
	}
	if (r && pi && ea()) {
		let e = ea();
		s = {
			arrows: pi > 1 ? [{
				from: e.from,
				to: e.to,
				tone: "green"
			}] : [],
			squares: [{
				sq: e.from,
				tone: "green"
			}]
		};
	}
	let d = {
		fen: Bi(),
		last: l,
		mark: j.badges && !r ? c : null,
		arrows: s.arrows,
		tints: s.squares.map($i),
		movable: u && !F ? null : "both"
	};
	si.set(d), Wi(o, u), ra(e), aa(), ca();
	let f = e && e.main ? L : 0, p = !!t && !n && !!e && e.cls != null && e.cls !== "Book" && e.cls !== "Forced", m = !!e && e.cls != null && e.cls !== "Book" && !ni(e.m.after) && !!(e.after?.pv || e.before?.pv), h = Fi("show", E.hand, z === "show" ? "Hide" : "Show", !m), g = Fi("best", E.best, "Best", !p || z === "best"), _ = r ? Fi("hint", E.hint, "Hint", !ea()) : i && li !== H + 1 ? Fi("undo", E.undo, "Undo", V < 0) : Fi("retry", E.retry, "Retry", i ? !1 : !p), v = z === "best" || z === "show" || i && li !== H + 1 ? "Resume" : f >= P.moves.length && !r && !i ? "Finish" : "Next";
	q(".acts", h + g + _ + `<button class="go" data-a="next">${v}</button>`), q(".nav", `<button data-a="first" aria-label="First move" ${L ? "" : "disabled"}>${E.first}</button><button data-a="prev" aria-label="Previous move">${E.left}</button><button data-a="auto" aria-label="${hi ? "Pause" : "Play"}">${hi ? E.pause : E.play}</button><button data-a="fwd" aria-label="Next move">${E.right}</button><button data-a="last" aria-label="Last move" ${L < P.moves.length ? "" : "disabled"}>${E.last}</button>`), ua(".deskg");
}
var Zi = null, Qi = "move", $i = (e) => ({
	sq: e.sq,
	color: {
		green: "#96be46",
		red: "#eb6150",
		orange: "#f5a623",
		blue: "#48c1f9"
	}[e.tone]
}), ea = () => Vt(P.fens[L], F.evals[L]?.bestMoveSan), ta = (e, t, n) => {
	let r = new w(e), i = [];
	for (let e of t.split(" ").slice(0, n)) try {
		i.push(r.move(e));
	} catch {
		break;
	}
	return i;
};
function na() {
	let e = Math.ceil(F.bookPly / 2), t = P.moves[F.bookPly];
	return t ? `Book until move ${e}. ${t.color === Pi() ? "You" : Pi() ? "Your opponent" : t.color === "w" ? "White" : "Black"} left theory with ${t.san}.` : `Book until move ${e}.`;
}
function ra(e) {
	let t = R === "explore" ? H : L, n = "", r = (e, t, n, r, i, a = "") => {
		let o = r && (ei.includes(r) || r === "Book" && t === F.bookPly - 1), s = o || r === "Inaccuracy" ? ke[r] : "";
		return `<button class="mv ${n ? "on" : ""} ${a}" ${i} ${s ? `style="color:${s}"` : ""}>${o ? Ae(r) : ""}<b>${M(e)}</b></button>`;
	}, i = (e, t = ".") => `<span>${e}${t}</span>`;
	R === "explore" && B.length ? B.forEach((e, t) => {
		n += (e.m.color === "w" || !t ? i(new w(e.m.before).moveNumber(), e.m.color === "w" ? "." : "...") : "") + r(e.m, -1, t === V, e.cls, `data-n="${t}"`, "var");
	}) : P.moves.forEach((e, a) => {
		n += (e.color === "w" || !a ? i(new w(e.before).moveNumber(), e.color === "w" ? "." : "...") : "") + r(e, a, a === t - 1, F.rows[a].cls, `data-ply="${a + 1}"`);
	});
	let a = `<button data-a="prev" aria-label="Previous move" ${t || R === "explore" ? "" : "disabled"}>${E.left}</button><div class="st"><div>${n}</div></div><button data-a="fwd" aria-label="Next move" ${t < P.moves.length || R === "explore" ? "" : "disabled"}>${E.right}</button>`, o = N.querySelector(".st>div")?.style.transform, s = q(".strip", a), c = G(".st>div");
	s && o && (c.style.transform = o);
	let l = c.querySelector(".on"), u = G(".st").clientWidth, d = c.querySelector(".mv");
	if (u) {
		let e = l ?? d;
		s && o && c.offsetWidth, e && (c.style.transform = `translateX(${(l ? u / 2 : u / 4) - e.offsetLeft - e.offsetWidth / 2}px)`);
	}
}
function ia(e, t, n, r, i = -1) {
	let a = t && (ei.includes(t) || t === "Book" && i === F.bookPly - 1), o = a || t === "Inaccuracy" ? ke[t] : "";
	return `<div><button class="mv ${n ? "on" : ""}" ${r} ${o ? `style="color:${o}"` : ""}>${a ? Ae(t) : ""}<b>${M(e)}</b></button></div>`;
}
function aa() {
	if (I !== "rev" || getComputedStyle(G(".list")).display === "none") return;
	let e = R === "explore" ? H : L, t = "", n = 0, r = () => R === "explore" && B.length ? `<div class="vr">${B.map((e, t) => `${e.m.color === "w" || !t ? `<span>${new w(e.m.before).moveNumber()}${e.m.color === "w" ? "." : "..."}</span>` : ""}<button class="mv ${t === V ? "on" : ""}" data-n="${t}"><b>${M(e.m)}</b></button>`).join("")}</div>` : z === "show" ? `<div class="vr">${ui.map((e, t) => `${e.m.color === "w" || !t ? `<span>${new w(e.m.before).moveNumber()}${e.m.color === "w" ? "." : "..."}</span>` : ""}<button class="mv ${t === di ? "on" : ""}" data-step="${t}"><b>${M(e.m)}</b></button>`).join("")}</div>` : "";
	for (let i = 0; i < P.moves.length;) {
		let a = P.moves[i], o = new w(a.before).moveNumber(), s = `<div class="lr ${n++ % 2 ? "" : "alt"}"><span>${o}.</span>`, c = i;
		a.color === "w" ? (s += ia(a, F.rows[i].cls, i === e - 1 && R !== "explore", `data-ply="${i + 1}"`, i), i++) : s += "<div></div>", P.moves[i]?.color === "b" && (s += ia(P.moves[i], F.rows[i].cls, i === e - 1 && R !== "explore", `data-ply="${i + 1}"`, i), i++), t += s + "</div>", e - 1 >= c && e - 1 < i && (t += r());
	}
	q(".list", t) && oa(".list .on");
}
function oa(e) {
	let t = N.querySelector(e), n = G(".list");
	if (!t) return;
	let r = t.getBoundingClientRect(), i = n.getBoundingClientRect();
	(r.top < i.top + 30 || r.bottom > i.bottom - 30) && (n.scrollTop += r.top - i.top - i.height / 2);
}
function sa(e) {
	let t = /^Stockfish\b/.test(e === "w" ? P.white : P.black), n = t ? T.url("engine") : Pi() === e ? T.url("you") : null;
	return n ? `<img src="${n}" alt="">` : t ? T.IC.bot : `<i style="${Me(e + "p")}"></i>`;
}
function ca() {
	if (!P || getComputedStyle(G(".pb")).display === "none") return;
	let e = Bi(), t = {};
	for (let n of e.split(" ")[0]) /[a-z]/i.test(n) && (t[n] = (t[n] ?? 0) + 1);
	let n = {
		p: 8,
		b: 2,
		n: 2,
		r: 2,
		q: 1
	}, r = {
		p: 1,
		n: 3,
		b: 3,
		r: 5,
		q: 9
	}, i = (e) => Object.keys(n).flatMap((r) => Array(Math.max(0, n[r] - (t[e === "w" ? r.toUpperCase() : r] ?? 0))).fill(r)), a = (e) => Object.keys(n).reduce((n, i) => n + r[i] * (t[e === "w" ? i.toUpperCase() : i] ?? 0), 0), o = a("w") - a("b"), s = (t) => {
		let n = t === "w" ? "b" : "w", r = t === "w" ? o : -o, a = [...Array(L).keys()].reverse().find((e) => P.moves[e].color === t), s = a == null ? null : P.clocks[a], c = t === "w" ? P.wElo : P.bElo;
		return `<div class="av">${sa(t)}</div><div>${Yr(t === "w" ? P.white : P.black)} ${c ? `<small>(${c})</small>` : ""}<div class="cap">${la(i(n), n)}${r > 0 ? `<small>+${r}</small>` : ""}</div></div>${s == null ? "" : `<div class="ck ${e.split(" ")[1] === t ? "on" : ""}">${hn(s)}</div>`}`;
	};
	q(".pb[data-p=t]", s(si.flipped ? "w" : "b")), q(".pb[data-p=b]", s(si.flipped ? "b" : "w"));
}
var la = (e, t) => [...new Set(e)].map((n) => `<span>${e.filter((e) => e === n).map(() => `<i style="background-image:var(--m${t}${n})"></i>`).join("")}</span>`).join("");
function ua(e) {
	let t = G(e);
	if (!P || !F || getComputedStyle(t).display === "none" && e === ".deskg") return;
	let n = P.moves.length, r = 1e3, i = F.evals.map((e, t) => {
		let i = t === n ? ni(P.fens[n]) : null;
		return [n ? t / n * r : 0, 100 - (i === "1-0" ? 1 : i === "0-1" ? 0 : Zr(e)) * 100];
	}), a = `M0 100L${i[0].join(" ")}`;
	for (let e = 1; e < i.length; e++) {
		let [t, n] = [i[e - 1], i[e]], r = (t[0] + n[0]) / 2;
		a += `C${r.toFixed(1)} ${t[1].toFixed(1)} ${r.toFixed(1)} ${n[1].toFixed(1)} ${n[0].toFixed(1)} ${n[1].toFixed(1)}`;
	}
	let o = F.rows.map((e, t) => ei.includes(e.cls) || t === F.bookPly - 1 ? `<div class="gd" style="left:${(t + 1) / n * 100}%;top:${Math.min(94, Math.max(6, i[t + 1][1]))}%;background:${ke[e.cls]}"></div>` : "").join(""), s = L && F.rows[L - 1] ? ke[F.rows[L - 1].cls] : "#fff", c = `<div class="graph ${e === ".pane" ? "wipe" : ""}" data-graph><svg viewBox="0 0 ${r} 100" preserveAspectRatio="none"><path d="${a}L${r} 100Z" fill="var(--evw)"/><path d="M0 50H${r}" stroke="#8e8e93" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>${o}${I === "rev" ? `<div class="gl" style="left:${L / n * 100}%;background:${s}"></div>` : ""}</div>`;
	return e === ".deskg" && q(e, c), c;
}
var da = (e) => `<div class="cr ${j.face ? "" : "noface"}">${j.face ? `<button class="face" data-a="coaches" aria-label="Choose your coach">${T.coach()}</button>` : ""}<div class="bub pop">${e}</div></div>`;
function fa() {
	let e = G(".foot");
	if (e.hidden = !1, I === "busy") {
		e.hidden = !0, q(".pane", da(`<div class="bt">${[
			"Let me take a look at your game…",
			"Checking every move with Stockfish…",
			"Almost there. Looking for the key moments…"
		][Math.min(2, Math.floor(xi * 3))]}</div><div class="pg" role="progressbar" aria-valuenow="${Math.round(xi * 100)}"><i style="transform:scaleX(${xi})"></i></div>`)), ma();
		return;
	}
	if (I === "load") {
		Ca(), ma();
		return;
	}
	if (I === "take") {
		xa();
		return;
	}
	if (!P || !F) return;
	let t = F.w, n = F.b, r = (e) => `<div><span>${Yr(e === "w" ? P.white : P.black)}</span><div class="av ${Pi() === e ? "me" : ""}">${sa(e)}</div></div>`, i = (e, t) => `<div class="pill ${t}">${e}</div>`, a = (e, t, n) => `<div class="row"><span>${e}</span>${t}<i></i>${n}</div>`, o = (e, t) => F.rows.filter((n, r) => n.cls === t && P.moves[r].color === e).length, s = (e) => `<div class="row cl"><span>${e}</span><span class="n" style="color:${ke[e]}">${o("w", e)}</span>${Ae(e)}<span class="n" style="color:${ke[e]}">${o("b", e)}</span></div>`, c = [
		"Brilliant",
		"Great",
		"Best",
		"Mistake",
		"Miss",
		"Blunder"
	], l = [
		"Brilliant",
		"Great",
		"Tricky",
		"Book",
		"Best",
		"Excellent",
		"Good",
		"Inaccuracy",
		"Mistake",
		"Miss",
		"Blunder"
	], u = (e) => e == null ? "–" : e.toFixed(1), d = (e, r) => a(r, t.phaseGrades[e] ? Ae(t.phaseGrades[e]) : "<span>–</span>", n.phaseGrades[e] ? Ae(n.phaseGrades[e]) : "<span>–</span>"), f = da(`<div class="bt">${Yr(ha())}</div>`) + ua(".pane") + `<div class="row who" style="margin-top:16px"><span>Players</span>${r("w")}<i></i>${r("b")}</div><div class="row" style="margin-top:14px"><span>Accuracy</span>${i(u(t.accuracy), "w")}<i></i>${i(u(n.accuracy), "b")}</div><div class="hr"></div>` + l.map((e) => c.includes(e) ? s(e) : `<div class="fold ${_i ? "op" : ""}"><div>${s(e)}</div></div>`).join("") + `<button class="chev ${_i ? "up" : ""}" data-a="chev" aria-label="${_i ? "Show fewer" : "Show all"} move types">${E.down}</button><div class="hr" style="margin-top:4px"></div><div class="row" style="margin:14px 0 8px"><span>Game Rating</span>${i(String(t.gameRating ?? "–"), "w")}<i></i>${i(String(n.gameRating ?? "–"), "b")}</div>` + d("opening", "Opening") + d("middlegame", "Middlegame") + d("endgame", "Endgame") + "<div class=\"hr\"></div><button class=\"sec\" data-a=\"take\">" + E.target + "Takeaways and practice</button>", p = G(".pane").scrollTop;
	q(".pane", f) && (G(".pane").scrollTop = p, bi ? G(".graph").classList.remove("wipe") : (bi = !0, pa())), q(".foot", "<button class=\"go\" data-a=\"start\">Start Review</button>"), ma();
}
function pa() {
	N.querySelectorAll(".pane .pill").forEach((e) => {
		let t = parseFloat(e.textContent);
		if (!isFinite(t)) return;
		let n = e.textContent.includes("."), r = performance.now(), i = (a) => {
			if (!e.isConnected) return;
			let o = Math.min(1, (a - r) / 700), s = 1 - (1 - o) ** 3;
			e.textContent = n ? (t * s).toFixed(1) : String(Math.round(t * s / 50) * 50), o < 1 ? requestAnimationFrame(i) : e.textContent = n ? t.toFixed(1) : String(t);
		};
		requestAnimationFrame(i);
	});
}
function ma() {
	if (!P) {
		si.set({ fen: new w().fen() });
		return;
	}
	si.set({
		fen: P.fens[I === "busy" ? 0 : L],
		last: L ? P.moves[L - 1] : null
	}), Wi(F?.evals[L] ?? null), ca();
}
function ha() {
	let e = Pi(), t = e === "b" ? F.b : F.w, n = P.result === "1-0" ? "w" : P.result === "0-1" ? "b" : null, r = t.classificationCounts, i = (e) => e[P.id.length % e.length];
	if (!e) {
		let e = (F.w.accuracy ?? 0) >= (F.b.accuracy ?? 0) ? "White" : "Black";
		return F.rows.some((e) => e.cls === "Brilliant") ? "There is a brilliant move hiding in this one. Let's find it!" : i([`${e} played the cleaner game here. Let's see why.`, "Plenty to look at in this game. Shall we?"]);
	}
	return r.Brilliant ? "You found a brilliant move in this game! I can't wait to show you." : n === e && (t.accuracy ?? 0) >= 88 ? i(["That was a really clean win. Let's enjoy it together!", "Superb game! You barely gave anything away."]) : r.Great ? i(["You had a sharp find in there. Let's take a look!", "One of your moves really stood out. Let's go through it."]) : i(n === e ? ["Well played! Let's see what made the difference.", "A win to be proud of. A few moments are worth a second look."] : n ? [
		"That one slipped away, but there's a lot to learn from it.",
		"Tough game. Let's find the turning point.",
		"Every strong player studies their losses. Ready?"
	] : ["Let's dig into this one together.", "An interesting fight. Let's look closer."]);
}
function ga() {
	let e = P, t = F, n = Si === "w" ? t.w : t.b, r = Pi() === Si ? "You" : Si === "w" ? "White" : "Black", i = t.rows.map((e, t) => t).filter((t) => e.moves[t].color === Si), a = (e) => _a(e).theme, o = [
		"mate",
		"fork",
		"pin",
		"hanging",
		"material"
	], s = (e) => e == null ? null : e >= 95 ? "Great" : e >= 90 ? "Excellent" : e >= 75 ? "Good" : e >= 60 ? "Inaccuracy" : e >= 45 ? "Mistake" : "Blunder", c = (e) => e == null ? "" : e.toFixed(0) + "%", l = (e) => ti.includes(t.rows[e].cls), u = (e) => t.rows[e].a?.phase, d = i.filter((e) => l(e) && o.includes(a(e) ?? "") || ["Brilliant", "Great"].includes(t.rows[e].cls)), f = d.filter((e) => !l(e)).length, p = d.length - f, m = va("tactics").length, h = i.filter((e) => l(e) && !d.includes(e) && u(e) !== "opening"), g = i.filter((e) => u(e) === "opening" && (l(e) || e === t.bookPly - 1 || e === t.bookPly - 2)), _ = i.filter((e) => u(e) === "endgame" && (l(e) || ei.includes(t.rows[e].cls))), v = e.moves[t.bookPly], y = t.rows.findIndex((e) => e.a?.phase === "endgame"), b = va("strategy").length, x = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`;
	return [
		{
			id: "opening",
			name: "Opening",
			grade: s(n.phaseAccuracy.opening),
			score: c(n.phaseAccuracy.opening),
			text: `${t.opening ? `${t.opening}. ` : ""}${v && t.bookPly ? `${v.color === Si ? r : r === "You" ? "Your opponent" : "The other side"} left theory on move ${Math.ceil((t.bookPly + 1) / 2)} with ${v.san}.` : ""} ${g.some(l) ? `${x(g.filter(l).length, "move")} here could be better.` : "No slips in this phase."}`,
			list: g,
			practice: t.bookPly ? "Practice opening" : null,
			n: 1
		},
		{
			id: "tactics",
			name: "Tactics",
			grade: d.length ? p === 0 ? "Great" : p <= f ? "Good" : p <= 2 ? "Inaccuracy" : "Mistake" : null,
			score: d.length ? `${f}/${d.length}` : "",
			text: d.length ? `${r} found ${f} of ${x(d.length, "tactical chance")}.${p ? " The missed ones make good practice." : " Nothing was missed!"}` : "No big tactical moments came up in this game.",
			list: d,
			practice: m ? `Practice ${x(m, "puzzle")}` : null,
			n: m
		},
		{
			id: "strategy",
			name: "Strategy",
			grade: s(n.phaseAccuracy.middlegame),
			score: c(n.phaseAccuracy.middlegame),
			text: h.length ? `${x(h.length, "quiet move")} let the position drift. Look at what each piece was doing.` : n.phaseAccuracy.middlegame == null ? "The game ended before a real middlegame." : "Solid plans all the way through the middlegame.",
			list: h,
			practice: b ? `Practice ${x(b, "position")}` : null,
			n: b
		},
		{
			id: "endgame",
			name: "Endgame",
			grade: s(n.phaseAccuracy.endgame),
			score: c(n.phaseAccuracy.endgame),
			text: y < 0 ? "This game was decided before the endgame. You can still play its final position out." : _.some(l) ? `The endgame began on move ${Math.floor(y / 2) + 1}. ${x(_.filter(l).length, "move")} could be better.` : `The endgame began on move ${Math.floor(y / 2) + 1} and was handled well.`,
			list: _,
			practice: ya() == null ? null : y < 0 ? "Play it out" : "Practice endgame",
			n: 1
		}
	];
}
var _a = (e) => (P.moves.length, Gt({
	m: P.moves[e],
	prev: P.moves[e - 1],
	cls: F.rows[e].cls,
	before: F.evals[e],
	after: F.evals[e + 1],
	best: Vt(P.fens[e], F.evals[e]?.bestMoveSan),
	ply: e + 1,
	seed: e + 1,
	you: Pi(),
	last: (e + 1, null)
}));
function va(e) {
	let t = (e) => [
		"mate",
		"fork",
		"pin",
		"hanging",
		"material"
	].includes(_a(e).theme ?? "");
	return F.rows.flatMap((n, r) => P.moves[r].color === Si && ti.includes(n.cls) && r >= F.bookPly && F.evals[r]?.bestMoveSan && t(r) === (e === "tactics") ? [{
		fen: P.fens[r],
		best: F.evals[r].bestMoveSan,
		played: P.moves[r].san,
		ply: r,
		cls: n.cls
	}] : []).slice(0, 10);
}
function ya() {
	let e = F.rows.findIndex((e) => e.a?.phase === "endgame"), t = e < 0 ? P.moves.length : e;
	for (; t > 0 && ni(P.fens[t]);) t -= 2;
	return t > 0 ? t : null;
}
var ba = null;
function xa() {
	let e = ga(), t = e.filter((e) => e.grade && [
		"Inaccuracy",
		"Mistake",
		"Blunder"
	].includes(e.grade)).map((e) => e.name.toLowerCase()), n = [...e].filter((e) => e.grade && [
		"Great",
		"Excellent",
		"Good"
	].includes(e.grade))[0], r = Pi() === Si ? "Your" : Si === "w" ? "White's" : "Black's";
	q(".pane", da(`<div class="bt">${t.length ? `${n ? `${r} ${n.name.toLowerCase()} was a strength. ` : ""}The ${t.slice(0, 2).join(" and ")} ${t.length > 1 ? "are" : "is"} worth some practice.` : "Great job overall! Here is how each part of the game went."}</div>`) + (Pi() ? "" : `<div class="seg"><button data-side="w" class="${Si === "w" ? "on" : ""}">${Yr(P.white)}</button><button data-side="b" class="${Si === "b" ? "on" : ""}">${Yr(P.black)}</button></div>`) + `<div class="tk">${e.map((e) => `<div class="tc"><h3>${e.grade ? Ae(e.grade) : ""}${e.name}<em>${e.score}</em></h3><p>${Yr(e.text)}</p>${ba === e.id && e.list.length ? `<div class="ml">${e.list.map((e) => {
		let t = _a(e);
		return `<button data-go="${e + 1}">${Ae(F.rows[e].cls)}<b>${new w(P.fens[e]).moveNumber()}${Si === "w" ? "." : "..."} ${M(P.moves[e])}</b><span>${Gi(t.toks, !1).split(". ")[0].replace(/\.$/, "")}</span>${E.right}</button>`;
	}).join("")}</div>` : ""}<div class="tb">${e.list.length ? `<button class="sm" data-topic="${e.id}">${ba === e.id ? "Hide moves" : `Review ${e.name.toLowerCase()}`}</button>` : ""}${e.practice ? `<button class="sm p" data-drill="${e.id}">${e.practice}</button>` : ""}</div></div>`).join("")}</div>`), G(".foot").hidden = !1, q(".foot", "<button class=\"go\" data-a=\"done\">Done</button><button class=\"sec\" data-a=\"new\">" + E.plus + "Review another game</button>"), ma();
}
var Sa = (e, t) => {
	let n = (e.white.username.toLowerCase() === t.toLowerCase() ? e.white : e.black).result;
	return n === "win" ? "w" : /agreed|repetition|stalemate|insufficient|50move|timevsinsufficient/.test(n) ? "d" : "l";
};
function Ca() {
	let e = Wr("chess-username") ?? "", t = G(".pane").scrollTop, n = N.querySelector("#gru")?.value ?? e, r = N.querySelector("#grp")?.value ?? "", i = (t) => Sa(t, e);
	q(".pane", da("<div class=\"bt\">Which game should we look at?</div>") + `<label class="lb" for="gru">Chess.com username</label><div style="display:grid;grid-template-columns:1fr 92px;gap:8px"><input class="fld" id="gru" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Username"><button class="sec" data-a="recent" ${Ti ? "disabled" : ""}>${Ti ? "…" : "Find"}</button></div>${wi ? `<div class="err" role="alert">${Yr(wi)}</div>` : ""}${Ci ? Ci.map((e, t) => `<button class="gm" data-gm="${t}"><i class="${i(e)}">${{
		w: "+",
		d: "=",
		l: "–"
	}[i(e)]}</i><span>${Yr(e.white.username)} vs ${Yr(e.black.username)}<small>${e.time_class[0].toUpperCase() + e.time_class.slice(1)} · ${(/* @__PURE__ */ new Date(e.end_time * 1e3)).toLocaleDateString(void 0, {
		month: "short",
		day: "numeric"
	})}</small></span></button>`).join("") || "<div class=\"err\" style=\"color:var(--mute)\">No games in the last two months.</div>" : ""}<label class="lb" for="grp">Or paste a PGN or Chess.com link</label><textarea class="fld" id="grp" placeholder="1. e4 e5 2. Nf3 …"></textarea>`), G("#gru").value = n, G("#grp").value = r, G(".pane").scrollTop = t, q(".foot", "<button class=\"go\" data-a=\"load\">Review Game</button>");
}
async function wa() {
	let e = G("#gru").value.trim();
	if (e) {
		Gr(Ur, e), Ti = !0, wi = "", Ci = null, K();
		try {
			Ci = await $t(e, { fresh: !0 });
		} catch (e) {
			wi = e instanceof Error ? e.message : "Could not load games.";
		}
		Ti = !1, I === "load" && K();
	}
}
async function Ta() {
	let e = G("#grp").value.trim();
	if (!e) {
		wi = "Pick a game above or paste one.", K();
		return;
	}
	let t = Xt(e), n = e;
	if (wi = "", t && !/\d\.\s*\S/.test(e.replace(/https?:\S+/g, "")) && (Ti = !0, K(), n = await en(t, Wr(Ur)).catch(() => null), Ti = !1, !n)) {
		wi = "Could not find that game. Enter your username first, then try the link again.", K();
		return;
	}
	Ea(n, null);
}
async function Ea(e, t) {
	let n;
	try {
		n = Fr(e, t, Wr(Ur));
	} catch (t) {
		wi = ln(e, t), I = "load", K();
		return;
	}
	J(), Vr.stop(), P = n, F = null, L = 0, R = "idle", z = null, B = [], fi = null, _i = !1, bi = !1, ba = null, vi = "", U = null, Ui.clear(), xi = 0, I = "busy", Si = n.you ?? "w", si.flip(n.you === "b"), K();
	let r = ++gi;
	Ni = await Nr(), fetch("book.json").then((e) => e.json()).then((e) => Mi = e, () => {});
	let i = null;
	try {
		i = await Lr(n, j.depth, (e) => {
			if (r === gi && I === "busy") {
				xi = Math.max(xi, e);
				let t = N?.querySelector(".pg i");
				t && (t.style.transform = `scaleX(${xi})`);
				let n = Math.floor(xi * 3);
				n !== Da && (Da = n, K());
			}
		});
	} catch {
		r === gi && (wi = "Stockfish could not start. Close other tabs or apps, then try again.", I = "load", P = null, K());
		return;
	}
	if (!i || r !== gi || !N) return;
	F = i;
	let a = n.fens.length - 1;
	F.evals[a] || (F.evals[a] = ri(n.fens[a])), I = "sum", K();
}
var Da = 0, Oa = !1, J = () => {
	clearTimeout(mi), hi = !1;
};
function ka() {
	R = "idle", z = null, B = [], V = -1, fi = null, pi = 0, ji = null, Vr.stop();
}
function Aa(e, t = !1) {
	e = Math.max(0, Math.min(P.moves.length, e)), ka();
	let n = L;
	L = e, e && e !== n && !t && ai(P.moves[e - 1]), I !== "rev" && (I = "rev"), K();
}
function ja() {
	if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
	let e = N.clientWidth, t = N.clientHeight;
	for (let n = 0; n < 46; n++) {
		let r = document.createElement("div");
		r.className = "conf", r.style.background = Object.values(ke)[n % 9], N.append(r);
		let i = e / 2 + (Math.random() - .5) * 80, a = (Math.random() - .5) * e * 1.1;
		r.animate([
			{ transform: `translate(${i}px,${t * .45}px)` },
			{
				transform: `translate(${i + a * .7}px,${t * (.05 + Math.random() * .25)}px) rotate(300deg)`,
				offset: .35,
				easing: "ease-in"
			},
			{ transform: `translate(${i + a}px,${t + 20}px) rotate(900deg)` }
		], {
			duration: 1500 + Math.random() * 900,
			easing: "ease-out"
		}).onfinish = () => r.remove();
	}
}
function Ma(e) {
	N.querySelector(".toast")?.remove();
	let t = document.createElement("div");
	t.className = "toast", t.setAttribute("role", "status"), t.textContent = e, N.append(t), setTimeout(() => t.remove(), 2200);
}
var Na = (e) => {
	let t = F.rows[e], n = P.moves[e].color;
	return e === P.moves.length - 1 ? !0 : e === F.bookPly - 1 ? j.stops.includes("Book") : j.as !== "both" && n !== (j.as === "me" ? Pi() ?? "w" : j.as) ? !1 : t.cls !== "Book" && j.stops.includes(t.cls);
};
function Pa() {
	J();
	let e = L + 1;
	for (; e < P.moves.length && !Na(e - 1);) e++;
	if (L >= P.moves.length) {
		I = "take", ba = null, ka(), K();
		return;
	}
	let t = Math.max(90, Math.min(210, 1200 / (e - L))), n = () => {
		if (!(!N || I !== "rev")) {
			if (L + 1 >= e) {
				Aa(e);
				return;
			}
			L++, si.set({
				fen: P.fens[L],
				last: P.moves[L - 1]
			}), Wi(F.evals[L]), t >= 200 && ai(P.moves[L - 1]), mi = window.setTimeout(n, t);
		}
	};
	ka(), n();
}
function Fa() {
	if (hi) {
		J(), K();
		return;
	}
	hi = !0;
	let e = () => {
		if (!(!hi || !N)) {
			if (L >= P.moves.length || I !== "rev") {
				J(), K();
				return;
			}
			Aa(L + 1), hi = !0, K(), mi = window.setTimeout(e, 1500);
		}
	};
	e();
}
function Ia(e) {
	if (J(), z === "show") {
		let t = di + e;
		if (t < 0) {
			z = Qi === "best" ? "best" : null, K();
			return;
		}
		t < ui.length && (di = t, ai(ui[di].m), K());
		return;
	}
	if (z === "best") {
		z = null, K();
		return;
	}
	if (R === "explore") {
		let t = V + e;
		t < -1 ? Aa(H) : t < B.length && (V = t, t >= 0 && ai(B[t].m), t < 0 ? Aa(H, !0) : K());
		return;
	}
	if (R === "retry") {
		Aa(li + (e > 0 ? 0 : -1));
		return;
	}
	Aa(L + e);
}
function La() {
	if (J(), z === "show") {
		z = Qi === "best" ? "best" : null, K();
		return;
	}
	let e = Ii();
	if (!e) return;
	Qi = z === "best" ? "best" : "move";
	let t = Qi === "best" ? Li(e) : e.m, n = Qi === "best" ? (e.before?.pv ?? "").split(" ").slice(1).join(" ") : e.after?.pv ?? "", r = Qi === "move" && e.cls === "Miss" && Li(e), i = r || t, a = r ? (e.before?.pv ?? "").split(" ").slice(1).join(" ") : n;
	if (ui = [{
		m: i,
		fen: i.after
	}, ...ta(i.after, a, 8).map((e) => ({
		m: e,
		fen: e.after
	}))], di = 0, z = "show", fi = null, K(), j.autoShow) {
		let e = () => {
			z !== "show" || !N || di >= ui.length - 1 || (di++, ai(ui[di].m), K(), mi = window.setTimeout(e, j.delay * 1e3));
		};
		mi = window.setTimeout(e, j.delay * 800);
	}
}
function Ra() {
	if (J(), R === "explore" && li === H + 1) {
		L = H, R = "retry", z = null, B = [], V = -1, fi = null, pi = 0, K();
		return;
	}
	let e = L;
	ka(), li = e, L = e - 1, R = "retry", ii("move"), K();
}
function za(e, t, n) {
	if (J(), I === "ana") {
		Ka(e, t, n);
		return;
	}
	if (I === "drill") {
		ao(e, t, n);
		return;
	}
	let r = Bi(), i;
	try {
		i = new w(r).move({
			from: e,
			to: t,
			promotion: n ?? "q"
		});
	} catch {
		return;
	}
	if (ai(i), R === "idle" && !z && P.moves[L]?.san === i.san) {
		Aa(L + 1, !0);
		return;
	}
	let a = Ii();
	if (R === "retry") H = L, B = [], V = -1, R = "explore";
	else if (R === "idle") {
		H = z ? L - 1 : L, li = L, z && (li = -1);
		let e = L;
		B = [], V = -1, z === "best" && a && (B = [{
			m: Li(a),
			before: a.before,
			after: null,
			cls: "Best"
		}]), z === "show" && (B = ui.slice(0, di + 1).map((e) => ({
			m: e.m,
			before: null,
			after: null,
			cls: "Good"
		}))), V = B.length - 1, R = "explore", Ba = e;
	} else z === "best" && a ? (B = B.slice(0, V), B.push({
		m: Li(a),
		before: a.before,
		after: null,
		cls: "Best"
	}), V = B.length - 1) : z === "show" ? (B = B.slice(0, V), ui.slice(0, di + 1).forEach((e) => B.push({
		m: e.m,
		before: null,
		after: null,
		cls: "Good"
	})), V = B.length - 1) : B = B.slice(0, V + 1);
	z = null, fi = null, B.push({
		m: i,
		before: null,
		after: null,
		cls: null
	}), V = B.length - 1, K(), Ha(V);
}
var Ba = 0;
async function Va(e, t) {
	return ri(e) || Hr(await Vr.ask(e, {
		depth: 17,
		pv: 3,
		ms: 1100,
		info: t ? (e) => {
			let n = Hr(e);
			n && t(n);
		} : void 0
	}));
}
async function Ha(e) {
	let t = B[e], n = t, r = t.m.before;
	if (t.before = (e ? B[e - 1].after : H <= P.moves.length ? F.evals[H] : null) ?? await Va(r), B[e] !== n) return;
	e && !B[e - 1].after && (B[e - 1].after = t.before);
	let i = await Va(t.m.after, (t) => {
		B[e] === n && V === e && !n.cls && Wi(t);
	});
	if (B[e] === n) {
		if (!i) {
			n.cls || (n.cls = "Good", K());
			return;
		}
		t.after = i, t.cls = Ua(t.m, t.before, i, H + e < F.bookPly + 1), B[e] === n && I === "rev" && K();
	}
}
function Ua(e, t, n, r) {
	if (r && Ni?.detectOpening([e.after])) return "Book";
	if (e.san.endsWith("#")) return "Best";
	let i = (t ? Tt([e], [t, n], 0)[0] : null)?.classification ?? "Good";
	return t?.bestMoveSan === e.san && ![
		"Brilliant",
		"Great",
		"Forced"
	].includes(i) ? "Best" : i;
}
function Wa() {
	Aa(li > 0 && li === H + 1 ? li : R === "explore" ? Math.max(Ba, H) : L, !0);
}
function Ga() {
	Ai = I === "ana" ? Ai : I, Di = 0;
	let e = (e, t, n) => {
		let r = {
			id: Di++,
			m: e,
			fen: n,
			up: t,
			kids: [],
			ev: null,
			ply: t ? t.ply + 1 : 0
		};
		return t?.kids.push(r), r;
	};
	Ei = e(null, null, P?.fens[0] ?? new w().fen()), W = Ei;
	let t = Ei, n = R === "explore" ? H : L;
	if (F && (Ei.ev = F.evals[0]), P?.moves.forEach((r, i) => {
		t = e(r, t, r.after), t.ev = F?.evals[i + 1] ?? null, i + 1 === n && (W = t);
	}), R === "explore" && B.length) {
		let t = W;
		B.forEach((n, r) => {
			t = t.kids.find((e) => e.m?.san === n.m.san) ?? e(n.m, t, n.m.after), r === V && (W = t);
		});
	}
	J(), Vr.stop(), ki = !1, ji = null, I = "ana", Oi = [], Ya(), K();
}
function Ka(e, t, n) {
	let r;
	try {
		r = new w(W.fen).move({
			from: e,
			to: t,
			promotion: n ?? "q"
		});
	} catch {
		return;
	}
	ai(r), qa(r), ji && new w(W.fen).turn() === ji && Ja();
}
function qa(e) {
	let t = W.kids.find((t) => t.m.san === e.san);
	if (t) W = t;
	else {
		let t = {
			id: Di++,
			m: e,
			fen: e.after,
			up: W,
			kids: [],
			ev: null,
			ply: W.ply + 1
		};
		W.kids.push(t), W = t;
	}
	Oi = [], Ya(), K();
}
async function Ja() {
	let e = W;
	if (await new Promise((e) => setTimeout(e, 450)), W !== e || I !== "ana" || ni(e.fen)) return;
	let t = await Vr.ask(e.fen, {
		depth: 12,
		ms: 500
	});
	if (W !== e || !t[0]?.san[0]) return;
	let n = new w(e.fen).move(t[0].san[0]);
	ai(n), qa(n);
}
function Ya() {
	let e = W, t = ri(e.fen);
	if (t) {
		e.ev = t, Oi = [], Vr.stop();
		return;
	}
	Vr.ask(e.fen, {
		depth: 22,
		pv: 3,
		ms: 4e3,
		info: (t) => {
			W === e && I === "ana" && (Oi = t, e.ev = Hr(t), Za());
		}
	}).then((t) => {
		t.length && W === e && I === "ana" && (Oi = t, e.ev = Hr(t), Za());
	});
}
var Xa = (e) => {
	e && (e.m && e !== W && ai(e.m), W = e, Oi = [], Ya(), K());
};
function Za() {
	let e = ni(W.fen), t = new w(W.fen).moveNumber(), n = W.fen.split(" ")[1] === "w";
	Wi(W.ev, e), q(".lines", e ? `<div class="ln"><em>${e}</em><div>${e === "½-½" ? "Draw" : "Checkmate"}</div></div>` : [0, 1].map((e) => {
		let r = Oi[e];
		if (!r) return "<div class=\"ln\"><em>…</em><div></div></div>";
		let i = Hr([r]);
		return `<div class="ln"><em class="${$r(i) ? "blk" : ""}">${Qr(i)}</em><div>${r.san.map((r, i) => `${(i + +!n) % 2 == 0 || !i ? `<span>${t + Math.floor((i + +!n) / 2)}${(i + +!n) % 2 ? "..." : "."}</span>` : ""}<button data-line="${e},${i}">${M({
			san: r,
			color: i % 2 == 0 === n ? "w" : "b"
		})}</button>`).join("")}</div></div>`;
	}).join(""));
	let r = Oi[0]?.uci[0], i = r && j.arrows !== "off" && !ji ? [{
		from: r.slice(0, 2),
		to: r.slice(2, 4),
		tone: "green"
	}] : [];
	si.set({
		fen: W.fen,
		last: W.m,
		arrows: i,
		movable: ji ? ji === "w" ? "b" : "w" : "both"
	});
}
function Qa() {
	Za(), ca();
	let e = "";
	for (let t = W; t && !e; t = t.up) e = Ni?.detectOpening([t.fen])?.opening.name ?? "";
	if (q(".oname", Yr(e || "Starting Position")), ki) $a();
	else {
		let e = (e) => F && e.ply <= P.moves.length && P.moves[e.ply - 1] === e.m ? F.rows[e.ply - 1].cls : null, t = (t) => {
			let n = e(t), r = n ? t.ply - 1 : -1;
			return ia(t.m, n, t === W, `data-t="${t.id}"`, r);
		}, n = (e) => {
			let t = "", r = e, i = !0;
			for (; r;) {
				let e = r.m;
				t += `${e.color === "w" || i ? `<span>${new w(e.before).moveNumber()}${e.color === "w" ? "." : "..."}</span>` : ""}<button class="mv ${r === W ? "on" : ""}" data-t="${r.id}"><b>${M(e)}</b></button>`, i = !1;
				let [a, ...o] = r.kids;
				o.forEach((e) => {
					t += `(${n(e)})`;
				}), r = a;
			}
			return t;
		}, r = "", i = Ei.kids[0], a = 0, o = (e) => e.kids.slice(1).map((e) => `<div class="vr">${n(e)}</div>`).join("");
		for (; i;) {
			let e = i.m, n = `<div class="lr ${a++ % 2 ? "" : "alt"}"><span>${new w(e.before).moveNumber()}.</span>`, s = o(i.up);
			if (e.color === "w") {
				n += t(i);
				let e = i.kids[0];
				e ? (n += t(e), s += o(i), i = e.kids[0]) : i = void 0;
			} else n += "<div></div>" + t(i), i = i.kids[0];
			r += n + "</div>" + s;
		}
		q(".list", r || "<div class=\"oname\" style=\"padding-top:18px;height:auto\">Move a piece to begin.</div>") && oa(".list .on");
	}
	q(".tabs5", Fi("options", E.menu, "Options") + Fi("explore", E.compass, "Explore", !1, ki ? "gold" : "") + `<button class="go" data-a="toreview" aria-label="Back to review">${E.best}</button>` + Fi("tback", E.left, "Back", !W.up) + Fi("tfwd", E.right, "Forward", !W.kids.length));
}
function $a() {
	let e = new w(W.fen), t = W.fen.split(" ").slice(0, 4).join(" "), n = W.fen.split(" ").slice(0, 3).join(" ") + " -", r = Mi?.[t]?.[2] ?? Mi?.[n]?.[2] ?? {}, i = Object.values(r).reduce((e, t) => e + t, 0), a = e.moves({ verbose: !0 }).map((e) => ({
		m: e,
		n: r[e.san] ?? 0,
		nm: Ni?.detectOpening([e.after])?.opening.name ?? ""
	})).filter((e) => e.n || e.nm).sort((e, t) => t.n - e.n);
	q(".list", a.length ? a.map((e) => `<button class="ex" data-ex="${Yr(e.m.san)}"><b>${M(e.m)}</b><span>${Yr(e.nm)}</span><em>${i && e.n ? Math.max(1, Math.round(e.n / i * 100)) + "%" : ""}</em></button>`).join("") : "<div class=\"oname\" style=\"padding-top:18px;height:auto\">No known openings from this position.</div>");
}
function eo(e) {
	J(), Vr.stop();
	let t = Si;
	si.flip(t === "b");
	let n = (n) => ({
		kind: e,
		list: [],
		i: 0,
		fen: "",
		prev: null,
		state: "ask",
		say: [],
		head: "",
		mk: null,
		hint: 0,
		you: t,
		ev: null,
		line: [],
		solved: 0,
		start: "",
		...n
	});
	if (e === "opening") U = n({
		fen: P.fens[0],
		start: P.fens[0],
		say: [`Let's replay the ${F.opening ?? "opening"}. Play a book move for ${t === "w" ? "White" : "Black"}, and I'll answer for the other side.`]
	});
	else if (e === "endgame") {
		let e = ya();
		U = n({
			fen: P.fens[e],
			start: P.fens[e],
			ev: F.evals[e],
			prev: P.moves[e - 1] ?? null,
			say: [to(F.evals[e], t)]
		});
	} else U = n({ list: va(e) }), no(0);
	I = "drill", vi = "", K(), (U.kind === "opening" || U.kind === "endgame") && oo();
}
var to = (e, t) => {
	let n = Xr(e) * (t === "w" ? 1 : -1);
	return n > 150 ? "You're winning here. Play it out against me and bring it home!" : n < -150 ? "This one is hard to hold. See how long you can make me work for it." : "This is balanced. Try to outplay me from here!";
};
function no(e) {
	let t = U, n = t.list[e];
	Object.assign(t, {
		i: e,
		fen: n.fen,
		prev: P.moves[n.ply - 1] ?? null,
		state: "ask",
		head: "",
		mk: null,
		hint: 0,
		ev: F.evals[n.ply],
		arrows: [],
		say: [`${t.kind === "tactics" ? ro([
			"There was something good here. Can you find it?",
			"What's the strongest move?",
			"Look for checks, captures and threats."
		], e) : ro(["What would improve the position most?", "Find the better plan here."], e)} ${n.played ? `In the game, ${n.played} was played.` : ""}`]
	});
}
var ro = (e, t) => e[t % e.length];
function io() {
	let e = U, t = e.kind === "tactics" || e.kind === "strategy", n = ni(e.fen), r = e.list.length;
	qi({
		head: e.head || void 0,
		mk: e.mk,
		body: `<div class="bt">${Gi(e.say, !1)}</div>`,
		key: `d${e.i}${e.state}${e.head}${e.line.length}`
	});
	let i = t ? Vt(e.fen, e.list[e.i].best) : null, a = e.arrows ?? [], o = e.hint && i ? [$i({
		sq: i.from,
		tone: "green"
	})] : [];
	si.set({
		fen: e.fen,
		last: e.prev,
		mark: e.state === "right" ? "Right" : e.state === "wrong" ? "Wrong" : null,
		arrows: e.hint > 1 && i ? [{
			from: i.from,
			to: i.to,
			tone: "green"
		}] : a,
		tints: o,
		movable: e.state === "ask" && !n ? e.you : null
	}), Wi(e.ev, n), ca(), q(".strip", `<span></span><div style="text-align:center;color:var(--t2);font-weight:600">${t ? `${e.i + 1} of ${r}<div style="display:flex;gap:6px;justify-content:center;margin-top:9px">${e.list.map((t, n) => `<i style="width:${n === e.i ? 20 : 8}px;height:8px;border-radius:4px;background:${n < e.i || n === e.i && e.state === "right" ? "var(--g)" : n === e.i ? "var(--ink)" : "var(--raise)"};transition:.25s"></i>`).join("")}</div>` : `${e.you === "w" ? "You are White" : "You are Black"}${e.line.length ? ` · ${Math.ceil(e.line.length / 2)} move${e.line.length > 2 ? "s" : ""}` : ""}`}</div><span></span>`);
	let s = e.i === r - 1;
	q(".acts", t ? Fi("dhint", E.hint, "Hint", e.state !== "ask" || e.hint > 1) + Fi("dsolve", E.hand, "Solution", e.state === "right" || e.state === "shown") + Fi("dagain", E.retry, "Retry", e.state === "ask") + `<button class="go" data-a="dnext">${s ? "Finish" : "Next"}</button>` : Fi("dhint2", E.hint, "Hint", e.state !== "ask") + Fi("dundo", E.undo, "Undo", e.line.length < 2 || e.state === "wait") + Fi("drestart", E.retry, "Restart") + "<button class=\"go\" data-a=\"dend\">Finish</button>");
}
function ao(e, t, n) {
	let r = U, i;
	try {
		i = new w(r.fen).move({
			from: e,
			to: t,
			promotion: n ?? "q"
		});
	} catch {
		return;
	}
	if (ai(i), r.arrows = [], r.kind === "opening") {
		let e = Ni?.detectOpening([i.after])?.opening.name, t = Ni && new w(r.fen).moves({ verbose: !0 }).filter((e) => Ni.detectOpening([e.after]));
		if (!e) {
			r.state = "wrong";
			let e = t?.[0];
			r.prev = i, r.fen = i.after, r.head = `${M(i, !0)} leaves the book`, r.mk = "Wrong", r.say = [e ? `Theory continues with ${t.slice(0, 3).map((e) => e.san).join(" or ")}. Try again!` : "That's the end of the line here. Well done!"], K(), setTimeout(() => {
				U === r && r.state === "wrong" && (r.fen = i.before, r.prev = r.line[r.line.length - 1] ?? null, r.state = "ask", r.head = "", r.mk = null, K());
			}, 1900);
			return;
		}
		r.fen = i.after, r.prev = i, r.line.push(i), r.head = `${M(i, !0)} is a book move`, r.mk = "Book", r.say = [`${e}.`], r.state = "wait", K(), oo();
		return;
	}
	if (r.kind === "endgame") {
		r.fen = i.after, r.prev = i, r.line.push(i), r.state = "wait", r.head = "", r.mk = null;
		let e = r.ev;
		r.say = ["Let me think…"], K(), so(i, e);
		return;
	}
	let a = r.list[r.i], o = i.san === a.best || i.san.endsWith("#");
	r.fen = i.after, r.prev = i;
	let s = (e, t) => {
		r.state = "right", r.hint < 2 && r.solved++, r.head = `${M(i, !0)} is ${t ? "correct!" : "good too!"}`, r.mk = "Right", r.say = e, ii("right"), K();
	};
	if (o) {
		let e = zt(i, P.moves[a.ply - 1])[0];
		s(e && e.kind !== "improve" ? e.ing[0] : ["That's the move Stockfish likes most. Nicely spotted!"], !0);
		return;
	}
	r.state = "wait", r.head = `${M(i, !0)}`, r.say = ["Let me check that…"], K(), Va(i.after).then((e) => {
		if (U !== r || r.state !== "wait") return;
		r.ev = e ?? r.ev;
		let t = r.you === "w" ? 1 : -1, n = Qe(t * Xr(F.evals[a.ply])) - Qe(t * Xr(e));
		if (e && n <= 2) {
			s([`Stockfish slightly prefers ${a.best}, but this works just as well.`], !1);
			return;
		}
		r.state = "wrong", r.head = `${M(i, !0)} isn't it`, r.mk = "Wrong", ii("wrong");
		let o = e && Vt(i.after, e.bestMoveSan);
		r.arrows = o ? [{
			from: o.from,
			to: o.to,
			tone: "red"
		}] : [], r.say = [i.san === a.played ? "That's what happened in the game. Look for something stronger!" : o ? `The reply ${o.san} is a problem. Give it another try!` : "Give it another try!"], K();
	});
}
function oo() {
	let e = U;
	if (new w(e.fen).turn() === e.you) return;
	if (e.kind === "endgame") {
		e.state = "wait", K(), so(null, e.ev);
		return;
	}
	e.state = "wait";
	let t = e.fen;
	setTimeout(() => {
		if (U !== e || e.fen !== t || !Ni) return;
		let n = P.moves[e.line.length], r = new w(t).moves({ verbose: !0 }).filter((e) => Ni.detectOpening([e.after])), i = e.line.every((e, t) => e.san === P.moves[t]?.san) && n && r.some((e) => e.san === n.san) ? r.find((e) => e.san === n.san) : r[Math.floor(Math.random() * r.length)];
		if (!i) {
			e.state = "done", e.head = "Well done!", e.mk = "Right", e.say = [`You know ${Math.ceil(e.line.length / 2)} moves of theory here. That's where the book ends.`], K();
			return;
		}
		ai(i), e.fen = i.after, e.prev = i, e.line.push(i), new w(e.fen).moves({ verbose: !0 }).some((e) => Ni.detectOpening([e.after])) ? (e.state = "ask", e.head = `${M(i, !0)} is a book move`, e.mk = "Book", e.say = [`${Ni.detectOpening([i.after]).opening.name}. Your turn!`]) : (e.state = "done", e.head = "Well done!", e.mk = "Right", e.say = [`That's all of the known theory in the ${Ni.detectOpening([i.after]).opening.name}.`]), K();
	}, 650);
}
async function so(e, t) {
	let n = U, r = n.fen, i = () => {
		let e = ni(n.fen);
		if (!e) return !1;
		n.state = "done";
		let t = e === (n.you === "w" ? "1-0" : "0-1");
		return n.head = e === "½-½" ? "Draw" : t ? "You won!" : "Checkmate", n.mk = t ? "Right" : null, n.say = [t ? "Excellent technique. You turned it into a full point!" : e === "½-½" ? "A draw. Sometimes that's a great result!" : "I got you this time. Press Restart to try again."], t && ja(), K(), !0;
	};
	if (i()) return;
	let a = await Vr.ask(r, {
		depth: 16,
		pv: 1,
		ms: 900
	});
	if (U !== n || n.fen !== r || !a[0]?.san[0]) return;
	let o = Hr(a), s = ["Your turn."], c = null;
	e && t && o && (c = Ua(e, t, o, !1), s = Gt({
		m: e,
		cls: c,
		before: t,
		after: o,
		best: Vt(e.before, t.bestMoveSan),
		ply: 60 + n.line.length,
		seed: n.line.length,
		you: n.you,
		tried: !0
	}).toks);
	let l = new w(r).move(a[0].san[0]);
	ai(l), n.fen = l.after, n.prev = l, n.line.push(l), n.ev = o, !i() && (n.head = e && c ? `${M(e, !0)} ${Kt(c, c === "Best")}` : "", n.mk = c, n.say = s, n.state = "ask", K(), Va(n.fen).then((e) => {
		e && U === n && n.fen === l.after && (n.ev = e, Wi(e));
	}));
}
function co(e, t, n = {}) {
	let r = N.querySelector(".shade"), i = r && r.dataset.id === n.id ? r.querySelector(".sheet").scrollTop : 0, a = r?.dataset.id === n.id && !!r;
	if (r || (r = document.createElement("div"), r.className = "shade", N.append(r), ko()), r.dataset.id = n.id ?? "", r.innerHTML = `<div class="sheet ${n.full ? "full" : ""}" role="dialog" aria-modal="true" aria-label="${e}"><h2 class="${n.big ? "big" : ""}"><span>${e}</span><button data-a="x" aria-label="Close">${E.close}</button></h2>${t}</div>`, a) {
		let e = r.querySelector(".sheet");
		e.style.animation = "none", e.scrollTop = i;
	} else {
		let e = r.querySelector(".sheet");
		e.tabIndex = -1, e.focus({ preventScroll: !0 });
	}
}
var lo = () => {
	N.querySelector(".shade")?.remove(), ko();
};
function uo() {
	let e = (e, t) => `<button class="set" role="switch" aria-checked="${j[e]}" data-tg="${e}">${t}<span class="tg"></span></button>`, t = (e, t, n) => `<label class="set">${t}<em>${n.find((t) => String(t[0]) === String(j[e]))?.[1] ?? ""}${E.sort}</em><select data-sel="${e}">${n.map((t) => `<option value="${t[0]}" ${String(t[0]) === String(j[e]) ? "selected" : ""}>${t[1]}</option>`).join("")}</select></label>`;
	co("Settings", e("voice", "Voice") + e("face", "Show Coach Avatar") + t("arrows", "Arrows", [
		["coach", "Coach's Arrows"],
		["best", "Best Move"],
		["both", "Coach's Arrows + Best Move"],
		["off", "Off"]
	]) + t("as", "Reviewing as", [
		["both", "Both"],
		["me", "Myself"],
		["w", "White"],
		["b", "Black"]
	]) + t("bar", "Eval Bar Location", [["top", "Top"], ["off", "Off"]]) + "<div class=\"set\">Chess Engine<em>Stockfish 19</em></div>" + t("depth", "Strength", [
		[12, "Fast"],
		[15, "Standard"],
		[18, "Deep"]
	]) + e("badges", "Show Move Classification On Board") + e("autoShow", "Autoplay Show Moves") + t("delay", "Delay Between Moves", [
		[.5, "0.5 seconds"],
		[1, "1 second"],
		[2, "2 seconds"],
		[3, "3 seconds"]
	]) + e("time", "Show Time Spent On Move") + `<button class="set" role="switch" aria-checked="${T.L.sound}" data-snd>Sound<span class="tg"></span></button><button class="set" data-a="custom">Customize<em>${E.right}</em></button><button class="set" data-a="stops">Pause On<em>${j.stops.length} types${E.right}</em></button><button class="set" data-a="coaches">Coach and Size<em>${E.right}</em></button>`, {
		full: !0,
		id: "set"
	});
}
var fo = [
	"Book",
	"Brilliant",
	"Great",
	"Tricky",
	"Best",
	"Excellent",
	"Good",
	"Inaccuracy",
	"Mistake",
	"Miss",
	"Blunder"
], po = () => co("Pause On", fo.map((e) => `<button class="set" role="switch" aria-checked="${j.stops.includes(e)}" data-stop="${e}"><span style="display:flex;gap:12px;align-items:center;flex:1">${Ae(e)}${e === "Book" ? "Last Book Move" : e}</span><span class="tg"></span></button>`).join(""), {
	full: !0,
	id: "stops"
}), mo = () => {
	lo(), T.open("coach");
}, ho = () => co("Options", `<button class="opt" data-a="flip">${E.flip}Flip board</button><button class="opt" data-a="reset">${E.retry}Reset analysis</button><button class="opt" data-a="bot">${E.bot}${ji ? "Stop playing Stockfish" : "Finish vs Stockfish"}</button><button class="opt" data-a="share">${E.share}Share game</button><button class="opt" data-a="new">${E.plus}Load another game</button>`, { id: "opt" });
async function go() {
	let e = P.pgn;
	lo();
	try {
		navigator.share && matchMedia("(pointer:coarse)").matches ? await navigator.share({
			title: `${P.white} vs ${P.black}`,
			text: e
		}) : (await navigator.clipboard.writeText(e), Ma("Game copied"));
	} catch {}
}
var _o = {
	custom: () => {
		lo(), T.open();
	},
	back: () => {
		I === "sum" || I === "load" || I === "busy" ? I === "load" && P && F && !Oa ? (I = "sum", K()) : I !== "load" && Oa ? (gi++, Rr(), P = null, F = null, I = "load", K()) : Do() : I === "rev" ? R !== "idle" || z ? Wa() : (J(), ka(), I = "sum", K()) : I === "ana" ? (Vr.stop(), ka(), I = Ai === "drill" ? "take" : Ai, K()) : I === "drill" ? (Vr.stop(), U = null, si.flip(Pi() === "b"), I = "take", K()) : (I = "sum", K());
	},
	lens: Ga,
	gear: uo,
	start: () => {
		ka(), L = 0, I = "rev", K(), j.auto ? Fa() : mi = window.setTimeout(() => {
			I === "rev" && L === 0 && R === "idle" && Pa();
		}, 350);
	},
	chev: () => {
		_i = !_i;
		let e = G(".pane").scrollTop;
		N.querySelectorAll(".fold").forEach((e) => e.classList.toggle("op", _i)), G(".chev").classList.toggle("up", _i), G(".chev").setAttribute("aria-label", _i ? "Show fewer move types" : "Show all move types"), G(".pane").scrollTop = e, Ui.delete(".pane");
	},
	take: () => {
		I = "take", K(), G(".pane").scrollTop = 0;
	},
	done: () => Do(),
	new: () => {
		lo(), J(), Vr.stop(), I = "load", wi = "", K();
	},
	next: () => {
		if (z || R === "explore" && li !== H + 1) R === "explore" && z ? (z = null, K()) : Wa();
		else if (R === "retry" || R === "explore") {
			let e = li;
			ka(), L = e, Pa();
		} else Pa();
	},
	show: La,
	best: () => {
		J(), z = "best", fi = null;
		let e = Ii();
		e && ai(Li(e)), K();
	},
	retry: Ra,
	hint: () => {
		pi = Math.min(2, pi + 1), K();
	},
	undo: () => {
		B = B.slice(0, V), V--, Vr.stop(), ii("move"), V < 0 ? Aa(Ba, !0) : K();
	},
	prev: () => Ia(-1),
	fwd: () => Ia(1),
	first: () => {
		J(), Aa(0);
	},
	last: () => {
		J(), Aa(P.moves.length);
	},
	auto: Fa,
	opening: () => {
		Ga(), ki = !0, K();
	},
	coaches: mo,
	stops: po,
	x: () => {
		lo(), K();
	},
	options: ho,
	flip: () => {
		si.flip(), lo(), Ui.delete(".pb[data-p=t]"), K();
	},
	reset: () => {
		lo(), R = "idle", B = [];
		let e = W.ply;
		Ga();
		let t = Ei;
		for (; t.kids[0] && t.ply < e;) t = t.kids[0];
		Xa(t);
	},
	share: () => void go(),
	bot: () => {
		lo(), ji = ji ? null : new w(W.fen).turn() === "w" ? "b" : "w", Ma(ji ? `You play ${ji === "w" ? "Black" : "White"} from here` : "Free analysis"), K();
	},
	explore: () => {
		ki = !ki, K();
	},
	toreview: () => {
		let e = Math.min(W.ply, P?.moves.length ?? 0), t = W;
		for (; t.up && P?.moves[t.ply - 1] !== t.m;) t = t.up;
		Vr.stop(), F && (ka(), Aa(t.up || !e ? t.ply : 0, !0));
	},
	tback: () => Xa(W.up),
	tfwd: () => Xa(W.kids[0]),
	recent: () => void wa(),
	load: () => void Ta(),
	dhint: () => {
		U.hint++, K();
	},
	dsolve: () => {
		let e = U, t = e.list[e.i], n = Vt(t.fen, t.best);
		Object.assign(e, {
			fen: n.after,
			prev: n,
			state: "shown",
			head: `${M(n, !0)} is best`,
			mk: "Best",
			say: zt(n, P.moves[t.ply - 1])[0].ing[0],
			hint: 0,
			arrows: []
		}), ai(n), K();
	},
	dagain: () => {
		no(U.i), K();
	},
	dnext: () => {
		let e = U;
		if (e.i < e.list.length - 1) no(e.i + 1), K();
		else {
			let t = e.solved;
			t === e.list.length && ja(), Ma(`${t} of ${e.list.length} solved`), _o.back();
		}
	},
	dhint2: () => {
		let e = U;
		if (e.kind === "opening") {
			e.arrows = new w(e.fen).moves({ verbose: !0 }).filter((e) => Ni.detectOpening([e.after])).slice(0, 3).map((e) => ({
				from: e.from,
				to: e.to,
				tone: "green"
			})), K();
			return;
		}
		let t = e.fen;
		Va(t).then((n) => {
			let r = n && Vt(t, n.bestMoveSan);
			r && U === e && e.fen === t && (e.arrows = [{
				from: r.from,
				to: r.to,
				tone: "green"
			}], K());
		});
	},
	dundo: () => {
		let e = U, t = new w(e.fen).turn() === e.you ? 2 : 1;
		e.line.splice(-t);
		let n = e.line[e.line.length - 1];
		e.fen = n?.after ?? e.start, e.prev = n ?? null, Object.assign(e, {
			state: "ask",
			head: "",
			mk: null,
			say: ["Take another try from here."],
			arrows: []
		}), Vr.stop(), K(), new w(e.fen).turn() !== e.you && oo();
	},
	drestart: () => {
		Vr.stop(), eo(U.kind);
	},
	dend: () => _o.back()
};
function vo(e) {
	let t = e.target;
	if (t.classList.contains("shade")) {
		lo(), K();
		return;
	}
	let n = t.closest("[data-graph]");
	if (n && P && F) {
		let t = n.getBoundingClientRect();
		J(), Aa(Math.round(Math.min(1, Math.max(0, (e.clientX - t.left) / t.width)) * P.moves.length));
		return;
	}
	let r = t.closest("button,[data-hi]");
	if (!r || r.disabled) return;
	let i = r.dataset;
	if (i.a) /^(gear|coaches|options)$/.test(i.a) && J(), _o[i.a]?.();
	else if (i.ply) J(), Aa(+i.ply);
	else if (i.n) V = +i.n, ai(B[V].m), z = null, K();
	else if (i.step) J(), di = +i.step, ai(ui[di].m), K();
	else if (i.pv) {
		let e = Ii(), t = ta(e.m.after, e.after.pv, +i.pv + 1);
		B = B.slice(0, V + 1), t.forEach((e) => B.push({
			m: e,
			before: null,
			after: null,
			cls: null
		}));
		let n = V + 1;
		V = B.length - 1, ai(t[t.length - 1]);
		for (let e = n; e < V; e++) B[e].cls = "Best";
		K(), Ha(V);
	} else if (i.hi) {
		let e = Zi?.toks[+i.hi];
		e && typeof e != "string" && (fi = fi === e.h ? null : e.h, K());
	} else if (i.side) Si = i.side, ba = null, K();
	else if (i.topic) ba = ba === i.topic ? null : i.topic, K();
	else if (i.go) Aa(+i.go);
	else if (i.drill) eo(i.drill);
	else if (i.t) {
		let e = (t) => {
			if (t.id === +i.t) return t;
			for (let n of t.kids) {
				let t = e(n);
				if (t) return t;
			}
			return null;
		};
		Xa(e(Ei));
	} else if (i.line) {
		let [e, t] = i.line.split(",").map(Number), n = Oi[e].san.slice(0, t + 1);
		for (let e of n) {
			let t = new w(W.fen).move(e), n = W.kids.find((e) => e.m.san === t.san);
			if (n) W = n;
			else {
				let e = {
					id: Di++,
					m: t,
					fen: t.after,
					up: W,
					kids: [],
					ev: null,
					ply: W.ply + 1
				};
				W.kids.push(e), W = e;
			}
		}
		ai(W.m), Oi = [], Ya(), K();
	} else if (i.ex) {
		let e = new w(W.fen).move(i.ex);
		ai(e), qa(e);
	} else if (i.gm) {
		let e = Ci[+i.gm], t = (Wr("chess-username") ?? "").toLowerCase();
		Ea(e.pgn, e.white.username.toLowerCase() === t ? "w" : "b");
	} else if (i.tg) {
		let e = i.tg;
		if (j[e] = !j[e], Jr(), e === "voice" && !j.voice) try {
			speechSynthesis.cancel();
		} catch {}
		uo(), yo();
	} else "snd" in i ? (T.set({ sound: !T.L.sound }), uo()) : i.stop && (j.stops = j.stops.includes(i.stop) ? j.stops.filter((e) => e !== i.stop) : [...j.stops, i.stop], Jr(), po());
}
function yo() {
	G(".ev").style.visibility = j.bar === "off" ? "hidden" : "", P && F && K();
}
function bo(e) {
	let t = e.target, n = t.dataset?.sel;
	if (n) {
		if (j[n] = typeof Kr[n] == "number" ? +t.value : t.value, Jr(), n === "depth" && P) {
			lo(), Ea(P.pgn, P.you);
			return;
		}
		uo(), yo();
	}
}
function xo(e) {
	if (!N || T.isOpen() || e.metaKey || e.ctrlKey || e.altKey) return;
	let t = e.composedPath()[0];
	if (/INPUT|TEXTAREA|SELECT/.test(t.tagName) && e.key !== "Escape") return;
	let n = N.querySelector(".shade");
	if (e.key === "Escape") {
		e.preventDefault(), e.stopPropagation(), n ? (lo(), K()) : _o.back();
		return;
	}
	if (n) return;
	let r = e.key;
	if (e.stopPropagation(), I === "rev") {
		if (r === "ArrowLeft") Ia(-1);
		else if (r === "ArrowRight") Ia(1);
		else if (r === "ArrowUp") _o.first();
		else if (r === "ArrowDown") _o.last();
		else if (r === " " && t.tagName !== "BUTTON") _o.next();
		else return;
		e.preventDefault();
	} else if (I === "ana") {
		if (r === "ArrowLeft") Xa(W.up);
		else if (r === "ArrowRight") Xa(W.kids[0]);
		else return;
		e.preventDefault();
	}
}
function So(e) {
	let t = 0, n = 0, r = !1, i = !1;
	e.addEventListener("pointerdown", (e) => {
		I === "rev" && (r = !0, i = !1, t = e.clientX, n = 0);
	}), addEventListener("pointermove", (e) => {
		if (!(!r || !N)) for (n += e.clientX - t, t = e.clientX; Math.abs(n) > 46;) i = !0, Ia(n > 0 ? -1 : 1), n -= Math.sign(n) * 46;
	}), addEventListener("pointerup", () => {
		r = !1;
	}), addEventListener("pointercancel", () => {
		r = !1;
	}), e.addEventListener("click", (e) => {
		i &&= (e.stopPropagation(), !1);
	}, !0);
}
function Co(e) {
	let t = 0, n = !1, r = 0;
	e.addEventListener("pointerdown", (i) => {
		!i.target.closest(".bub") || matchMedia("(min-width:900px)").matches || (n = !0, t = i.clientY, r = 0, e.style.transition = "none");
	}), addEventListener("pointermove", (i) => {
		if (!n || !N) return;
		r = i.clientY - t;
		let a = G(".bub").offsetHeight - 24;
		e.style.transform = `translateY(${Math.max(0, Math.min(a, (yi ? a : 0) + r))}px)`;
	});
	let i = () => {
		!n || !N || (n = !1, e.style.transition = "", Math.abs(r) > 24 ? yi = r > 0 : yi && Math.abs(r) < 5 && (yi = !1), e.style.transform = yi ? `translateY(${G(".bub").offsetHeight - 24}px)` : "");
	};
	addEventListener("pointerup", i), addEventListener("pointercancel", i);
}
function wo(e = {}) {
	N || (Oa = !e.pgn, ci = e.onClose, Ui.clear(), vi = "", Vi(), si.dots = e.dots ?? !0, si.coords = e.coords ?? !0, N.addEventListener("change", bo), addEventListener("resize", Eo), addEventListener("look", To), G(".ev").style.visibility = j.bar === "off" ? "hidden" : "", vr(), e.pgn ? Ea(e.pgn, e.you ?? null) : (P = null, F = null, I = "load", wi = "", K(), e.load && Wr("chess-username") && !Ci && wa()), N.tabIndex = -1, N.focus({ preventScroll: !0 }));
}
var To = () => {
	if (!N) return;
	Ui.clear(), si.redraw();
	let e = N.querySelector(".shade");
	K(), e && N.append(e);
}, Eo = () => {
	N && (Ui.delete(".strip"), K());
};
function Do() {
	if (!N) return;
	J(), gi++, Rr(), Vr.kill();
	try {
		speechSynthesis.cancel();
	} catch {}
	let e = N, t = oi;
	N = null, ko(), removeEventListener("look", To), removeEventListener("keydown", xo, !0), removeEventListener("resize", Eo), e.classList.add("bye"), setTimeout(() => t.remove(), 240), ci?.();
}
var Oo = () => !!N, ko = () => {
	let e = document.documentElement.dataset;
	N ? e.rv = N.querySelector(".shade") ? "sheet" : I : delete e.rv;
};
async function Ao(e) {
	let t = await $t(e, { fresh: !0 });
	return Gr(Ur, e), Ci = t, t.map((t) => ({
		name: (t.white.username.toLowerCase() === e.toLowerCase() ? t.black : t.white).username,
		res: Sa(t, e),
		time: t.time_class[0].toUpperCase() + t.time_class.slice(1),
		end: t.end_time,
		pgn: t.pgn
	}));
}
//#endregion
//#region src/app/train.css?inline
var jo = ".gr[data-v=pick] :is(.segs,.coach,.bdw,.mvs,.two){display:none!important}.gr[data-v=learn] .pane{display:none}.gr.tr .hd h1 span{text-overflow:ellipsis;white-space:nowrap;line-height:1.35;overflow:hidden}.gr[data-v=learn] .hd{grid-template-columns:52px 1fr 52px}.gr[data-v=learn] .hd h1{min-width:0;font-size:21px}.gr[data-v=learn] .hd div{padding-right:4px}.gr.tr .pane{padding-bottom:calc(env(safe-area-inset-bottom) + 24px)}.gr.tr .pane .cr{margin-bottom:18px}.gr .card{background:var(--card);border-radius:var(--rad);margin-bottom:18px;overflow:hidden}.gr .now{grid-template-columns:minmax(0,1fr) 128px;align-items:center;gap:14px;padding:14px;display:grid}.gr .now+.now{border-top:1px solid var(--line)}.gr .now b,.gr .on b{font:700 16px/1.25 var(--font);text-overflow:ellipsis;white-space:nowrap;display:block;overflow:hidden}.gr .now small,.gr .on small{color:var(--mute);text-overflow:ellipsis;white-space:nowrap;font-size:14px;line-height:1.35;display:block;overflow:hidden}.gr .now button.go,.gr .now button.sec{height:46px;font-size:17px;line-height:44px}.gr .seg2{background:var(--card);border-radius:var(--rad);grid-template-columns:1fr 1fr;gap:4px;margin-bottom:18px;padding:4px;display:grid}.gr .seg2 button{border-radius:calc(var(--rad) - 2px);height:44px;font:700 15px/1 var(--font);color:var(--t2)}.gr .seg2 [aria-pressed=true]{background:var(--ink);color:var(--bg)}.gr .gh{font:800 17px/1 var(--font);margin:0 0 10px}.gr .on{text-align:left;grid-template-columns:40px minmax(0,1fr) 44px;align-items:center;gap:12px;width:100%;min-height:68px;padding:8px 14px;display:grid}.gr .op+.op{border-top:1px solid var(--line)}.gr .on i{background:50%/contain no-repeat;width:40px;height:40px}.gr .ring{width:44px;height:44px;font:800 12px/1 var(--font);background:radial-gradient(closest-side,var(--card) 80%,#0000 82%),conic-gradient(var(--g) var(--p),var(--raise) 0);border-radius:50%;place-items:center;display:grid}.gr .op.up .on{background:var(--hover)}.gr .big{color:var(--t2);background:var(--hover);padding:12px 14px;font-size:15px;line-height:1.4}.gr .sr{text-align:left;border-top:1px solid var(--line);background:var(--hover);grid-template-columns:28px minmax(0,1fr) auto 14px;align-items:center;gap:12px;width:100%;min-height:58px;padding:7px 14px;display:grid}.gr .sr:active{filter:brightness(1.12)}.gr .sr>svg:first-child{justify-self:center;width:26px;height:26px}.gr .sr b{font:700 15.5px/1.25 var(--font);display:block}.gr .sr small{color:var(--mute);font-size:13.5px;line-height:1.3;display:block}.gr .sr em{font:700 14px/1 var(--font);color:var(--mute)}.gr .sr em.all{color:var(--g)}.gr .sr>svg:last-child{width:14px;height:14px;color:var(--mute)}.gr .src{color:var(--mute);text-align:center;font-size:13px;line-height:1.45}.gr .src a{color:inherit}.gr .segs{flex:none;gap:4px;height:5px;margin:6px 16px 0;display:flex}.gr .segs i{background:var(--raise);border-radius:3px;flex:1}.gr .segs i.d{background:var(--g)}.gr .segs i.n{background:var(--ink)}.gr.tr .coach .bub .bt p+p{margin-top:7px}.gr .bt .q{font-weight:700}.gr .mvs{scrollbar-width:none;white-space:nowrap;flex:none;align-items:center;height:52px;padding:0 16px;display:flex;overflow-x:auto}.gr .mvs::-webkit-scrollbar{display:none}.gr .mvs span{color:var(--mute);margin:0 3px 0 12px;font-size:15px}.gr .mvs span:first-child{margin-left:0}.gr .mvs button,.gr .mvs b{font:600 16px/28px var(--font);color:var(--t2);border-radius:5px;flex:none;padding:0 7px}.gr .mvs .cur{background:var(--raise);color:var(--ink)}.gr .mvs b{color:var(--dim)}.gr .two{padding:0 16px max(20px,calc(env(safe-area-inset-bottom) + 6px));flex:none;grid-template-columns:1fr 1fr;gap:16px;display:grid}.gr .two.one{grid-template-columns:1fr}.gr .two button.sec,.gr .two button.go{height:56px;font:800 19px/54px var(--font);text-align:center;display:block}.gr .two button:disabled{opacity:.4}.gr .it{text-align:left;width:100%;min-height:52px;font:600 16px/1.25 var(--font);border-top:1px solid var(--line);grid-template-columns:minmax(0,1fr) 20px;align-items:center;gap:12px;padding:6px 0;display:grid}.gr .it svg{width:20px;height:20px;color:var(--g)}.gr .it.at{color:var(--g)}.gr .sh{font:800 14px/1 var(--font);color:var(--mute);margin:18px 0 10px}@media (height<=700px) and (width<=899px){.gr .mvs{height:36px}.gr .two button.sec,.gr .two button.go{height:44px;line-height:42px}.gr.tr{--bs:min(100vw,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 262px))}}@media (width>=900px),(orientation:landscape) and (height<=560px){.gr.tr[data-v=pick]{align-items:center;display:flex}.gr.tr[data-v=pick]>*{background:0 0;width:min(560px,100%)}.gr.tr[data-v=pick] .bdw{display:none!important}.gr.tr .segs{grid-row:2;height:19px;margin:0;padding:14px 16px 0}.gr.tr .coach{grid-row:3}.gr .mvs{white-space:normal;flex-wrap:wrap;grid-row:5;align-content:flex-start;height:auto;padding:12px 16px}.gr .two{grid-row:8;padding:12px 16px 16px}}", Mo = [
	{
		k: "main",
		name: "Main Line",
		of: ["main"],
		sub: (e) => `${Math.ceil(e.lines.find((e) => e.k === "main").m.length / 2)} moves, each one explained`
	},
	{
		k: "side",
		name: "Sidelines",
		of: ["side"],
		sub: (e) => `What else ${e.side === "w" ? "Black" : "White"} can try`
	},
	{
		k: "ideas",
		name: "Ideas",
		of: ["off"],
		sub: () => "Plans, even when they go off script"
	},
	{
		k: "tactic",
		name: "Tactics",
		of: ["tactic"],
		sub: () => "Shots that win material"
	},
	{
		k: "trap",
		name: "Traps",
		of: ["set", "avoid"],
		sub: () => "Ones to set and ones to avoid"
	}
], No = [
	["After 1. e4 e5", [
		"italian",
		"evans",
		"ruy",
		"scotch",
		"scotchg",
		"vienna",
		"kg",
		"four",
		"danish",
		"ponziani"
	]],
	["Against the Sicilian", ["alapin", "morra"]],
	["With 1. d4", [
		"qg",
		"london",
		"jobava",
		"catalan",
		"colle",
		"tromp"
	]],
	["With 1. c4 or 1. Nf3", ["english", "kia"]],
	["Against 1. e4", [
		"twok",
		"petrov",
		"philidor",
		"najdorf",
		"dragon",
		"french",
		"caro",
		"scandi",
		"pirc",
		"alekhine"
	]],
	["Against 1. d4", [
		"qgd",
		"qga",
		"slav",
		"nimzo",
		"kid",
		"grunfeld",
		"benoni",
		"benko",
		"dutch",
		"budapest"
	]]
], Po = [
	1,
	1,
	3,
	7,
	16,
	35,
	90
], Fo = "brilliancy.openings", Io = {
	l: {},
	side: "w"
};
try {
	let e = JSON.parse(Wr(Fo) ?? "{}");
	e.l && typeof e.l == "object" && Object.assign(Io, e);
} catch {}
var Lo = () => Gr(Fo, JSON.stringify(Io)), Ro = (e = 0) => {
	let t = /* @__PURE__ */ new Date();
	return new Date(t.getFullYear(), t.getMonth(), t.getDate() + e).getTime();
}, zo = null, Y = null, Bo, Vo, Ho, Uo = "", Wo = 0, X = null, Z = "learn", Q = 0, Go = [], $ = [], Ko = 0, qo = 0, Jo = !1, Yo = 0, Xo = "", Zo = null, Qo = 0, $o = null, es = 0, ts = 0, ns = !1, rs = "", is = "", as = /* @__PURE__ */ new Set(), os = (e) => Y.querySelector(e), ss = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]), cs = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`, ls = (e, t) => {
	let n = Mo.find((e) => e.k === t).of;
	return (t === "ideas" ? e.ideas.map((n) => ({
		key: `${e.id}/idea/${n.name}`,
		o: e,
		sec: t,
		name: n.name,
		idea: n
	})) : []).concat(e.lines.filter((e) => n.includes(e.k)).map((n) => ({
		key: `${e.id}/${n.k}/${n.name}`,
		o: e,
		sec: t,
		name: n.name,
		line: n
	})));
}, us = (e) => Mo.flatMap((t) => ls(e, t.k)), ds = (e) => !!Io.l[e.key], fs = () => zo.flatMap(us).filter((e) => e.line && ds(e) && Io.l[e.key].due <= Date.now()).sort((e, t) => Io.l[e.key].due - Io.l[t.key].due), ps = (e) => e ? zo.flatMap(us).find((t) => t.key === e) ?? null : null;
function ms(e) {
	let t = Io.l[e.key], n = e.line ? qo ? 0 : Jo ? t?.n ?? 0 : Math.min((t?.n ?? 0) + 1, Po.length - 1) : 1;
	Io.l[e.key] = {
		n,
		due: e.line ? Ro(qo || Jo ? 1 : Po[n]) : Infinity
	}, Lo();
}
var hs = (e) => {
	let t = us(e.o);
	return t[t.findIndex((t) => t.key === e.key) + 1] ?? null;
}, gs = () => `<button class="face" data-a="coach" aria-label="Choose your coach">${T.coach()}</button>`;
function _s() {
	if (!zo) return;
	let e = fs(), t = ps(Io.last), n = Object.keys(Io.l).length > 0, r = e.length ? `${cs(e.length, "line")} ${e.length === 1 ? "is" : "are"} ready to go over again. A few minutes now will make ${e.length === 1 ? "it" : "them"} stick.` : n ? "Pick up where you left off, or try something new." : "Pick an opening and I'll show you why every move is played.", i = (e.length ? `<div class="now"><div><b>Today's Practice</b><small>${cs(e.length, "line")} from memory</small></div><button class="go" data-a="practice">Practice</button></div>` : "") + (t ? `<div class="now"><div><b>${ss(t.o.name)}</b><small>${Mo.find((e) => e.k === t.sec).name}${t.sec === "main" ? "" : `: ${ss(t.name)}`}</small></div><button class="${e.length ? "sec" : "go"}" data-a="resume">Continue</button></div>` : ""), a = (e) => {
		let t = us(e), n = Math.round(t.filter(ds).length / t.length * 100), r = e.id === Uo;
		return `<div class="op ${r ? "up" : ""}" data-op="${e.id}"><button class="on" data-o="${e.id}" aria-expanded="${r}"><i style="${Me(e.pic)}"></i><span><b>${ss(e.name)}</b><small>${ss(e.mv)}</small></span><span class="ring" style="--p:${n}%" aria-label="${n}% learned">${n}%</span></button>${r ? `<p class="big">${ss(e.big)}</p>` + Mo.map((t) => {
			let n = ls(e, t.k), r = n.filter(ds).length;
			return `<button class="sr" data-s="${t.k}">${vs(t.k)}<span><b>${t.name}</b><small>${t.sub(e)}</small></span><em class="${r === n.length ? "all" : ""}">${t.k === "main" ? r ? "Learned" : "" : `${r} of ${n.length}`}</em>${E.right}</button>`;
		}).join("") : ""}</div>`;
	}, o = No.map(([e, t]) => [e, t.map((e) => zo.find((t) => t.id === e)).filter((e) => e.side === Io.side)]).filter((e) => e[1].length);
	os(".pane").innerHTML = `<div class="cr">${gs()}<div class="bub"><div class="bt">${r}</div></div></div>${i ? `<div class="card">${i}</div>` : ""}
<div class="seg2" role="group" aria-label="Your color"><button data-side="w" aria-pressed="${Io.side === "w"}">Play as White</button><button data-side="b" aria-pressed="${Io.side === "b"}">Play as Black</button></div>
${o.map(([e, t]) => `<h2 class="gh">${e}</h2><div class="card">${t.map(a).join("")}</div>`).join("")}
<p class="src">Explanations drawn from Wikipedia and Wikibooks' Chess Opening Theory. Every line was checked with Stockfish.</p>`;
}
var vs = (e) => e === "main" ? Ae("Book") : e === "tactic" ? Ae("Brilliant") : `<svg viewBox="0 0 24 24" ${e === "side" ? "style=\"color:#6fa3dc\"" : e === "ideas" ? "style=\"color:#e9c64d\"" : "style=\"color:#e0a24c\""}>${(e === "side" ? E.compass : e === "ideas" ? E.hint : E.target).replace(/^<svg/, "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\"")}</svg>`;
function ys() {
	bs();
	let e = X?.o;
	X = null, $o = null, e && (Uo = e.id, e.side !== Io.side && (Io.side = e.side, Wo = -1)), Is();
	let t = os(".pane"), n = Y.querySelector(".op.up");
	if (t.scrollTop = Math.max(0, Wo), n) {
		let e = n.getBoundingClientRect(), r = t.getBoundingClientRect();
		(e.bottom > r.bottom || e.top < r.top) && (t.scrollTop += Math.min(e.top - r.top - 12, e.bottom - r.bottom + 24 > e.top - r.top ? e.top - r.top - 12 : e.bottom - r.bottom + 24));
	}
}
var bs = () => {
	clearTimeout(Qo), Qo = 0;
	try {
		speechSynthesis.cancel();
	} catch {}
};
function xs(e, t = !1) {
	bs(), X || (Wo = os(".pane").scrollTop), X = e, t || (Io.last = e.key, Lo());
	let n = new w();
	Go = [n.fen()], $ = [];
	for (let t of e.idea ? e.idea.mv.split(" ") : e.line.m) $.push(n.move(t)), Go.push(n.fen());
	qo = 0, Jo = !1, Yo = 0, Xo = "", Zo = null, rs = "", ns = !1;
	let r = e.line;
	Ko = r ? r.ask ?? r.from ?? 0 : $.length, r ? r.ask == null ? t ? (Z = "ask", Q = Ko) : (Z = "learn", Q = Ko) : (Z = "ask", Q = Math.max(0, r.ask - 1)) : (Z = "learn", Q = $.length), Vo.flip(e.o.side === "b"), Is(), Z === "ask" && ws(r.ask == null ? 500 : 550);
}
var Ss = (e = Q) => Go[e].split(" ")[1] === X.o.side, Cs = () => X?.line?.k === "avoid";
function ws(e = 700) {
	if (clearTimeout(Qo), Z === "ask") {
		if (Q >= $.length) {
			Ts();
			return;
		}
		(!Ss() || Q < (X.line.ask ?? 0)) && (Qo = window.setTimeout(() => {
			Qo = 0, !(!Y || Z !== "ask") && (Q++, Oe.move($[Q - 1]), Is(), ws());
		}, e));
	}
}
function Ts() {
	Z = "done", ms(X), $o && (qo || Jo) && !as.has(X.key) && (as.add(X.key), qo && $o.push(X)), Oe.play("right"), Is();
}
function Es(e, t, n) {
	if (!X) return;
	let r;
	try {
		r = new w(Go[Q]).move({
			from: e,
			to: t,
			promotion: n ?? "q"
		});
	} catch {
		return;
	}
	let i = X.line, a = $[Q]?.san;
	if (Z === "learn") {
		r.san === a ? ks(1) : (Xo = "learn", Oe.play("wrong"), Is());
		return;
	}
	if (Z === "ask") {
		if (Cs()) {
			if (r.san === i.right.m) {
				Os(r), ns = !0, Ts();
				return;
			}
			if (qo++, r.san === a) {
				Z = "trap", Q++, Xo = "", Oe.move(r, !0), Is();
				return;
			}
		} else if (r.san === a) return Xo = "", Yo = 0, Q++, rs = i.n[Q - 1], Oe.move(r, !0), Is(), ws(rs.length > 60 ? 1e3 : 800), $.length, void 0;
		else qo++;
		Xo = r.san, Oe.play("wrong"), Is();
	}
}
var Ds = null, Os = (e) => {
	Ds = {
		fen: e.after,
		m: e
	}, Oe.move(e, !0);
};
function ks(e) {
	let t = Q + e;
	t < 0 || t > $.length || (Q = t, Xo = "", e > 0 && Oe.move($[Q - 1], !Ss()), Is());
}
function As() {
	if ($o) {
		ts++;
		let e = $o[ts];
		if (e) xs(e, !0);
		else {
			let e = es - as.size, t = es;
			ys(), Ws(`Practice done. ${e} of ${t} without help.`);
		}
		return;
	}
	let e = hs(X);
	e ? xs(e) : ys();
}
var js = (e) => `${Math.ceil(e / 2)}${e % 2 ? "." : "..."} `, Ms = (e) => (e.piece === "p" || e.san.startsWith("O") ? "" : je(e.piece, e.color === "b")) + (e.piece === "p" || e.san.startsWith("O") ? e.san : e.san.slice(1)), Ns = {
	p: "pawn",
	n: "knight",
	b: "bishop",
	r: "rook",
	q: "queen",
	k: "king"
}, Ps = () => Cs() ? new w(Go[Q]).move(X.line.right.m) : $[Q], Fs = (e) => e === "w" ? "White" : "Black";
function Is() {
	if (!Y) return;
	let e = !X;
	Y.dataset.v = e ? "pick" : "learn", Y.classList.toggle("flip", !1), os(".hd").innerHTML = `<button data-a="back" aria-label="Back">${E.back}</button><h1><span>${e ? "Openings" : ss(X.o.name)}</span></h1><div>${e ? "" : `<button data-a="menu" aria-label="All lessons in this opening">${E.menu}</button>`}</div>`, e ? _s() : Ls();
}
function Ls() {
	let e = X, t = e.line, n = $o ? [] : ls(e.o, e.sec), r = Zo ?? Q, i = $.length, a = $o ? ts + 1 < $o.length || Z === "done" && !!qo && $o.length > ts + 1 : !!hs(e);
	os(".segs").innerHTML = $o ? $o.map((e, t) => `<i class="${t < ts ? "d" : t === ts ? "n" : ""}"></i>`).join("") : e.sec === "main" ? $.map((e, t) => `<i class="${t < Q ? "d" : t === Q ? "n" : ""}"></i>`).join("") : n.map((t) => `<i class="${t.key === e.key ? "n" : ds(t) ? "d" : ""}"></i>`).join("");
	let o = "", s = null, c = "", l = `${e.key}${Z}${r}${Yo}${Xo}${qo}`, u = "", d = "", f = "", p = "", m = !1, h = {
		fen: Go[r],
		last: $[r - 1] ?? null
	}, g = (e, t = !1) => e ? `<p class="${t ? "q" : ""}">${ss(e)}</p>` : "", _ = hs(e), v = (e) => Mo.find((t) => t.k === e).name, y = () => $o ? a ? "Next Line" : "Finish" : _ ? _.sec === e.sec ? "Next" : v(_.sec) : "Finish", b = (e) => js(e) + Ms($[e - 1]);
	if (Zo != null) o = Zo ? b(Zo) : "The start", c = g(Zo ? t.n[Zo - 1] : e.o.big), d = "Back to the Move", p = "unpeek";
	else if (e.idea) {
		o = ss(e.name), c = g(e.idea.text), h = {
			...h,
			last: null,
			arrows: e.idea.ar.map((e) => ({
				from: e.slice(0, 2),
				to: e.slice(2, 4),
				tone: {
					g: "green",
					o: "orange",
					r: "red",
					b: "blue"
				}[e[4] ?? "g"]
			}))
		};
		let t = n.findIndex((t) => t.key === e.key);
		u = "Back", f = "prev", m = t <= 0, d = y(), p = "next";
	} else if (Z === "learn") {
		let n = Q >= i;
		Xo ? (o = "Not in this line", c = g(`The move here is ${$[Q].san}. ${t.n[Q]}`), h.arrows = [Rs($[Q])]) : Q === Ko ? (o = e.sec === "main" ? "The big idea" : ss(e.name), c = e.sec === "main" ? g(e.o.big) + g("Tap Next and I will explain each move.") : g("The first moves are the same.") + g(`Now ${Fs(Go[Q].split(" ")[1])} goes another way. Tap Next to see it.`)) : (o = b(Q), c = g(t.n[Q - 1]) + (n ? g("That is the whole line. Now play it from memory.", !0) : "")), h.movable = Ss() && !n ? e.o.side : null, u = "Back", f = "less", m = Q === 0, d = n ? "Practice It" : "Next", p = n ? "drill" : "more";
	} else if (Z === "trap") {
		let e = Q >= i;
		o = b(Q), s = t.bad?.includes(Q - 1) ? "Mistake" : null, c = g(t.n[Q - 1]), u = "Back", f = "less", m = Q <= Ko + 1, d = e ? ns ? y() : "Try Again" : "Next", p = e ? ns ? "next" : "again" : "more";
	} else if (Z === "done") {
		if (Cs()) o = Ms(Ds.m), s = "Right", c = g(t.right.n), h = {
			fen: Ds.fen,
			last: Ds.m,
			mark: "Right"
		}, u = "See the Trap", f = "trap";
		else {
			let n = t.ask != null;
			o = qo ? "Good, you got there" : Jo ? "Done with a hint" : n ? "Well played" : "Remembered", s = "Right";
			let r = Io.l[e.key], a = Math.round((r.due - Ro()) / 864e5);
			c = g(t.n[i - 1]) + g(qo || Jo ? "It will come back tomorrow." : `It will come back ${a === 1 ? "tomorrow" : `in ${a} days`}.`), u = "Again", f = "again";
		}
		d = y(), p = "next";
	} else {
		let n = !Ss() || Q < (t.ask ?? 0), r = Q ? $[Q - 1] : null, i = Q === Ko && !rs, a = n ? null : Ps();
		if (n && rs) o = b(Q), s = "Right", c = g(rs);
		else if (n) o = ss(e.name), c = g(Q ? t.n[Q - 1] : "Watch the first move.");
		else {
			let n = i && t.q ? t.q : "What do you play?";
			Xo ? (o = "Not that one", s = "Wrong", c = g(Cs() ? "There is something safer." : "It may be playable, but there is a better idea here.")) : i ? (o = r ? b(Q) : ss(e.name), c = r ? g(t.n[Q - 1]) : "") : (o = b(Q), c = g(t.n[Q - 1])), c += g(Yo ? Yo > 1 ? `Play ${a.san}.` : `Look at your ${Ns[a.piece]} on ${a.from}.` : n, !0), Yo && (h.tints = [{
				sq: a.from,
				color: "#e9c64d"
			}]), Yo > 1 && (h.arrows = [Rs(a)]);
		}
		h.movable = n ? null : e.o.side, u = Yo ? "Show Me" : "Hint", f = Yo ? "show" : "hint", m = n, d = "", Yo > 1 && (u = "");
	}
	Vo.set(h), Hs(o, s, c, l);
	let x = os(".two");
	x.className = `two ${u && d ? "" : "one"}`, x.innerHTML = (u ? `<button class="sec" data-a="${f}" ${m ? "disabled" : ""}>${u}</button>` : "") + (d ? `<button class="go" data-a="${p}">${d}</button>` : "") + (!u && !d ? "<button class=\"sec\" disabled>Your Move</button>" : ""), zs(r);
}
var Rs = (e) => ({
	from: e.from,
	to: e.to,
	tone: "green"
});
function zs(e) {
	let t = Z === "ask" || Z === "done" && Cs() || Z === "trap" ? Q : $.length, n = !!X.line, r = "";
	for (let i = 1; i <= t; i++) i % 2 && (r += `<span>${(i + 1) / 2}.</span>`), r += n ? `<button data-p="${i}" class="${i === e ? "cur" : ""}">${$[i - 1].san}</button>` : `<b class="${i === e ? "cur" : ""}">${$[i - 1].san}</b>`;
	let i = os(".mvs");
	i.innerHTML = r || "<span>The moves show up here.</span>";
	let a = i.querySelector(".cur");
	i.scrollLeft = a ? a.offsetLeft - i.clientWidth / 2 + a.offsetWidth / 2 : Z === "ask" ? i.scrollWidth : 0;
}
function Bs(e) {
	if (Z === "learn" || Z === "trap") {
		Q = e, Xo = "", Is();
		return;
	}
	Qo || (Zo = e === Q && Z === "ask" ? null : e, Is());
}
var Vs = () => {
	try {
		return JSON.parse(Wr("brilliancy.review") ?? "{}");
	} catch {
		return {};
	}
};
function Hs(e, t, n, r) {
	let i = os(".coach"), a = Vs(), o = a.face !== !1;
	i.classList.toggle("noface", !o), i.innerHTML = `${o ? gs() : ""}<div class="bub"><div class="bh">${t ? Ae(t) : ""}<span>${e}</span></div><div class="bt">${n}</div></div>`;
	let s = os(".coach .bub");
	if (is !== r && (s.classList.add("pop"), is = r, a.voice && Us(s)), matchMedia("(min-width:900px)").matches) return;
	let c = i.getBoundingClientRect().height - 24;
	for (let e of [
		"t1",
		"t2",
		"t4",
		"t5"
	]) {
		if (s.offsetHeight <= c) break;
		s.classList.add(e);
	}
	s.style.maxHeight = `${Math.max(56, c)}px`;
}
function Us(e) {
	try {
		speechSynthesis.cancel();
		let t = new SpeechSynthesisUtterance(e.querySelector(".bt").textContent);
		t.rate = 1.05, t.lang = "en-US", speechSynthesis.speak(t);
	} catch {}
}
function Ws(e) {
	Y.querySelector(".toast")?.remove();
	let t = document.createElement("div");
	t.className = "toast", t.setAttribute("role", "status"), t.style.bottom = "calc(env(safe-area-inset-bottom) + 24px)", t.textContent = e, Y.append(t), setTimeout(() => t.remove(), 3200);
}
function Gs() {
	let e = X.o, t = document.createElement("div");
	t.className = "shade", t.innerHTML = `<div class="sheet" role="dialog" aria-label="${ss(e.name)}"><h2 class="big">${ss(e.name)}<button data-a="x" aria-label="Close">${E.close}</button></h2>${Mo.map((t) => `<div class="sh">${t.name}</div>${ls(e, t.k).map((e) => `<button class="it ${e.key === X.key ? "at" : ""}" data-i="${ss(e.key)}">${ss(e.name)}${ds(e) ? Ae("Right") : ""}</button>`).join("")}`).join("")}</div>`, Y.append(t);
	let n = t.querySelector(".at");
	n && (t.firstElementChild.scrollTop = n.offsetTop - 180);
}
var Ks = () => Y.querySelector(".shade")?.remove(), qs = {
	back: () => X ? ys() : $s(),
	coach: () => T.open("coach"),
	menu: Gs,
	x: Ks,
	practice: () => {
		let e = fs().slice(0, 12);
		e.length && ($o = e, es = e.length, ts = 0, as.clear(), xs(e[0], !0));
	},
	resume: () => {
		let e = ps(Io.last);
		e && (Uo = e.o.id, xs(e));
	},
	more: () => ks(1),
	less: () => ks(-1),
	next: () => {
		X.idea && ms(X), As();
	},
	prev: () => {
		let e = ls(X.o, X.sec), t = e.findIndex((e) => e.key === X.key);
		t > 0 && xs(e[t - 1]);
	},
	drill: () => {
		Z = "ask", Q = Ko, qo = 0, Jo = !1, Yo = 0, Xo = "", rs = "", Is(), ws(500);
	},
	again: () => {
		X.line.ask == null ? qs.drill() : xs(X, !!$o);
	},
	hint: () => {
		Yo = 1, Xo = "", Jo = !0, Is();
	},
	show: () => {
		Yo = 2, Xo = "", qo++, Is();
	},
	trap: () => {
		Z = "trap", Q = Ko + 1, Oe.move($[Q - 1]), Is();
	},
	unpeek: () => {
		Zo = null, Is();
	}
};
function Js(e) {
	let t = e.target;
	if (t.classList.contains("shade")) {
		Ks();
		return;
	}
	let n = t.closest("button");
	if (!n || !zo && n.dataset.a !== "back") return;
	let r = n.dataset;
	if (!n.closest(".bd")) if (r.a) qs[r.a]?.();
	else if (r.side) Io.side = r.side, Uo = "", Lo(), Is();
	else if (r.o) {
		let e = n.getBoundingClientRect().top;
		Uo = Uo === r.o ? "" : r.o, _s();
		let t = Y.querySelector(`[data-o="${r.o}"]`), i = os(".pane");
		i.scrollTop += t.getBoundingClientRect().top - e;
		let a = t.parentElement.getBoundingClientRect(), o = i.getBoundingClientRect();
		Uo && a.bottom > o.bottom && i.scrollBy({
			top: Math.min(a.bottom - o.bottom + 40, a.top - o.top - 12),
			behavior: "smooth"
		});
	} else if (r.s && !X) {
		let e = ls(zo.find((e) => e.id === Uo), r.s);
		xs(e.find((e) => !ds(e)) ?? e[0]);
	} else if (r.i) {
		let e = ps(r.i);
		Ks(), e && ($o = null, xs(e));
	} else r.p && Bs(+r.p);
}
function Ys(e) {
	!Y || T.isOpen() || (e.key === "Escape" ? (e.stopPropagation(), Y.querySelector(".shade") ? Ks() : qs.back()) : X && (Z === "learn" || Z === "trap") && !X.idea && /^Arrow(Left|Right)$/.test(e.key) && (e.preventDefault(), ks(e.key === "ArrowRight" ? 1 : -1)));
}
var Xs = () => {
	Y && (Vo.redraw(), Is());
};
async function Zs(e = {}) {
	if (Y) return;
	if (!zo) {
		let e = await fetch("review/lessons.json");
		if (!e.ok) throw Error("lessons");
		zo = await e.json();
	}
	Ho = e.onClose, X = null, $o = null, Uo = "", Wo = 0, is = "", Y = document.createElement("div"), Y.className = "gr tr", Y.setAttribute("role", "dialog"), Y.setAttribute("aria-label", "Openings"), Y.innerHTML = "<header class=\"hd\"></header><div class=\"segs\" aria-hidden=\"true\"></div><div class=\"coach\" aria-live=\"polite\"></div><div class=\"bdw\"><div class=\"bd\"></div></div><div class=\"mvs\"></div><div class=\"two\"></div><div class=\"pane\"></div>", Bo = document.createElement("div"), Bo.id = "trainer";
	let t = Bo.attachShadow({ mode: "open" }), n = document.createElement("style");
	n.textContent = De + jo, t.append(n, Y), document.body.append(Bo), Vo = new Be(os(".bd")), Vo.onMove = Es, Vo.dots = e.dots ?? !0, Vo.coords = e.coords ?? !0, Y.addEventListener("click", Js), addEventListener("keydown", Ys, !0), addEventListener("look", Xs), addEventListener("resize", Xs), document.documentElement.dataset.rv = "train", Is(), Y.tabIndex = -1, Y.focus({ preventScroll: !0 });
}
function Qs() {
	if (!Y) return;
	bs();
	let e = Y, t = Bo;
	Y = null, X = null, delete document.documentElement.dataset.rv, removeEventListener("keydown", Ys, !0), removeEventListener("look", Xs), removeEventListener("resize", Xs), e.classList.add("bye"), setTimeout(() => t.remove(), 240), Ho?.();
}
var $s = Qs;
//#endregion
export { Do as close, Qs as closeTrainer, Oo as isOpen, wo as open, Zs as openTrainer, Ao as recentGames };
