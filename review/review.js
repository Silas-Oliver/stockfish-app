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
	var s = {}, c = o.grammarSource, l = { pgn: xt }, u = xt, d = "[", f = "\"", p = "]", m = ".", h = "O-O-O", g = "O-O", _ = "0-0-0", v = "0-0", y = "$", b = "{", x = "}", S = ";", ee = "(", te = ")", C = "1-0", ne = "0-1", re = "1/2-1/2", ie = "*", ae = /^[a-zA-Z]/, oe = /^[^"]/, se = /^[0-9]/, ce = /^[.]/, le = /^[a-zA-Z1-8\-=]/, ue = /^[+#]/, de = /^[!?]/, fe = /^[^}]/, pe = /^[^\r\n]/, me = /^[ \t\r\n]/, he = _t("tag pair"), ge = mt("[", !1), _e = mt("\"", !1), ve = mt("]", !1), ye = _t("tag name"), be = ht([["a", "z"], ["A", "Z"]], !1, !1), xe = _t("tag value"), Se = ht(["\""], !0, !1), Ce = _t("move number"), we = ht([["0", "9"]], !1, !1), Te = mt(".", !1), Ee = ht(["."], !1, !1), w = _t("standard algebraic notation"), De = mt("O-O-O", !1), Oe = mt("O-O", !1), ke = mt("0-0-0", !1), Ae = mt("0-0", !1), T = ht([
		["a", "z"],
		["A", "Z"],
		["1", "8"],
		"-",
		"="
	], !1, !1), je = ht(["+", "#"], !1, !1), Me = _t("suffix annotation"), Ne = ht(["!", "?"], !1, !1), Pe = _t("NAG"), Fe = mt("$", !1), Ie = _t("brace comment"), Le = mt("{", !1), Re = ht(["}"], !0, !1), ze = mt("}", !1), Be = _t("rest of line comment"), Ve = mt(";", !1), He = ht(["\r", "\n"], !0, !1), Ue = _t("variation"), We = mt("(", !1), Ge = mt(")", !1), Ke = _t("game termination marker"), qe = mt("1-0", !1), Je = mt("0-1", !1), Ye = mt("1/2-1/2", !1), Xe = mt("*", !1), Ze = _t("whitespace"), Qe = ht([
		" ",
		"	",
		"\r",
		"\n"
	], !1, !1), $e = function(e, t) {
		return r(e, t);
	}, et = function(e) {
		return Object.fromEntries(e);
	}, tt = function(e, t) {
		return [e, t];
	}, nt = function(e, t) {
		return {
			root: e,
			marker: t
		};
	}, rt = function(t, r) {
		return n(e(t), ...r.flat());
	}, it = function(e, n, r, i, a) {
		return t(e, n, r, i, a);
	}, at = function(e) {
		return e;
	}, ot = function(e) {
		return e.replace(/[\r\n]+/g, " ");
	}, st = function(e) {
		return e.trim();
	}, ct = function(e) {
		return e;
	}, lt = function(e, t) {
		return {
			result: e,
			comment: t
		};
	}, E = o.peg$currPos | 0, ut = [{
		line: 1,
		column: 1
	}], dt = E, ft = o.peg$maxFailExpected || [], D = o.peg$silentFails | 0, pt;
	if (o.startRule) {
		if (!(o.startRule in l)) throw Error("Can't start parsing from rule \"" + o.startRule + "\".");
		u = l[o.startRule];
	}
	function mt(e, t) {
		return {
			type: "literal",
			text: e,
			ignoreCase: t
		};
	}
	function ht(e, t, n) {
		return {
			type: "class",
			parts: e,
			inverted: t,
			ignoreCase: n
		};
	}
	function gt() {
		return { type: "end" };
	}
	function _t(e) {
		return {
			type: "other",
			description: e
		};
	}
	function vt(e) {
		var t = ut[e], n;
		if (t) return t;
		if (e >= ut.length) n = ut.length - 1;
		else for (n = e; !ut[--n];);
		for (t = ut[n], t = {
			line: t.line,
			column: t.column
		}; n < e;) i.charCodeAt(n) === 10 ? (t.line++, t.column = 1) : t.column++, n++;
		return ut[e] = t, t;
	}
	function yt(e, t, n) {
		var r = vt(e), i = vt(t);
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
	function O(e) {
		E < dt || (E > dt && (dt = E, ft = []), ft.push(e));
	}
	function bt(e, t, n) {
		return new a(a.buildMessage(e, t), e, t, n);
	}
	function xt() {
		var e = E;
		return e = $e(St(), Et()), e;
	}
	function St() {
		for (var e = E, t = [], n = Ct(); n !== s;) t.push(n), n = Ct();
		return n = Pt(), e = et(t), e;
	}
	function Ct() {
		var e, t, n, r, a, o, c;
		return D++, e = E, Pt(), i.charCodeAt(E) === 91 ? (t = d, E++) : (t = s, D === 0 && O(ge)), t === s ? (E = e, e = s) : (Pt(), n = wt(), n === s ? (E = e, e = s) : (Pt(), i.charCodeAt(E) === 34 ? (r = f, E++) : (r = s, D === 0 && O(_e)), r === s ? (E = e, e = s) : (a = Tt(), i.charCodeAt(E) === 34 ? (o = f, E++) : (o = s, D === 0 && O(_e)), o === s ? (E = e, e = s) : (Pt(), i.charCodeAt(E) === 93 ? (c = p, E++) : (c = s, D === 0 && O(ve)), c === s ? (E = e, e = s) : e = tt(n, a))))), D--, e === s && D === 0 && O(he), e;
	}
	function wt() {
		var e, t, n;
		if (D++, e = E, t = [], n = i.charAt(E), ae.test(n) ? E++ : (n = s, D === 0 && O(be)), n !== s) for (; n !== s;) t.push(n), n = i.charAt(E), ae.test(n) ? E++ : (n = s, D === 0 && O(be));
		else t = s;
		return e = t === s ? t : i.substring(e, E), D--, e === s && (t = s, D === 0 && O(ye)), e;
	}
	function Tt() {
		var e, t, n;
		for (D++, e = E, t = [], n = i.charAt(E), oe.test(n) ? E++ : (n = s, D === 0 && O(Se)); n !== s;) t.push(n), n = i.charAt(E), oe.test(n) ? E++ : (n = s, D === 0 && O(Se));
		return e = i.substring(e, E), D--, t = s, D === 0 && O(xe), e;
	}
	function Et() {
		var e = E, t = Dt(), n;
		return Pt(), n = Nt(), n === s && (n = null), Pt(), e = nt(t, n), e;
	}
	function Dt() {
		var e = E, t = At(), n, r;
		for (t === s && (t = null), n = [], r = Ot(); r !== s;) n.push(r), r = Ot();
		return e = rt(t, n), e;
	}
	function Ot() {
		var e = E, t, n, r, i, a, o, c;
		if (Pt(), k(), Pt(), t = A(), t !== s) {
			for (n = kt(), n === s && (n = null), r = [], i = j(); i !== s;) r.push(i), i = j();
			for (i = Pt(), a = At(), a === s && (a = null), o = [], c = Mt(); c !== s;) o.push(c), c = Mt();
			e = it(t, n, r, a, o);
		} else E = e, e = s;
		return e;
	}
	function k() {
		var e, t, n, r, a, o;
		for (D++, e = E, t = [], n = i.charAt(E), se.test(n) ? E++ : (n = s, D === 0 && O(we)); n !== s;) t.push(n), n = i.charAt(E), se.test(n) ? E++ : (n = s, D === 0 && O(we));
		if (i.charCodeAt(E) === 46 ? (n = m, E++) : (n = s, D === 0 && O(Te)), n !== s) {
			for (r = Pt(), a = [], o = i.charAt(E), ce.test(o) ? E++ : (o = s, D === 0 && O(Ee)); o !== s;) a.push(o), o = i.charAt(E), ce.test(o) ? E++ : (o = s, D === 0 && O(Ee));
			t = [
				t,
				n,
				r,
				a
			], e = t;
		} else E = e, e = s;
		return D--, e === s && (t = s, D === 0 && O(Ce)), e;
	}
	function A() {
		var e, t, n, r, a, o;
		if (D++, e = E, t = E, i.substr(E, 5) === h ? (n = h, E += 5) : (n = s, D === 0 && O(De)), n === s && (i.substr(E, 3) === g ? (n = g, E += 3) : (n = s, D === 0 && O(Oe)), n === s && (i.substr(E, 5) === _ ? (n = _, E += 5) : (n = s, D === 0 && O(ke)), n === s && (i.substr(E, 3) === v ? (n = v, E += 3) : (n = s, D === 0 && O(Ae)), n === s)))) if (n = E, r = i.charAt(E), ae.test(r) ? E++ : (r = s, D === 0 && O(be)), r !== s) {
			if (a = [], o = i.charAt(E), le.test(o) ? E++ : (o = s, D === 0 && O(T)), o !== s) for (; o !== s;) a.push(o), o = i.charAt(E), le.test(o) ? E++ : (o = s, D === 0 && O(T));
			else a = s;
			a === s ? (E = n, n = s) : (r = [r, a], n = r);
		} else E = n, n = s;
		return n === s ? (E = t, t = s) : (r = i.charAt(E), ue.test(r) ? E++ : (r = s, D === 0 && O(je)), r === s && (r = null), n = [n, r], t = n), e = t === s ? t : i.substring(e, E), D--, e === s && (t = s, D === 0 && O(w)), e;
	}
	function kt() {
		var e, t, n;
		for (D++, e = E, t = [], n = i.charAt(E), de.test(n) ? E++ : (n = s, D === 0 && O(Ne)); n !== s;) t.push(n), t.length >= 2 ? n = s : (n = i.charAt(E), de.test(n) ? E++ : (n = s, D === 0 && O(Ne)));
		return t.length < 1 ? (E = e, e = s) : e = t, D--, e === s && (t = s, D === 0 && O(Me)), e;
	}
	function j() {
		var e, t, n, r, a;
		if (D++, e = E, Pt(), i.charCodeAt(E) === 36 ? (t = y, E++) : (t = s, D === 0 && O(Fe)), t !== s) {
			if (n = E, r = [], a = i.charAt(E), se.test(a) ? E++ : (a = s, D === 0 && O(we)), a !== s) for (; a !== s;) r.push(a), a = i.charAt(E), se.test(a) ? E++ : (a = s, D === 0 && O(we));
			else r = s;
			n = r === s ? r : i.substring(n, E), n === s ? (E = e, e = s) : e = at(n);
		} else E = e, e = s;
		return D--, e === s && D === 0 && O(Pe), e;
	}
	function At() {
		var e = M();
		return e === s && (e = jt()), e;
	}
	function M() {
		var e, t, n, r, a;
		if (D++, e = E, i.charCodeAt(E) === 123 ? (t = b, E++) : (t = s, D === 0 && O(Le)), t !== s) {
			for (n = E, r = [], a = i.charAt(E), fe.test(a) ? E++ : (a = s, D === 0 && O(Re)); a !== s;) r.push(a), a = i.charAt(E), fe.test(a) ? E++ : (a = s, D === 0 && O(Re));
			n = i.substring(n, E), i.charCodeAt(E) === 125 ? (r = x, E++) : (r = s, D === 0 && O(ze)), r === s ? (E = e, e = s) : e = ot(n);
		} else E = e, e = s;
		return D--, e === s && (t = s, D === 0 && O(Ie)), e;
	}
	function jt() {
		var e, t, n, r, a;
		if (D++, e = E, i.charCodeAt(E) === 59 ? (t = S, E++) : (t = s, D === 0 && O(Ve)), t !== s) {
			for (n = E, r = [], a = i.charAt(E), pe.test(a) ? E++ : (a = s, D === 0 && O(He)); a !== s;) r.push(a), a = i.charAt(E), pe.test(a) ? E++ : (a = s, D === 0 && O(He));
			n = i.substring(n, E), e = st(n);
		} else E = e, e = s;
		return D--, e === s && (t = s, D === 0 && O(Be)), e;
	}
	function Mt() {
		var e, t, n, r;
		return D++, e = E, Pt(), i.charCodeAt(E) === 40 ? (t = ee, E++) : (t = s, D === 0 && O(We)), t === s ? (E = e, e = s) : (n = Dt(), n === s ? (E = e, e = s) : (Pt(), i.charCodeAt(E) === 41 ? (r = te, E++) : (r = s, D === 0 && O(Ge)), r === s ? (E = e, e = s) : e = ct(n))), D--, e === s && D === 0 && O(Ue), e;
	}
	function Nt() {
		var e, t, n;
		return D++, e = E, i.substr(E, 3) === C ? (t = C, E += 3) : (t = s, D === 0 && O(qe)), t === s && (i.substr(E, 3) === ne ? (t = ne, E += 3) : (t = s, D === 0 && O(Je)), t === s && (i.substr(E, 7) === re ? (t = re, E += 7) : (t = s, D === 0 && O(Ye)), t === s && (i.charCodeAt(E) === 42 ? (t = ie, E++) : (t = s, D === 0 && O(Xe))))), t === s ? (E = e, e = s) : (Pt(), n = At(), n === s && (n = null), e = lt(t, n)), D--, e === s && (t = s, D === 0 && O(Ke)), e;
	}
	function Pt() {
		var e, t;
		for (D++, e = [], t = i.charAt(E), me.test(t) ? E++ : (t = s, D === 0 && O(Qe)); t !== s;) e.push(t), t = i.charAt(E), me.test(t) ? E++ : (t = s, D === 0 && O(Qe));
		return D--, t = s, D === 0 && O(Ze), e;
	}
	if (pt = u(), o.peg$library) return {
		peg$result: pt,
		peg$currPos: E,
		peg$FAILED: s,
		peg$maxFailExpected: ft,
		peg$maxFailPos: dt
	};
	if (pt !== s && E === i.length) return pt;
	throw pt !== s && E < i.length && O(gt()), bt(ft, dt < i.length ? i.charAt(dt) : null, dt < i.length ? yt(dt, dt + 1) : yt(dt, dt));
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
		let { color: n, piece: r, from: i, to: a, flags: o, captured: s, promotion: c } = t, l = be(i), u = be(a);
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
}, S = {
	Event: "?",
	Site: "?",
	Date: "????.??.??",
	Round: "?",
	White: "?",
	Black: "?",
	Result: "*"
}, ee = {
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
}, te = {
	...S,
	...ee
}, C = {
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
}, ne = {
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
}, re = {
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
}, ie = [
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
], ae = [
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
], oe = {
	p: 1,
	n: 2,
	b: 4,
	r: 8,
	q: 16,
	k: 32
}, se = "pnbrqkPNBRQK", ce = [
	"n",
	"b",
	"r",
	"q"
], le = 7, ue = 6, de = 1, fe = 0, pe = {
	k: x.KSIDE_CASTLE,
	q: x.QSIDE_CASTLE
}, me = {
	w: [{
		square: C.a1,
		flag: x.QSIDE_CASTLE
	}, {
		square: C.h1,
		flag: x.KSIDE_CASTLE
	}],
	b: [{
		square: C.a8,
		flag: x.QSIDE_CASTLE
	}, {
		square: C.h8,
		flag: x.KSIDE_CASTLE
	}]
}, he = {
	b: de,
	w: ue
}, ge = "--";
function _e(e) {
	return e >> 4;
}
function ve(e) {
	return e & 15;
}
function ye(e) {
	return "0123456789".indexOf(e) !== -1;
}
function be(e) {
	let t = ve(e), n = _e(e);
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
		for (let r = 0; r < i[e].length; r++) if (ye(i[e][r])) {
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
		i === t[e].piece && n !== c && r === l && (a++, _e(n) === _e(c) && o++, ve(n) === ve(c) && s++);
	}
	return a > 0 ? o > 0 && s > 0 ? be(n) : s > 0 ? be(n).charAt(1) : be(n).charAt(0) : "";
}
function we(e, t, n, r, i, a = void 0, o = x.NORMAL) {
	let s = _e(r);
	if (i === "p" && (s === le || s === fe)) for (let s = 0; s < ce.length; s++) {
		let c = ce[s];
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
		}, this._epSquare = y, this._halfMoves = 0, this._moveNumber = 1, this._history = [], this._comments = {}, this._header = e ? this._header : { ...te }, this._hash = this._computeHash(), this._positionCount = /* @__PURE__ */ new Map(), this._header.SetUp = null, this._header.FEN = null;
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
			else if (ye(t)) a += parseInt(t, 10);
			else {
				let e = t < "a" ? "w" : "b";
				this._put({
					type: t.toLowerCase(),
					color: e
				}, be(a)), a++;
			}
		}
		this._turn = r[1], r[2].indexOf("K") > -1 && (this._castling.w |= x.KSIDE_CASTLE), r[2].indexOf("Q") > -1 && (this._castling.w |= x.QSIDE_CASTLE), r[2].indexOf("k") > -1 && (this._castling.b |= x.KSIDE_CASTLE), r[2].indexOf("q") > -1 && (this._castling.b |= x.QSIDE_CASTLE), this._epSquare = r[3] === "-" ? y : C[r[3]], this._halfMoves = parseInt(r[4], 10), this._moveNumber = parseInt(r[5], 10), this._hash = this._computeHash(), this._updateSetup(e), this._incPositionCount();
	}
	fen({ forceEnpassantSquare: e = !1 } = {}) {
		let t = 0, n = "";
		for (let e = C.a8; e <= C.h1; e++) {
			if (this._board[e]) {
				t > 0 && (n += t, t = 0);
				let { color: r, type: i } = this._board[e];
				n += r === "w" ? i.toUpperCase() : i.toLowerCase();
			} else t++;
			e + 1 & 136 && (t > 0 && (n += t), e !== C.h1 && (n += "/"), t = 0, e += 8);
		}
		let r = "";
		this._castling.w & x.KSIDE_CASTLE && (r += "K"), this._castling.w & x.QSIDE_CASTLE && (r += "Q"), this._castling.b & x.KSIDE_CASTLE && (r += "k"), this._castling.b & x.QSIDE_CASTLE && (r += "q"), r ||= "-";
		let i = "-";
		if (this._epSquare !== y) if (e) i = be(this._epSquare);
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
						i = be(this._epSquare);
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
		for (let t = C.a8; t <= C.h1; t++) {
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
		return this._board[C[e]];
	}
	findPiece(e) {
		let t = [];
		for (let n = C.a8; n <= C.h1; n++) {
			if (n & 136) {
				n += 7;
				continue;
			}
			!this._board[n] || this._board[n]?.color !== e.color || this._board[n].color === e.color && this._board[n].type === e.type && t.push(be(n));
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
		if (se.indexOf(e.toLowerCase()) === -1 || !(n in C)) return !1;
		let r = C[n];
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
		return this._clear(C[e]), t && t.type === "k" && (this._kings[t.color] = y), this._updateCastlingRights(), this._updateEnPassantSquare(), this._updateSetup(this.fen()), t;
	}
	_updateCastlingRights() {
		this._hash ^= this._castlingKey();
		let e = this._board[C.e1]?.type === "k" && this._board[C.e1]?.color === "w", t = this._board[C.e8]?.type === "k" && this._board[C.e8]?.color === "b";
		(!e || this._board[C.a1]?.type !== "r" || this._board[C.a1]?.color !== "w") && (this._castling.w &= -65), (!e || this._board[C.h1]?.type !== "r" || this._board[C.h1]?.color !== "w") && (this._castling.w &= -33), (!t || this._board[C.a8]?.type !== "r" || this._board[C.a8]?.color !== "b") && (this._castling.b &= -65), (!t || this._board[C.h8]?.type !== "r" || this._board[C.h8]?.color !== "b") && (this._castling.b &= -33), this._hash ^= this._castlingKey();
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
		for (let i = C.a8; i <= C.h1; i++) {
			if (i & 136) {
				i += 7;
				continue;
			}
			if (this._board[i] === void 0 || this._board[i].color !== e) continue;
			let a = this._board[i], o = i - t;
			if (o === 0) continue;
			let s = o + 119;
			if (ie[s] & oe[a.type]) {
				if (a.type === "p") {
					if (o > 0 && a.color === "w" || o <= 0 && a.color === "b") if (n) r.push(be(i));
					else return !0;
					continue;
				}
				if (a.type === "n" || a.type === "k") if (n) {
					r.push(be(i));
					continue;
				} else return !0;
				let e = ae[s], c = i + e, l = !1;
				for (; c !== t;) {
					if (this._board[c] != null) {
						l = !0;
						break;
					}
					c += e;
				}
				if (!l) if (n) {
					r.push(be(i));
					continue;
				} else return !0;
			}
		}
		return n ? r : !1;
	}
	attackers(e, t) {
		return t ? this._attacked(t, C[e], !0) : this._attacked(this._turn, C[e], !0);
	}
	_isKingAttacked(e) {
		let t = this._kings[e];
		return t === -1 ? !1 : this._attacked(xe(e), t);
	}
	hash() {
		return this._hash.toString(16);
	}
	isAttacked(e, t) {
		return this._attacked(t, C[e]);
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
		for (let i = C.a8; i <= C.h1; i++) {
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
		let r = n ? n.toLowerCase() : void 0, i = t?.toLowerCase(), a = [], o = this._turn, s = xe(o), c = C.a8, l = C.h1, u = !1;
		if (r) if (r in C) c = l = C[r], u = !0;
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
				n = e + ne[o][0], this._board[n] || (we(a, o, e, n, "p"), n = e + ne[o][1], he[o] === _e(e) && !this._board[n] && we(a, o, e, n, "p", void 0, x.BIG_PAWN));
				for (let t = 2; t < 4; t++) n = e + ne[o][t], !(n & 136) && (this._board[n]?.color === s ? we(a, o, e, n, "p", this._board[n].type, x.CAPTURE) : n === this._epSquare && we(a, o, e, n, "p", "p", x.EP_CAPTURE));
			} else {
				if (i && i !== t) continue;
				for (let r = 0, i = re[t].length; r < i; r++) {
					let i = re[t][r];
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
		else if (e === null) n = this._moveFromSan(ge, t);
		else if (typeof e == "object") {
			let t = this._moves();
			for (let r = 0, i = t.length; r < i; r++) if (e.from === be(t[r].from) && e.to === be(t[r].to) && (!("promotion" in t[r]) || e.promotion === t[r].promotion)) {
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
			for (let n = 0, r = me[t].length; n < r; n++) if (e.from === me[t][n].square && this._castling[t] & me[t][n].flag) {
				this._castling[t] ^= me[t][n].flag;
				break;
			}
		}
		if (this._castling[n]) {
			for (let t = 0, r = me[n].length; t < r; t++) if (e.to === me[n][t].square && this._castling[n] & me[n][t].flag) {
				this._castling[n] ^= me[n][t].flag;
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
		return this._header[e] = t ?? S[e] ?? null, this.getHeaders();
	}
	removeHeader(e) {
		return e in this._header ? (this._header[e] = S[e] || null, !0) : !1;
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
		else if (e.flags & x.NULL_MOVE) return ge;
		else {
			if (e.piece !== "p") {
				let r = Ce(e, t);
				n += e.piece.toUpperCase() + r;
			}
			e.flags & (x.CAPTURE | x.EP_CAPTURE) && (e.piece === "p" && (n += be(e.from)[0]), n += "x"), n += be(e.to), e.promotion && (n += "=" + e.promotion.toUpperCase());
		}
		return this._makeMove(e), this.isCheck() && (this.isCheckmate() ? n += "#" : n += "+"), this._undoMove(), n;
	}
	_moveFromSan(e, t = !1) {
		let n = Ee(e);
		if (t || (n === "0-0" ? n = "O-O" : n === "0-0-0" && (n = "O-O-O")), n == ge) return {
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
		} else if ((!a || a.toLowerCase() == i[e].piece) && C[s] == i[e].from && C[c] == i[e].to && (!l || l.toLowerCase() == i[e].promotion)) return i[e];
		else if (u) {
			let t = be(i[e].from);
			if ((!a || a.toLowerCase() == i[e].piece) && C[c] == i[e].to && (s == t[0] || s == t[1]) && (!l || l.toLowerCase() == i[e].promotion)) return i[e];
		}
		return null;
	}
	ascii() {
		let e = "   +------------------------+\n";
		for (let t = C.a8; t <= C.h1; t++) {
			if (ve(t) === 0 && (e += " " + "87654321"[_e(t)] + " |"), this._board[t]) {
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
		for (let n = C.a8; n <= C.h1; n++) this._board[n] == null ? t.push(null) : t.push({
			square: be(n),
			type: this._board[n].type,
			color: this._board[n].color
		}), n + 1 & 136 && (e.push(t), t = [], n += 8);
		return e;
	}
	squareColor(e) {
		if (e in C) {
			let t = C[e];
			return (_e(t) + ve(t)) % 2 == 0 ? "light" : "dark";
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
		for (let n of ["k", "q"]) t[n] !== void 0 && (t[n] ? this._castling[e] |= pe[n] : this._castling[e] &= ~pe[n]);
		this._updateCastlingRights();
		let n = this.getCastlingRights(e);
		return (t.k === void 0 || t.k === n.k) && (t.q === void 0 || t.q === n.q);
	}
	getCastlingRights(e) {
		return {
			k: (this._castling[e] & pe.k) !== 0,
			q: (this._castling[e] & pe.q) !== 0
		};
	}
	moveNumber() {
		return this._moveNumber;
	}
}, De = ".gr{z-index:200;color:var(--ink);background:var(--bgimg),var(--bg);font:400 15px/1.2 var(--font);-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;padding:env(safe-area-inset-top) env(safe-area-inset-right) 0 env(safe-area-inset-left);flex-direction:column;animation:.34s cubic-bezier(.2,.8,.2,1) grin;display:flex;position:fixed;inset:0;overflow:hidden}.gr.bye{animation:.24s ease-in forwards grout}@keyframes grin{0%{transform:translateY(100%)}}@keyframes grout{to{transform:translateY(100%)}}.gr *{box-sizing:border-box;letter-spacing:normal;margin:0}.gr button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;min-height:0;box-shadow:none;background:0 0;border:0;border-radius:0;padding:0}.gr button:disabled{cursor:default}.gr button:focus-visible{outline:2px solid var(--g);outline-offset:2px}.gr svg{display:block}.gr [hidden]{display:none!important}.gr .bub{--fb:var(--bub)}.gr .fig{vertical-align:-.13em;width:1.02em;height:1.02em;margin-right:.02em;display:inline-block}.gr .mk{flex:none;width:24px;height:24px}.gr .hd{flex:none;grid-template-columns:104px 1fr 104px;align-items:center;height:44px;padding-top:0;display:grid;position:relative}.gr .hd h1{font:800 23.3px/1 var(--font);letter-spacing:.012em;text-align:center;white-space:nowrap;justify-content:center;align-items:center;gap:8px;display:flex}.gr .hd h1 svg{width:24px;height:24px;color:var(--mute)}.gr .hd button{width:48px;height:44px;color:var(--mute);place-items:center;display:grid}.gr .hd button svg{width:22px;height:22px}.gr .hd>button{margin-left:4px}.gr .hd h1{padding-top:3px}.gr .hd div{color:var(--t2);justify-content:flex-end;padding-right:15px;display:flex}.gr .hd div button{color:var(--t2);width:44px}.gr .hd div button svg{width:24px;height:24px}.gr .hd [data-a=lens] svg{width:27px;height:27px}.gr .chip32{font:700 11px/20px var(--font);background:var(--raise);color:var(--ink);border-radius:4px;align-self:center;padding:0 6px}.gr .ev{background:var(--evb);border-radius:2.5px;flex:none;height:20px;margin:8px 16px 0;position:relative;overflow:hidden}.gr .ev i{background:var(--evw);transform-origin:0;transition:transform .5s cubic-bezier(.3,.7,.3,1);position:absolute;inset:0}.gr .ev b{font:700 12.5px/20px var(--font);color:var(--evwt);letter-spacing:.02em;position:absolute;top:0;left:4.5px}.gr .ev.blk b{color:var(--evbt);left:auto;right:5px}.gr.flip .ev,.gr.flip .ev b{transform:scaleX(-1)}.gr .coach{z-index:3;pointer-events:none;flex:1 1 0;min-height:112px;transition:transform .25s;position:relative}.gr .face{width:var(--cw);pointer-events:auto;position:absolute;bottom:16px;left:16px}.gr .face svg{width:var(--cw);height:calc(var(--cw)*.968);display:block;overflow:visible}.gr .bub{left:calc(var(--cw) + 30px);background:var(--bub);min-height:64px;color:var(--bubt);font-family:var(--cfont);border-radius:max(var(--rad),6px);pointer-events:auto;touch-action:none;flex-direction:column;justify-content:safe center;padding:14px 16px;display:flex;position:absolute;bottom:16px;right:16px;overflow:visible;box-shadow:0 2px 6px #0005}.gr .bub>.bt{scrollbar-width:none;flex:0 auto;min-height:36px;overflow-y:auto}.gr .bub>.bh,.gr .bub>.bl,.gr .bub>.bopen{flex:none}.gr .noface .bub{left:16px}.gr .noface .face,.gr .noface .bub:before{display:none}.gr .bub:before{content:\"\";background:var(--bub);width:15px;height:26px;clip-path:path(\"M15 0C14 11 8 16 0 18c4 6 9 7.500 15 7.500z\");position:absolute;bottom:22px;left:-14px}.gr .bub.pop{animation:.22s cubic-bezier(.2,.9,.3,1.15) pop}@keyframes pop{0%{opacity:.3;transform-origin:0 100%;transform:scale(.94)}}.gr .bh{font-weight:700;font-size:calc(15.5px*var(--cs));align-items:center;gap:8px;margin:-4px 0 9px;line-height:20px;display:flex}.gr .bh span{flex:1;min-width:0}.gr .bh .fig{width:1.1em;height:1.1em}.gr .bh em{font:700 14px/25px var(--cfont);letter-spacing:.02em;background:var(--bub1);color:var(--bubt);border-radius:3px;flex:none;padding:0 8px}.gr .bh em.blk{color:#fff;background:#312e2b}.gr .bt{font-size:calc(15.5px*var(--cs));font-weight:500;line-height:1.27}.gr .bt.ch{line-height:1.45}.gr .bt .hi{cursor:pointer;-webkit-box-decoration-break:clone;box-decoration-break:clone;background:var(--bub1);box-shadow:0 1.5px 0 var(--bub2);font-weight:inherit;border-radius:3px;margin:0 1px;padding:2px 4px;line-height:1.2;display:inline}.gr .bt .hi.on{background:#ffe3a8;box-shadow:0 1.5px #d39b1d}.gr .bl{touch-action:pan-y;flex-wrap:wrap;align-items:baseline;gap:0 4px;max-height:92px;margin-top:12px;font-size:16.5px;line-height:28px;display:flex;overflow:auto}.gr .bl span{font-size:14.5px;font-weight:600}.gr .bl button{border-radius:3px;padding:0 1px;line-height:23px}.gr .bl button.on{background:var(--bub1);box-shadow:0 1.5px 0 var(--bub2)}.gr .bub.t1{padding:11px 14px}.gr .t1 .bh{margin:-1px 0 6px}.gr .t1 .bt.ch{line-height:1.32}.gr .t1 .bt .hi{padding:1px 4px}.gr .t1 .bl{margin-top:7px;font-size:15.5px;line-height:24px}.gr .t1 .bopen{display:none}.gr .t2 .bt,.gr .t2 .bt.ch{font-size:14px;line-height:1.24}.gr .t2 .bt .hi{padding:0 3px;line-height:16px}.gr .t3 .bl~*{display:none}.gr .bub.t3:has(.bl) .bt{display:none}.gr .t4 .bt,.gr .t4 .bt.ch{font-size:13px;line-height:15.5px}.gr .bub.t4{padding:8px 12px}.gr .t4 .bh{margin:0 0 4px;font-size:14px}.gr .t4 .bh .mk{width:20px;height:20px}.gr .t4 .bh em{font-size:13px;line-height:21px}.gr .bopen{background:var(--bub1);color:var(--bub3);text-align:left;border-radius:5px;margin-top:10px;padding:8px 10px;font-size:13px;line-height:17px}.gr .bopen u{color:var(--bubt);text-underline-offset:2px;font-weight:700;display:block}.gr .dots{gap:4px;padding:6px 0;display:inline-flex}.gr .dots i{background:var(--bub3);border-radius:50%;width:7px;height:7px;animation:1s infinite dot}.gr .dots i:nth-child(2){animation-delay:.15s}.gr .dots i:nth-child(3){animation-delay:.3s}@keyframes dot{30%{transform:translateY(-4px)}60%{transform:none}}.gr .time{color:var(--bub3);font-size:12.5px;font-weight:500}.gr .bdw{flex:none;justify-items:center;width:100%;display:grid}.gr .bd{width:min(100%,var(--bs,100vw));aspect-ratio:1;-webkit-user-select:none;user-select:none;position:relative;container-type:inline-size}.gr .grid{aspect-ratio:1;touch-action:none;background:var(--bdimg);grid-template-columns:repeat(8,minmax(0,1fr));display:grid;overflow:hidden}.gr .sq{background:var(--sqlt);cursor:default;aspect-ratio:1;-webkit-tap-highlight-color:transparent;border:0;border-radius:0;place-items:center;margin:0;padding:0;display:grid;position:relative}.gr .sq.d{background:var(--sqdk)}.gr .sq.can,.gr .sq.dot,.gr .sq.hit{cursor:pointer}.gr .sq:focus-visible{outline:3px solid var(--acc);outline-offset:-3px;z-index:4}.gr .sq.last:after,.gr .sq.sel:after,.gr .sq.noted:after{content:\"\";background:var(--hl);z-index:1;position:absolute;inset:0}.gr .sq.sel:after{background:var(--hl2)}.gr .sq.noted:after{background:#eb6150cc}.gr .sq.chk{background:radial-gradient(circle,#ff6a48 0,#d4442c 38%,transparent 72%),var(--sqlt)}.gr .sq.d.chk{background:radial-gradient(circle,#ff6a48 0,#d4442c 38%,transparent 72%),var(--sqdk)}.gr .sq.dot:before{content:\"\";z-index:3;background:#00000024;border-radius:50%;width:32%;height:32%;animation:.14s ease-out bpop;position:absolute}.gr .sq.hit:before{content:\"\";z-index:3;border:1.1cqi solid #00000024;border-radius:50%;animation:.14s ease-out bpop;position:absolute;inset:4%}.gr .sq>b{opacity:.6;z-index:1;position:absolute;inset:0}.gr .pc{z-index:2;pointer-events:none;background:50%/contain no-repeat;width:100%;height:100%;transition:transform .12s ease-out,filter .12s;display:block;position:relative}.gr .sq.sel .pc{filter:drop-shadow(0 .6cqi .5cqi #00000059);transform:translateY(-4%)scale(1.08)}.gr .pc.lift{opacity:.25}.gr .co{font:700 2.2cqi/1 var(--font);z-index:2;pointer-events:none;color:var(--dk);position:absolute}.gr .sq.d .co{color:var(--lt)}.gr .co.r{top:4%;left:5%}.gr .co.f{bottom:4%;right:6%}.gr .ghost{z-index:50;pointer-events:none;will-change:transform;filter:drop-shadow(0 6px 8px #00000059);position:fixed;top:0;left:0}.gr .ghost[hidden],.gr .badge[hidden]{display:none}.gr .arrows{pointer-events:none;z-index:5;width:100%;height:100%;position:absolute;inset:0}.gr .badge{z-index:7;aspect-ratio:1;pointer-events:none;width:6.6%;position:absolute}.gr .badge svg{filter:drop-shadow(0 2px 3px #00000059);width:100%;height:100%;display:block}.gr .badge.anim{animation:.28s cubic-bezier(.3,1.6,.5,1) bpop}.gr .promo{z-index:8;background:#140c0680;place-items:center;display:none;position:absolute;inset:0}.gr .promo.on{animation:.15s ease-out fin;display:grid}.gr .promo div{background:var(--panel);border-radius:12px;gap:8px;padding:10px;animation:.18s ease-out bzoom;display:flex;box-shadow:0 10px 30px #00000059}.gr .promo button{background:var(--lt);border-radius:8px;place-items:center;width:16cqi;height:16cqi;display:grid}.gr .promo button .pc{width:13cqi;height:13cqi}@keyframes bpop{0%{opacity:0;transform:scale(.5)}}@keyframes bzoom{0%{opacity:0;transform:scale(.85)}}@keyframes fin{0%{opacity:0}}.gr .strip{flex:none;grid-template-columns:48px 1fr 48px;align-items:center;height:92px;display:grid}.gr .strip>button{height:56px;color:var(--t2);place-items:center;display:grid}.gr .strip>button svg{width:22px;height:22px}.gr .strip>button:disabled{opacity:.35}.gr .st{white-space:nowrap;touch-action:pan-y;height:40px;position:relative;overflow:hidden;-webkit-mask:linear-gradient(90deg,#0000,#000 14% 86%,#0000);mask:linear-gradient(90deg,#0000,#000 14% 86%,#0000)}.gr .st>div{will-change:transform;align-items:center;height:40px;transition:transform .25s ease-out;display:inline-flex}.gr .st span{color:var(--mute);margin:0 4px 0 18px;font-size:16px}.gr .st span:first-child{margin-left:0}.gr .mv{color:var(--ink);align-items:center;height:26px;font-size:16px;font-weight:600;display:inline-flex}.gr .mv .mk{width:16px;height:16px;margin:0 4px 0 9px}.gr .mv b{border-radius:3px;padding:2px 4px 3px;font-weight:600;line-height:20px}.gr .mv.on b{background:var(--hover);box-shadow:0 2px 0 var(--mute)}.gr .st .mv.var b{font-style:italic}.gr .acts{padding:0 16px max(22px,calc(env(safe-area-inset-bottom) + 4px)) 16px;flex:none;grid-template-columns:repeat(3,1fr) 118px;align-items:center;min-height:80px;display:grid}.gr .ab{height:56px;color:var(--t2);flex-direction:column;justify-content:center;align-items:center;gap:7px;font-size:13px;font-weight:600;display:flex}.gr .ab svg{width:22px;height:22px;color:var(--mute)}.gr .ab:disabled,.gr .ab:disabled svg{color:var(--dim)}.gr .go{border-radius:var(--rad);height:56px;font:800 21.5px/54px var(--font);color:var(--on);background:var(--go);box-shadow:var(--goS);width:100%}.gr button.go{border-radius:var(--rad);color:var(--on);background:var(--go);box-shadow:var(--goS);font:800 21.5px/54px var(--font)}.gr .go:active{filter:brightness(.92);transform:translateY(1px)}@media (hover:hover){.gr .go:hover{filter:brightness(1.07)}}.gr button.sec{border-radius:var(--rad);height:48px;font:700 16px/48px var(--font);background:var(--raise);box-shadow:var(--secS);justify-content:center;align-items:center;gap:9px;width:100%;display:flex}.gr button.sec svg{width:18px;height:18px;color:var(--t2)}.gr .pane{-webkit-overflow-scrolling:touch;overscroll-behavior:contain;scrollbar-width:none;flex:1;min-height:0;padding:0 16px 18px;overflow-y:auto}.gr .pane::-webkit-scrollbar{display:none}.gr .pane .cr{min-height:max(78px,calc(var(--cw)*.968 + 8px));flex-direction:column;justify-content:flex-end;margin:4px -16px 16px;padding-top:21px;display:flex;position:relative}.gr .pane .cr .face{bottom:0}.gr .pane .cr .bub{margin:0 16px 0 calc(var(--cw) + 30px);touch-action:auto;position:relative;bottom:auto;left:auto;right:auto}.gr .pane .noface .bub{margin-left:16px}.gr .graph{background:var(--evb);touch-action:none;cursor:pointer;border-radius:4px;height:70px;position:relative;overflow:hidden}.gr .graph svg{width:100%;height:100%;overflow:visible}.gr .graph .gd{pointer-events:none;border-radius:50%;width:8px;height:8px;position:absolute;transform:translate(-50%,-50%)}.gr .graph .gl{pointer-events:none;background:#fff;width:2px;position:absolute;top:0;bottom:0;transform:translate(-50%)}.gr .graph.wipe{animation:.7s ease-out wipe}@keyframes wipe{0%{clip-path:inset(0 100% 0 0 round 4px)}to{clip-path:inset(0 round 4px)}}.gr .row{grid-template-columns:1fr 88px 31.5px 88px 15.5px;align-items:center;min-height:43px;font-size:14px;font-weight:600;display:grid}.gr .row>*{justify-self:center}.gr .row>:first-child{justify-self:start}.gr .row .n{font:800 21px/1 var(--font)}.gr .row.cl{grid-template-columns:1fr 88px 31.5px 88px 15.5px}.gr .row.cl .mk{width:24px;height:24px}.gr .who{align-items:end;min-height:92px;padding-top:0}.gr .who>:first-child{padding-bottom:28px}.gr .who div{justify-items:center;gap:7px;max-width:112px;font-size:14px;display:grid}.gr .who div span{text-overflow:ellipsis;white-space:nowrap;max-width:112px;overflow:hidden}.gr .av{background:var(--lt);border-radius:7px;place-items:center;width:75px;height:75px;display:grid;overflow:hidden}.gr .av.me{border:3px solid var(--g)}.gr .av i{background-repeat:no-repeat;background-size:contain;width:58px;height:58px}.gr .pill{font:800 21px/48px var(--font);text-align:center;color:#000;background:#fff;border-radius:5px;width:88px;height:48px}.gr .pill.b{color:#fff;background:#34312f;box-shadow:inset 0 0 0 1px #ffffff08}.gr .hr{background:var(--line);height:1px;margin:16px 0 8px}.gr .chev{width:100%;height:36px;color:var(--mute);place-items:center;display:grid}.gr .chev svg{width:20px;height:20px;transition:transform .25s}.gr .chev.up svg{transform:rotate(180deg)}.gr .fold{grid-template-rows:0fr;transition:grid-template-rows .28s;display:grid}.gr .fold>div{min-height:0;overflow:hidden}.gr .fold.op{grid-template-rows:1fr}.gr .foot{padding:16px 16px max(32px,calc(env(safe-area-inset-bottom) + 14px));background:var(--bg0);flex:none;gap:10px;display:grid}.gr .pg{background:var(--raise);border-radius:4px;height:8px;margin-top:14px;overflow:hidden}.gr .pg i{background:var(--g);transform-origin:0;border-radius:4px;width:100%;height:100%;transition:transform .3s;display:block}.gr .tk{gap:10px;margin-top:4px;display:grid}.gr .tc{background:var(--hover);border-radius:var(--rad);text-align:left;width:100%;padding:14px}.gr .tc h3{font:800 17px/1.2 var(--font);align-items:center;gap:10px;display:flex}.gr .tc h3 em{font:800 15px/1 var(--font);color:var(--t2);margin-left:auto}.gr .tc p{color:var(--t2);margin:8px 0 0;font-size:14px;line-height:19px}.gr .tb{grid-auto-columns:1fr;grid-auto-flow:column;gap:8px;margin-top:12px;display:grid}.gr button.sm{border-radius:var(--rs);height:38px;font:700 14px/38px var(--font);background:var(--raise);box-shadow:var(--secS);padding:0 10px}.gr button.sm.p{background:var(--go);color:var(--on);box-shadow:var(--goS)}.gr .ml{border-radius:7px;gap:1px;margin-top:10px;display:grid;overflow:hidden}.gr .ml button{background:var(--card);text-align:left;align-items:center;gap:10px;width:100%;padding:11px 12px;font-size:14.5px;font-weight:600;display:flex}.gr .ml button span{color:var(--t2);flex:1;font-size:13.5px;font-weight:400;line-height:17px}.gr .ml .mk{width:20px;height:20px}.gr .ml svg:last-child:not(.mk){width:13px;height:13px;color:var(--dim)}.gr .seg{background:var(--bg0);border-radius:7px;margin:0 0 12px;padding:3px;display:flex}.gr .seg button{height:34px;font:700 14px/1 var(--font);color:var(--mute);border-radius:5px;flex:1}.gr .seg button.on{background:var(--raise);color:var(--ink)}.gr .lines{flex:none;align-content:start;gap:6px;min-height:70px;padding:8px 16px 6px;display:grid}.gr .ln{white-space:nowrap;align-items:center;gap:8px;height:26px;font-size:15px;font-weight:500;display:flex;overflow:hidden}.gr .ln em{font:700 13px/25px var(--font);color:#312e2b;text-align:center;background:#fff;border-radius:3px;flex:none;min-width:56px;padding:0 6px}.gr .ln em.blk{color:#fff;background:#403d39}.gr .ln div{scrollbar-width:none;color:var(--t2);align-items:center;gap:5px;display:flex;overflow-x:auto}.gr .ln div::-webkit-scrollbar{display:none}.gr .ln span{color:var(--mute);margin-left:4px}.gr .oname{text-align:center;color:var(--t2);text-overflow:ellipsis;white-space:nowrap;flex:none;height:24px;padding:0 16px;font-size:13.5px;font-weight:600;line-height:22px;overflow:hidden}.gr .list{flex:1;min-height:70px;padding:0 16px;font-size:15px;font-weight:600;overflow-y:auto}.gr .lr{border-radius:4px;grid-template-columns:42px 1fr 1fr;align-items:center;min-height:35px;display:grid}.gr .lr.alt{background:var(--faint)}.gr .lr>span{color:var(--mute);padding-left:10px;font-weight:500}.gr .list .mv{font-size:15px}.gr .list .mv .mk{margin:0 5px 0 0}.gr .vr{border-left:1px solid var(--dim);color:var(--t2);flex-wrap:wrap;align-items:center;gap:3px 4px;margin-left:12px;padding:5px 8px 7px 14px;font-weight:500;display:flex}.gr .vr span{color:var(--mute);margin-left:4px;font-size:13px}.gr .vr .mv{color:var(--t2);font-size:14px;font-weight:500}.gr .tabs5{padding:8px 16px max(16px,calc(env(safe-area-inset-bottom) + 2px));background:var(--panel);flex:none;grid-template-columns:1fr 1fr 78px 1fr 1fr;align-items:center;gap:2px;display:grid}.gr .tabs5 .go{place-items:center;height:48px;display:grid}.gr .tabs5 .go svg{width:24px;height:24px;color:var(--ink)}.gr .tabs5 .ab{font-size:12px}.gr .ex{text-align:left;border-radius:4px;grid-template-columns:64px 1fr 48px;align-items:center;gap:8px;width:100%;min-height:40px;padding:4px 10px;font-size:14.5px;font-weight:600;display:grid}.gr .ex:nth-child(odd){background:var(--faint)}.gr .ex span{color:var(--t2);font-size:13px;font-weight:400}.gr .ex em{color:var(--mute);text-align:right;font-size:13px;font-style:normal}.gr .shade{z-index:20;background:#000a;justify-content:center;align-items:flex-end;animation:.2s fin;display:flex;position:absolute;inset:0}.gr .sheet{background:var(--panel);width:100%;max-height:92%;padding:0 16px max(28px,env(safe-area-inset-bottom));overscroll-behavior:contain;border-radius:12px 12px 0 0;animation:.28s cubic-bezier(.2,.8,.2,1) shup;position:relative;overflow:auto}.gr .sheet,.gr .list,.gr .bl{scrollbar-width:none}.gr .sheet:focus,.gr:focus{outline:none}.gr .sheet.full{height:calc(100% - 24px);max-height:none}@keyframes shup{0%{transform:translateY(100%)}}.gr .sheet>h2{height:64px;color:var(--ink);background:inherit;z-index:2;justify-content:space-between;align-items:center;font-size:16px;font-weight:600;display:flex;position:sticky;top:0}.gr .sheet>h2.big{font:800 21px/1 var(--font);color:var(--ink)}.gr .sheet>h2 button{width:44px;height:44px;color:var(--t2);place-items:center;margin-right:-12px;display:grid}.gr .sheet>h2 svg{width:18px;height:18px}.gr .set{min-height:56px;color:var(--t2);text-align:left;justify-content:space-between;align-items:center;gap:12px;width:100%;font-size:16px;font-weight:600;display:flex;position:relative}.gr .set select{opacity:0;cursor:pointer;width:100%;height:100%;font-size:16px;position:absolute;inset:0}.gr .set em{color:var(--g);text-align:right;align-items:center;gap:6px;font-style:normal;display:flex}.gr .set em svg{flex:none;width:16px;height:16px}.gr .set:focus-within em{text-decoration:underline}.gr .tg{background:var(--raise);border-radius:16px;flex:none;width:51px;height:31px;transition:background .2s;position:relative}.gr .tg:after{content:\"\";background:#fff;border-radius:50%;width:27px;height:27px;transition:transform .2s;position:absolute;top:2px;left:2px;box-shadow:0 2px 4px #0005}.gr [aria-checked=true] .tg{background:var(--g)}.gr [aria-checked=true] .tg:after{transform:translate(20px)}.gr .opt{width:100%;min-height:54px;color:var(--ink);text-align:left;align-items:center;gap:14px;font-size:16px;font-weight:600;display:flex}.gr .opt svg{width:22px;height:22px;color:var(--mute);flex:none}.gr .coaches{grid-template-columns:1fr 1fr;gap:12px;display:grid}.gr .cc{background:var(--card);font:700 16px/1 var(--font);border:3px solid #0000;border-radius:10px;justify-items:center;gap:6px;padding:14px 10px;display:grid}.gr .cc.on{border-color:var(--g)}.gr .cc svg{width:84px;height:82px}.gr .cc span{font:400 12.5px/1.2 var(--font);color:var(--mute)}.gr .fld{background:var(--bg0);border:1px solid var(--raise);width:100%;color:var(--ink);font:400 16px/1.35 var(--font);-webkit-user-select:text;user-select:text;border-radius:7px;padding:12px}.gr .fld::placeholder{color:var(--mute)}.gr textarea.fld{resize:none;height:112px}.gr label.lb{color:var(--t2);margin:18px 0 8px;font-size:14px;font-weight:600;display:block}.gr .err{color:var(--err);margin-top:10px;font-size:14px;line-height:19px}.gr .gm{border-bottom:1px solid var(--line);text-align:left;align-items:center;gap:10px;width:100%;padding:11px 0;font-size:15px;font-weight:600;display:flex}.gr .gm span{flex:1;min-width:0;line-height:19px}.gr .gm small{color:var(--mute);font-size:13px;font-weight:400;display:block}.gr .gm i{width:22px;height:22px;font:800 14px/1 var(--font);background:var(--raise);border-radius:4px;place-items:center;display:grid}.gr .gm i.w{background:var(--g)}.gr .gm i.l{background:#fa412d}.gr .conf{z-index:40;pointer-events:none;width:9px;height:14px;position:absolute}.gr .toast{z-index:40;color:#312e2b;white-space:nowrap;background:#fff;border-radius:7px;padding:10px 16px;font-size:14px;font-weight:600;animation:.2s fin;position:absolute;bottom:150px;left:50%;transform:translate(-50%);box-shadow:0 4px 16px #0008}.gr .pb,.gr .nav,.gr .evv,.gr .deskg,.gr[data-v=sum] :is(.ev,.coach,.lines,.bdw,.strip,.oname,.list,.acts,.tabs5),.gr[data-v=rev] :is(.pane,.foot,.lines,.oname,.list,.tabs5),.gr[data-v=ana] :is(.pane,.foot,.coach,.strip,.acts),.gr[data-v=drill] :is(.pane,.foot,.lines,.oname,.list,.tabs5){display:none}.gr[data-v=ana] .ev{margin-top:0}@media (height<=700px) and (width<=899px){.gr{--bs:min(100vw,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 268px))}.gr .hd,.gr .hd button{height:40px}.gr .ev{margin-top:2px}.gr .strip,.gr .strip>button{height:42px}.gr .acts{min-height:54px;padding-bottom:max(6px,env(safe-area-inset-bottom))}.gr .go,.gr button.go{height:44px;line-height:42px}.gr .coach{min-height:106px}.gr .bub,.gr .face{bottom:8px}}@media (width>=900px),(orientation:landscape) and (height<=560px){.gr{background:var(--bg);--bs:min(calc(100dvh - 120px),calc(100vw - min(400px,42vw) - 90px));grid-template-rows:auto auto auto auto minmax(0,1fr) auto auto auto;grid-template-columns:minmax(0,1fr) min(400px,42vw);animation:.25s fin;display:grid}.gr>*{background:var(--panel);grid-column:2}.gr .hd{background:var(--bg0);grid-row:1;height:52px;padding:0}.gr .hd h1{font-size:18px}.gr .hd button svg,.gr .hd div button svg{width:19px;height:19px}.gr .bdw{grid-area:1/1/-1;grid-template-columns:28px var(--bs);background:0 0;place-content:center;align-self:center;column-gap:8px;padding:0 18px;display:grid!important}.gr .bd{width:var(--bs);border-radius:4px;grid-column:2}.gr .ev{display:none!important}.gr .evv{background:var(--evb);border-radius:3px;grid-column:1;width:28px;display:block;position:relative;overflow:hidden}.gr .evv i{background:var(--evw);transform-origin:bottom;transition:transform .5s cubic-bezier(.3,.7,.3,1);position:absolute;inset:0}.gr .evv b{text-align:center;font:700 10px/1 var(--font);color:var(--evwt);position:absolute;bottom:5px;left:0;right:0}.gr .evv.blk b{color:var(--evbt);top:5px;bottom:auto}.gr.flip .evv,.gr.flip .evv b{transform:scaleY(-1)}.gr .pb{grid-column:2;align-items:center;gap:10px;height:46px;font-size:14px;font-weight:600;display:flex}.gr .pb .av{border-radius:4px;width:34px;height:34px}.gr .pb .av i{width:27px;height:27px}.gr .pb small{color:var(--mute);font-weight:400}.gr .pb .cap{color:var(--mute);align-items:center;height:16px;margin-top:2px;font-size:14px;display:flex}.gr .cap span{margin-right:3px;display:flex}.gr .cap i{background:50%/contain no-repeat;width:17px;height:17px}.gr .cap i+i{margin-left:-9px}.gr .pb .cap small{margin-left:8px;font-size:12px}.gr .pb .ck{font:700 20px/34px var(--font);background:var(--panel);color:var(--t2);border-radius:4px;margin-left:auto;padding:0 12px}.gr .pb .ck.on{color:#312e2b;background:#fff}.gr .coach{flex:none;grid-row:2;align-items:flex-end;min-height:140px;padding:22px 16px 6px;display:flex}.gr .coach .face,.gr .coach .bub{position:relative;bottom:auto;left:auto;right:auto}.gr .coach .bub{touch-action:auto;flex:1;justify-content:flex-start;min-height:78px}.gr .acts{grid-row:3;grid-template-columns:repeat(4,1fr);gap:6px;min-height:0;padding:8px 16px}.gr .ab{background:var(--hover);height:40px;box-shadow:var(--secS);border-radius:6px;flex-direction:row}.gr .ab svg{width:17px;height:17px}.gr .acts .go{height:40px;font-size:16px;line-height:38px}.gr .strip{display:none!important}.gr[data-v=rev] .list{grid-row:5;padding:4px 16px;display:block}.gr[data-v=ana] .list{grid-row:5}.gr .lines{grid-row:2;padding:12px 16px}.gr .oname{grid-row:3}.gr .lr{min-height:29px}.gr .list,.gr .list .mv{font-size:14px}.gr[data-v=rev] .deskg{grid-row:6;padding:8px 16px;display:block}.gr[data-v=rev] .nav{background:var(--bg0);grid-row:7;grid-template-columns:repeat(5,1fr);gap:8px;padding:8px 16px 16px;display:grid}.gr .nav button{background:var(--hover);height:42px;box-shadow:var(--secS);color:var(--t2);border-radius:6px;place-items:center;display:grid}.gr .nav button svg{width:18px;height:18px}.gr .nav button:disabled{color:var(--dim)}.gr .pane{grid-row:2/-2;padding-top:4px}.gr .foot{grid-row:-2;padding:12px 16px 16px}.gr .tabs5{grid-row:7;padding:10px 12px}.gr .shade{background:#0009;grid-column:1/-1;align-items:center}.gr .sheet,.gr .sheet,.gr .list,.gr .bl{scrollbar-width:none}.gr .sheet:focus,.gr:focus{outline:none}.gr .sheet.full{border-radius:8px;width:460px;height:auto;max-height:82%;animation:.2s pop}.gr .toast,.gr .fly,.gr .conf{background:0 0}.gr .toast{background:#fff}}@media (orientation:landscape) and (height<=560px){.gr{--bs:min(calc(100dvh - 20px),50vw)}.gr .pb,.gr .deskg{display:none!important}.gr .coach{min-height:96px;padding:8px 10px 4px}.gr .hd,.gr .hd button{height:42px}.gr[data-v=rev] .nav{padding:4px 10px}.gr .nav button{height:34px}.gr .face,.gr .bub:before{display:none}}@media (prefers-reduced-motion:reduce){.gr,.gr *{transition-duration:10ms!important;animation-duration:10ms!important}}.gr .bt.more{padding-bottom:12px;-webkit-mask:linear-gradient(#000 calc(100% - 18px),#0000);mask:linear-gradient(#000 calc(100% - 18px),#0000)}@media (height<=700px) and (width<=899px){.gr[data-v=ana]{--bs:min(100vw,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 306px))}.gr .bub .bl{flex:0 auto;overflow-y:auto}}.gr .bub.t5:before{display:none}.gr .coach:has(.t5) .face{display:none}.gr .bub.t5{left:16px}.gr .av{color:#5c5955}.gr .av img{object-fit:cover;width:100%;height:100%}.gr .av svg{width:70%;height:70%}@media (width<=860px){.gr[data-l] .foot{padding:10px 16px calc(var(--navt) + 14px);background:0 0}.gr[data-l] .pane{-webkit-mask-image:linear-gradient(#000 calc(100% - 18px),#0000);mask-image:linear-gradient(#000 calc(100% - 18px),#0000)}}", Oe = window.Look, ke = window.Sounds, { COLOR: Ae, IC: T, mark: je, fig: Me } = Oe, Ne = (e) => `background-image:var(--${e})`, Pe = {
	get green() {
		return Oe.L.arrow;
	},
	red: "#eb6150",
	orange: "#ffaa00",
	blue: "#4d8fd6"
}, Fe = "abcdefgh", Ie = {
	p: "pawn",
	n: "knight",
	b: "bishop",
	r: "rook",
	q: "queen",
	k: "king"
}, Le = (e) => `<i class="pc" style="${Ne(e)}"></i>`, Re = () => !Oe.ms() || matchMedia("(prefers-reduced-motion: reduce)").matches;
function ze(e) {
	let t = /* @__PURE__ */ new Map();
	return e.split(" ")[0].split("/").forEach((e, n) => {
		let r = 0;
		for (let i of e) /\d/.test(i) ? r += +i : (t.set(Fe[r] + (8 - n), (i === i.toUpperCase() ? "w" : "b") + i.toLowerCase()), r++);
	}), t;
}
function Be(e, t) {
	let n = [...e].filter(([e, n]) => t.get(e) !== n), r = [...t].filter(([t, n]) => e.get(t) !== n), i = [];
	for (let [e, t] of r) {
		let r = n.findIndex((e) => e[1] === t);
		r < 0 && (r = n.findIndex((n) => n[1][0] === t[0] && (n[1][1] === "p" && /[18]/.test(e) && /[27]/.test(n[0]) || t[1] === "p" && /[18]/.test(n[0]) && /[27]/.test(e)))), r >= 0 && i.push([n.splice(r, 1)[0][0], e]);
	}
	return i.length <= 2 && n.length <= 1 ? i : [];
}
var Ve = class {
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
	moves = null;
	early = !1;
	stopDrag = null;
	onEarly = () => {};
	uArrows = /* @__PURE__ */ new Set();
	marks = /* @__PURE__ */ new Set();
	quiet = !1;
	soon = 0;
	get legal() {
		if (this.moves) return this.moves;
		let e = this.view, t = e.fen.split(" ")[1];
		if (!e.movable || e.movable !== "both" && e.movable !== t) return this.moves = [];
		try {
			return this.moves = new w(e.fen).moves({ verbose: !0 });
		} catch {
			return this.moves = [];
		}
	}
	waits(e) {
		let t = this.view;
		return !!t.movable && t.movable !== "both" && t.movable !== t.fen.split(" ")[1] && this.pcs.get(e)?.[0] === t.movable;
	}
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
		t.addEventListener("pointerdown", (e) => this.down(e)), t.addEventListener("touchmove", (e) => {
			e.cancelable && e.preventDefault();
		}, { passive: !1 }), t.addEventListener("contextmenu", (e) => e.preventDefault()), t.addEventListener("click", (e) => {
			let t = e.target.closest(".sq")?.dataset.s;
			e.detail === 0 && t && this.tap(t);
		});
	}
	name(e) {
		let t = e >> 3, n = e & 7;
		return this.flipped ? Fe[7 - n] + (t + 1) : Fe[n] + (8 - t);
	}
	xy(e) {
		let t = Fe.indexOf(e[0]), n = +e[1];
		return this.flipped ? [7 - t + .5, n - .5] : [t + .5, 8 - n + .5];
	}
	at(e) {
		let t = this.grid.getBoundingClientRect(), n = Math.floor((e.clientX - t.left) / t.width * 8), r = Math.floor((e.clientY - t.top) / t.height * 8);
		return n < 0 || n > 7 || r < 0 || r > 7 ? null : this.name(r * 8 + n);
	}
	over(e) {
		let t = this.grid.getBoundingClientRect(), n = t.width / 8, r = e.clientX - t.left, i = e.clientY - t.top, a = (e) => Math.max(0, Math.min(7, Math.floor(e / n)));
		return r < -n / 2 || i < -n / 2 || r > t.width + n / 2 || i > t.height + n / 2 ? null : this.name(a(i) * 8 + a(r));
	}
	pic(e) {
		return this.cells.find((t) => t.el.dataset.s === e)?.el.querySelector(".pc") ?? null;
	}
	flip(e) {
		this.flipped = e ?? !this.flipped, this.view.fen && this.set(this.view);
	}
	set(e) {
		let t = this.pcs, n = this.view.fen !== e.fen, r = !!this.view.fen, i = this.view.movable;
		if (this.view = e, this.pcs = ze(e.fen), (n || !e.movable) && (this.moves = null), (n || !e.movable) && (this.early && this.sel && e.movable && this.pcs.get(this.sel) === t.get(this.sel) || (this.sel = null, n && this.stopDrag?.()), e.fen.split(" ")[1] === e.movable && (this.early = !1)), n && (this.uArrows.clear(), this.marks.clear(), this.box.classList.remove("on")), i !== e.movable && (this.moves = null), this.moves || (clearTimeout(this.soon), this.soon = window.setTimeout(() => {
			this.el.isConnected && this.legal;
		}, 60)), this.draw(), n && r && !this.quiet && !Re()) for (let [e, n] of Be(t, this.pcs)) {
			let t = this.xy(e), r = this.xy(n);
			this.pic(n)?.animate([{
				transform: `translate(${(t[0] - r[0]) * 100}%,${(t[1] - r[1]) * 100}%) scale(1.06)`,
				zIndex: 6
			}, {
				transform: "none",
				zIndex: 6
			}], {
				duration: Oe.ms(),
				easing: "cubic-bezier(.3,.7,.4,1)"
			});
		}
		this.badge();
	}
	draw() {
		let e = this.view, t = e.fen.split(" ")[1], n = new Map((e.tints ?? []).map((e) => [e.sq, e.color])), r = this.sel ? this.legal.filter((e) => e.from === this.sel) : [], i = "";
		try {
			let t = new w(e.fen);
			t.isCheck() && (i = [...this.pcs].find(([, e]) => e === t.turn() + "k")?.[0] ?? "");
		} catch {}
		this.cells.forEach((a, o) => {
			let s = this.name(o), c = this.pcs.get(s) ?? "", l = o >> 3, u = o & 7, d = this.coords, f = [
				"sq",
				(l + u) % 2 ? "d" : "",
				e.last && (s === e.last.from || s === e.last.to) ? "last" : "",
				s === this.sel ? "sel" : "",
				s === i ? "chk" : "",
				this.marks.has(s) ? "noted" : "",
				this.dots && r.some((e) => e.to === s) ? c ? "hit" : "dot" : "",
				c && c[0] === t && (e.movable === "both" || e.movable === t) ? "can" : ""
			].filter(Boolean).join(" ");
			a.c !== f && (a.c = f, a.el.className = f);
			let p = s + c + (n.get(s) ?? "") + d;
			if (a.k === p) return;
			a.k = p, a.el.dataset.s = s, a.el.setAttribute("aria-label", c ? `${c[0] === "w" ? "White" : "Black"} ${Ie[c[1]]} on ${s}` : s);
			let m = a.el.querySelector(".pc"), h = m && m.dataset.t === c;
			a.el.innerHTML = (d && u === 0 ? `<span class="co r">${s[1]}</span>` : "") + (d && l === 7 ? `<span class="co f">${s[0]}</span>` : "") + (n.has(s) ? `<b style="background:${n.get(s)}"></b>` : "") + (c && !h ? Le(c) : ""), c && (h ? a.el.append(m) : a.el.querySelector(".pc").dataset.t = c);
		}), this.arrows(e.arrows ?? []);
	}
	redraw() {
		this.bdg.dataset.k = "-", this.ar.dataset.h = "-", this.view.fen && (this.draw(), this.badge());
	}
	badge() {
		let e = this.view, t = this.bdg, n = e.mark && Oe.shows(e.mark) && e.last ? e.mark + e.last.to + e.fen + this.flipped : "";
		if (t.dataset.k === n || (t.dataset.k = n, t.hidden = !n, !n)) return;
		let [r, i] = this.xy(e.last.to);
		t.style.left = `${Math.min((r + .5) * 12.5 - 3.2, 93.4)}%`, t.style.top = `${Math.max((i - .5) * 12.5 - 3.4, 0)}%`, t.innerHTML = je(e.mark), t.classList.remove("anim"), t.offsetWidth, t.classList.add("anim");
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
			r.from === r.to || t.has(e) || (t.add(e), n += this.arrow(r.from, r.to, Pe[r.tone]));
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
		].map((e) => `<button type="button" data-p="${e}" aria-label="Promote to ${Ie[e]}">${Le(n + e)}</button>`).join(""), this.box.classList.add("on"), this.box.onclick = (n) => {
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
		if (this.waits(e)) {
			let t = this.sel === e;
			return this.sel = e, this.early = !0, this.draw(), this.onEarly(), t ? "again" : "picked";
		}
		return this.sel && (this.sel = null, this.draw()), null;
	}
	down(e) {
		let t = this.at(e);
		if (!t) return;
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
		if ((this.marks.size || this.uArrows.size) && (this.marks.clear(), this.uArrows.clear(), this.draw()), this.stopDrag) {
			if (!this.ghost.hidden) return;
			this.stopDrag();
		}
		let n = this.tap(t);
		if (n !== "picked" && n !== "again") return;
		let r = e.clientX, i = e.clientY, a = this.ghost, o = !1, s = (n) => {
			n.pointerId === e.pointerId && (!o && Math.hypot(n.clientX - r, n.clientY - i) > 4 && (o = !0, a.innerHTML = Le(this.pcs.get(t)), a.hidden = !1, a.style.width = a.style.height = `${this.grid.clientWidth / 8}px`, this.pic(t)?.classList.add("lift")), o && (a.style.transform = `translate3d(${n.clientX}px,${n.clientY}px,0) translate(-50%,-50%) scale(1.12)`));
		}, c = this.stopDrag = () => {
			this.stopDrag = null, removeEventListener("pointermove", s), removeEventListener("pointerup", l), removeEventListener("pointercancel", l), a.hidden = !0, this.pic(t)?.classList.remove("lift");
		}, l = (r) => {
			if (r.pointerId === e.pointerId) if (c(), o) {
				let e = r.type === "pointerup" ? this.over(r) : null;
				e && e !== t && this.play(t, e, !0);
			} else n === "again" && r.type === "pointerup" && (this.sel = null, this.draw());
		};
		addEventListener("pointermove", s), addEventListener("pointerup", l), addEventListener("pointercancel", l);
	}
}, He = {
	p: 1,
	n: 3,
	b: 3,
	r: 5,
	q: 9,
	k: 0
};
function Ue(e, t) {
	let n;
	try {
		n = new w(e);
	} catch {
		return 0;
	}
	return We(n, t);
}
function We(e, t) {
	let n = e.get(t);
	if (!n || n.color === e.turn()) return 0;
	let r = e.attackers(t, e.turn()).map((t) => ({
		from: t,
		value: Ge(e.get(t)?.type ?? "k")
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
		let o = (He[n.type] ?? 0) - We(e, t);
		return e.undo(), Math.max(0, o);
	}
	return 0;
}
function Ge(e) {
	return e === "k" ? 100 : He[e] ?? 0;
}
//#endregion
//#region src/lib/analysis/side.ts
function Ke(e, t) {
	return t ? t === "w" : e % 2 == 0;
}
//#endregion
//#region src/lib/analysis/classify.ts
function qe(e) {
	let t = 103.1668 * Math.exp(-.09 * e) - 3.1669;
	return Math.min(100, Math.max(0, t));
}
var Je = .37, Ye = 1;
function Xe(e) {
	if (e.length === 0) return null;
	let t = e.reduce((e, t) => e + Math.max(t.accuracy, Ye) ** Je, 0);
	return Math.min(100, Math.max(0, (t / e.length) ** (1 / Je)));
}
function Ze(e, t) {
	return Xe(e.filter((e) => Ke(e.moveIndex, e.color) === (t === "white") && e.classification !== "Book" && e.classification !== "Forced"));
}
function Qe(e, t) {
	let n = (e) => Ke(e.moveIndex, e.color) === (t === "white") && e.classification !== "Book" && e.classification !== "Forced", r = (t) => Xe(e.filter((e) => n(e) && e.phase === t));
	return {
		opening: r("opening"),
		middlegame: r("middlegame"),
		endgame: r("endgame")
	};
}
function $e(e) {
	return 50 + 50 * (2 / (1 + Math.exp(-.00368208 * e)) - 1);
}
function et(e) {
	return e.cp === null ? e.mate === null ? 0 : e.mate > 0 ? 1e4 : -1e4 : e.cp;
}
var tt = 80, nt = 55, rt = 10, it = 45, at = 1, ot = 20, st = 20;
function ct(e) {
	let t = e.split(" ")[0], n = 0;
	for (let e of t) {
		let t = e.toLowerCase();
		(t === "n" || t === "b" || t === "r" || t === "q") && (n += He[t]);
	}
	return n;
}
function lt(e, t, n) {
	let r = e.get(t);
	if (!r) return !1;
	let i = r.color === "w" ? "b" : "w", a = e.attackers(t, r.color), o = e.attackers(t, i).filter((t) => a.length === 0 || e.get(t)?.type !== "k").filter((r) => !n || E(e, r, t));
	if (o.length === 0) return !1;
	let s = He[r.type] ?? 0;
	return o.some((t) => (He[e.get(t)?.type ?? "k"] ?? 0) < s) ? !0 : o.length > a.length;
}
function E(e, t, n) {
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
function ut(e) {
	if (!e.color || !e.before || !e.after || e.piece === "k" || e.piece === "p") return [];
	try {
		let t = new w(e.after), n = He[e.piece] ?? 0;
		if (e.captured && (He[e.captured] ?? 0) >= n || !lt(t, e.to, !0)) return [];
		let r = new w(e.before);
		for (let i of r.board()) for (let a of i) if (!(!a || a.color !== e.color || a.square === e.from || a.type === "k" || a.type === "p") && !((He[a.type] ?? 0) < n) && lt(r, a.square, !1) && !lt(t, a.square, !0)) return [];
		return [e.to];
	} catch {
		return [];
	}
}
function dt(e) {
	return ut(e).length > 0;
}
function ft(e, t) {
	if (!t?.before || !e.color || !e.before || !e.after || e.captured || e.piece === "k" || e.piece === "p") return [];
	try {
		let n = new w(e.after);
		if (n.isCheck()) return [];
		let r = new w(e.before), i = new w(t.before);
		return n.board().flat().filter((t) => t != null && t.color === e.color && t.square !== e.to && t.type !== "k" && t.type !== "p").map((e) => e.square).filter((t) => n.attackers(t, e.color).length === 0 && lt(n, t, !0) && lt(r, t, !1) && !lt(i, t, !1));
	} catch {
		return [];
	}
}
function D(e, t) {
	let n = 0;
	for (let r of e.split(" ")[0]) {
		let e = He[r.toLowerCase()];
		e != null && (n += (r === r.toLowerCase() ? "b" : "w") === t ? e : -e);
	}
	return n;
}
function pt(e, t, n) {
	if (!t || n.length === 0 || !e.color || !e.before || !e.after) return !1;
	try {
		let r = new w(e.after), [i, a, o] = t.split(" "), s = r.move(i);
		if (!s.captured || !n.includes(s.to) || (a && r.move(a), D(r.fen(), e.color) < D(e.before, e.color))) return !1;
		let c = o ? r.move(o).captured : void 0;
		return c == null || c === "p";
	} catch {
		return !1;
	}
}
function mt(e) {
	if (!e.after || !e.piece || !e.color) return !1;
	let t = He[e.piece] ?? 0;
	try {
		let n = new w(e.after), r = e.color === "w" ? "b" : "w";
		for (let i of n.board()) for (let a of i) if (!(!a || a.color !== e.color || a.square === e.to) && !((He[a.type] ?? 0) <= t) && n.isAttacked(a.square, r) && !n.isAttacked(a.square, e.color)) return !0;
		return !1;
	} catch {
		return !1;
	}
}
function ht(e) {
	if (!e.before) return !1;
	try {
		return new w(e.before).moves().length === 1;
	} catch {
		return !1;
	}
}
var gt = 1600, _t = 2e3, vt = {
	brilliantLossMax: 2,
	greatNearBestLossMax: 1.5,
	greatHeldLossMax: Infinity,
	greatRefutationGapMin: 15,
	greatRefutationWinPctMin: 0,
	greatOnlyMoveGapMin: 30,
	greatOnlyMoveWinPctMin: 0,
	greatOnlyMoveSecondMax: 50
}, yt = {
	brilliantLossMax: 3,
	greatNearBestLossMax: 2.5,
	greatHeldLossMax: 2.5,
	greatRefutationGapMin: 5,
	greatRefutationWinPctMin: 40,
	greatOnlyMoveGapMin: 12,
	greatOnlyMoveWinPctMin: 55,
	greatOnlyMoveSecondMax: 100
}, O = {
	brilliantLossMax: 1,
	greatNearBestLossMax: 1,
	greatHeldLossMax: Infinity,
	greatRefutationGapMin: 15,
	greatRefutationWinPctMin: 0,
	greatOnlyMoveGapMin: 35,
	greatOnlyMoveWinPctMin: 0,
	greatOnlyMoveSecondMax: 50
};
function bt(e) {
	return e == null ? vt : e < gt ? yt : e > _t ? O : vt;
}
var xt = 50, St = 85, Ct = 5, wt = 620;
function Tt(e, t, n, r, i, a, o, s, c, l = !1, u = !1, d = !1, f = !1, p = !1) {
	let m = r == null ? void 0 : r - e, h = bt(c), g = !l && n != null && r != null && m != null && e <= h.brilliantLossMax && m >= 50 && !u && !n.promotion && (p || dt(n)) && !mt(n), _ = !f && t && e <= h.greatHeldLossMax && i != null && r != null, v = _ && d && $e(i) >= Math.max(h.greatRefutationGapMin, h.greatRefutationWinPctMin), y = _ && r < St && $e(i) >= Math.max(h.greatOnlyMoveGapMin, h.greatOnlyMoveWinPctMin), b = g || v || y, x = (e) => ({
		classification: e,
		secondLineMatters: b
	});
	if (g && !(a != null && a >= wt && a < 1e4)) return x("Brilliant");
	if (v && a != null) {
		let e = $e(i) - $e(a);
		if (e >= h.greatRefutationGapMin && (r < 90 || e >= xt)) return x("Great");
	}
	if (y && a != null && $e(i) - $e(a) >= h.greatOnlyMoveGapMin && $e(a) < h.greatOnlyMoveSecondMax) return x("Great");
	let S = e <= h.greatNearBestLossMax;
	return !f && S && r != null && s != null && (r < 50 && s >= 50 && s - r >= Ct || r <= 55 && s >= 75) ? x("Great") : x(t ? "Best" : r != null && m != null && r >= tt && m <= nt && (o == null || o < tt) || d && e > rt && r != null && r >= it && o != null && o < tt && s != null && s > at ? "Miss" : e <= 2 ? "Excellent" : e <= 5 ? "Good" : e <= 10 ? "Inaccuracy" : e <= 20 ? "Mistake" : "Blunder");
}
function Et(e, t, n = 0, r, i) {
	return Ot(e, t, n, r, i, null);
}
function Dt(e, t, n, r) {
	let i = /* @__PURE__ */ new Set();
	return {
		analyses: Ot(e, t, 0, n, r, i),
		sensitivePlies: i
	};
}
function Ot(e, t, n, r, i, a) {
	let o = [], s = /* @__PURE__ */ new Map(), c = Math.max(n, ot), l = !1;
	for (let u = 0; u < e.length; u++) {
		!l && e[u].after && ct(e[u].after) <= st && (l = !0);
		let d = u < c ? "opening" : l ? "endgame" : "middlegame", f = u < n, p = e[u].color;
		if (!f && ht(e[u])) {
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
		let g = Ke(u, p), _ = g ? et(m) : -et(m), v = g ? et(h) : -et(h), y = Math.max(0, $e(_) - $e(v)), b = $e(v), x = m.bestMoveSan !== null && e[u].san === m.bestMoveSan, S = m.secondBestCp === null ? null : g ? m.secondBestCp : -m.secondBestCp, ee = u > 0 ? t[u - 1] : null, te = ee ? g ? et(ee) : -et(ee) : null, C = te == null ? void 0 : $e(te), ne = g ? r : i, re = ut(e[u]), ie = re.length === 0 && x ? ft(e[u], e[u - 1]) : [], ae = [...re, ...ie], oe = pt(e[u], h.pv, ae), se = et(m) * (g ? 1 : -1) >= 1e4 && et(h) * (g ? 1 : -1) < 1e4, ce = s.get(u - 1), le = ce === "Mistake" || ce === "Blunder" || ce === "Miss", ue = u > 0 ? e[u - 1] : void 0, de = e[u].captured, fe = !!(ue?.captured && de && ue.to === e[u].to && He[de] <= He[ue.captured]), { classification: pe, secondLineMatters: me } = Tt(y, x, e[u], $e(_), _, S, C, b, ne, a == null && s.get(u - 2) === "Brilliant" || se, oe, le, fe, ie.length > 0);
		if (a != null && me && a.add(u), f && pe !== "Brilliant" && pe !== "Great") {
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
		s.set(u, pe), o.push({
			moveIndex: u,
			color: p,
			lossInWinPct: y,
			classification: pe,
			accuracy: qe(y),
			winPctAfterRaw: b,
			phase: d
		});
	}
	return o;
}
//#endregion
//#region src/app/coach.ts
var k = {
	p: "pawn",
	n: "knight",
	b: "bishop",
	r: "rook",
	q: "queen",
	k: "king"
}, A = (e) => e.charCodeAt(0) - 97, kt = (e) => e[1] - 1, j = (e, t) => e < 0 || e > 7 || t < 0 || t > 7 ? null : "abcdefgh"[e] + (t + 1), At = (e) => e === "w" ? "b" : "w", M = (e) => e === "k" ? 100 : He[e] ?? 0, jt = [
	"d4",
	"e4",
	"d5",
	"e5"
], Mt = () => ({
	arrows: [],
	squares: []
}), Nt = (e) => e.cp ?? (e.mate ? Math.sign(e.mate) * 1e4 : 0);
function Pt(e, t) {
	let n = e.split(" ");
	return n[1] = t, n[3] = "-", n.join(" ");
}
var Ft = (e) => {
	try {
		return new w(e);
	} catch {
		return null;
	}
}, It = (e) => e === "w" ? "White" : "Black", Lt = {
	b: [
		[1, 1],
		[1, -1],
		[-1, 1],
		[-1, -1]
	],
	r: [
		[1, 0],
		[-1, 0],
		[0, 1],
		[0, -1]
	]
};
Lt.q = [...Lt.b, ...Lt.r];
var Rt = (e) => e.length < 2 ? e.join("") : `${e.slice(0, -1).join(", ")} and ${e[e.length - 1]}`, zt = [
	"no",
	"one",
	"two",
	"three",
	"four",
	"five",
	"six",
	"seven",
	"eight",
	"nine"
];
function Bt(e, t, n, r) {
	let i = 0;
	for (let n = 0; n < 8; n++) for (let a = 0; a < 8; a++) {
		let o = j(n, a);
		o !== t && e.get(o)?.color !== r && e.attackers(o, r).includes(t) && i++;
	}
	return n === "p" ? 0 : i;
}
function Vt(e, t, n, r) {
	for (let i = 1; i < 8; i++) {
		let a = j(A(t) + n * i, kt(t) + r * i);
		if (!a) return null;
		let o = e.get(a);
		if (o) return {
			sq: a,
			...o
		};
	}
	return null;
}
function Ht(e) {
	let t = e.board().flat().reduce((e, t) => e + (t && t.type !== "k" ? (t.color === "w" ? 1 : -1) * M(t.type) : 0), 0), n = Math.abs(t);
	return n < 1 ? "material is level" : `${It(t > 0 ? "w" : "b")} is ${n < 1.5 ? "a pawn" : n < 2.5 ? "two pawns" : n < 4 ? "about a piece" : n < 6.5 ? "about a rook" : "far"} ahead`;
}
function Ut(e, t) {
	let n = [], r = e.color, i = At(r), a = e.promotion ?? e.piece, o = k[e.piece], s = e.to, c = e.from, l = Ft(e.after), u = Ft(e.before);
	if (!l || !u) return n;
	let d = (e, t, r, i, a, ...o) => n.push({
		kind: e,
		theme: t,
		weight: r,
		to: i,
		hint: {
			...Mt(),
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
	}), m = l.board().flat().filter((e) => e && "nbrq".includes(e.type)).length <= 5, h = r === "w" ? "1" : "8", g = l.moveNumber() * 2, _ = (e, t = l) => `${k[t.get(e).type]} on ${e}`, v = () => {
		let e = l.findPiece({
			type: "k",
			color: i
		})[0], t = l.attackers(e, r), n = t[0] && l.attackers(t[0], r)[0];
		return t.length > 1 ? [`Checkmate, with check from the ${_(t[0])} and the ${_(t[1])} together. Only a king move could answer both, and it has none.`] : [Math.max(Math.abs(A(e) - A(t[0])), Math.abs(kt(e) - kt(t[0]))) === 1 && n ? `Checkmate. The king can't take the ${_(t[0])} because the ${_(n)} guards it, and every other square is covered.` : `Checkmate. The ${_(t[0])} gives the check, and the king on ${e} has no free square.`];
	};
	if (l.isCheckmate()) return d("mate", "mate", 100, "deliver checkmate", {}, v()), n;
	let y = () => {
		let t = b.filter((e) => e.type !== "k" && !u.attackers(e.square, r).includes(c)).sort((e, t) => M(t.type) - M(e.type))[0];
		if (t && x && t.type === a && l.attackers(t.square, i).length) return [
			`The ${o} goes to ${s} and `,
			p(`offers a trade with the ${_(t.square)}`, [f(s, t.square)], [t.square]),
			"."
		];
		if (t) return [
			`From ${s} the ${o} `,
			p(`looks at the ${_(t.square)}`, [f(s, t.square)], [t.square]),
			"."
		];
		let n = l.board().flat().find((e) => e && e.color === r && e.square !== s && e.type !== "k" && l.attackers(e.square, r).includes(s) && !u.attackers(e.square, r).includes(c) && l.attackers(e.square, i).length);
		if (n) return [
			`The ${o} adds `,
			p(`cover to the ${_(n.square)}`, [f(s, n.square)], [n.square]),
			`, which ${It(i)} is attacking.`
		];
		if (e.piece === "p") {
			let e = r === "w" ? 1 : -1, t = [j(A(s) - 1, kt(s) + e), j(A(s) + 1, kt(s) + e)].filter(Boolean);
			return [
				`The pawn steps to ${s}${t.length ? " and takes " : ""}`,
				...t.length ? [p(Rt(t), [], t), ` away from ${It(i)}`] : [],
				"."
			];
		}
		if (e.piece === "k" && u.isCheck()) return [`The king steps out of check from the ${_(u.attackers(c, i)[0], u)}.`];
		if (e.piece === "k") return [`The king moves from ${c} to ${s}.`];
		let d = [..."abcdefgh"].map((e) => e + h).filter((e) => {
			let t = l.get(e);
			return t?.type === "r" && t.color === r;
		});
		if (c[1] === h && s[1] !== h && d.length === 2 && l.attackers(d[1], r).includes(d[0])) return [
			`With the ${o} on ${s}, `,
			p("the rooks are connected", [f(d[0], d[1])], d),
			"."
		];
		let m = Bt(u, c, e.piece, r), g = Bt(l, s, a, r);
		return [g > m ? `The ${o} reaches ${g} squares from ${s}. On ${c} it had ${m}.` : `The ${o} moves from ${c} to ${s}.`];
	};
	if (l.isStalemate()) return d("stale", "endgame", 99, "force stalemate", {}, [`Stalemate. ${It(i)} isn't in check but has no legal move, so it's a draw.`]), n;
	let b = l.board().flat().filter((e) => e && e.color === i && l.attackers(e.square, r).includes(s)), x = Ue(e.after, s) <= 0, S = b.filter((e) => e.type === "k" || M(e.type) > M(a) || !l.attackers(e.square, i).length && e.type !== "p");
	if (x && S.length >= 2) {
		let e = [...S].sort((e, t) => M(t.type) - M(e.type)).slice(0, 2).map((e) => k[e.type]), t = e[0] === e[1] ? `both ${e[0]}s` : `the ${e[0]} and ${e[1]}`, n = S.map((e) => f(s, e.square));
		d("fork", "fork", 90, `fork ${t}`, { arrows: n }, S.some((e) => e.type === "k") ? [
			`The ${o} on ${s} gives check and `,
			p(`hits the ${_(S.filter((e) => e.type !== "k").sort((e, t) => M(t.type) - M(e.type))[0].square)}`, n, [s]),
			" too. The king has to be dealt with first."
		] : [
			`From ${s} the ${o} `,
			p("forks", n, [s]),
			` the ${Rt(S.slice(0, 3).map((e) => _(e.square)))}.`
		]);
	}
	if (e.promotion && d("promote", "endgame", 88, "promote the pawn", {}, [`The pawn reaches ${s} and becomes a ${k[e.promotion]}. Now ${Ht(l)}.`]), e.captured) {
		let n = t && t.captured && t.to === s, a = M(e.captured) - Math.max(0, Ue(e.after, s)), c = k[e.captured], u = l.attackers(s, i).map((e) => l.get(e).type), f = u.sort((e, t) => M(e) - M(t))[0], m = l.findPiece({
			type: "k",
			color: i
		})[0];
		n ? d("recapture", "capture", 62, "recapture", {}, [`Takes back the ${c} on ${s}, so ${Ht(l)}.`]) : a >= 1 ? d("wins", "material", 84, `win ${a === 1 ? "a pawn" : `the ${c}`}`, {}, u.length ? [`Takes the ${c} on ${s}. ${M(e.captured) > M(e.piece) ? `If the ${k[f]} takes back, ${It(r)} has given a ${o} for a ${c}.` : `Taking back doesn't pay for ${It(i)}.`}`] : [
			`The ${c} on ${s} `,
			p("had no defender", [], [s]),
			`, so the ${o} takes it for free. Now ${Ht(l)}.`
		]) : a === 0 ? d("trade", "capture", 48, e.captured === e.piece ? `trade ${c}s` : `trade the ${o} for the ${c}`, {}, [`${e.captured === e.piece ? `Trades ${c}s` : `Gives the ${o} for the ${c}`} on ${s}. ${f ? `${It(i)} can take back with ${u.length > 1 && u.filter((e) => e === f).length > 1 ? "either" : "the"} ${k[f]}.` : ""}`.trim()]) : d("sac", "material", 70, `give up the ${o} for an attack`, {}, [`The ${o} takes on ${s} knowing the ${f ? k[f] : "king"} can take it${Math.max(Math.abs(A(m) - A(s)), Math.abs(kt(m) - kt(s))) <= 1 ? `. That pulls apart the cover around the king on ${m}` : ""}.`]);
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
			let a = j(A(s) + e * i, kt(s) + t * i);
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
				if ((o.type === "k" || o.type === "q" && M(n.t) < 9) && x) {
					let e = [f(s, a)];
					d("pin", "pin", 66, `pin the ${k[n.t]}`, { arrows: e }, [
						`The ${k[n.t]} on ${n.sq} is `,
						p("pinned", e, [n.sq]),
						o.type === "k" ? `: the king on ${a} is right behind it, so it can't leave the line.` : `: if it moves, the queen on ${a} is lost.`
					]);
				}
				break;
			}
		}
	}
	for (let e of u.board().flat()) if (e && e.color === r && "brq".includes(e.type) && e.square !== c) {
		for (let t of l.board().flat()) if (t && t.color === i && (t.type === "k" || M(t.type) > M(e.type)) && l.attackers(t.square, r).includes(e.square) && !u.attackers(t.square, r).includes(e.square)) {
			let n = [f(e.square, t.square)];
			d("discover", "fork", 72, `uncover an attack on the ${k[t.type]}`, { arrows: n }, [
				`The ${o} steps aside and the ${_(e.square)} `,
				p(`hits the ${_(t.square)}`, n, [e.square]),
				"."
			]);
			break;
		}
	}
	l.isCheck() && !n.some((e) => e.weight > 65) && d("check", "king", 50, "give check", {}, ((e) => [`Check from ${s}. ${It(i)} has ${e === 1 ? "only one legal answer" : `${zt[e] ?? e} legal answers`}.`])(l.moves().length));
	let ee = S.filter((e) => e.type !== "k").sort((e, t) => M(t.type) - M(e.type))[0];
	if (x && S.length === 1 && ee) {
		let e = [f(s, ee.square)];
		d("attack", "position", 58, `attack the ${k[ee.type]}`, { arrows: e }, [
			`The ${o} on ${s} attacks the `,
			p(_(ee.square), e, [ee.square]),
			M(ee.type) > M(a) ? `, which is worth more than a ${o}.` : ", and nothing defends it."
		]);
	}
	if (!e.captured && Ue(Pt(e.before, i), c) >= 2 && x) d("escape", "position", 60, `move the ${o} to safety`, {}, ((e) => [e ? `The ${_(e, u)} was attacking the ${o}, so it goes from ${c} to ${s}.` : `The ${o} was in danger on ${c}. On ${s} it's safe.`])([...u.attackers(c, i)].sort((e, t) => M(u.get(e).type) - M(u.get(t).type))[0]));
	else if (!e.captured && !l.isCheck() && !u.isCheck()) {
		for (let t of l.board().flat()) if (t && t.color === r && t.square !== s && t.square !== c && t.type !== "k" && Ue(Pt(e.before, i), t.square) >= 1 && Ue(e.after, t.square) <= 0) {
			let n = l.attackers(t.square, r).includes(s) ? [f(s, t.square)] : [];
			if (!n.length && u.attackers(t.square, i).some((e) => l.attackers(t.square, i).includes(e))) continue;
			d("defend", "position", 55, `protect the ${k[t.type]}`, { arrows: n }, ((r) => [
				r ? `The ${_(r, u)} was attacking the ` : "Looks after the ",
				p(_(t.square), n, [t.square]),
				n.length ? `. Now the ${o} covers it.` : `. ${e.san} deals with that.`
			])(u.attackers(t.square, i)[0]));
			break;
		}
	}
	if (/^O-O/.test(e.san) && d("castle", "king", 65, "castle and get the king safe", { squares: [{
		sq: s,
		tone: "orange"
	}] }, (() => {
		let t = e.san.startsWith("O-O-O") ? `d${h}` : `f${h}`, n = r === "w" ? 1 : -1, i = [
			-1,
			0,
			1
		].filter((e) => {
			let t = j(A(s) + e, kt(s) + n), i = t && l.get(t);
			return i && i.type === "p" && i.color === r;
		}).length, a = ![...Array(8).keys()].some((e) => l.get(j(4, e))?.type === "p"), o = Vt(l, t, 0, n);
		return [`The king ${a ? "leaves the open e-file" : "leaves the middle"} for ${s}${i ? `, behind ${zt[i]} pawn${i > 1 ? "s" : ""}` : ""}. ${o && o.color === r ? `The rook lands on ${t}.` : `The rook lands on ${t} with an open line in front of it.`}`];
	})()), (e.piece === "n" || e.piece === "b") && c[1] === h && "bcfg".includes(c[0]) && s[1] !== h && !e.captured) {
		let t = jt.filter((e) => l.attackers(e, r).includes(s)), n = t.slice(0, 2).map((e) => f(s, e));
		if (e.piece === "b" && /^[bg][27]$/.test(s)) {
			let e = j(s[0] === "b" ? 4 : 3, r === "w" ? 4 : 3);
			d("fianchetto", "opening", 47, "fianchetto the bishop", { arrows: [f(s, e)] }, ((t) => [
				"The bishop takes ",
				p("the long diagonal", [f(s, e)], [s]),
				t ? t.color === i ? `, looking at the ${k[t.type]} on ${t.sq}.` : `. For now the ${k[t.type]} on ${t.sq} is in its way.` : ", open from corner to corner."
			])(Vt(l, s, s[0] === "b" ? 1 : -1, r === "w" ? 1 : -1)));
		} else {
			let e = b.filter((e) => e.type !== "k")[0], i = l.getCastlingRights(r).k ? ["f", "g"].map((e) => e + h).filter((e) => l.get(e)) : null, a = i && i.length === 0 && "fg".includes(c[0]) ? ` ${It(r)} can castle now.` : i && i.length === 1 && "fg".includes(c[0]) ? ` Only the ${_(i[0])} stands between ${It(r)} and castling.` : "";
			d("develop", "opening", 45, `develop the ${o}`, { arrows: e ? [f(s, e.square)] : n }, [
				`The ${o} comes out to ${s}`,
				...e ? [", ", p(`hitting the ${_(e.square)}`, [f(s, e.square)], [e.square])] : t.length ? [" and covers ", p(Rt(t), n, t)] : [],
				`.${a}`
			]);
		}
	}
	if (e.piece === "p") {
		let t = A(s), n = kt(s), a = r === "w" ? 1 : -1, o = !0;
		for (let e = n + a; e >= 0 && e < 8; e += a) for (let n of [
			t - 1,
			t,
			t + 1
		]) {
			let r = j(n, e), a = r && l.get(r);
			a && a.type === "p" && (a.color === i || n === t) && (o = !1);
		}
		o && g > 30 && d("passed", "endgame", 57, "push the passed pawn", { arrows: [f(s, j(t, r === "w" ? 7 : 0))] }, ((e) => [
			"The ",
			p("passed pawn", [f(s, j(t, r === "w" ? 7 : 0))], [s]),
			` is ${e === 1 ? "one step" : `${zt[e]} steps`} from becoming a queen, and no pawn can stop it.`
		])(r === "w" ? 7 - n : n)), jt.includes(s) && g < 30 && !e.captured && d("center", "opening", 46, "claim space in the center", { squares: [{
			sq: s,
			tone: "orange"
		}] }, [
			`The pawn on ${s} `,
			p(`controls ${Rt([j(t - 1, n + a), j(t + 1, n + a)].filter(Boolean))}`, [], [j(t - 1, n + a), j(t + 1, n + a)].filter(Boolean)),
			c[1] === (r === "w" ? "2" : "7") ? c[0] === "e" ? ` and lets out the bishop on f${h} and the queen.` : c[0] === "d" ? ` and lets out the bishop on c${h}.` : " and backs up the middle from the side." : "."
		]);
		let u = [[
			"b",
			2,
			5
		], [
			"q",
			3,
			3
		]].some(([, e, t]) => A(c) >= e && A(c) <= t) && g < 24, m = r === "w" ? 0 : 7, _ = null;
		for (let e of [2, 5]) {
			let t = j(e, m), n = l.get(t);
			n?.type === "b" && n.color === r && Math.abs(A(c) - e) === 1 && kt(c) === (r === "w" ? 1 : 6) && (_ = t);
		}
		u && _ && d("openb", "opening", 38, "prepare a bishop for development", {}, [
			"Opens the ",
			p("diagonal", [f(_, j(A(_) + (A(c) - A(_)) * 3, r === "w" ? 3 : 4))], [_]),
			` for the bishop on ${_}.`
		]), (/^[ah][36]$/.test(s) || /^[gh][36]$/.test(s)) && d("luft", "position", 30, "make a useful pawn move", {}, ((e) => [`Keeps ${It(i)}'s pieces off ${/^[ah]/.test(s) ? s[0] === "a" ? "b" : "g" : "h"}${r === "w" ? 4 : 5}${c[0] === "h" && e === `g${h}` ? `, and gives the king a way out on h${r === "w" ? 2 : 7}` : ""}.`])(l.findPiece({
			type: "k",
			color: r
		})[0]));
	}
	if (e.piece === "r") {
		let e = [...Array(8).keys()].some((e) => {
			let t = l.get(j(A(s), e));
			return t?.type === "p" && t.color === r;
		}), t = [...Array(8).keys()].some((e) => l.get(j(A(s), e))?.type === "p");
		kt(s) === (r === "w" ? 6 : 1) ? d("seventh", "position", 52, "bring the rook to the seventh rank", {}, ((e) => [
			"The rook reaches the ",
			p(r === "w" ? "seventh rank" : "second rank", [], [s]),
			e.length ? `, where the ${e.length > 1 ? "pawns" : "pawn"} on ${Rt(e)} ${e.length > 1 ? "have" : "has"} never moved.` : " and shuts the king in behind it."
		])([..."abcdefgh"].map((e) => e + s[1]).filter((e) => {
			let t = l.get(e);
			return t?.type === "p" && t.color === i;
		}))) : !e && A(c) !== A(s) && d("file", "position", 44, `put the rook on the ${t ? "half-open" : "open"} file`, { arrows: [f(s, j(A(s), r === "w" ? 6 : 1))] }, ((e) => [
			"The rook moves to the ",
			p(`${t ? "half-open" : "open"} ${s[0]}-file`, [f(s, j(A(s), r === "w" ? 6 : 1))]),
			e && e.color === i ? `, facing the ${k[e.type]} on ${e.sq}.` : e ? `, behind the ${k[e.type]} on ${e.sq}.` : " and controls all of it."
		])(Vt(l, s, 0, r === "w" ? 1 : -1)));
	}
	if (e.piece === "k" && m) {
		let e = (e) => Math.max(Math.abs(A(e) - 3.5), Math.abs(kt(e) - 3.5));
		e(s) < e(c) && d("king", "endgame", 42, "activate the king", {}, [`${l.board().flat().some((e) => e?.type === "q") ? "Few pieces are left" : "The queens are gone"}, so the king can walk toward the middle: ${c} to ${s}.`]);
	}
	return e.piece === "n" && !e.captured && c[1] !== h && "cdef".includes(s[0]) && "3456".includes(s[1]) && x && d("outpost", "position", 34, "centralize the knight", {}, ((e) => [e ? `The knight settles on ${s}, where no pawn can chase it away.` : `On ${s} the knight reaches ${zt[Bt(l, s, "n", r)]} squares.`])(![-1, 1].some((e) => {
		for (let t = kt(s) + (r === "w" ? 1 : -1); t >= 0 && t < 8; t += r === "w" ? 1 : -1) {
			let n = j(A(s) + e, t), r = n && l.get(n);
			if (r && r.type === "p" && r.color === i) return !0;
		}
		return !1;
	}))), d("improve", "position", 10, `bring the ${o} to ${s}`, {}, y()), n.sort((e, t) => t.weight - e.weight);
}
var Wt = (e, t) => {
	if (!t) return null;
	try {
		return new w(e).move(t);
	} catch {
		return null;
	}
}, Gt = Wt, Kt = (e) => e?.pv?.split(" ").filter(Boolean) ?? [];
function qt(e, t) {
	let n = Ft(e);
	if (!n) return 0;
	let r = n.turn(), i = () => n.board().flat().reduce((e, t) => e + (t && t.type !== "k" ? (t.color === r ? 1 : -1) * M(t.type) : 0), 0), a = i(), o = 0;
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
var Jt = (e) => e >= 8 ? "the queen" : e >= 5 ? "a rook" : e >= 3 ? "a piece" : e >= 2 ? "two pawns" : "a pawn";
function Yt(e) {
	let { m: t, cls: n, before: r, after: i, best: a, seed: o, you: s } = e, c = t.color, l = c === "w" ? 1 : -1, u = s === c, d = u ? "your" : "the", f = s ? u ? "your opponent" : "you" : c === "w" ? "Black" : "White", p = f[0].toUpperCase() + f.slice(1), m = Ut(t, e.prev)[0], h = (e, t = Mt(), n = "Show Moves", r = null) => ({
		toks: e,
		hint: t,
		show: n,
		theme: r
	}), g = (e, t = 0) => e.ing[(o + t) % e.ing.length], _ = (e) => e ? h(g(e), e.hint, e.kind === "fork" ? "Show Fork" : e.kind === "mate" ? "Show Checkmate" : "Show Idea", e.theme) : h([]);
	if (e.last && !e.tried) {
		let n = e.last.result, r = n === "1-0" ? "w" : n === "0-1" ? "b" : null, i = e.last.moves ?? 0, a = t.san.endsWith("#") ? "Checkmate" : "The game ends here", o = e.last.turn;
		if (n === "1/2-1/2") return h([`A draw after ${i} moves. ${o ? `The closest it came to a winner was around ${o}.` : "Neither side ever got far ahead."}`]);
		if (r) return h([`${a} after ${i} moves. ${s ? r === s ? "You win" : "You lose this one" : `${It(r)} wins`}${o ? `, and ${o} is where it turned.` : "."}`]);
	}
	if (n === "Book") {
		let t = m ? g(m) : [];
		return e.lastBook && e.opening ? h([...t, ` That's the last book move in the ${e.opening}.`], m?.hint) : e.named && e.opening ? h([`The ${e.opening}. `, ...t], m?.hint) : _(m);
	}
	if (n === "Forced") return h([i && i.mate && Math.sign(i.mate) !== l ? "The only legal move, and it still loses to a forced checkmate." : `${r && Ft(t.before)?.isCheck() ? `The check leaves ${u ? "you" : It(c)} no other move` : "Every other move is against the rules here"}.`]);
	let v = a && a.san !== t.san ? Ut(a, e.prev)[0] : null, y = v && a ? [
		" Better was to ",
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
	] : [], b = r ? $e(l * Nt(r)) : 50, x = i ? $e(l * Nt(i)) : 50, S = i ? Wt(t.after, i.bestMoveSan) : null, ee = S ? [{
		from: S.from,
		to: S.to,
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
				a ? e === 1 ? `, with the ${k[a.piece]}.` : `, starting with a ${k[a.piece]} move.` : "."
			], t, "Show Checkmate", "mate");
		}
		if (i?.mate && Math.sign(i.mate) !== l && !(r?.mate && Math.sign(r.mate) !== l)) return h([
			`Careful! This lets ${f} `,
			{
				t: `force checkmate in ${Math.max(1, Math.abs(i.mate))}`,
				h: {
					arrows: ee,
					squares: []
				}
			},
			".",
			...y
		], {
			arrows: ee,
			squares: []
		}, "Show Checkmate", "mate");
		let o = r ? qt(t.before, Kt(r)) : 0;
		if ((n === "Miss" || b > 62) && o >= 1.5 && v && a) {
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
					].includes(v.kind) ? v.to : `win ${Jt(o)}`,
					h: e
				},
				"."
			], e, v.kind === "fork" ? "Show Fork" : "Show Miss", v.kind === "fork" ? "fork" : "material");
		}
		if (S) {
			let e = Ut(S, t)[0], n = qt(t.after, Kt(i)), r = {
				arrows: ee,
				squares: []
			};
			if (e?.kind === "fork") return h([
				"This allows a ",
				{
					t: "fork",
					h: {
						arrows: [...ee, ...e.hint.arrows.map((e) => ({
							...e,
							tone: "red"
						}))],
						squares: []
					}
				},
				`: ${S.san} would ${e.to}.`,
				...y
			], r, "Show Fork", "fork");
			if (S.captured && S.to === t.to && !t.captured && Ue(t.after, t.to) >= 2) return h([
				`This puts ${d} `,
				{
					t: k[t.promotion ?? t.piece],
					h: {
						arrows: ee,
						squares: [{
							sq: t.to,
							tone: "red"
						}]
					}
				},
				` where ${f} can take it with ${S.san}.`,
				...y
			], r, "Show Lost Piece", "hanging");
			if (S.captured && Ue(t.after, S.to) >= 2) return h([
				`This leaves ${d} `,
				{
					t: `${k[S.captured]} on ${S.to}`,
					h: {
						arrows: ee,
						squares: [{
							sq: S.to,
							tone: "red"
						}]
					}
				},
				Ue(Pt(t.before, At(c)), S.to) >= 2 ? ` hanging. It was attacked before this move too, and ${S.san} takes it.` : ` short of protection, and ${S.san} takes it.`,
				...y
			], r, "Show Lost Piece", "hanging");
			if (n >= 1.5) return h([
				`${S.san} starts a line that `,
				{
					t: `wins ${Jt(n)}`,
					h: r
				},
				` for ${f}.`,
				...y
			], r, "Show Lost Piece", "material");
			if (e?.kind === "pin") return h([
				`After ${S.san} ${d} ${e.to.replace("pin the ", "")} is `,
				{
					t: "pinned",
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
		if (o >= 1.5 && a) {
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
					t: `win ${Jt(o)}`,
					h: e
				},
				" here."
			], e, "Show Miss", "material");
		}
		if (t.piece === "q" && e.ply < 16 && !t.captured) return h([`The queen is out on move ${Math.ceil(e.ply / 2)}, before the other pieces, so every attack on it costs ${u ? "you" : It(c)} a move.`, ...y], Mt(), "Show Moves", "opening");
		if (t.piece === "k" && e.ply < 30 && !/^O-O/.test(t.san) && /[kq]/i.test(t.before.split(" ")[2])) return h([`The king on ${t.to} can no longer castle.`, ...y], Mt(), "Show Moves", "king");
		let s = S && Ut(S, t)[0], p = S ? s?.kind === "sac" ? `${S.san} is strong, even though it gives up the ${k[S.piece]}.` : s && ![
			"improve",
			"recapture",
			"trade"
		].includes(s.kind) ? `${S.san} now lets ${f} ${s.to}.` : `${S.san} is a good answer for ${f}.` : "";
		return h([`${b > 66 && x <= 60 ? `${u ? "Your" : `${It(c)}'s`} winning chances drop from ${Math.round(b)}% to ${Math.round(x)}%. ` : x < 34 && b >= 40 ? `An even game becomes ${Math.round(100 - x)}% for ${f}. ` : ""}${p}`.trim() || `${t.san} costs ${Math.max(1, Math.round(b - x))}% in winning chances.`, ...y], v && a ? {
			arrows: [{
				from: a.from,
				to: a.to,
				tone: "green"
			}],
			squares: []
		} : Mt(), "Show Moves", e.ply < 20 ? "opening" : "position");
	}
	if (i?.mate && Math.sign(i.mate) === l && !t.san.endsWith("#")) return h([
		r?.mate && Math.sign(r.mate) === l ? "Still a " : "This sets up a ",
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
		S ? `, even after ${S.san}.` : "."
	], m?.hint, "Show Checkmate", "mate");
	let te = i?.mate && Math.sign(i.mate) !== l ? [` ${p} still ${f === "you" ? "have" : "has"} checkmate in ${Math.abs(i.mate)}.`] : [], C = Kt(i), ne = S && C[1] ? Wt(S.after, C[1]) : null, re = ne && Ut(ne, S)[0], ie = ne && re && [
		"mate",
		"fork",
		"pin",
		"discover",
		"wins",
		"attack",
		"promote",
		"passed"
	].includes(re.kind) ? [` If ${f} ${f === "you" ? "play" : "plays"} ${S.san}, ${ne.san} can ${re.to}.`] : [], ae = m ? g(m) : [], oe = r?.secondBestMoveSan && r.secondBestCp != null && r.cp != null && r.secondBestMoveSan !== t.san ? [r.secondBestMoveSan, Math.abs(r.cp - r.secondBestCp) / 100] : null;
	if (n === "Brilliant") {
		let e = S?.captured && S.to === t.to;
		return h([...ae, ...e && ne ? [` If ${S.san}, then ${ne.san}${re && re.kind !== "improve" ? ` to ${re.to}` : ""}.`] : e ? [] : [` ${p} ${f === "you" ? "do" : "does"} better to leave it alone${S ? ` and play ${S.san}` : ""}.`]], m?.hint, "Show Follow-Up", m?.theme ?? "material");
	}
	if (n === "Great") return h([...ae, oe ? oe[1] < 20 ? ` The next best move, ${oe[0]}, was ${oe[1].toFixed(1)} pawns worse.` : ` Nothing else came close: ${oe[0]} was next.` : " No other move holds up."], m?.hint, "Show Follow-Up", m?.theme ?? null);
	if (n === "Tricky") return h([...ae, ` ${p} ${f === "you" ? "have" : "has"} one good answer${S ? `, ${S.san}` : ""}. The rest lose ground.`], m?.hint, "Show Idea", m?.theme ?? null);
	if (n === "Good" && v && m?.kind === "improve") return h([...ae, ...y], Mt(), "Show Moves", "position");
	let se = _(m);
	return {
		...se,
		toks: [...se.toks, ...te.length ? te : (m?.weight ?? 0) < 60 ? ie : []]
	};
}
function Xt(e, t) {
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
var Zt = /chess\.com\/(?:[a-z]{2}\/)?(?:analysis\/)?game\/(?:(live|daily)\/)?(\d+)/i, Qt = /([\w-]{3,25})\s+\S+\s+([\w-]{3,25})\s+-\s+https?:\/\//;
function $t(e) {
	return /^\[\w+\s+"/.test(e) || /\b1\.\s*[a-hNBRQKO]/.test(e);
}
function en(e) {
	let t = e.trim();
	if ($t(t)) return null;
	if (/^\d{6,}$/.test(t)) return {
		id: t,
		type: null,
		usernames: []
	};
	let n = t.match(Zt);
	if (!n) return null;
	let r = t.match(Qt);
	return {
		id: n[2],
		type: n[1]?.toLowerCase() ?? null,
		usernames: r ? [r[1], r[2]] : []
	};
}
async function tn(e, t) {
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
var nn = class extends Error {};
async function rn(e, { fresh: t = !1 } = {}) {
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
		let t = new nn("Could not reach chess.com. Check your internet connection or try again in a few minutes.");
		if (o.length < a.length) throw t;
		if (o.every((e) => e === null)) {
			let n = await fetch(i).catch(() => {
				throw t;
			});
			if (n.status === 404) throw new nn(`chess.com has no player named “${e}”.`);
			if (!n.ok) throw t;
		}
	}
	return s.filter((e) => typeof e.pgn == "string" && e.pgn.length > 10).sort((e, t) => t.end_time - e.end_time).slice(0, 20);
}
async function an(e, t) {
	let n = [...e.usernames, t ?? ""].map((e) => e.trim()).filter((e, t, n) => e && n.findIndex((t) => t.toLowerCase() === e.toLowerCase()) === t);
	for (let t of n) {
		let n = await tn(e.id, t);
		if (n) return n;
	}
	return null;
}
//#endregion
//#region src/lib/pgn.ts
var on = /(\[\s*\w+\s*"(?:\\.|[^"\\\r\n])*"\s*\])|\{[^}]*\}|;[^\r\n]*|^%[^\r\n]*/gm, sn = "";
function cn(e) {
	let t = new w();
	t.loadPgn(un(e));
	for (let [e, n] of Object.entries(t.getHeaders())) n.includes(sn) && t.setHeader(e, n.replaceAll(sn, "\""));
	return t;
}
function ln(e) {
	return e && e !== "?" ? e : void 0;
}
function un(e) {
	return e.trim().replace(on, (e, t) => t?.replace(/\\(["\\])/g, (e, t) => t === "\"" ? sn : t) ?? " ").replace(/\s+/g, " ").trim();
}
function dn(e) {
	let t = un(e).replace(/\[\s*\w+\s*"[^"]*"\s*\]/g, "[]");
	return /(?:\d\s*\.|1-0|0-1|1\/2-1\/2|\*)[^[\]]*\[\]/.test(t) || /(?:1-0|0-1|1\/2-1\/2|\*)\s+\d+\s*\./.test(t);
}
var fn = /^([pnbrqk1-8]+\/){7}[pnbrqk1-8]+(\s|$)/i;
function pn(e, t) {
	let n = e.trim();
	if ($t(n)) {
		if (dn(n)) return "This PGN contains several games. Only one game can be loaded at a time.";
		let e = String(t).match(/Invalid move in PGN: (\S+)/)?.[1];
		return e ? `This PGN contains a move that is not possible: ${e}` : "This PGN could not be read. Check that it was copied completely.";
	}
	return /https?:\/\/|www\.|chess\.com\//i.test(n) ? "This link does not lead to a chess.com game. For games from other sites, paste the PGN." : fn.test(n) ? "This is a single position (FEN). Paste the PGN of the whole game." : "This is not a PGN or a chess.com game link.";
}
//#endregion
//#region src/lib/analysis/clocks.ts
function mn(e) {
	if (!e) return null;
	let t = e.match(/^(\d+)(?:\+(\d+))?$/);
	return t ? {
		initialSeconds: parseInt(t[1], 10),
		incrementSeconds: t[2] ? parseInt(t[2], 10) : 0
	} : null;
}
function hn(e) {
	let t = e.split(":");
	return t.length === 0 || t.some((e) => e === "" || Number.isNaN(Number(e))) ? null : t.reduce((e, t) => e * 60 + Number(t), 0);
}
function gn(e) {
	let t = /\{[^}]*\[%clk\s+([\d:.]+)\][^}]*\}/g, n = [], r;
	for (; (r = t.exec(e)) !== null;) n.push(hn(r[1]));
	return n;
}
function _n(e, t) {
	return e.map((n, r) => {
		if (n === null) return null;
		let i = r >= 2 ? e[r - 2] : t?.initialSeconds ?? null;
		if (i === null) return null;
		let a = i - n + (t?.incrementSeconds ?? 0);
		return a >= 0 ? a : null;
	});
}
function vn(e) {
	let t = Math.round(e);
	return `${Math.floor(t / 60)}:${(t % 60).toString().padStart(2, "0")}`;
}
function yn(e) {
	let t = Math.max(0, Math.round(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
	return n > 0 ? `${n}:${r.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}` : `${r}:${i.toString().padStart(2, "0")}`;
}
//#endregion
//#region src/lib/analysis/puzzles.ts
var bn = /* @__PURE__ */ new Set([
	"Mistake",
	"Miss",
	"Blunder"
]);
//#endregion
//#region src/lib/analysis/candidates.ts
function xn(e, t, n, r) {
	let { analyses: i, sensitivePlies: a } = Dt(e, t, n, r);
	for (let e of i) bn.has(e.classification) && a.add(e.moveIndex);
	return [...a].sort((e, t) => e - t);
}
//#endregion
//#region src/lib/analysis/gameRating.ts
var Sn = [
	[200, 65.7],
	[600, 70.4],
	[1e3, 73.6],
	[1400, 76.8],
	[1800, 79.8],
	[2200, 83.2],
	[2600, 86],
	[3e3, 88]
], Cn = [
	[200, 18],
	[600, 15.1],
	[1e3, 12.3],
	[1400, 11.5],
	[1800, 11],
	[2200, 9.6],
	[2600, 7.5],
	[3e3, 7.4]
], wn = .008, Tn = 30, En = 725, Dn = 105, On = 900, kn = [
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
function An(e, t) {
	if (t <= e[0][0]) return e[0][1];
	for (let n = 0; n < e.length - 1; n++) {
		let [r, i] = e[n], [a, o] = e[n + 1];
		if (t <= a) return i + (t - r) / (a - r) * (o - i);
	}
	return e[e.length - 1][1];
}
function jn(e) {
	return An(Sn, e);
}
function Mn(e, t) {
	let n = An(Cn, e) * Math.sqrt(Tn / Math.max(1, t)), r = En ** 2;
	return r * wn / (r * wn ** 2 + n ** 2);
}
var Nn = {
	Blunder: -40,
	Miss: -30,
	Mistake: -20,
	Brilliant: 30,
	Great: 15
}, Pn = 100, Fn = 4e3, In = 50;
function Ln(e) {
	let { analyses: t, player: n, accuracy: r, playerElo: i, opponentElo: a } = e;
	if (r == null) return null;
	let o = t.filter((e) => Ke(e.moveIndex, e.color) === (n === "white") && e.classification !== "Book" && e.classification !== "Forced"), s = i ?? a, c;
	if (s != null) {
		let e = Mn(s, o.length) * (r - jn(s));
		c = s + Dn + On * Math.tanh(e / On);
	} else {
		let e = 0;
		if (o.length > 0) {
			let t = 0;
			for (let e of o) t += Nn[e.classification] ?? 0;
			e = t / o.length;
		}
		c = An(kn, r) + e;
	}
	return c = Math.min(Fn, Math.max(Pn, c)), Math.round(c / In) * In;
}
//#endregion
//#region src/lib/analysis/summary.ts
var Rn = [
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
function zn(e, t) {
	let n = Object.fromEntries(Rn.map((e) => [e, 0])), r = (e) => Ke(e.moveIndex, e.color) === (t === "white");
	for (let t of e) r(t) && n[t.classification]++;
	return n;
}
var Bn = 95, Vn = 90, Hn = 75, Un = 60, Wn = 45;
function Gn(e) {
	return e == null ? null : e >= Bn ? "Great" : e >= Vn ? "Excellent" : e >= Hn ? "Good" : e >= Un ? "Inaccuracy" : e >= Wn ? "Mistake" : "Blunder";
}
function Kn(e, t, n = {}) {
	let r = Ze(e, t), i = Qe(e, t), a = Ln({
		analyses: e,
		player: t,
		accuracy: r,
		...n
	});
	return {
		accuracy: r,
		phaseAccuracy: i,
		phaseGrades: {
			opening: Gn(i.opening),
			middlegame: Gn(i.middlegame),
			endgame: Gn(i.endgame)
		},
		classificationCounts: zn(e, t),
		gameRating: a
	};
}
//#endregion
//#region src/lib/engine/uci.ts
function qn(e, t) {
	if (!e.startsWith("info") || !e.includes(" score ")) return null;
	let n = e.match(/multipv (\d+)/), r = n ? parseInt(n[1], 10) : 1, i = e.match(/score cp (-?\d+)/), a = e.match(/score mate (-?\d+)/), o = i ? parseInt(i[1], 10) : null, s = a ? parseInt(a[1], 10) : null, c = o === null ? s === null ? null : (t ? -1 : 1) * (s > 0 ? 1e4 : -1e4) : t ? -o : o, l = s !== null && s !== 0 ? t ? -s : s : null, u = e.match(/ pv (.+)$/);
	return {
		multipvIdx: r,
		cp: c,
		mate: l,
		pvUci: u ? u[1].trim().split(" ") : []
	};
}
function Jn(e, t) {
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
function Yn(e, t) {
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
function Xn(e) {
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
function Zn(e, t) {
	let n = qn(t, e.fen.split(" ")[1] === "b");
	n && (n.multipvIdx === 1 ? (e.cp = n.cp, e.mate = n.mate, n.pvUci.length > 0 && (e.pv = n.pvUci.slice(0, 10))) : n.multipvIdx === 2 && n.cp !== null ? (e.secondCp = n.cp, n.pvUci.length > 0 && (e.secondUci = n.pvUci[0])) : n.multipvIdx === 3 && n.cp !== null && (e.thirdCp = n.cp, n.pvUci.length > 0 && (e.thirdUci = n.pvUci[0])));
}
function Qn(e, t) {
	let n = t.split(" ")[1];
	return {
		cp: e.cp,
		mate: e.mate,
		bestMoveSan: Jn(e.fen, n),
		pv: e.pv.length > 0 ? Yn(e.fen, e.pv) : null,
		secondBestCp: e.secondCp,
		secondBestMoveSan: Jn(e.fen, e.secondUci),
		thirdBestCp: e.thirdCp,
		thirdBestMoveSan: Jn(e.fen, e.thirdUci)
	};
}
var $n = ["setoption name MultiPV value 1", "setoption name Hash value 8"], er = {
	12: 7e3,
	15: 1e4,
	18: 2e4
};
function tr(e) {
	return er[e] ?? 1e4;
}
function nr(e, t, n, r) {
	let i = r && r.length > 0 ? ` searchmoves ${r.join(" ")}` : "";
	return [
		"ucinewgame",
		`position fen ${e}`,
		`go depth ${t} movetime ${n}${i}`
	];
}
function rr(e, t) {
	if (!t) return [];
	try {
		return new w(e).moves({ verbose: !0 }).filter((e) => e.san !== t).map((e) => e.lan);
	} catch {
		return [];
	}
}
var ir = 1e4;
function ar(e, t, n) {
	return t === null || Math.abs(n) >= ir ? n : e.split(" ")[1] === "b" ? Math.max(n, t) : Math.min(n, t);
}
function or(e, t, n) {
	return !n || n.cp === null || n.bestMoveSan === null ? t : {
		...t,
		secondBestCp: ar(e, t.cp, n.cp),
		secondBestMoveSan: n.bestMoveSan
	};
}
//#endregion
//#region src/lib/engine/enginePool.ts
var sr = 2e3, cr = 15e3, lr = 4, ur = 8;
function dr(e = navigator.hardwareConcurrency ?? 4) {
	return e <= 8 ? Math.min(lr, Math.max(1, e - 1)) : Math.min(ur, Math.floor(e / 2));
}
var fr = [], pr = null, mr = 0;
function hr(e) {
	e.alive = !1, e.search = null, e.worker.terminate();
}
function gr(e) {
	e.stopTimer !== null && clearTimeout(e.stopTimer), e.graceTimer !== null && clearTimeout(e.graceTimer), e.stopTimer = null, e.graceTimer = null;
}
var _r;
function vr() {
	clearTimeout(_r), _r = setTimeout(() => {
		if (!pr) {
			for (let e of fr) e.alive && (e.search && gr(e.search), hr(e));
			fr = [];
		}
	}, 4e3);
}
function yr(e) {
	e.settled || (e.settled = !0, pr === e && (pr = null), vr(), e.resolve(e.results));
}
function br(e) {
	let t = pr;
	if (!t || t.aborted || !e.alive || e.search !== null || e.outstanding > 0 || t.cursor >= t.jobs.length) return;
	let n = t.cursor++, r = t.jobs[n], i = {
		batch: t,
		idx: n,
		acc: Xn(r.fen),
		stopTimer: null,
		graceTimer: null
	};
	e.search = i;
	for (let n of nr(r.fen, t.depth, t.movetime, r.searchMoves)) e.worker.postMessage(n);
	e.outstanding++, i.stopTimer = setTimeout(() => {
		i.stopTimer = null, e.worker.postMessage("stop"), i.graceTimer = setTimeout(() => {
			i.graceTimer = null;
			let t = i.batch;
			hr(e), t === pr && !t.aborted && (t.remaining--, t.onProgress(t.done, t.jobs.length), (t.remaining === 0 || !fr.some((e) => e.alive)) && yr(t));
		}, sr);
	}, t.movetime + sr);
}
function xr(e, t) {
	let n = e.search;
	if (t.startsWith("info")) {
		n && Zn(n.acc, t);
		return;
	}
	if (t.startsWith("bestmove")) {
		if (e.outstanding = Math.max(0, e.outstanding - 1), e.outstanding > 0) return;
		if (e.search = null, n) {
			gr(n);
			let e = n.batch;
			if (e === pr && !e.aborted && !e.settled && (e.results[n.idx] = Qn(n.acc, t), e.done++, e.remaining--, e.onProgress(e.done, e.jobs.length), e.remaining === 0)) {
				yr(e);
				return;
			}
		}
		br(e);
	}
}
function Sr() {
	let e = new Worker("stockfish-19-lite-single.js"), t = {
		worker: e,
		ready: Promise.resolve(),
		alive: !0,
		outstanding: 0,
		search: null
	};
	return t.ready = new Promise((n, r) => {
		let i = setTimeout(() => {
			hr(t), r(/* @__PURE__ */ Error("engine pool: init timeout"));
		}, cr), a = "uci";
		e.onmessage = (r) => {
			let o = String(r.data).trim();
			if (a === "uci" && o === "uciok") {
				a = "isready", e.postMessage("isready");
				return;
			}
			if (a === "isready" && o === "readyok") {
				clearTimeout(i);
				for (let t of $n) e.postMessage(t);
				e.onmessage = (e) => xr(t, String(e.data).trim()), n();
			}
		}, e.onerror = () => {
			clearTimeout(i), hr(t), r(/* @__PURE__ */ Error("engine pool: worker error"));
		}, e.postMessage("uci");
	}), t;
}
function Cr() {
	mr++, vr();
	let e = pr;
	if (e) {
		e.aborted = !0, pr = null;
		for (let e of fr) e.alive && e.search !== null && e.worker.postMessage("stop");
		yr(e);
	}
}
function wr() {
	fr = fr.filter((e) => e.alive);
	let e = dr();
	for (; fr.length < e;) {
		let e = Sr();
		e.ready.catch(() => {}), fr.push(e);
	}
}
async function Tr(e, t, n) {
	Cr();
	let r = ++mr;
	if (e.length === 0) return [];
	if (clearTimeout(_r), wr(), await Promise.allSettled(fr.map((e) => e.ready)), fr = fr.filter((e) => e.alive), mr !== r) return Array(e.length).fill(null);
	if (fr.length === 0) throw Error("engine pool: no worker initialized");
	return new Promise((r) => {
		pr = {
			jobs: e,
			depth: t,
			movetime: tr(t),
			results: Array(e.length).fill(null),
			cursor: 0,
			remaining: e.length,
			done: 0,
			aborted: !1,
			settled: !1,
			onProgress: n,
			resolve: r
		};
		for (let e of fr) br(e);
	});
}
//#endregion
//#region src/lib/engine/analysisCache.ts
var Er = "chess-review-analysis", Dr = "evals", Or = "sf18-lite-single|2pass|hash8|newgame|v2", kr = 5e4, Ar = 45e3;
function jr(e, t) {
	return `${Or}|d${t}|${e}`;
}
var Mr = null;
function Nr() {
	return Mr ||= new Promise((e) => {
		try {
			let t = indexedDB.open(Er, 1);
			t.onupgradeneeded = () => {
				t.result.createObjectStore(Dr, { keyPath: "key" }).createIndex("ts", "ts");
			}, t.onsuccess = () => e(t.result), t.onerror = () => e(null), t.onblocked = () => e(null);
		} catch {
			e(null);
		}
	}), Mr;
}
async function Pr(e, t) {
	let n = () => Array(e.length).fill(null), r = await Nr();
	return r ? new Promise((i) => {
		try {
			let a = n(), o = r.transaction(Dr, "readonly"), s = o.objectStore(Dr);
			e.forEach((e, n) => {
				let r = s.get(jr(e, t));
				r.onsuccess = () => {
					a[n] = r.result?.result ?? null;
				};
			}), o.oncomplete = () => i(a), o.onerror = () => i(n()), o.onabort = () => i(n());
		} catch {
			i(n());
		}
	}) : n();
}
async function Fr(e, t, n) {
	let r = await Nr();
	if (r) try {
		let i = r.transaction(Dr, "readwrite").objectStore(Dr), a = Date.now();
		e.forEach((e, r) => {
			let o = n[r];
			o && i.put({
				key: jr(e, t),
				result: o,
				ts: a
			});
		});
		let o = i.count();
		o.onsuccess = () => {
			let e = o.result - Ar;
			if (o.result <= kr || e <= 0) return;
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
var Ir = .3;
async function Lr(e) {
	let { fens: t, known: n, selectCandidates: r, runBatch: i, isCancelled: a, onProgress: o } = e, s = [...n], c = /* @__PURE__ */ new Set(), l = 0, u = (e, t) => {
		let n = t > 0 ? Math.min(1, e / t) : 1;
		n > l && (l = n, o?.(n));
	}, d = [];
	if (s.forEach((e, t) => {
		e ?? d.push(t);
	}), d.length > 0) {
		let e = d.length + Math.round(Ir * d.length), n = await i(d.map((e) => ({ fen: t[e] })), (t) => u(t, e));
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
		let r = rr(t[e], n.bestMoveSan);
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
			let a = or(t[e], i, n[r] ?? null);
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
var Rr = null, zr = () => Rr ??= import("./openings.js"), Br = (e) => {
	let t = Number(e);
	return Number.isFinite(t) && t > 0 ? t : void 0;
};
function Vr(e, t, n) {
	let r = cn(e), i = r.history({ verbose: !0 });
	if (!i.length) throw Error("This game has no moves yet.");
	let a = r.getHeaders(), o = ln(a.White) ?? "White", s = ln(a.Black) ?? "Black", c = n?.trim().toLowerCase();
	!t && c && (t = o.toLowerCase() === c ? "w" : s.toLowerCase() === c ? "b" : null);
	let l = gn(e);
	return {
		pgn: e,
		moves: i,
		fens: [i[0].before, ...i.map((e) => e.after)],
		white: o,
		black: s,
		wElo: Br(a.WhiteElo),
		bElo: Br(a.BlackElo),
		result: a.Result ?? "*",
		clocks: l,
		times: _n(l, mn(a.TimeControl)),
		you: t,
		id: (a.Link ?? "") + (a.Date ?? "") + i.map((e) => e.lan).join("")
	};
}
var Hr = 0;
async function Ur(e, t, n) {
	let r = ++Hr, i = () => r !== Hr, a = await zr(), o = a.detectOpening(e.fens), s = o?.fenPly ?? 0, c = await Pr(e.fens, t);
	if (i()) return null;
	let l = c.filter(Boolean).length / e.fens.length;
	n(l);
	let u = await Lr({
		fens: e.fens,
		known: c,
		selectCandidates: (t) => xn(e.moves, t, e.wElo, e.bElo),
		runBatch: (e, n) => Tr(e, t, n),
		isCancelled: i,
		onProgress: (e) => n(l + e * (1 - l))
	});
	return !u || i() ? null : (Fr(u.changed.map((t) => e.fens[t]), t, u.changed.map((e) => u.results[e])), Kr(e, u.results, s, o?.opening.name ?? null, e.fens.map((e) => a.detectOpening([e])?.opening.name ?? null)));
}
function Wr() {
	Hr++, Cr();
}
function Gr(e, t, n) {
	let r = t[n + 1], i = e.moves[n];
	if (!r || r.cp == null || r.secondBestCp == null || r.mate) return !1;
	let a = i.color === "w" ? 1 : -1, o = r.bestMoveSan ?? "";
	return /[+#]/.test(i.san) || RegExp("x" + i.to).test(o) ? !1 : a * (r.secondBestCp - r.cp) >= 160 && a * r.cp > -120 && a * r.secondBestCp >= 80;
}
function Kr(e, t, n, r, i) {
	let a = Et(e.moves, t, n, e.wElo, e.bElo), o = new Map(a.map((e) => [e.moveIndex, e])), s = e.moves.map((n, r) => {
		let i = o.get(r) ?? null, a = i?.classification ?? "Good";
		return (a === "Excellent" || a === "Good" || a === "Inaccuracy") && Gr(e, t, r) && (a = "Tricky"), {
			cls: a,
			a: i
		};
	}), c = (t) => Kn(a, t, t === "white" ? {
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
var qr = new class {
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
			let n = qn(e, t.fen.split(" ")[1] === "b");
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
			san: Yn(e.fen, t.uci).split(" ").filter(Boolean)
		}));
		return t && e.skill < 20 && t !== "(none)" && n[0]?.uci[0] !== t ? [{
			cp: n[0]?.cp ?? 0,
			mate: null,
			uci: [t],
			san: Yn(e.fen, [t]).split(" ")
		}] : n;
	}
}(), Jr = (e) => e[0] ? {
	cp: e[0].cp,
	mate: e[0].mate,
	bestMoveSan: e[0].san[0] ?? null,
	pv: e[0].san.join(" "),
	secondBestCp: e[1]?.cp ?? null,
	secondBestMoveSan: e[1]?.san[0] ?? null,
	thirdBestCp: e[2]?.cp ?? null,
	thirdBestMoveSan: e[2]?.san[0] ?? null
} : null, Yr = "chess-username";
function Xr(e) {
	try {
		return localStorage.getItem(e);
	} catch {
		return null;
	}
}
function Zr(e, t) {
	try {
		localStorage.setItem(e, t);
	} catch {}
}
//#endregion
//#region src/app/ui.ts
var Qr = {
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
}, $r = "brilliancy.review", N = { ...Qr };
try {
	let e = JSON.parse(localStorage.getItem($r) ?? "{}");
	for (let t of Object.keys(Qr)) typeof e[t] == typeof Qr[t] && (N[t] = e[t]);
} catch {}
var ei = () => Zr($r, JSON.stringify(N)), ti = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]), ni = (e) => e ? e.cp ?? (e.mate ? Math.sign(e.mate) * 1e4 : 0) : 0, ri = (e) => {
	if (!e) return .5;
	if (e.mate) return +(e.mate > 0);
	let t = ni(e);
	return Math.abs(t) >= 9999 ? +(t > 0) : Math.min(.95, Math.max(.05, .5 + t / 800));
}, ii = (e, t) => {
	if (t) return t;
	if (!e) return "…";
	if (e.mate) return `${e.mate > 0 ? "+" : "-"}M${Math.abs(e.mate)}`;
	let n = ni(e) / 100;
	return Math.abs(n) >= 99 ? n > 0 ? "1-0" : "0-1" : (n >= 0 ? "+" : "") + n.toFixed(2);
}, ai = (e) => ri(e) < .5, oi = (e, t = !1) => {
	let n = e.san, r = n[0], i = e.color;
	return "KQRBN".includes(r) ? Me(r.toLowerCase(), t ? i === "b" : i === "w") + ti(n.slice(1)) : ti(n);
}, si = [
	"Brilliant",
	"Great",
	"Tricky",
	"Mistake",
	"Miss",
	"Blunder"
], ci = [
	"Inaccuracy",
	"Mistake",
	"Miss",
	"Blunder"
], li = (e) => {
	let t = new w(e);
	return t.isCheckmate() ? t.turn() === "w" ? "0-1" : "1-0" : t.isDraw() || t.isStalemate() ? "½-½" : null;
}, ui = (e) => {
	let t = li(e);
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
}, di = (e) => ke.play(e), fi = (e) => ke.move(e, e.color === ((L === "drill" ? U?.you : Hi()) ?? "w")), pi, P = null, mi, F = null, I = null, hi, L = "load", R = 0, z = "idle", B = null, V = [], H = -1, gi = 0, _i = 0, vi = [], yi = 0, bi = null, xi = 0, Si = 0, Ci = !1, wi = 0, Ti = !1, Ei = "", Di = !1, Oi = !1, ki = 0, Ai = "w", ji = null, Mi = "", Ni = !1, U = null, Pi, W, Fi = 0, Ii = [], Li = !1, Ri = "rev", zi = null, Bi = null, Vi = null, G = (e) => P.querySelector(e), Hi = () => F?.you ?? null, Ui = (e, t, n, r = !1, i = "") => `<button class="ab ${i}" data-a="${e}" ${r ? "disabled" : ""}>${t}<span>${n}</span></button>`;
function Wi() {
	if (!F || !I) return null;
	if (z === "explore" && H >= 0) {
		let e = V[H];
		return {
			m: e.m,
			prev: H ? V[H - 1].m : F.moves[gi - 1],
			before: e.before,
			after: e.after,
			cls: e.cls,
			ply: gi + H + 1,
			main: !1
		};
	}
	let e = z === "explore" ? gi : R;
	return e ? {
		m: F.moves[e - 1],
		prev: F.moves[e - 2],
		before: I.evals[e - 1],
		after: I.evals[e],
		cls: I.rows[e - 1].cls,
		ply: e,
		main: !0
	} : null;
}
var Gi = (e) => Gt(e.m.before, e.before?.bestMoveSan);
function Ki(e) {
	let t = F.moves.length;
	return Yt({
		m: e.m,
		prev: e.prev,
		cls: e.cls ?? "Good",
		before: e.before,
		after: e.after,
		best: Gi(e),
		ply: e.ply,
		seed: e.ply + F.id.length % 13,
		you: Hi(),
		opening: e.main ? I.names.slice(0, e.ply + 1).filter(Boolean).pop() ?? I.opening : I.opening,
		lastBook: e.main && e.ply === I.bookPly,
		named: e.main && !!I.names[e.ply] && I.names[e.ply] !== I.names.slice(0, e.ply).filter(Boolean).pop(),
		last: e.main && e.ply === t && F.result !== "*" ? {
			result: F.result,
			moves: Math.ceil(t / 2),
			turn: wa()
		} : null,
		tried: !e.main
	});
}
function qi(e) {
	let t = Gi(e);
	return Yt({
		m: t,
		prev: e.prev,
		cls: "Best",
		before: e.before,
		after: null,
		best: t,
		ply: e.ply,
		seed: e.ply,
		you: Hi()
	});
}
var Ji = () => {
	if (L === "ana") return W.fen;
	if (L === "drill") return U.fen;
	if (!F) return new w().fen();
	let e = Wi();
	return B === "show" && vi[yi] ? vi[yi].fen : B === "best" && e ? Gi(e).after : z === "explore" ? H >= 0 ? V[H].m.after : F.fens[gi] : F.fens[R];
};
function Yi() {
	P = document.createElement("div"), P.className = "gr", P.id = "gr", P.setAttribute("role", "dialog"), P.setAttribute("aria-label", "Game Review"), P.innerHTML = "<header class=\"hd\"></header><div class=\"ev\"><i></i><b></b></div><div class=\"coach\" aria-live=\"polite\"></div><div class=\"lines\"></div>\n<div class=\"bdw\"><div class=\"pb\" data-p=\"t\"></div><div class=\"evv\"><i></i><b></b></div><div class=\"bd\"></div><div class=\"pb\" data-p=\"b\"></div></div>\n<div class=\"strip\"></div><div class=\"oname\"></div><div class=\"list\"></div><div class=\"deskg\"></div><div class=\"acts\"></div><div class=\"nav\"></div><div class=\"tabs5\"></div><div class=\"pane\"></div><div class=\"foot\"></div>", pi = document.createElement("div"), pi.id = "review";
	let e = pi.attachShadow({ mode: "open" }), t = document.createElement("style");
	t.textContent = De, e.append(t, P), document.body.append(pi), mi = new Ve(G(".bd")), mi.onMove = Xa, P.addEventListener("click", ko), addEventListener("keydown", Mo, !0), No(G(".strip")), Po(G(".coach"));
}
var Xi = {
	load: "Pick a Game",
	busy: "Game Review",
	sum: "Game Review",
	rev: "Game Review",
	ana: "Analysis",
	take: "Takeaways",
	drill: "Practice"
};
function K() {
	if (!P) return;
	P.dataset.v = L === "busy" || L === "load" || L === "take" ? "sum" : L, P.classList.toggle("flip", mi.flipped), P.toggleAttribute("data-l", L === "load"), Bo();
	let e = L === "ana" || L === "load" || L === "busy", t = L === "load" || !Ra && (L === "sum" || L === "busy"), n = L === "drill" && U ? {
		tactics: "Puzzles",
		strategy: "Strategy",
		opening: "Opening",
		endgame: "Endgame"
	}[U.kind] : Xi[L];
	q(".hd", `<button data-a="back" aria-label="${t ? "Close" : "Back"}">${t ? T.close : T.back}</button><h1>${L === "ana" ? T.lens : ""}${n}</h1><div>${e ? "" : `<button data-a="lens" aria-label="Analysis">${T.lens}</button>`}<button data-a="gear" aria-label="Settings">${T.gear}</button></div>`), L === "rev" ? ia() : L === "ana" ? lo() : L === "drill" ? go() : ba();
}
var Zi = /* @__PURE__ */ new Map();
function q(e, t) {
	return Zi.get(e) === t && G(e).firstChild ? !1 : (Zi.set(e, t), G(e).innerHTML = t, !0);
}
function Qi(e, t) {
	if (!e && !t) return;
	let n = t === "½-½" ? .5 : t ? +(t === "1-0") : ri(e), r = ii(e, t), i = t ?? (e?.mate ? "M" + Math.abs(e.mate) : Math.abs(ni(e) / 100).toFixed(1));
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
var $i = (e, t) => e.map((e, n) => typeof e == "string" ? ea(e) : t ? `<span role="button" tabindex="0" class="hi ${bi === e.h ? "on" : ""}" data-hi="${n}">${ti(e.t)}</span>` : ti(e.t)).join(""), ea = (e) => ti(e);
function ta(e) {
	let t = `${N.face ? `<button class="face" data-a="coaches" aria-label="Choose your coach">${Oe.coach()}</button>` : ""}<div class="bub">${e.head ? `<div class="bh">${e.mk ? je(e.mk) : ""}<span>${e.head}</span>${e.ev ? `<em class="${e.blk ? "blk" : ""}">${e.ev}</em>` : ""}</div>` : ""}${e.body}</div>`, n = G(".coach");
	n.classList.toggle("noface", !N.face);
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
	q(".coach", t) && Ei !== e.key && (G(".bub").classList.add("pop"), Di = !1, n.style.transform = "", Ei = e.key, N.voice && !e.dots && na(G(".bub"))), matchMedia("(min-width:900px)").matches || r();
}
function na(e) {
	try {
		speechSynthesis.cancel();
		let t = e.cloneNode(!0);
		t.querySelectorAll("em,.bl,.bopen,.time").forEach((e) => e.remove());
		let n = Wi(), r = t.textContent ?? "";
		n && t.querySelector(".bh span") && (r = `${ra(B === "best" ? Gi(n) : n.m)} ${r.replace(/^\S+\s/, "")}`);
		let i = new SpeechSynthesisUtterance(r);
		i.rate = 1.05, i.lang = "en-US", speechSynthesis.speak(i);
	} catch {}
}
var ra = (e) => e.san.startsWith("O-O-O") ? "Castling queenside" : e.san.startsWith("O-O") ? "Castling" : `${e.piece === "p" && !e.captured ? "" : k[e.piece] + " "}${e.captured ? "takes " : e.piece === "p" ? "" : "to "}${e.to}`;
function ia() {
	if (!F || !I) return;
	let e = Wi(), t = e ? Gi(e) : null, n = !!(e && t && t.san === e.m.san), r = z === "retry", i = z === "explore", a = N.time && e?.main && F.times[e.ply - 1] != null ? ` <span class="time">${vn(F.times[e.ply - 1])}</span>` : "", o = e ? e.after : I.evals[0], s = {
		arrows: [],
		squares: []
	}, c = null, l = e ? e.m : null, u = li(Ji()) ?? (e?.main && e.ply === F.moves.length && !B && F.result !== "*" ? F.result.replace("1/2-1/2", "½-½") : null);
	if (!e) ta({
		body: `<div class="bt">${r ? `${Ca(Math.max(0, R))} was played here. What would you play?` : i ? "Play a move for either side and I'll tell you what it does." : `${I.opening ? `This becomes the ${I.opening}. ` : ""}Next takes you to the key moments. You can also move a piece to test an idea.`}</div>`,
		key: "start" + z
	});
	else if (e.cls == null) ta({
		head: `${oi(e.m, !0)}`,
		body: "<div class=\"bt\"><span class=\"dots\"><i></i><i></i><i></i></span></div>",
		key: "wait" + e.ply + e.m.san,
		dots: !0
	});
	else {
		let d = B === "best" || B === "show" && oa === "best", f = d ? qi(e) : Ki(e), p = d ? t : e.m, m = d ? e.before : e.after;
		aa = f, c = d || n && (e.cls === "Excellent" || e.cls === "Good") ? "Best" : e.cls;
		let h = `${oi(p, !0)} ${d ? "is best" : Xt(e.cls, n)}${a}`, g = `<div class="bt ${f.toks.some((e) => typeof e != "string") ? "ch" : ""}">${$i(f.toks, !0)}</div>`;
		if (e.main && e.ply === I.bookPly && I.opening && !B && !r && (g = g.slice(0, -6) + `<button class="bopen" data-a="opening"><u>${ti(I.opening)}</u>${ua()}</button></div>`), B === "show" ? g += `<div class="bl">${vi.map((e, t) => `${e.m.color === "w" || t === 0 ? `<span>${new w(e.m.before).moveNumber()}${e.m.color === "w" ? "." : "..."}</span>` : ""}<button data-step="${t}" class="${t === yi ? "on" : ""}">${oi(e.m, !0)}</button>`).join("")}</div>` : i && !B && e.after?.pv && !u && (g += `<div class="bl"><span>Best line:</span>${la(e.m.after, e.after.pv, 4).map((e, t) => `<button data-pv="${t}">${oi(e, !0)}</button>`).join("")}</div>`), ta({
			head: h,
			mk: c,
			ev: ii(m, d ? null : u && !B ? u : null),
			blk: u === "0-1" || ai(m),
			body: g,
			key: [
				e.ply,
				p.san,
				B,
				z,
				H
			].join()
		}), B === "show" ? (o = yi === vi.length - 1 ? e.after ?? e.before : yi === 0 && oa !== "best" ? e.after : oa === "best" ? e.before : e.after, l = vi[yi].m, c = null) : (o = m, B === "best" && (l = t), s = bi ?? (/coach|both/.test(N.arrows) ? f.hint : s)), !B && /best|both/.test(N.arrows) && !bi) if (i && e.after) {
			let t = Gt(e.m.after, e.after.bestMoveSan);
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
	if (r && xi && ca()) {
		let e = ca();
		s = {
			arrows: xi > 1 ? [{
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
		fen: Ji(),
		last: l,
		mark: N.badges && !r ? c : null,
		arrows: s.arrows,
		tints: s.squares.map(sa),
		movable: u && !I ? null : "both"
	};
	mi.set(d), Qi(o, u), da(e), pa(), ga();
	let f = e && e.main ? R : 0, p = !!t && !n && !!e && e.cls != null && e.cls !== "Book" && e.cls !== "Forced", m = !!e && e.cls != null && e.cls !== "Book" && !li(e.m.after) && !!(e.after?.pv || e.before?.pv), h = Ui("show", T.hand, B === "show" ? "Hide" : "Show", !m), g = Ui("best", T.best, "Best", !p || B === "best"), _ = r ? Ui("hint", T.hint, "Hint", !ca()) : i && _i !== gi + 1 ? Ui("undo", T.undo, "Undo", H < 0) : Ui("retry", T.retry, "Retry", i ? !1 : !p), v = B === "best" || B === "show" || i && _i !== gi + 1 ? "Resume" : f >= F.moves.length && !r && !i ? "Finish" : "Next";
	q(".acts", h + g + _ + `<button class="go" data-a="next">${v}</button>`), q(".nav", `<button data-a="first" aria-label="First move" ${R ? "" : "disabled"}>${T.first}</button><button data-a="prev" aria-label="Previous move">${T.left}</button><button data-a="auto" aria-label="${Ci ? "Pause" : "Play"}">${Ci ? T.pause : T.play}</button><button data-a="fwd" aria-label="Next move">${T.right}</button><button data-a="last" aria-label="Last move" ${R < F.moves.length ? "" : "disabled"}>${T.last}</button>`), va(".deskg");
}
var aa = null, oa = "move", sa = (e) => ({
	sq: e.sq,
	color: {
		green: "#96be46",
		red: "#eb6150",
		orange: "#f5a623",
		blue: "#48c1f9"
	}[e.tone]
}), ca = () => Gt(F.fens[R], I.evals[R]?.bestMoveSan), la = (e, t, n) => {
	let r = new w(e), i = [];
	for (let e of t.split(" ").slice(0, n)) try {
		i.push(r.move(e));
	} catch {
		break;
	}
	return i;
};
function ua() {
	let e = Math.ceil(I.bookPly / 2), t = F.moves[I.bookPly];
	return t ? `Book until move ${e}. ${t.color === Hi() ? "You" : Hi() ? "Your opponent" : t.color === "w" ? "White" : "Black"} left theory with ${t.san}.` : `Book until move ${e}.`;
}
function da(e) {
	let t = z === "explore" ? gi : R, n = "", r = (e, t, n, r, i, a = "") => {
		let o = r && (si.includes(r) || r === "Book" && t === I.bookPly - 1), s = o || r === "Inaccuracy" ? Ae[r] : "";
		return `<button class="mv ${n ? "on" : ""} ${a}" ${i} ${s ? `style="color:${s}"` : ""}>${o ? je(r) : ""}<b>${oi(e)}</b></button>`;
	}, i = (e, t = ".") => `<span>${e}${t}</span>`;
	z === "explore" && V.length ? V.forEach((e, t) => {
		n += (e.m.color === "w" || !t ? i(new w(e.m.before).moveNumber(), e.m.color === "w" ? "." : "...") : "") + r(e.m, -1, t === H, e.cls, `data-n="${t}"`, "var");
	}) : F.moves.forEach((e, a) => {
		n += (e.color === "w" || !a ? i(new w(e.before).moveNumber(), e.color === "w" ? "." : "...") : "") + r(e, a, a === t - 1, I.rows[a].cls, `data-ply="${a + 1}"`);
	});
	let a = `<button data-a="prev" aria-label="Previous move" ${t || z === "explore" ? "" : "disabled"}>${T.left}</button><div class="st"><div>${n}</div></div><button data-a="fwd" aria-label="Next move" ${t < F.moves.length || z === "explore" ? "" : "disabled"}>${T.right}</button>`, o = P.querySelector(".st>div")?.style.transform, s = q(".strip", a), c = G(".st>div");
	s && o && (c.style.transform = o);
	let l = c.querySelector(".on"), u = G(".st").clientWidth, d = c.querySelector(".mv");
	if (u) {
		let e = l ?? d;
		s && o && c.offsetWidth, e && (c.style.transform = `translateX(${(l ? u / 2 : u / 4) - e.offsetLeft - e.offsetWidth / 2}px)`);
	}
}
function fa(e, t, n, r, i = -1) {
	let a = t && (si.includes(t) || t === "Book" && i === I.bookPly - 1), o = a || t === "Inaccuracy" ? Ae[t] : "";
	return `<div><button class="mv ${n ? "on" : ""}" ${r} ${o ? `style="color:${o}"` : ""}>${a ? je(t) : ""}<b>${oi(e)}</b></button></div>`;
}
function pa() {
	if (L !== "rev" || getComputedStyle(G(".list")).display === "none") return;
	let e = z === "explore" ? gi : R, t = "", n = 0, r = () => z === "explore" && V.length ? `<div class="vr">${V.map((e, t) => `${e.m.color === "w" || !t ? `<span>${new w(e.m.before).moveNumber()}${e.m.color === "w" ? "." : "..."}</span>` : ""}<button class="mv ${t === H ? "on" : ""}" data-n="${t}"><b>${oi(e.m)}</b></button>`).join("")}</div>` : B === "show" ? `<div class="vr">${vi.map((e, t) => `${e.m.color === "w" || !t ? `<span>${new w(e.m.before).moveNumber()}${e.m.color === "w" ? "." : "..."}</span>` : ""}<button class="mv ${t === yi ? "on" : ""}" data-step="${t}"><b>${oi(e.m)}</b></button>`).join("")}</div>` : "";
	for (let i = 0; i < F.moves.length;) {
		let a = F.moves[i], o = new w(a.before).moveNumber(), s = `<div class="lr ${n++ % 2 ? "" : "alt"}"><span>${o}.</span>`, c = i;
		a.color === "w" ? (s += fa(a, I.rows[i].cls, i === e - 1 && z !== "explore", `data-ply="${i + 1}"`, i), i++) : s += "<div></div>", F.moves[i]?.color === "b" && (s += fa(F.moves[i], I.rows[i].cls, i === e - 1 && z !== "explore", `data-ply="${i + 1}"`, i), i++), t += s + "</div>", e - 1 >= c && e - 1 < i && (t += r());
	}
	q(".list", t) && ma(".list .on");
}
function ma(e) {
	let t = P.querySelector(e), n = G(".list");
	if (!t) return;
	let r = t.getBoundingClientRect(), i = n.getBoundingClientRect();
	(r.top < i.top + 30 || r.bottom > i.bottom - 30) && (n.scrollTop += r.top - i.top - i.height / 2);
}
function ha(e) {
	let t = /^Stockfish\b/.test(e === "w" ? F.white : F.black), n = t ? Oe.url("engine") : Hi() === e ? Oe.url("you") : null;
	return n ? `<img src="${n}" alt="">` : t ? Oe.IC.bot : `<i style="${Ne(e + "p")}"></i>`;
}
function ga() {
	if (!F || getComputedStyle(G(".pb")).display === "none") return;
	let e = Ji(), t = {};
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
		let n = t === "w" ? "b" : "w", r = t === "w" ? o : -o, a = [...Array(R).keys()].reverse().find((e) => F.moves[e].color === t), s = a == null ? null : F.clocks[a], c = t === "w" ? F.wElo : F.bElo;
		return `<div class="av">${ha(t)}</div><div>${ti(t === "w" ? F.white : F.black)} ${c ? `<small>(${c})</small>` : ""}<div class="cap">${_a(i(n), n)}${r > 0 ? `<small>+${r}</small>` : ""}</div></div>${s == null ? "" : `<div class="ck ${e.split(" ")[1] === t ? "on" : ""}">${yn(s)}</div>`}`;
	};
	q(".pb[data-p=t]", s(mi.flipped ? "w" : "b")), q(".pb[data-p=b]", s(mi.flipped ? "b" : "w"));
}
var _a = (e, t) => [...new Set(e)].map((n) => `<span>${e.filter((e) => e === n).map(() => `<i style="background-image:var(--m${t}${n})"></i>`).join("")}</span>`).join("");
function va(e) {
	let t = G(e);
	if (!F || !I || getComputedStyle(t).display === "none" && e === ".deskg") return;
	let n = F.moves.length, r = 1e3, i = I.evals.map((e, t) => {
		let i = t === n ? li(F.fens[n]) : null;
		return [n ? t / n * r : 0, 100 - (i === "1-0" ? 1 : i === "0-1" ? 0 : ri(e)) * 100];
	}), a = `M0 100L${i[0].join(" ")}`;
	for (let e = 1; e < i.length; e++) {
		let [t, n] = [i[e - 1], i[e]], r = (t[0] + n[0]) / 2;
		a += `C${r.toFixed(1)} ${t[1].toFixed(1)} ${r.toFixed(1)} ${n[1].toFixed(1)} ${n[0].toFixed(1)} ${n[1].toFixed(1)}`;
	}
	let o = I.rows.map((e, t) => si.includes(e.cls) || t === I.bookPly - 1 ? `<div class="gd" style="left:${(t + 1) / n * 100}%;top:${Math.min(94, Math.max(6, i[t + 1][1]))}%;background:${Ae[e.cls]}"></div>` : "").join(""), s = R && I.rows[R - 1] ? Ae[I.rows[R - 1].cls] : "#fff", c = `<div class="graph ${e === ".pane" ? "wipe" : ""}" data-graph><svg viewBox="0 0 ${r} 100" preserveAspectRatio="none"><path d="${a}L${r} 100Z" fill="var(--evw)"/><path d="M0 50H${r}" stroke="#8e8e93" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>${o}${L === "rev" ? `<div class="gl" style="left:${R / n * 100}%;background:${s}"></div>` : ""}</div>`;
	return e === ".deskg" && q(e, c), c;
}
var ya = (e) => `<div class="cr ${N.face ? "" : "noface"}">${N.face ? `<button class="face" data-a="coaches" aria-label="Choose your coach">${Oe.coach()}</button>` : ""}<div class="bub pop">${e}</div></div>`;
function ba() {
	let e = G(".foot");
	if (e.hidden = !1, L === "busy") {
		e.hidden = !0, q(".pane", ya(`<div class="bt">${[
			`Going through all ${F?.moves.length ?? ""} moves…`,
			"Checking the critical positions more deeply…",
			"Finding where the game turned…"
		][Math.min(2, Math.floor(ki * 3))]}</div><div class="pg" role="progressbar" aria-valuenow="${Math.round(ki * 100)}"><i style="transform:scaleX(${ki})"></i></div>`)), Sa();
		return;
	}
	if (L === "load") {
		Na(), Sa();
		return;
	}
	if (L === "take") {
		ja();
		return;
	}
	if (!F || !I) return;
	let t = I.w, n = I.b, r = (e) => `<div><span>${ti(e === "w" ? F.white : F.black)}</span><div class="av ${Hi() === e ? "me" : ""}">${ha(e)}</div></div>`, i = (e, t) => `<div class="pill ${t}">${e}</div>`, a = (e, t, n) => `<div class="row"><span>${e}</span>${t}<i></i>${n}</div>`, o = (e, t) => I.rows.filter((n, r) => n.cls === t && F.moves[r].color === e).length, s = (e) => `<div class="row cl"><span>${e}</span><span class="n" style="color:${Ae[e]}">${o("w", e)}</span>${je(e)}<span class="n" style="color:${Ae[e]}">${o("b", e)}</span></div>`, c = [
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
	], u = (e) => e == null ? "–" : e.toFixed(1), d = (e, r) => a(r, t.phaseGrades[e] ? je(t.phaseGrades[e]) : "<span>–</span>", n.phaseGrades[e] ? je(n.phaseGrades[e]) : "<span>–</span>"), f = ya(`<div class="bt">${ti(Ta())}</div>`) + va(".pane") + `<div class="row who" style="margin-top:16px"><span>Players</span>${r("w")}<i></i>${r("b")}</div><div class="row" style="margin-top:14px"><span>Accuracy</span>${i(u(t.accuracy), "w")}<i></i>${i(u(n.accuracy), "b")}</div><div class="hr"></div>` + l.map((e) => c.includes(e) ? s(e) : `<div class="fold ${Ti ? "op" : ""}"><div>${s(e)}</div></div>`).join("") + `<button class="chev ${Ti ? "up" : ""}" data-a="chev" aria-label="${Ti ? "Show fewer" : "Show all"} move types">${T.down}</button><div class="hr" style="margin-top:4px"></div><div class="row" style="margin:14px 0 8px"><span>Game Rating</span>${i(String(t.gameRating ?? "–"), "w")}<i></i>${i(String(n.gameRating ?? "–"), "b")}</div>` + d("opening", "Opening") + d("middlegame", "Middlegame") + d("endgame", "Endgame") + "<div class=\"hr\"></div><button class=\"sec\" data-a=\"take\">" + T.target + "Takeaways and practice</button>", p = G(".pane").scrollTop;
	q(".pane", f) && (G(".pane").scrollTop = p, Oi ? G(".graph").classList.remove("wipe") : (Oi = !0, xa())), q(".foot", "<button class=\"go\" data-a=\"start\">Start Review</button>"), Sa();
}
function xa() {
	P.querySelectorAll(".pane .pill").forEach((e) => {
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
function Sa() {
	if (!F) {
		mi.set({ fen: new w().fen() });
		return;
	}
	mi.set({
		fen: F.fens[L === "busy" ? 0 : R],
		last: R ? F.moves[R - 1] : null
	}), Qi(I?.evals[R] ?? null), ga();
}
var Ca = (e) => `${Math.floor(e / 2) + 1}${F.moves[e].color === "w" ? "." : "..."}\u00a0${F.moves[e].san}`;
function wa() {
	let e = F.result === "1-0" ? "b" : F.result === "0-1" ? "w" : null, t = -1, n = 14;
	return F.moves.forEach((r, i) => {
		let a = I.evals[i], o = I.evals[i + 1];
		if (!a || !o || e && r.color !== e) return;
		let s = r.color === "w" ? 1 : -1, c = $e(s * ni(a)) - $e(s * ni(o));
		c > n && (n = c, t = i);
	}), t < 0 ? void 0 : Ca(t);
}
function Ta() {
	let e = Hi(), t = e === "b" ? I.b : I.w, n = F.result === "1-0" ? "w" : F.result === "0-1" ? "b" : null, r = wa(), i = t.accuracy == null ? null : Math.round(t.accuracy), a = (t) => {
		let n = I.rows.findIndex((n, r) => n.cls === t && (!e || F.moves[r].color === e));
		return n < 0 ? null : Ca(n);
	}, o = a("Brilliant"), s = a("Great"), c = I.opening?.split(":")[0];
	return e ? o ? `${o} was brilliant. ${n && n !== e ? `It wasn't enough because of ${r ?? "what came later"}.` : "Watch what happens if it gets taken."}` : n === e ? r ? `Your opponent went wrong with ${r}. ${s ? `Your best moment was ${s}.` : i == null ? "" : `You played at ${i}% accuracy.`}`.trim() : `You won${i == null ? "" : ` with ${i}% accuracy`} without needing one big mistake from the other side.` : n ? r ? `${r} is where this got away. ${c ? `The ${c} before it is worth a look too.` : ""}`.trim() : "No single move lost this. It slipped a little at a time." : r ? `Drawn, but ${r} nearly decided it.` : `Drawn${i == null ? "" : `, and you played at ${i}% accuracy`}. Neither side got far ahead.` : o ? `${o} is a brilliant move. ${r ? `The game itself turned on ${r}.` : ""}`.trim() : r ? `${c ? `The ${c}, d` : "D"}ecided by ${r}.` : `${c ? `The ${c}. ` : ""}Neither side made one big mistake, so the small ones matter.`;
}
function Ea() {
	let e = F, t = I, n = Ai === "w" ? t.w : t.b, r = Hi() === Ai ? "You" : Ai === "w" ? "White" : "Black", i = t.rows.map((e, t) => t).filter((t) => e.moves[t].color === Ai), a = (e) => Da(e).theme, o = [
		"mate",
		"fork",
		"pin",
		"hanging",
		"material"
	], s = (e) => e == null ? null : e >= 95 ? "Great" : e >= 90 ? "Excellent" : e >= 75 ? "Good" : e >= 60 ? "Inaccuracy" : e >= 45 ? "Mistake" : "Blunder", c = (e) => e == null ? "" : e.toFixed(0) + "%", l = (e) => ci.includes(t.rows[e].cls), u = (e) => t.rows[e].a?.phase, d = i.filter((e) => l(e) && o.includes(a(e) ?? "") || ["Brilliant", "Great"].includes(t.rows[e].cls)), f = d.filter((e) => !l(e)).length, p = d.length - f, m = Oa("tactics").length, h = i.filter((e) => l(e) && !d.includes(e) && u(e) !== "opening"), g = i.filter((e) => u(e) === "opening" && (l(e) || e === t.bookPly - 1 || e === t.bookPly - 2)), _ = i.filter((e) => u(e) === "endgame" && (l(e) || si.includes(t.rows[e].cls))), v = e.moves[t.bookPly], y = t.rows.findIndex((e) => e.a?.phase === "endgame"), b = Oa("strategy").length, x = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`;
	return [
		{
			id: "opening",
			name: "Opening",
			grade: s(n.phaseAccuracy.opening),
			score: c(n.phaseAccuracy.opening),
			text: `${t.opening ? `${t.opening}. ` : ""}${v && t.bookPly ? `${v.color === Ai ? r : r === "You" ? "Your opponent" : "The other side"} left theory on move ${Math.ceil((t.bookPly + 1) / 2)} with ${v.san}.` : ""} ${g.some(l) ? `${x(g.filter(l).length, "move")} here could be better.` : "No slips in this phase."}`,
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
			practice: ka() == null ? null : y < 0 ? "Play it out" : "Practice endgame",
			n: 1
		}
	];
}
var Da = (e) => (F.moves.length, Yt({
	m: F.moves[e],
	prev: F.moves[e - 1],
	cls: I.rows[e].cls,
	before: I.evals[e],
	after: I.evals[e + 1],
	best: Gt(F.fens[e], I.evals[e]?.bestMoveSan),
	ply: e + 1,
	seed: e + 1,
	you: Hi(),
	last: (e + 1, null)
}));
function Oa(e) {
	let t = (e) => [
		"mate",
		"fork",
		"pin",
		"hanging",
		"material"
	].includes(Da(e).theme ?? "");
	return I.rows.flatMap((n, r) => F.moves[r].color === Ai && ci.includes(n.cls) && r >= I.bookPly && I.evals[r]?.bestMoveSan && t(r) === (e === "tactics") ? [{
		fen: F.fens[r],
		best: I.evals[r].bestMoveSan,
		played: F.moves[r].san,
		ply: r,
		cls: n.cls
	}] : []).slice(0, 10);
}
function ka() {
	let e = I.rows.findIndex((e) => e.a?.phase === "endgame"), t = e < 0 ? F.moves.length : e;
	for (; t > 0 && li(F.fens[t]);) t -= 2;
	return t > 0 ? t : null;
}
var Aa = null;
function ja() {
	let e = Ea(), t = e.filter((e) => e.grade && [
		"Inaccuracy",
		"Mistake",
		"Blunder"
	].includes(e.grade)).map((e) => e.name.toLowerCase()), n = Hi() === Ai ? "Your" : Ai === "w" ? "White's" : "Black's", r = e.filter((e) => e.score.endsWith("%")).sort((e, t) => parseFloat(t.score) - parseFloat(e.score)), i = r[0], a = r[r.length - 1];
	q(".pane", ya(`<div class="bt">${i && a && i !== a && parseFloat(i.score) - parseFloat(a.score) >= 3 ? `${n} best phase was the ${i.name === "Strategy" ? "middlegame" : i.name.toLowerCase()} at ${i.score}. The ${a.name === "Strategy" ? "middlegame" : a.name.toLowerCase()} was the weakest at ${a.score}.` : t.length ? `The ${t.slice(0, 2).join(" and ")} cost the most here.` : `${n} level held all game${i ? `, around ${i.score}` : ""}.`}</div>`) + (Hi() ? "" : `<div class="seg"><button data-side="w" class="${Ai === "w" ? "on" : ""}">${ti(F.white)}</button><button data-side="b" class="${Ai === "b" ? "on" : ""}">${ti(F.black)}</button></div>`) + `<div class="tk">${e.map((e) => `<div class="tc"><h3>${e.grade ? je(e.grade) : ""}${e.name}<em>${e.score}</em></h3><p>${ti(e.text)}</p>${Aa === e.id && e.list.length ? `<div class="ml">${e.list.map((e) => {
		let t = Da(e);
		return `<button data-go="${e + 1}">${je(I.rows[e].cls)}<b>${new w(F.fens[e]).moveNumber()}${Ai === "w" ? "." : "..."} ${oi(F.moves[e])}</b><span>${$i(t.toks, !1).split(". ")[0].replace(/\.$/, "")}</span>${T.right}</button>`;
	}).join("")}</div>` : ""}<div class="tb">${e.list.length ? `<button class="sm" data-topic="${e.id}">${Aa === e.id ? "Hide moves" : `Review ${e.name.toLowerCase()}`}</button>` : ""}${e.practice ? `<button class="sm p" data-drill="${e.id}">${e.practice}</button>` : ""}</div></div>`).join("")}</div>`), G(".foot").hidden = !1, q(".foot", "<button class=\"go\" data-a=\"done\">Done</button><button class=\"sec\" data-a=\"new\">" + T.plus + "Review another game</button>"), Sa();
}
var Ma = (e, t) => {
	let n = (e.white.username.toLowerCase() === t.toLowerCase() ? e.white : e.black).result;
	return n === "win" ? "w" : /agreed|repetition|stalemate|insufficient|50move|timevsinsufficient/.test(n) ? "d" : "l";
};
function Na() {
	let e = Xr("chess-username") ?? "", t = G(".pane").scrollTop, n = P.querySelector("#gru")?.value ?? e, r = P.querySelector("#grp")?.value ?? "", i = (t) => Ma(t, e);
	q(".pane", ya("<div class=\"bt\">Which game should we look at?</div>") + `<label class="lb" for="gru">Chess.com username</label><div style="display:grid;grid-template-columns:1fr 92px;gap:8px"><input class="fld" id="gru" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Username"><button class="sec" data-a="recent" ${Ni ? "disabled" : ""}>${Ni ? "…" : "Find"}</button></div>${Mi ? `<div class="err" role="alert">${ti(Mi)}</div>` : ""}${ji ? ji.map((e, t) => `<button class="gm" data-gm="${t}"><i class="${i(e)}">${{
		w: "+",
		d: "=",
		l: "–"
	}[i(e)]}</i><span>${ti(e.white.username)} vs ${ti(e.black.username)}<small>${e.time_class[0].toUpperCase() + e.time_class.slice(1)} · ${(/* @__PURE__ */ new Date(e.end_time * 1e3)).toLocaleDateString(void 0, {
		month: "short",
		day: "numeric"
	})}</small></span></button>`).join("") || "<div class=\"err\" style=\"color:var(--mute)\">No games in the last two months.</div>" : ""}<label class="lb" for="grp">Or paste a PGN or Chess.com link</label><textarea class="fld" id="grp" placeholder="1. e4 e5 2. Nf3 …"></textarea>`), G("#gru").value = n, G("#grp").value = r, G(".pane").scrollTop = t, q(".foot", "<button class=\"go\" data-a=\"load\">Review Game</button>");
}
async function Pa() {
	let e = G("#gru").value.trim();
	if (e) {
		Zr(Yr, e), Ni = !0, Mi = "", ji = null, K();
		try {
			ji = await rn(e, { fresh: !0 });
		} catch (e) {
			Mi = e instanceof Error ? e.message : "Could not load games.";
		}
		Ni = !1, L === "load" && K();
	}
}
async function Fa() {
	let e = G("#grp").value.trim();
	if (!e) {
		Mi = "Pick a game above or paste one.", K();
		return;
	}
	let t = en(e), n = e;
	if (Mi = "", t && !/\d\.\s*\S/.test(e.replace(/https?:\S+/g, "")) && (Ni = !0, K(), n = await an(t, Xr(Yr)).catch(() => null), Ni = !1, !n)) {
		Mi = "Could not find that game. Enter your username first, then try the link again.", K();
		return;
	}
	Ia(n, null);
}
async function Ia(e, t) {
	let n;
	try {
		n = Vr(e, t, Xr(Yr));
	} catch (t) {
		Mi = pn(e, t), L = "load", K();
		return;
	}
	za(), qr.stop(), F = n, I = null, R = 0, z = "idle", B = null, V = [], bi = null, Ti = !1, Oi = !1, Aa = null, Ei = "", U = null, Zi.clear(), ki = 0, L = "busy", Ai = n.you ?? "w", mi.flip(n.you === "b"), K();
	let r = ++wi;
	Vi = await zr(), fetch("book.json").then((e) => e.json()).then((e) => Bi = e, () => {});
	let i = null;
	try {
		i = await Ur(n, N.depth, (e) => {
			if (r === wi && L === "busy") {
				ki = Math.max(ki, e);
				let t = P?.querySelector(".pg i");
				t && (t.style.transform = `scaleX(${ki})`);
				let n = Math.floor(ki * 3);
				n !== La && (La = n, K());
			}
		});
	} catch {
		r === wi && (Mi = "Stockfish could not start. Close other tabs or apps, then try again.", L = "load", F = null, K());
		return;
	}
	if (!i || r !== wi || !P) return;
	I = i;
	let a = n.fens.length - 1;
	I.evals[a] || (I.evals[a] = ui(n.fens[a])), L = "sum", K();
}
var La = 0, Ra = !1, za = () => {
	clearTimeout(Si), Ci = !1;
};
function Ba() {
	z = "idle", B = null, V = [], H = -1, bi = null, xi = 0, zi = null, qr.stop();
}
function Va(e, t = !1) {
	e = Math.max(0, Math.min(F.moves.length, e)), Ba();
	let n = R;
	R = e, e && e !== n && !t && fi(F.moves[e - 1]), L !== "rev" && (L = "rev"), K();
}
function Ha() {
	if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
	let e = P.clientWidth, t = P.clientHeight;
	for (let n = 0; n < 46; n++) {
		let r = document.createElement("div");
		r.className = "conf", r.style.background = Object.values(Ae)[n % 9], P.append(r);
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
function Ua(e) {
	P.querySelector(".toast")?.remove();
	let t = document.createElement("div");
	t.className = "toast", t.setAttribute("role", "status"), t.textContent = e, P.append(t), setTimeout(() => t.remove(), 2200);
}
var Wa = (e) => {
	let t = I.rows[e], n = F.moves[e].color;
	return e === F.moves.length - 1 ? !0 : e === I.bookPly - 1 ? N.stops.includes("Book") : N.as !== "both" && n !== (N.as === "me" ? Hi() ?? "w" : N.as) ? !1 : t.cls !== "Book" && N.stops.includes(t.cls);
};
function Ga() {
	za();
	let e = R + 1;
	for (; e < F.moves.length && !Wa(e - 1);) e++;
	if (R >= F.moves.length) {
		L = "take", Aa = null, Ba(), K();
		return;
	}
	let t = Math.max(90, Math.min(210, 1200 / (e - R))), n = () => {
		if (!(!P || L !== "rev")) {
			if (R + 1 >= e) {
				Va(e);
				return;
			}
			R++, mi.set({
				fen: F.fens[R],
				last: F.moves[R - 1]
			}), Qi(I.evals[R]), t >= 200 && fi(F.moves[R - 1]), Si = window.setTimeout(n, t);
		}
	};
	Ba(), n();
}
function Ka() {
	if (Ci) {
		za(), K();
		return;
	}
	Ci = !0;
	let e = () => {
		if (!(!Ci || !P)) {
			if (R >= F.moves.length || L !== "rev") {
				za(), K();
				return;
			}
			Va(R + 1), Ci = !0, K(), Si = window.setTimeout(e, 1500);
		}
	};
	e();
}
function qa(e) {
	if (za(), B === "show") {
		let t = yi + e;
		if (t < 0) {
			B = oa === "best" ? "best" : null, K();
			return;
		}
		t < vi.length && (yi = t, fi(vi[yi].m), K());
		return;
	}
	if (B === "best") {
		B = null, K();
		return;
	}
	if (z === "explore") {
		let t = H + e;
		t < -1 ? Va(gi) : t < V.length && (H = t, t >= 0 && fi(V[t].m), t < 0 ? Va(gi, !0) : K());
		return;
	}
	if (z === "retry") {
		Va(_i + (e > 0 ? 0 : -1));
		return;
	}
	Va(R + e);
}
function Ja() {
	if (za(), B === "show") {
		B = oa === "best" ? "best" : null, K();
		return;
	}
	let e = Wi();
	if (!e) return;
	oa = B === "best" ? "best" : "move";
	let t = oa === "best" ? Gi(e) : e.m, n = oa === "best" ? (e.before?.pv ?? "").split(" ").slice(1).join(" ") : e.after?.pv ?? "", r = oa === "move" && e.cls === "Miss" && Gi(e), i = r || t, a = r ? (e.before?.pv ?? "").split(" ").slice(1).join(" ") : n;
	if (vi = [{
		m: i,
		fen: i.after
	}, ...la(i.after, a, 8).map((e) => ({
		m: e,
		fen: e.after
	}))], yi = 0, B = "show", bi = null, K(), N.autoShow) {
		let e = () => {
			B !== "show" || !P || yi >= vi.length - 1 || (yi++, fi(vi[yi].m), K(), Si = window.setTimeout(e, N.delay * 1e3));
		};
		Si = window.setTimeout(e, N.delay * 800);
	}
}
function Ya() {
	if (za(), z === "explore" && _i === gi + 1) {
		R = gi, z = "retry", B = null, V = [], H = -1, bi = null, xi = 0, K();
		return;
	}
	let e = R;
	Ba(), _i = e, R = e - 1, z = "retry", di("move"), K();
}
function Xa(e, t, n) {
	if (za(), L === "ana") {
		ro(e, t, n);
		return;
	}
	if (L === "drill") {
		_o(e, t, n);
		return;
	}
	let r = Ji(), i;
	try {
		i = new w(r).move({
			from: e,
			to: t,
			promotion: n ?? "q"
		});
	} catch {
		return;
	}
	if (fi(i), z === "idle" && !B && F.moves[R]?.san === i.san) {
		Va(R + 1, !0);
		return;
	}
	let a = Wi();
	if (z === "retry") gi = R, V = [], H = -1, z = "explore";
	else if (z === "idle") {
		gi = B ? R - 1 : R, _i = R, B && (_i = -1);
		let e = R;
		V = [], H = -1, B === "best" && a && (V = [{
			m: Gi(a),
			before: a.before,
			after: null,
			cls: "Best"
		}]), B === "show" && (V = vi.slice(0, yi + 1).map((e) => ({
			m: e.m,
			before: null,
			after: null,
			cls: "Good"
		}))), H = V.length - 1, z = "explore", Za = e;
	} else B === "best" && a ? (V = V.slice(0, H), V.push({
		m: Gi(a),
		before: a.before,
		after: null,
		cls: "Best"
	}), H = V.length - 1) : B === "show" ? (V = V.slice(0, H), vi.slice(0, yi + 1).forEach((e) => V.push({
		m: e.m,
		before: null,
		after: null,
		cls: "Good"
	})), H = V.length - 1) : V = V.slice(0, H + 1);
	B = null, bi = null, V.push({
		m: i,
		before: null,
		after: null,
		cls: null
	}), H = V.length - 1, K(), $a(H);
}
var Za = 0;
async function Qa(e, t) {
	return ui(e) || Jr(await qr.ask(e, {
		depth: 17,
		pv: 3,
		ms: 1100,
		info: t ? (e) => {
			let n = Jr(e);
			n && t(n);
		} : void 0
	}));
}
async function $a(e) {
	let t = V[e], n = t, r = t.m.before;
	if (t.before = (e ? V[e - 1].after : gi <= F.moves.length ? I.evals[gi] : null) ?? await Qa(r), V[e] !== n) return;
	e && !V[e - 1].after && (V[e - 1].after = t.before);
	let i = await Qa(t.m.after, (t) => {
		V[e] === n && H === e && !n.cls && Qi(t);
	});
	if (V[e] === n) {
		if (!i) {
			n.cls || (n.cls = "Good", K());
			return;
		}
		t.after = i, t.cls = eo(t.m, t.before, i, gi + e < I.bookPly + 1), V[e] === n && L === "rev" && K();
	}
}
function eo(e, t, n, r) {
	if (r && Vi?.detectOpening([e.after])) return "Book";
	if (e.san.endsWith("#")) return "Best";
	let i = (t ? Et([e], [t, n], 0)[0] : null)?.classification ?? "Good";
	return t?.bestMoveSan === e.san && ![
		"Brilliant",
		"Great",
		"Forced"
	].includes(i) ? "Best" : i;
}
function to() {
	Va(_i > 0 && _i === gi + 1 ? _i : z === "explore" ? Math.max(Za, gi) : R, !0);
}
function no() {
	Ri = L === "ana" ? Ri : L, Fi = 0;
	let e = (e, t, n) => {
		let r = {
			id: Fi++,
			m: e,
			fen: n,
			up: t,
			kids: [],
			ev: null,
			ply: t ? t.ply + 1 : 0
		};
		return t?.kids.push(r), r;
	};
	Pi = e(null, null, F?.fens[0] ?? new w().fen()), W = Pi;
	let t = Pi, n = z === "explore" ? gi : R;
	if (I && (Pi.ev = I.evals[0]), F?.moves.forEach((r, i) => {
		t = e(r, t, r.after), t.ev = I?.evals[i + 1] ?? null, i + 1 === n && (W = t);
	}), z === "explore" && V.length) {
		let t = W;
		V.forEach((n, r) => {
			t = t.kids.find((e) => e.m?.san === n.m.san) ?? e(n.m, t, n.m.after), r === H && (W = t);
		});
	}
	za(), qr.stop(), Li = !1, zi = null, L = "ana", Ii = [], oo(), K();
}
function ro(e, t, n) {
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
	fi(r), io(r), zi && new w(W.fen).turn() === zi && ao();
}
function io(e) {
	let t = W.kids.find((t) => t.m.san === e.san);
	if (t) W = t;
	else {
		let t = {
			id: Fi++,
			m: e,
			fen: e.after,
			up: W,
			kids: [],
			ev: null,
			ply: W.ply + 1
		};
		W.kids.push(t), W = t;
	}
	Ii = [], oo(), K();
}
async function ao() {
	let e = W;
	if (await new Promise((e) => setTimeout(e, 450)), W !== e || L !== "ana" || li(e.fen)) return;
	let t = await qr.ask(e.fen, {
		depth: 12,
		ms: 500
	});
	if (W !== e || !t[0]?.san[0]) return;
	let n = new w(e.fen).move(t[0].san[0]);
	fi(n), io(n);
}
function oo() {
	let e = W, t = ui(e.fen);
	if (t) {
		e.ev = t, Ii = [], qr.stop();
		return;
	}
	qr.ask(e.fen, {
		depth: 22,
		pv: 3,
		ms: 4e3,
		info: (t) => {
			W === e && L === "ana" && (Ii = t, e.ev = Jr(t), co());
		}
	}).then((t) => {
		t.length && W === e && L === "ana" && (Ii = t, e.ev = Jr(t), co());
	});
}
var so = (e) => {
	e && (e.m && e !== W && fi(e.m), W = e, Ii = [], oo(), K());
};
function co() {
	let e = li(W.fen), t = new w(W.fen).moveNumber(), n = W.fen.split(" ")[1] === "w";
	Qi(W.ev, e), q(".lines", e ? `<div class="ln"><em>${e}</em><div>${e === "½-½" ? "Draw" : "Checkmate"}</div></div>` : [0, 1].map((e) => {
		let r = Ii[e];
		if (!r) return "<div class=\"ln\"><em>…</em><div></div></div>";
		let i = Jr([r]);
		return `<div class="ln"><em class="${ai(i) ? "blk" : ""}">${ii(i)}</em><div>${r.san.map((r, i) => `${(i + +!n) % 2 == 0 || !i ? `<span>${t + Math.floor((i + +!n) / 2)}${(i + +!n) % 2 ? "..." : "."}</span>` : ""}<button data-line="${e},${i}">${oi({
			san: r,
			color: i % 2 == 0 === n ? "w" : "b"
		})}</button>`).join("")}</div></div>`;
	}).join(""));
	let r = Ii[0]?.uci[0], i = r && N.arrows !== "off" && !zi ? [{
		from: r.slice(0, 2),
		to: r.slice(2, 4),
		tone: "green"
	}] : [];
	mi.set({
		fen: W.fen,
		last: W.m,
		arrows: i,
		movable: zi ? zi === "w" ? "b" : "w" : "both"
	});
}
function lo() {
	co(), ga();
	let e = "";
	for (let t = W; t && !e; t = t.up) e = Vi?.detectOpening([t.fen])?.opening.name ?? "";
	if (q(".oname", ti(e || "Starting Position")), Li) uo();
	else {
		let e = (e) => I && e.ply <= F.moves.length && F.moves[e.ply - 1] === e.m ? I.rows[e.ply - 1].cls : null, t = (t) => {
			let n = e(t), r = n ? t.ply - 1 : -1;
			return fa(t.m, n, t === W, `data-t="${t.id}"`, r);
		}, n = (e) => {
			let t = "", r = e, i = !0;
			for (; r;) {
				let e = r.m;
				t += `${e.color === "w" || i ? `<span>${new w(e.before).moveNumber()}${e.color === "w" ? "." : "..."}</span>` : ""}<button class="mv ${r === W ? "on" : ""}" data-t="${r.id}"><b>${oi(e)}</b></button>`, i = !1;
				let [a, ...o] = r.kids;
				o.forEach((e) => {
					t += `(${n(e)})`;
				}), r = a;
			}
			return t;
		}, r = "", i = Pi.kids[0], a = 0, o = (e) => e.kids.slice(1).map((e) => `<div class="vr">${n(e)}</div>`).join("");
		for (; i;) {
			let e = i.m, n = `<div class="lr ${a++ % 2 ? "" : "alt"}"><span>${new w(e.before).moveNumber()}.</span>`, s = o(i.up);
			if (e.color === "w") {
				n += t(i);
				let e = i.kids[0];
				e ? (n += t(e), s += o(i), i = e.kids[0]) : i = void 0;
			} else n += "<div></div>" + t(i), i = i.kids[0];
			r += n + "</div>" + s;
		}
		q(".list", r || "<div class=\"oname\" style=\"padding-top:18px;height:auto\">Move a piece to begin.</div>") && ma(".list .on");
	}
	q(".tabs5", Ui("options", T.menu, "Options") + Ui("explore", T.compass, "Explore", !1, Li ? "gold" : "") + `<button class="go" data-a="toreview" aria-label="Back to review">${T.best}</button>` + Ui("tback", T.left, "Back", !W.up) + Ui("tfwd", T.right, "Forward", !W.kids.length));
}
function uo() {
	let e = new w(W.fen), t = W.fen.split(" ").slice(0, 4).join(" "), n = W.fen.split(" ").slice(0, 3).join(" ") + " -", r = Bi?.[t]?.[2] ?? Bi?.[n]?.[2] ?? {}, i = Object.values(r).reduce((e, t) => e + t, 0), a = e.moves({ verbose: !0 }).map((e) => ({
		m: e,
		n: r[e.san] ?? 0,
		nm: Vi?.detectOpening([e.after])?.opening.name ?? ""
	})).filter((e) => e.n || e.nm).sort((e, t) => t.n - e.n);
	q(".list", a.length ? a.map((e) => `<button class="ex" data-ex="${ti(e.m.san)}"><b>${oi(e.m)}</b><span>${ti(e.nm)}</span><em>${i && e.n ? Math.max(1, Math.round(e.n / i * 100)) + "%" : ""}</em></button>`).join("") : "<div class=\"oname\" style=\"padding-top:18px;height:auto\">No known openings from this position.</div>");
}
function fo(e) {
	za(), qr.stop();
	let t = Ai;
	mi.flip(t === "b");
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
		fen: F.fens[0],
		start: F.fens[0],
		say: [`Let's replay the ${I.opening ?? "opening"}. Play a book move for ${t === "w" ? "White" : "Black"}, and I'll answer for the other side.`]
	});
	else if (e === "endgame") {
		let e = ka();
		U = n({
			fen: F.fens[e],
			start: F.fens[e],
			ev: I.evals[e],
			prev: F.moves[e - 1] ?? null,
			say: [po(I.evals[e], t)]
		});
	} else U = n({ list: Oa(e) }), mo(0);
	L = "drill", Ei = "", K(), (U.kind === "opening" || U.kind === "endgame") && vo();
}
var po = (e, t) => {
	let n = Math.round($e(ni(e) * (t === "w" ? 1 : -1)));
	return `${n > 60 ? `You have ${n}% winning chances here. Turn them into a win.` : n < 40 ? `You have ${n}% winning chances here, so a draw would be a good result.` : `The chances are about even here, ${n}% for you.`} I play the other side.`;
};
function mo(e) {
	let t = U, n = t.list[e];
	Object.assign(t, {
		i: e,
		fen: n.fen,
		prev: F.moves[n.ply - 1] ?? null,
		state: "ask",
		head: "",
		mk: null,
		hint: 0,
		ev: I.evals[n.ply],
		arrows: [],
		say: [ho(n, t.kind === "tactics")]
	});
}
var ho = (e, t) => {
	let n = F.moves[e.ply].color === "w" ? 1 : -1, r = (e) => Math.round($e(n * ni(I.evals[e]))), i = Gt(e.fen, e.best);
	return `${Ca(e.ply)} took ${Hi() === Ai ? "you" : Ai === "w" ? "White" : "Black"} from ${r(e.ply)}% to ${r(e.ply + 1)}%. ${t ? i?.captured ? "Something can be taken." : i?.san.endsWith("+") ? "There is a check worth looking at." : "There is a quiet move with a threat." : `The ${i ? k[i.piece] : "position"} can do more.`}`;
};
function go() {
	let e = U, t = e.kind === "tactics" || e.kind === "strategy", n = li(e.fen), r = e.list.length;
	ta({
		head: e.head || void 0,
		mk: e.mk,
		body: `<div class="bt">${$i(e.say, !1)}</div>`,
		key: `d${e.i}${e.state}${e.head}${e.line.length}`
	});
	let i = t ? Gt(e.fen, e.list[e.i].best) : null, a = e.arrows ?? [], o = e.hint && i ? [sa({
		sq: i.from,
		tone: "green"
	})] : [];
	mi.set({
		fen: e.fen,
		last: e.prev,
		mark: e.state === "right" ? "Right" : e.state === "wrong" ? "Wrong" : null,
		arrows: e.hint > 1 && i ? [{
			from: i.from,
			to: i.to,
			tone: "green"
		}] : a,
		tints: o,
		movable: !n && (e.state === "ask" || e.state === "wait" && !t) ? e.you : null
	}), Qi(e.ev, n), ga(), q(".strip", `<span></span><div style="text-align:center;color:var(--t2);font-weight:600">${t ? `${e.i + 1} of ${r}<div style="display:flex;gap:6px;justify-content:center;margin-top:9px">${e.list.map((t, n) => `<i style="width:${n === e.i ? 20 : 8}px;height:8px;border-radius:4px;background:${n < e.i || n === e.i && e.state === "right" ? "var(--g)" : n === e.i ? "var(--ink)" : "var(--raise)"};transition:.25s"></i>`).join("")}</div>` : `${e.you === "w" ? "You are White" : "You are Black"}${e.line.length ? ` · ${Math.ceil(e.line.length / 2)} move${e.line.length > 2 ? "s" : ""}` : ""}`}</div><span></span>`);
	let s = e.i === r - 1;
	q(".acts", t ? Ui("dhint", T.hint, "Hint", e.state !== "ask" || e.hint > 1) + Ui("dsolve", T.hand, "Solution", e.state === "right" || e.state === "shown") + Ui("dagain", T.retry, "Retry", e.state === "ask") + `<button class="go" data-a="dnext">${s ? "Finish" : "Next"}</button>` : Ui("dhint2", T.hint, "Hint", e.state !== "ask") + Ui("dundo", T.undo, "Undo", e.line.length < 2 || e.state === "wait") + Ui("drestart", T.retry, "Restart") + "<button class=\"go\" data-a=\"dend\">Finish</button>");
}
function _o(e, t, n) {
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
	if (fi(i), r.arrows = [], r.kind === "opening") {
		let e = Vi?.detectOpening([i.after])?.opening.name, t = Vi && new w(r.fen).moves({ verbose: !0 }).filter((e) => Vi.detectOpening([e.after]));
		if (!e) {
			r.state = "wrong";
			let e = t?.[0];
			r.prev = i, r.fen = i.after, r.head = `${oi(i, !0)} leaves the book`, r.mk = "Wrong", r.say = [e ? `Theory continues with ${t.slice(0, 3).map((e) => e.san).join(" or ")}.` : `No book move is left after ${r.line.length} half-moves.`], K(), setTimeout(() => {
				U === r && r.state === "wrong" && (r.fen = i.before, r.prev = r.line[r.line.length - 1] ?? null, r.state = "ask", r.head = "", r.mk = null, K());
			}, 1900);
			return;
		}
		r.fen = i.after, r.prev = i, r.line.push(i), r.head = `${oi(i, !0)} is a book move`, r.mk = "Book", r.say = [`${e}.`], r.state = "wait", K(), vo();
		return;
	}
	if (r.kind === "endgame") {
		r.fen = i.after, r.prev = i, r.line.push(i), r.state = "wait", r.head = "", r.mk = null;
		let e = r.ev;
		r.say = ["Let me think…"], K(), yo(i, e);
		return;
	}
	let a = r.list[r.i], o = i.san === a.best || i.san.endsWith("#");
	r.fen = i.after, r.prev = i;
	let s = (e, t) => {
		r.state = "right", r.hint < 2 && r.solved++, r.head = `${oi(i, !0)} is ${t ? "right" : "good too"}`, r.mk = "Right", r.say = e, di("right"), K();
	};
	if (o) {
		s(Ut(i, F.moves[a.ply - 1])[0].ing[0], !0);
		return;
	}
	r.state = "wait", r.head = `${oi(i, !0)}`, r.say = ["Let me check that…"], K(), Qa(i.after).then((e) => {
		if (U !== r || r.state !== "wait") return;
		r.ev = e ?? r.ev;
		let t = r.you === "w" ? 1 : -1, n = $e(t * ni(I.evals[a.ply])) - $e(t * ni(e));
		if (e && n <= 2) {
			s([`${a.best} was the other way. Both leave you equally well off.`], !1);
			return;
		}
		r.state = "wrong", r.head = `${oi(i, !0)} isn't it`, r.mk = "Wrong", di("wrong");
		let o = e && Gt(i.after, e.bestMoveSan);
		r.arrows = o ? [{
			from: o.from,
			to: o.to,
			tone: "red"
		}] : [], r.say = [`${i.san === a.played ? "You played this in the game. " : ""}${o ? ((e) => e.kind === "improve" ? `${o.san} is a good answer to it.` : `${o.san} would ${e.to}.`)(Ut(o, i)[0]) : `It gives up ${Math.round(n)}% in winning chances.`}`], K();
	});
}
function vo() {
	let e = U;
	if (new w(e.fen).turn() === e.you) return;
	if (e.kind === "endgame") {
		e.state = "wait", K(), yo(null, e.ev);
		return;
	}
	e.state = "wait";
	let t = e.fen;
	setTimeout(() => {
		if (U !== e || e.fen !== t || !Vi) return;
		let n = F.moves[e.line.length], r = new w(t).moves({ verbose: !0 }).filter((e) => Vi.detectOpening([e.after])), i = e.line.every((e, t) => e.san === F.moves[t]?.san) && n && r.some((e) => e.san === n.san) ? r.find((e) => e.san === n.san) : r[Math.floor(Math.random() * r.length)];
		if (!i) {
			e.state = "done", e.head = "End of the book", e.mk = "Right", e.say = [`You know ${Math.ceil(e.line.length / 2)} moves of theory here. That's where the book ends.`], K();
			return;
		}
		fi(i), e.fen = i.after, e.prev = i, e.line.push(i), new w(e.fen).moves({ verbose: !0 }).some((e) => Vi.detectOpening([e.after])) ? (e.state = "ask", e.head = `${oi(i, !0)} is a book move`, e.mk = "Book", e.say = [`${Vi.detectOpening([i.after]).opening.name}.`]) : (e.state = "done", e.head = "End of the book", e.mk = "Right", e.say = [`That's all of the known theory in the ${Vi.detectOpening([i.after]).opening.name}.`]), K();
	}, 450);
}
async function yo(e, t) {
	let n = U, r = n.fen, i = () => {
		let e = li(n.fen);
		if (!e) return !1;
		n.state = "done";
		let t = e === (n.you === "w" ? "1-0" : "0-1");
		return n.head = e === "½-½" ? "Draw" : t ? "You won!" : "Checkmate", n.mk = t ? "Right" : null, n.say = [t ? `Won in ${Math.ceil(n.line.length / 2)} moves from the position in your game.` : e === "½-½" ? `Drawn after ${Math.ceil(n.line.length / 2)} moves.` : `It took me ${Math.ceil(n.line.length / 2)} moves. Restart goes back to the same position.`], t && Ha(), K(), !0;
	};
	if (i()) return;
	let a = await qr.ask(r, {
		depth: 16,
		pv: 1,
		ms: 900
	});
	if (U !== n || n.fen !== r || !a[0]?.san[0]) return;
	let o = Jr(a), s = [], c = null;
	e && t && o && (c = eo(e, t, o, !1), s = Yt({
		m: e,
		cls: c,
		before: t,
		after: o,
		best: Gt(e.before, t.bestMoveSan),
		ply: 60 + n.line.length,
		seed: n.line.length,
		you: n.you,
		tried: !0
	}).toks);
	let l = new w(r).move(a[0].san[0]);
	fi(l), n.fen = l.after, n.prev = l, n.line.push(l), n.ev = o, !i() && (n.head = e && c ? `${oi(e, !0)} ${Xt(c, c === "Best")}` : "", n.mk = c, n.say = s, n.state = "ask", K(), Qa(n.fen).then((e) => {
		e && U === n && n.fen === l.after && (n.ev = e, Qi(e));
	}));
}
function bo(e, t, n = {}) {
	let r = P.querySelector(".shade"), i = r && r.dataset.id === n.id ? r.querySelector(".sheet").scrollTop : 0, a = r?.dataset.id === n.id && !!r;
	if (r || (r = document.createElement("div"), r.className = "shade", P.append(r), Bo()), r.dataset.id = n.id ?? "", r.innerHTML = `<div class="sheet ${n.full ? "full" : ""}" role="dialog" aria-modal="true" aria-label="${e}"><h2 class="${n.big ? "big" : ""}"><span>${e}</span><button data-a="x" aria-label="Close">${T.close}</button></h2>${t}</div>`, a) {
		let e = r.querySelector(".sheet");
		e.style.animation = "none", e.scrollTop = i;
	} else {
		let e = r.querySelector(".sheet");
		e.tabIndex = -1, e.focus({ preventScroll: !0 });
	}
}
var xo = () => {
	P.querySelector(".shade")?.remove(), Bo();
};
function So() {
	let e = (e, t) => `<button class="set" role="switch" aria-checked="${N[e]}" data-tg="${e}">${t}<span class="tg"></span></button>`, t = (e, t, n) => `<label class="set">${t}<em>${n.find((t) => String(t[0]) === String(N[e]))?.[1] ?? ""}${T.sort}</em><select data-sel="${e}">${n.map((t) => `<option value="${t[0]}" ${String(t[0]) === String(N[e]) ? "selected" : ""}>${t[1]}</option>`).join("")}</select></label>`;
	bo("Settings", e("voice", "Voice") + e("face", "Show Coach Avatar") + t("arrows", "Arrows", [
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
	]) + e("time", "Show Time Spent On Move") + `<button class="set" role="switch" aria-checked="${Oe.L.sound}" data-snd>Sound<span class="tg"></span></button><button class="set" data-a="custom">Customize<em>${T.right}</em></button><button class="set" data-a="stops">Pause On<em>${N.stops.length} types${T.right}</em></button><button class="set" data-a="coaches">Coach and Size<em>${T.right}</em></button>`, {
		full: !0,
		id: "set"
	});
}
var Co = [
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
], wo = () => bo("Pause On", Co.map((e) => `<button class="set" role="switch" aria-checked="${N.stops.includes(e)}" data-stop="${e}"><span style="display:flex;gap:12px;align-items:center;flex:1">${je(e)}${e === "Book" ? "Last Book Move" : e}</span><span class="tg"></span></button>`).join(""), {
	full: !0,
	id: "stops"
}), To = () => {
	xo(), Oe.open("coach");
}, Eo = () => bo("Options", `<button class="opt" data-a="flip">${T.flip}Flip board</button><button class="opt" data-a="reset">${T.retry}Reset analysis</button><button class="opt" data-a="bot">${T.bot}${zi ? "Stop playing Stockfish" : "Finish vs Stockfish"}</button><button class="opt" data-a="share">${T.share}Share game</button><button class="opt" data-a="new">${T.plus}Load another game</button>`, { id: "opt" });
async function Do() {
	let e = F.pgn;
	xo();
	try {
		navigator.share && matchMedia("(pointer:coarse)").matches ? await navigator.share({
			title: `${F.white} vs ${F.black}`,
			text: e
		}) : (await navigator.clipboard.writeText(e), Ua("Game copied"));
	} catch {}
}
var Oo = {
	custom: () => {
		xo(), Oe.open();
	},
	back: () => {
		L === "sum" || L === "load" || L === "busy" ? L === "load" && F && I && !Ra ? (L = "sum", K()) : L !== "load" && Ra ? (wi++, Wr(), F = null, I = null, L = "load", K()) : Ro() : L === "rev" ? z !== "idle" || B ? to() : (za(), Ba(), L = "sum", K()) : L === "ana" ? (qr.stop(), Ba(), L = Ri === "drill" ? "take" : Ri, K()) : L === "drill" ? (qr.stop(), U = null, mi.flip(Hi() === "b"), L = "take", K()) : (L = "sum", K());
	},
	lens: no,
	gear: So,
	start: () => {
		Ba(), R = 0, L = "rev", K(), N.auto ? Ka() : Si = window.setTimeout(() => {
			L === "rev" && R === 0 && z === "idle" && Ga();
		}, 350);
	},
	chev: () => {
		Ti = !Ti;
		let e = G(".pane").scrollTop;
		P.querySelectorAll(".fold").forEach((e) => e.classList.toggle("op", Ti)), G(".chev").classList.toggle("up", Ti), G(".chev").setAttribute("aria-label", Ti ? "Show fewer move types" : "Show all move types"), G(".pane").scrollTop = e, Zi.delete(".pane");
	},
	take: () => {
		L = "take", K(), G(".pane").scrollTop = 0;
	},
	done: () => Ro(),
	new: () => {
		xo(), za(), qr.stop(), L = "load", Mi = "", K();
	},
	next: () => {
		if (B || z === "explore" && _i !== gi + 1) z === "explore" && B ? (B = null, K()) : to();
		else if (z === "retry" || z === "explore") {
			let e = _i;
			Ba(), R = e, Ga();
		} else Ga();
	},
	show: Ja,
	best: () => {
		za(), B = "best", bi = null;
		let e = Wi();
		e && fi(Gi(e)), K();
	},
	retry: Ya,
	hint: () => {
		xi = Math.min(2, xi + 1), K();
	},
	undo: () => {
		V = V.slice(0, H), H--, qr.stop(), di("move"), H < 0 ? Va(Za, !0) : K();
	},
	prev: () => qa(-1),
	fwd: () => qa(1),
	first: () => {
		za(), Va(0);
	},
	last: () => {
		za(), Va(F.moves.length);
	},
	auto: Ka,
	opening: () => {
		no(), Li = !0, K();
	},
	coaches: To,
	stops: wo,
	x: () => {
		xo(), K();
	},
	options: Eo,
	flip: () => {
		mi.flip(), xo(), Zi.delete(".pb[data-p=t]"), K();
	},
	reset: () => {
		xo(), z = "idle", V = [];
		let e = W.ply;
		no();
		let t = Pi;
		for (; t.kids[0] && t.ply < e;) t = t.kids[0];
		so(t);
	},
	share: () => void Do(),
	bot: () => {
		xo(), zi = zi ? null : new w(W.fen).turn() === "w" ? "b" : "w", Ua(zi ? `You play ${zi === "w" ? "Black" : "White"} from here` : "Free analysis"), K();
	},
	explore: () => {
		Li = !Li, K();
	},
	toreview: () => {
		let e = Math.min(W.ply, F?.moves.length ?? 0), t = W;
		for (; t.up && F?.moves[t.ply - 1] !== t.m;) t = t.up;
		qr.stop(), I && (Ba(), Va(t.up || !e ? t.ply : 0, !0));
	},
	tback: () => so(W.up),
	tfwd: () => so(W.kids[0]),
	recent: () => void Pa(),
	load: () => void Fa(),
	dhint: () => {
		U.hint++, K();
	},
	dsolve: () => {
		let e = U, t = e.list[e.i], n = Gt(t.fen, t.best);
		Object.assign(e, {
			fen: n.after,
			prev: n,
			state: "shown",
			head: `${oi(n, !0)} is best`,
			mk: "Best",
			say: Ut(n, F.moves[t.ply - 1])[0].ing[0],
			hint: 0,
			arrows: []
		}), fi(n), K();
	},
	dagain: () => {
		mo(U.i), K();
	},
	dnext: () => {
		let e = U;
		if (e.i < e.list.length - 1) mo(e.i + 1), K();
		else {
			let t = e.solved;
			t === e.list.length && Ha(), Ua(`${t} of ${e.list.length} solved`), Oo.back();
		}
	},
	dhint2: () => {
		let e = U;
		if (e.kind === "opening") {
			e.arrows = new w(e.fen).moves({ verbose: !0 }).filter((e) => Vi.detectOpening([e.after])).slice(0, 3).map((e) => ({
				from: e.from,
				to: e.to,
				tone: "green"
			})), K();
			return;
		}
		let t = e.fen;
		Qa(t).then((n) => {
			let r = n && Gt(t, n.bestMoveSan);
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
			say: [n ? `Back to the position after ${n.san}.` : "Back to the start."],
			arrows: []
		}), qr.stop(), K(), new w(e.fen).turn() !== e.you && vo();
	},
	drestart: () => {
		qr.stop(), fo(U.kind);
	},
	dend: () => Oo.back()
};
function ko(e) {
	let t = e.target;
	if (t.classList.contains("shade")) {
		xo(), K();
		return;
	}
	let n = t.closest("[data-graph]");
	if (n && F && I) {
		let t = n.getBoundingClientRect();
		za(), Va(Math.round(Math.min(1, Math.max(0, (e.clientX - t.left) / t.width)) * F.moves.length));
		return;
	}
	let r = t.closest("button,[data-hi]");
	if (!r || r.disabled) return;
	let i = r.dataset;
	if (i.a) /^(gear|coaches|options)$/.test(i.a) && za(), Oo[i.a]?.();
	else if (i.ply) za(), Va(+i.ply);
	else if (i.n) H = +i.n, fi(V[H].m), B = null, K();
	else if (i.step) za(), yi = +i.step, fi(vi[yi].m), K();
	else if (i.pv) {
		let e = Wi(), t = la(e.m.after, e.after.pv, +i.pv + 1);
		V = V.slice(0, H + 1), t.forEach((e) => V.push({
			m: e,
			before: null,
			after: null,
			cls: null
		}));
		let n = H + 1;
		H = V.length - 1, fi(t[t.length - 1]);
		for (let e = n; e < H; e++) V[e].cls = "Best";
		K(), $a(H);
	} else if (i.hi) {
		let e = aa?.toks[+i.hi];
		e && typeof e != "string" && (bi = bi === e.h ? null : e.h, K());
	} else if (i.side) Ai = i.side, Aa = null, K();
	else if (i.topic) Aa = Aa === i.topic ? null : i.topic, K();
	else if (i.go) Va(+i.go);
	else if (i.drill) fo(i.drill);
	else if (i.t) {
		let e = (t) => {
			if (t.id === +i.t) return t;
			for (let n of t.kids) {
				let t = e(n);
				if (t) return t;
			}
			return null;
		};
		so(e(Pi));
	} else if (i.line) {
		let [e, t] = i.line.split(",").map(Number), n = Ii[e].san.slice(0, t + 1);
		for (let e of n) {
			let t = new w(W.fen).move(e), n = W.kids.find((e) => e.m.san === t.san);
			if (n) W = n;
			else {
				let e = {
					id: Fi++,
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
		fi(W.m), Ii = [], oo(), K();
	} else if (i.ex) {
		let e = new w(W.fen).move(i.ex);
		fi(e), io(e);
	} else if (i.gm) {
		let e = ji[+i.gm], t = (Xr("chess-username") ?? "").toLowerCase();
		Ia(e.pgn, e.white.username.toLowerCase() === t ? "w" : "b");
	} else if (i.tg) {
		let e = i.tg;
		if (N[e] = !N[e], ei(), e === "voice" && !N.voice) try {
			speechSynthesis.cancel();
		} catch {}
		So(), Ao();
	} else "snd" in i ? (Oe.set({ sound: !Oe.L.sound }), So()) : i.stop && (N.stops = N.stops.includes(i.stop) ? N.stops.filter((e) => e !== i.stop) : [...N.stops, i.stop], ei(), wo());
}
function Ao() {
	G(".ev").style.visibility = N.bar === "off" ? "hidden" : "", F && I && K();
}
function jo(e) {
	let t = e.target, n = t.dataset?.sel;
	if (n) {
		if (N[n] = typeof Qr[n] == "number" ? +t.value : t.value, ei(), n === "depth" && F) {
			xo(), Ia(F.pgn, F.you);
			return;
		}
		So(), Ao();
	}
}
function Mo(e) {
	if (!P || Oe.isOpen() || e.metaKey || e.ctrlKey || e.altKey) return;
	let t = e.composedPath()[0];
	if (/INPUT|TEXTAREA|SELECT/.test(t.tagName) && e.key !== "Escape") return;
	let n = P.querySelector(".shade");
	if (e.key === "Escape") {
		e.preventDefault(), e.stopPropagation(), n ? (xo(), K()) : Oo.back();
		return;
	}
	if (n) return;
	let r = e.key;
	if (e.stopPropagation(), L === "rev") {
		if (r === "ArrowLeft") qa(-1);
		else if (r === "ArrowRight") qa(1);
		else if (r === "ArrowUp") Oo.first();
		else if (r === "ArrowDown") Oo.last();
		else if (r === " " && t.tagName !== "BUTTON") Oo.next();
		else return;
		e.preventDefault();
	} else if (L === "ana") {
		if (r === "ArrowLeft") so(W.up);
		else if (r === "ArrowRight") so(W.kids[0]);
		else return;
		e.preventDefault();
	}
}
function No(e) {
	let t = 0, n = 0, r = !1, i = !1;
	e.addEventListener("pointerdown", (e) => {
		L === "rev" && (r = !0, i = !1, t = e.clientX, n = 0);
	}), addEventListener("pointermove", (e) => {
		if (!(!r || !P)) for (n += e.clientX - t, t = e.clientX; Math.abs(n) > 46;) i = !0, qa(n > 0 ? -1 : 1), n -= Math.sign(n) * 46;
	}), addEventListener("pointerup", () => {
		r = !1;
	}), addEventListener("pointercancel", () => {
		r = !1;
	}), e.addEventListener("click", (e) => {
		i &&= (e.stopPropagation(), !1);
	}, !0);
}
function Po(e) {
	let t = 0, n = !1, r = 0;
	e.addEventListener("pointerdown", (i) => {
		!i.target.closest(".bub") || matchMedia("(min-width:900px)").matches || (n = !0, t = i.clientY, r = 0, e.style.transition = "none");
	}), addEventListener("pointermove", (i) => {
		if (!n || !P) return;
		r = i.clientY - t;
		let a = G(".bub").offsetHeight - 24;
		e.style.transform = `translateY(${Math.max(0, Math.min(a, (Di ? a : 0) + r))}px)`;
	});
	let i = () => {
		!n || !P || (n = !1, e.style.transition = "", Math.abs(r) > 24 ? Di = r > 0 : Di && Math.abs(r) < 5 && (Di = !1), e.style.transform = Di ? `translateY(${G(".bub").offsetHeight - 24}px)` : "");
	};
	addEventListener("pointerup", i), addEventListener("pointercancel", i);
}
function Fo(e = {}) {
	P || (Ra = !e.pgn, hi = e.onClose, Zi.clear(), Ei = "", Yi(), mi.dots = e.dots ?? !0, mi.coords = e.coords ?? !0, P.addEventListener("change", jo), addEventListener("resize", Lo), addEventListener("look", Io), G(".ev").style.visibility = N.bar === "off" ? "hidden" : "", e.pgn && wr(), e.pgn ? Ia(e.pgn, e.you ?? null) : (F = null, I = null, L = "load", Mi = "", K(), e.load && Xr("chess-username") && !ji && Pa()), P.tabIndex = -1, P.focus({ preventScroll: !0 }));
}
var Io = () => {
	if (!P) return;
	Zi.clear(), mi.redraw();
	let e = P.querySelector(".shade");
	K(), e && P.append(e);
}, Lo = () => {
	P && (Zi.delete(".strip"), K());
};
function Ro() {
	if (!P) return;
	za(), wi++, Wr(), qr.kill();
	try {
		speechSynthesis.cancel();
	} catch {}
	let e = P, t = pi;
	P = null, Bo(), removeEventListener("look", Io), removeEventListener("keydown", Mo, !0), removeEventListener("resize", Lo), e.classList.add("bye"), setTimeout(() => t.remove(), 240), hi?.();
}
var zo = () => !!P, Bo = () => {
	let e = document.documentElement.dataset;
	P ? e.rv = P.querySelector(".shade") ? "sheet" : L : delete e.rv;
};
async function Vo(e) {
	let t = await rn(e, { fresh: !0 });
	return Zr(Yr, e), ji = t, t.map((t) => ({
		name: (t.white.username.toLowerCase() === e.toLowerCase() ? t.black : t.white).username,
		res: Ma(t, e),
		time: t.time_class[0].toUpperCase() + t.time_class.slice(1),
		end: t.end_time,
		pgn: t.pgn
	}));
}
//#endregion
//#region src/app/train.css?inline
var Ho = ".gr[data-v=pick] :is(.segs,.coach,.bdw,.mvs,.two){display:none!important}.gr[data-v=learn] .pane{display:none}.gr.tr .hd h1 span{text-overflow:ellipsis;white-space:nowrap;line-height:1.35;overflow:hidden}.gr[data-v=learn] .hd{grid-template-columns:52px 1fr 52px}.gr[data-v=learn] .hd h1{min-width:0;font-size:21px}.gr[data-v=learn] .hd div{padding-right:4px}.gr.tr .pane{padding-bottom:calc(env(safe-area-inset-bottom) + 24px)}.gr.tr .pane .cr{margin-bottom:18px}.gr .card{background:var(--card);border-radius:var(--rad);margin-bottom:18px;overflow:hidden}.gr .now{grid-template-columns:minmax(0,1fr) 128px;align-items:center;gap:14px;padding:14px;display:grid}.gr .now+.now{border-top:1px solid var(--line)}.gr .now b,.gr .on b{font:700 16px/1.25 var(--font);text-overflow:ellipsis;white-space:nowrap;display:block;overflow:hidden}.gr .now small,.gr .on small{color:var(--mute);text-overflow:ellipsis;white-space:nowrap;font-size:14px;line-height:1.35;display:block;overflow:hidden}.gr .now button.go,.gr .now button.sec{height:46px;font-size:17px;line-height:44px}.gr .seg2{background:var(--card);border-radius:var(--rad);grid-template-columns:1fr 1fr;gap:4px;margin-bottom:18px;padding:4px;display:grid}.gr .seg2 button{border-radius:calc(var(--rad) - 2px);height:44px;font:700 15px/1 var(--font);color:var(--t2)}.gr .seg2 [aria-pressed=true]{background:var(--ink);color:var(--bg)}.gr .gh{font:800 17px/1 var(--font);margin:0 0 10px}.gr .on{text-align:left;grid-template-columns:40px minmax(0,1fr) 44px;align-items:center;gap:12px;width:100%;min-height:68px;padding:8px 14px;display:grid}.gr .op+.op{border-top:1px solid var(--line)}.gr .on i{background:50%/contain no-repeat;width:40px;height:40px}.gr .ring{width:44px;height:44px;font:800 12px/1 var(--font);background:radial-gradient(closest-side,var(--card) 80%,#0000 82%),conic-gradient(var(--g) var(--p),var(--raise) 0);border-radius:50%;place-items:center;display:grid}.gr .op.up .on{background:var(--hover)}.gr .big{color:var(--t2);background:var(--hover);padding:12px 14px;font-size:15px;line-height:1.4}.gr .sr{text-align:left;border-top:1px solid var(--line);background:var(--hover);grid-template-columns:28px minmax(0,1fr) auto 14px;align-items:center;gap:12px;width:100%;min-height:58px;padding:7px 14px;display:grid}.gr .sr:active{filter:brightness(1.12)}.gr .sr>svg:first-child{justify-self:center;width:26px;height:26px}.gr .sr b{font:700 15.5px/1.25 var(--font);display:block}.gr .sr small{color:var(--mute);font-size:13.5px;line-height:1.3;display:block}.gr .sr em{font:700 14px/1 var(--font);color:var(--mute)}.gr .sr em.all{color:var(--g)}.gr .sr>svg:last-child{width:14px;height:14px;color:var(--mute)}.gr .src{color:var(--mute);text-align:center;font-size:13px;line-height:1.45}.gr .src a{color:inherit}.gr .segs{flex:none;gap:4px;height:5px;margin:6px 16px 0;display:flex}.gr .segs i{background:var(--raise);border-radius:3px;flex:1}.gr .segs i.d{background:var(--g)}.gr .segs i.n{background:var(--ink)}.gr.tr .coach .bub .bt p+p{margin-top:7px}.gr .bt .q{font-weight:700}.gr .mvs{scrollbar-width:none;white-space:nowrap;flex:none;align-items:center;height:52px;padding:0 16px;display:flex;overflow-x:auto}.gr .mvs::-webkit-scrollbar{display:none}.gr .mvs span{color:var(--mute);margin:0 3px 0 12px;font-size:15px}.gr .mvs span:first-child{margin-left:0}.gr .mvs button,.gr .mvs b{font:600 16px/28px var(--font);color:var(--t2);border-radius:5px;flex:none;padding:0 7px}.gr .mvs .cur{background:var(--raise);color:var(--ink)}.gr .mvs b{color:var(--dim)}.gr .two{padding:0 16px max(20px,calc(env(safe-area-inset-bottom) + 6px));flex:none;grid-template-columns:1fr 1fr;gap:16px;display:grid}.gr .two.one{grid-template-columns:1fr}.gr .two button.sec,.gr .two button.go{height:56px;font:800 19px/54px var(--font);text-align:center;display:block}.gr .two button:disabled{opacity:.4}.gr .it{text-align:left;width:100%;min-height:52px;font:600 16px/1.25 var(--font);border-top:1px solid var(--line);grid-template-columns:minmax(0,1fr) 20px;align-items:center;gap:12px;padding:6px 0;display:grid}.gr .it svg{width:20px;height:20px;color:var(--g)}.gr .it.at{color:var(--g)}.gr .sh{font:800 14px/1 var(--font);color:var(--mute);margin:18px 0 10px}@media (height<=700px) and (width<=899px){.gr .mvs{height:36px}.gr .two button.sec,.gr .two button.go{height:44px;line-height:42px}.gr.tr{--bs:min(100vw,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 262px))}}@media (width>=900px),(orientation:landscape) and (height<=560px){.gr.tr[data-v=pick]{align-items:center;display:flex}.gr.tr[data-v=pick]>*{background:0 0;width:min(560px,100%)}.gr.tr[data-v=pick] .bdw{display:none!important}.gr.tr .segs{grid-row:2;height:19px;margin:0;padding:14px 16px 0}.gr.tr .coach{grid-row:3}.gr .mvs{white-space:normal;flex-wrap:wrap;grid-row:5;align-content:flex-start;height:auto;padding:12px 16px}.gr .two{grid-row:8;padding:12px 16px 16px}}", Uo = [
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
], Wo = [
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
], Go = [
	1,
	1,
	3,
	7,
	16,
	35,
	90
], Ko = "brilliancy.openings", J = {
	l: {},
	side: "w"
};
try {
	let e = JSON.parse(Xr(Ko) ?? "{}");
	e.l && typeof e.l == "object" && Object.assign(J, e);
} catch {}
var qo = () => Zr(Ko, JSON.stringify(J)), Jo = (e = 0) => {
	let t = /* @__PURE__ */ new Date();
	return new Date(t.getFullYear(), t.getMonth(), t.getDate() + e).getTime();
}, Yo = null, Y = null, Xo, Zo, Qo, $o = "", es = 0, X = null, Z = "learn", Q = 0, ts = [], $ = [], ns = 0, rs = [], is = 0, as = !1, os = 0, ss = "", cs = null, ls = 0, us = null, ds = 0, fs = 0, ps = !1, ms = "", hs = "", gs = /* @__PURE__ */ new Set(), _s = (e) => Y.querySelector(e), vs = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]), ys = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`, bs = (e) => e.startsWith("Alekhine") ? e : `the ${e}`, xs = (e, t) => {
	let n = Uo.find((e) => e.k === t).of;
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
}, Ss = (e) => Uo.flatMap((t) => xs(e, t.k)), Cs = (e) => !!J.l[e.key], ws = () => Yo.flatMap(Ss).filter((e) => e.line && Cs(e) && J.l[e.key].due <= Date.now()).sort((e, t) => J.l[e.key].due - J.l[t.key].due), Ts = (e) => e ? Yo.flatMap(Ss).find((t) => t.key === e) ?? null : null;
function Es(e) {
	let t = J.l[e.key], n = e.line ? is ? 0 : as ? t?.n ?? 0 : Math.min((t?.n ?? 0) + 1, Go.length - 1) : 1;
	J.l[e.key] = {
		n,
		due: e.line ? Jo(is || as ? 1 : Go[n]) : Infinity,
		...rs.length && !Fs() ? { x: rs[0] } : {}
	}, qo();
}
var Ds = (e) => {
	let t = Ss(e.o);
	return t[t.findIndex((t) => t.key === e.key) + 1] ?? null;
}, Os = () => `<button class="face" data-a="coach" aria-label="Choose your coach">${Oe.coach()}</button>`;
function ks() {
	if (!Yo) return;
	let e = ws(), t = Ts(J.last), n = Object.keys(J.l).length > 0, r = (e) => e.sec === "main" ? `${bs(e.o.name)} main line` : `“${e.name}” in ${bs(e.o.name)}`, i = e.find((e) => J.l[e.key].x != null), a = Yo.flatMap(Ss).filter((e) => e.line && Cs(e)).sort((e, t) => J.l[e.key].due - J.l[t.key].due), o = (e) => {
		let t = Math.round((e - Jo()) / 864e5);
		return t <= 1 ? "Tomorrow" : t < 7 ? new Date(e).toLocaleDateString("en-US", { weekday: "long" }) : `In ${t} days`;
	}, s = t ? Ss(t.o).filter((e) => !Cs(e)).length : 0, c = i ? `Last time ${Ws(J.l[i.key].x + 1)}${i.line.m[J.l[i.key].x]} gave you trouble in ${bs(i.o.name)}. Let's see if it stuck.` : e.length ? `Today it's ${r(e[0])}${e.length > 1 ? ` and ${ys(e.length - 1, "other line")}` : ""}, from memory.` : a.length ? `${o(J.l[a[0].key].due)} I'll ask you about ${r(a[0])}. ${s ? `${((e) => e[0].toUpperCase() + e.slice(1))(bs(t.o.name))} still has ${ys(s, "lesson")} you haven't done.` : ""}` : n ? `You were looking at ${t ? bs(t.o.name) : "the ideas"}. The main line is next.` : "Tell me what you play and I'll show you why each move is there.", l = (e.length ? `<div class="now"><div><b>Today's Practice</b><small>${ys(e.length, "line")} from memory</small></div><button class="go" data-a="practice">Practice</button></div>` : "") + (t ? `<div class="now"><div><b>${vs(t.o.name)}</b><small>${Uo.find((e) => e.k === t.sec).name}${t.sec === "main" ? "" : `: ${vs(t.name)}`}</small></div><button class="${e.length ? "sec" : "go"}" data-a="resume">Continue</button></div>` : ""), u = (e) => {
		let t = Ss(e), n = Math.round(t.filter(Cs).length / t.length * 100), r = e.id === $o;
		return `<div class="op ${r ? "up" : ""}" data-op="${e.id}"><button class="on" data-o="${e.id}" aria-expanded="${r}"><i style="${Ne(e.pic)}"></i><span><b>${vs(e.name)}</b><small>${vs(e.mv)}</small></span><span class="ring" style="--p:${n}%" aria-label="${n}% learned">${n}%</span></button>${r ? `<p class="big">${vs(e.big)}</p>` + Uo.map((t) => {
			let n = xs(e, t.k), r = n.filter(Cs).length;
			return `<button class="sr" data-s="${t.k}">${As(t.k)}<span><b>${t.name}</b><small>${t.sub(e)}</small></span><em class="${r === n.length ? "all" : ""}">${t.k === "main" ? r ? "Learned" : "" : `${r} of ${n.length}`}</em>${T.right}</button>`;
		}).join("") : ""}</div>`;
	}, d = Wo.map(([e, t]) => [e, t.map((e) => Yo.find((t) => t.id === e)).filter((e) => e.side === J.side)]).filter((e) => e[1].length);
	_s(".pane").innerHTML = `<div class="cr">${Os()}<div class="bub"><div class="bt">${c}</div></div></div>${l ? `<div class="card">${l}</div>` : ""}
<div class="seg2" role="group" aria-label="Your color"><button data-side="w" aria-pressed="${J.side === "w"}">Play as White</button><button data-side="b" aria-pressed="${J.side === "b"}">Play as Black</button></div>
${d.map(([e, t]) => `<h2 class="gh">${e}</h2><div class="card">${t.map(u).join("")}</div>`).join("")}
<p class="src">Explanations drawn from Wikipedia and Wikibooks' Chess Opening Theory. Every line was checked with Stockfish.</p>`;
}
var As = (e) => e === "main" ? je("Book") : e === "tactic" ? je("Brilliant") : `<svg viewBox="0 0 24 24" ${e === "side" ? "style=\"color:#6fa3dc\"" : e === "ideas" ? "style=\"color:#e9c64d\"" : "style=\"color:#e0a24c\""}>${(e === "side" ? T.compass : e === "ideas" ? T.hint : T.target).replace(/^<svg/, "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\"")}</svg>`;
function js() {
	Ms();
	let e = X?.o;
	X = null, us = null, e && ($o = e.id, e.side !== J.side && (J.side = e.side, es = -1)), Js();
	let t = _s(".pane"), n = Y.querySelector(".op.up");
	if (t.scrollTop = Math.max(0, es), n) {
		let e = n.getBoundingClientRect(), r = t.getBoundingClientRect();
		(e.bottom > r.bottom || e.top < r.top) && (t.scrollTop += Math.min(e.top - r.top - 12, e.bottom - r.bottom + 24 > e.top - r.top ? e.top - r.top - 12 : e.bottom - r.bottom + 24));
	}
}
var Ms = () => {
	clearTimeout(ls), ls = 0;
	try {
		speechSynthesis.cancel();
	} catch {}
};
function Ns(e, t = !1) {
	Ms(), X || (es = _s(".pane").scrollTop), X = e, t || (J.last = e.key, qo());
	let n = new w();
	ts = [n.fen()], $ = [];
	for (let t of e.idea ? e.idea.mv.split(" ") : e.line.m) $.push(n.move(t)), ts.push(n.fen());
	is = 0, rs = [], as = !1, os = 0, ss = "", cs = null, ms = "", ps = !1;
	let r = e.line;
	ns = r ? r.ask ?? r.from ?? 0 : $.length, r ? r.ask == null ? t ? (Z = "ask", Q = ns) : (Z = "learn", Q = ns) : (Z = "ask", Q = Math.max(0, r.ask - 1)) : (Z = "learn", Q = $.length), Zo.flip(e.o.side === "b"), Js(), Z === "ask" && Is(r.ask == null ? 500 : 550);
}
var Ps = (e = Q) => ts[e].split(" ")[1] === X.o.side, Fs = () => X?.line?.k === "avoid";
function Is(e = 700) {
	if (clearTimeout(ls), Z === "ask") {
		if (Q >= $.length) {
			Ls();
			return;
		}
		(!Ps() || Q < (X.line.ask ?? 0)) && (ls = window.setTimeout(() => {
			ls = 0, !(!Y || Z !== "ask") && (Q++, ke.move($[Q - 1]), Js(), Is());
		}, e));
	}
}
function Ls() {
	Z = "done", Es(X), us && (is || as) && !gs.has(X.key) && (gs.add(X.key), is && us.push(X)), ke.play("right"), Js();
}
var Rs = () => {
	is++, rs.includes(Q) || rs.push(Q);
};
function zs(e, t, n) {
	if (!X) return;
	let r;
	try {
		r = new w(ts[Q]).move({
			from: e,
			to: t,
			promotion: n ?? "q"
		});
	} catch {
		return;
	}
	let i = X.line, a = $[Q]?.san;
	if (Z === "learn") {
		r.san === a ? Hs(1) : (ss = "learn", ke.play("wrong"), Js());
		return;
	}
	if (Z === "ask") {
		if (Fs()) {
			if (r.san === i.right.m) {
				Vs(r), ps = !0, Ls();
				return;
			}
			if (Rs(), r.san === a) {
				Z = "trap", Q++, ss = "", ke.move(r, !0), Js();
				return;
			}
		} else if (r.san === a) {
			ss = "", os = 0, Q++, ms = i.n[Q - 1], ke.move(r, !0), Js(), Is();
			return;
		} else Rs();
		ss = r.san, ke.play("wrong"), Js();
	}
}
var Bs = null, Vs = (e) => {
	Bs = {
		fen: e.after,
		m: e
	}, ke.move(e, !0);
};
function Hs(e) {
	let t = Q + e;
	t < 0 || t > $.length || (Q = t, ss = "", e > 0 && ke.move($[Q - 1], !Ps()), Js());
}
function Us() {
	if (us) {
		fs++;
		let e = us[fs];
		if (e) Ns(e, !0);
		else {
			let e = ds - gs.size, t = ds;
			js(), ic(`Practice done. ${e} of ${t} without help.`);
		}
		return;
	}
	let e = Ds(X);
	e ? Ns(e) : js();
}
var Ws = (e) => `${Math.ceil(e / 2)}${e % 2 ? "." : "..."}\u00a0`, Gs = (e) => (e.piece === "p" || e.san.startsWith("O") ? "" : Me(e.piece, e.color === "b")) + (e.piece === "p" || e.san.startsWith("O") ? e.san : e.san.slice(1)), Ks = () => Fs() ? new w(ts[Q]).move(X.line.right.m) : $[Q], qs = (e) => e === "w" ? "White" : "Black";
function Js() {
	if (!Y) return;
	let e = !X;
	Y.dataset.v = e ? "pick" : "learn", Y.classList.toggle("flip", !1), _s(".hd").innerHTML = `<button data-a="back" aria-label="Back">${T.back}</button><h1><span>${e ? "Openings" : vs(X.o.name)}</span></h1><div>${e ? "" : `<button data-a="menu" aria-label="All lessons in this opening">${T.menu}</button>`}</div>`, e ? ks() : Ys();
}
function Ys() {
	let e = X, t = e.line, n = us ? [] : xs(e.o, e.sec), r = cs ?? Q, i = $.length, a = us ? fs + 1 < us.length || Z === "done" && !!is && us.length > fs + 1 : !!Ds(e);
	_s(".segs").innerHTML = us ? us.map((e, t) => `<i class="${t < fs ? "d" : t === fs ? "n" : ""}"></i>`).join("") : e.sec === "main" ? $.map((e, t) => `<i class="${t < Q ? "d" : t === Q ? "n" : ""}"></i>`).join("") : n.map((t) => `<i class="${t.key === e.key ? "n" : Cs(t) ? "d" : ""}"></i>`).join("");
	let o = "", s = null, c = "", l = `${e.key}${Z}${r}${os}${ss}${is}`, u = "", d = "", f = "", p = "", m = !1, h = {
		fen: ts[r],
		last: $[r - 1] ?? null
	}, g = (e, t = !1) => e ? `<p class="${t ? "q" : ""}">${vs(e)}</p>` : "", _ = Ds(e), v = (e) => Uo.find((t) => t.k === e).name, y = () => us ? a ? "Next Line" : "Finish" : _ ? _.sec === e.sec ? "Next" : v(_.sec) : "Finish", b = (e) => Ws(e) + Gs($[e - 1]);
	if (cs != null) o = cs ? b(cs) : "The start", c = g(cs ? t.n[cs - 1] : e.o.big), d = "Back to the Move", p = "unpeek";
	else if (e.idea) {
		o = vs(e.name), c = g(e.idea.text), h = {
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
		ss ? (o = "Not in this line", c = g(`The move here is ${$[Q].san}. ${t.n[Q]}`), h.arrows = [Qs($[Q])]) : Q === ns ? (o = e.sec === "main" ? "The big idea" : vs(e.name), c = e.sec === "main" ? g(e.o.big) + g(`It takes ${Math.ceil(i / 2)} moves to set up.`) : g(Xs())) : (o = b(Q), c = g(t.n[Q - 1]) + ""), h.movable = Ps() && !n ? e.o.side : null, u = "Back", f = "less", m = Q === 0, d = n ? "Practice It" : "Next", p = n ? "drill" : "more";
	} else if (Z === "trap") {
		let e = Q >= i;
		o = b(Q), s = t.bad?.includes(Q - 1) ? "Mistake" : null, c = g(t.n[Q - 1]), u = "Back", f = "less", m = Q <= ns + 1, d = e ? ps ? y() : "Try Again" : "Next", p = e ? ps ? "next" : "again" : "more";
	} else if (Z === "done") {
		if (Fs()) o = Gs(Bs.m), s = "Right", c = g(t.right.n), h = {
			fen: Bs.fen,
			last: Bs.m,
			mark: "Right"
		}, u = "See the Trap", f = "trap";
		else {
			let n = $.map((e, t) => t).filter((e) => e >= ns && Ps(e)), r = n.filter((e) => !rs.includes(e)).length, a = n.length < 2, l = rs[0];
			o = rs.length ? a ? `${$[n[0]].san} is the one` : `${r} of ${n.length} without help` : a ? `${$[n[0]].san}, first try` : `All ${n.length} moves, no help`, s = rs.length ? "Book" : "Right";
			let d = e.o.ideas.filter((e) => !/script/i.test(e.name)), p = d[Math.max(0, e.o.lines.indexOf(t)) % d.length];
			c = l == null ? t.ask == null ? g(`From here: ${p.text}`) : g(t.n[i - 1]) : rs.slice(0, 2).map((e) => g(`${a ? "" : `${Ws(e + 1)}${$[e].san}: `}${t.n[e]}`)).join(""), u = "Again", f = "again";
		}
		d = y(), p = "next";
	} else {
		let n = !Ps() || Q < (t.ask ?? 0), r = Q ? $[Q - 1] : null, i = Q === ns && !ms, a = n ? null : Ks();
		if (n && ms) o = b(Q), s = "Right", c = g(ms);
		else if (n) o = vs(e.name), c = g(Q ? t.n[Q - 1] : "Watch the first move.");
		else {
			let n = i && t.q ? t.q : r ? i ? `What do you play against ${r.san}?` : "" : `How does ${bs(e.o.name)} start?`;
			ss ? (o = `Not ${vs(ss)}`, s = "Wrong", c = g(Zs(a))) : i ? (o = r ? b(Q) : vs(e.name), c = r ? g(t.n[Q - 1]) : "") : (o = b(Q), c = g(t.n[Q - 1])), c += g(os ? os > 1 ? `Play ${a.san}.` : `Look at your ${k[a.piece]} on ${a.from}.` : n, !0), os && (h.tints = [{
				sq: a.from,
				color: "#e9c64d"
			}]), os > 1 && (h.arrows = [Qs(a)]);
		}
		h.movable = n && Ps() ? null : e.o.side, u = os ? "Show Me" : "Hint", f = os ? "show" : "hint", m = n, d = "", os > 1 && (u = "");
	}
	Zo.set(h), nc(o, s, c, l);
	let x = _s(".two");
	x.className = `two ${u && d ? "" : "one"}`, x.innerHTML = (u ? `<button class="sec" data-a="${f}" ${m ? "disabled" : ""}>${u}</button>` : "") + (d ? `<button class="go" data-a="${p}">${d}</button>` : "") + (!u && !d ? "<button class=\"sec\" disabled>Your Move</button>" : ""), $s(r);
}
function Xs() {
	let e = X.line, t = X.o.lines.find((e) => e.k === "main"), n = qs(ts[ns].split(" ")[1]), r = e.m.slice(0, ns).every((e, n) => e === t.m[n]);
	return `${ns ? `Everything is the same up to ${Ws(ns)}${$[ns - 1].san}. ` : ""}Then ${n} plays ${$[ns].san}${r && t.m[ns] ? ` instead of ${t.m[ns]}` : ""}.`;
}
function Zs(e) {
	let t;
	try {
		t = new w(ts[Q]).move(ss);
	} catch {
		return "";
	}
	let n = Q ? $[Q - 1] : void 0, r = Ut(t, n)[0], i = Ut(e, n)[0];
	if (Fs()) return `It would ${r.to}, but look again at what ${n ? `${n.san} ` : "the last move "}is aiming at.`;
	let a = Ue(t.after, t.to) >= 1 ? `On ${t.to} the ${k[t.piece]} can simply be taken.` : r.ing[0].map((e) => typeof e == "string" ? e : e.t).join("");
	if (r.to === i.to) return `Right idea, but this line does it with ${e.piece === t.piece ? `a different ${k[e.piece]} move` : `the ${k[e.piece]}`}.`;
	let o = k[e.piece], s = i.to.replace(/^\S+ (the )?/, ""), c = e.captured ? k[e.captured] : "";
	return `${a} ${{
		mate: "There is a checkmate on the board.",
		fork: "One move hits two things at once.",
		pin: `The ${s} can be pinned.`,
		discover: "One of your pieces is standing in front of an attack.",
		wins: `Is every ${c} on the other side protected?`,
		recapture: `There is still a ${c} to take back on ${e.to}.`,
		trade: `The ${c} on ${e.to} can be traded off first.`,
		sac: "Think about giving something up.",
		promote: "A pawn is nearly there.",
		check: "A check comes first.",
		attack: `The ${s} is a target.`,
		escape: `Your ${o} on ${e.from} can't stay where it is.`,
		defend: `Your ${s}${i.hint.arrows[0] ? ` on ${i.hint.arrows[0].to}` : ""} needs cover first.`,
		castle: "Your king is still in the middle.",
		develop: `The ${o} on ${e.from} hasn't moved yet.`,
		fianchetto: "A bishop is ready for the long diagonal.",
		center: "A pawn belongs in the center first.",
		openb: "One of your bishops has no way out yet."
	}[i.kind] ?? `The move here is with ${e.piece === "p" ? `the ${e.from[0]}-pawn` : `the ${o}`}.`}`;
}
var Qs = (e) => ({
	from: e.from,
	to: e.to,
	tone: "green"
});
function $s(e) {
	let t = Z === "ask" || Z === "done" && Fs() || Z === "trap" ? Q : $.length, n = !!X.line, r = "";
	for (let i = 1; i <= t; i++) i % 2 && (r += `<span>${(i + 1) / 2}.</span>`), r += n ? `<button data-p="${i}" class="${i === e ? "cur" : ""}">${$[i - 1].san}</button>` : `<b class="${i === e ? "cur" : ""}">${$[i - 1].san}</b>`;
	let i = _s(".mvs");
	i.innerHTML = r || "<span>The moves show up here.</span>";
	let a = i.querySelector(".cur");
	i.scrollLeft = a ? a.offsetLeft - i.clientWidth / 2 + a.offsetWidth / 2 : Z === "ask" ? i.scrollWidth : 0;
}
function ec(e) {
	if (Z === "learn" || Z === "trap") {
		Q = e, ss = "", Js();
		return;
	}
	ls || (cs = e === Q && Z === "ask" ? null : e, Js());
}
var tc = () => {
	try {
		return JSON.parse(Xr("brilliancy.review") ?? "{}");
	} catch {
		return {};
	}
};
function nc(e, t, n, r) {
	let i = _s(".coach"), a = tc(), o = a.face !== !1;
	i.classList.toggle("noface", !o), i.innerHTML = `${o ? Os() : ""}<div class="bub"><div class="bh">${t ? je(t) : ""}<span>${e}</span></div><div class="bt">${n}</div></div>`;
	let s = _s(".coach .bub");
	if (hs !== r && (s.classList.add("pop"), hs = r, a.voice && rc(s)), matchMedia("(min-width:900px)").matches) return;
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
function rc(e) {
	try {
		speechSynthesis.cancel();
		let t = new SpeechSynthesisUtterance(e.querySelector(".bt").textContent);
		t.rate = 1.05, t.lang = "en-US", speechSynthesis.speak(t);
	} catch {}
}
function ic(e) {
	Y.querySelector(".toast")?.remove();
	let t = document.createElement("div");
	t.className = "toast", t.setAttribute("role", "status"), t.style.bottom = "calc(env(safe-area-inset-bottom) + 24px)", t.textContent = e, Y.append(t), setTimeout(() => t.remove(), 3200);
}
function ac() {
	let e = X.o, t = document.createElement("div");
	t.className = "shade", t.innerHTML = `<div class="sheet" role="dialog" aria-label="${vs(e.name)}"><h2 class="big">${vs(e.name)}<button data-a="x" aria-label="Close">${T.close}</button></h2>${Uo.map((t) => `<div class="sh">${t.name}</div>${xs(e, t.k).map((e) => `<button class="it ${e.key === X.key ? "at" : ""}" data-i="${vs(e.key)}">${vs(e.name)}${Cs(e) ? je("Right") : ""}</button>`).join("")}`).join("")}</div>`, Y.append(t);
	let n = t.querySelector(".at");
	n && (t.firstElementChild.scrollTop = n.offsetTop - 180);
}
var oc = () => Y.querySelector(".shade")?.remove(), sc = {
	back: () => X ? js() : pc(),
	coach: () => Oe.open("coach"),
	menu: ac,
	x: oc,
	practice: () => {
		let e = ws().slice(0, 12);
		e.length && (us = e, ds = e.length, fs = 0, gs.clear(), Ns(e[0], !0));
	},
	resume: () => {
		let e = Ts(J.last);
		e && ($o = e.o.id, Ns(e));
	},
	more: () => Hs(1),
	less: () => Hs(-1),
	next: () => {
		X.idea && Es(X), Us();
	},
	prev: () => {
		let e = xs(X.o, X.sec), t = e.findIndex((e) => e.key === X.key);
		t > 0 && Ns(e[t - 1]);
	},
	drill: () => {
		Z = "ask", Q = ns, is = 0, rs = [], as = !1, os = 0, ss = "", ms = "", Js(), Is(500);
	},
	again: () => {
		X.line.ask == null ? sc.drill() : Ns(X, !!us);
	},
	hint: () => {
		os = 1, ss = "", as = !0, rs.includes(Q) || rs.push(Q), Js();
	},
	show: () => {
		os = 2, ss = "", Rs(), Js();
	},
	trap: () => {
		Z = "trap", Q = ns + 1, ke.move($[Q - 1]), Js();
	},
	unpeek: () => {
		cs = null, Js();
	}
};
function cc(e) {
	let t = e.target;
	if (t.classList.contains("shade")) {
		oc();
		return;
	}
	let n = t.closest("button");
	if (!n || !Yo && n.dataset.a !== "back") return;
	let r = n.dataset;
	if (!n.closest(".bd")) if (r.a) sc[r.a]?.();
	else if (r.side) J.side = r.side, $o = "", qo(), Js();
	else if (r.o) {
		let e = n.getBoundingClientRect().top;
		$o = $o === r.o ? "" : r.o, ks();
		let t = Y.querySelector(`[data-o="${r.o}"]`), i = _s(".pane");
		i.scrollTop += t.getBoundingClientRect().top - e;
		let a = t.parentElement.getBoundingClientRect(), o = i.getBoundingClientRect();
		$o && a.bottom > o.bottom && i.scrollBy({
			top: Math.min(a.bottom - o.bottom + 40, a.top - o.top - 12),
			behavior: "smooth"
		});
	} else if (r.s && !X) {
		let e = xs(Yo.find((e) => e.id === $o), r.s);
		Ns(e.find((e) => !Cs(e)) ?? e[0]);
	} else if (r.i) {
		let e = Ts(r.i);
		oc(), e && (us = null, Ns(e));
	} else r.p && ec(+r.p);
}
function lc(e) {
	!Y || Oe.isOpen() || (e.key === "Escape" ? (e.stopPropagation(), Y.querySelector(".shade") ? oc() : sc.back()) : X && (Z === "learn" || Z === "trap") && !X.idea && /^Arrow(Left|Right)$/.test(e.key) && (e.preventDefault(), Hs(e.key === "ArrowRight" ? 1 : -1)));
}
var uc = () => {
	Y && (Zo.redraw(), Js());
};
async function dc(e = {}) {
	if (Y) return;
	if (!Yo) {
		let e = await fetch("review/lessons.json");
		if (!e.ok) throw Error("lessons");
		Yo = await e.json();
	}
	Qo = e.onClose, X = null, us = null, $o = "", es = 0, hs = "", Y = document.createElement("div"), Y.className = "gr tr", Y.setAttribute("role", "dialog"), Y.setAttribute("aria-label", "Openings"), Y.innerHTML = "<header class=\"hd\"></header><div class=\"segs\" aria-hidden=\"true\"></div><div class=\"coach\" aria-live=\"polite\"></div><div class=\"bdw\"><div class=\"bd\"></div></div><div class=\"mvs\"></div><div class=\"two\"></div><div class=\"pane\"></div>", Xo = document.createElement("div"), Xo.id = "trainer";
	let t = Xo.attachShadow({ mode: "open" }), n = document.createElement("style");
	n.textContent = De + Ho, t.append(n, Y), document.body.append(Xo), Zo = new Ve(_s(".bd")), Zo.onMove = zs, Zo.onEarly = () => {
		ls && Is(0);
	}, Zo.dots = e.dots ?? !0, Zo.coords = e.coords ?? !0, Y.addEventListener("click", cc), addEventListener("keydown", lc, !0), addEventListener("look", uc), addEventListener("resize", uc), document.documentElement.dataset.rv = "train", Js(), Y.tabIndex = -1, Y.focus({ preventScroll: !0 });
}
function fc() {
	if (!Y) return;
	Ms();
	let e = Y, t = Xo;
	Y = null, X = null, delete document.documentElement.dataset.rv, removeEventListener("keydown", lc, !0), removeEventListener("look", uc), removeEventListener("resize", uc), e.classList.add("bye"), setTimeout(() => t.remove(), 240), Qo?.();
}
var pc = fc;
//#endregion
export { Ro as close, fc as closeTrainer, zo as isOpen, Fo as open, dc as openTrainer, Vo as recentGames };
