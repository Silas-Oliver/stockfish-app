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
	var s = {}, c = o.grammarSource, l = { pgn: vt }, u = vt, d = "[", f = "\"", p = "]", m = ".", h = "O-O-O", g = "O-O", _ = "0-0-0", v = "0-0", y = "$", b = "{", x = "}", S = ";", ee = "(", te = ")", C = "1-0", ne = "0-1", re = "1/2-1/2", ie = "*", ae = /^[a-zA-Z]/, oe = /^[^"]/, se = /^[0-9]/, ce = /^[.]/, le = /^[a-zA-Z1-8\-=]/, ue = /^[+#]/, de = /^[!?]/, fe = /^[^}]/, pe = /^[^\r\n]/, me = /^[ \t\r\n]/, he = mt("tag pair"), ge = A("[", !1), _e = A("\"", !1), ve = A("]", !1), ye = mt("tag name"), w = ft([["a", "z"], ["A", "Z"]], !1, !1), be = mt("tag value"), xe = ft(["\""], !0, !1), Se = mt("move number"), Ce = ft([["0", "9"]], !1, !1), we = A(".", !1), Te = ft(["."], !1, !1), T = mt("standard algebraic notation"), Ee = A("O-O-O", !1), De = A("O-O", !1), Oe = A("0-0-0", !1), ke = A("0-0", !1), Ae = ft([
		["a", "z"],
		["A", "Z"],
		["1", "8"],
		"-",
		"="
	], !1, !1), je = ft(["+", "#"], !1, !1), Me = mt("suffix annotation"), Ne = ft(["!", "?"], !1, !1), Pe = mt("NAG"), Fe = A("$", !1), Ie = mt("brace comment"), Le = A("{", !1), E = ft(["}"], !0, !1), D = A("}", !1), Re = mt("rest of line comment"), ze = A(";", !1), Be = ft(["\r", "\n"], !0, !1), Ve = mt("variation"), He = A("(", !1), Ue = A(")", !1), We = mt("game termination marker"), Ge = A("1-0", !1), Ke = A("0-1", !1), qe = A("1/2-1/2", !1), Je = A("*", !1), Ye = mt("whitespace"), Xe = ft([
		" ",
		"	",
		"\r",
		"\n"
	], !1, !1), Ze = function(e, t) {
		return r(e, t);
	}, Qe = function(e) {
		return Object.fromEntries(e);
	}, $e = function(e, t) {
		return [e, t];
	}, et = function(e, t) {
		return {
			root: e,
			marker: t
		};
	}, tt = function(t, r) {
		return n(e(t), ...r.flat());
	}, nt = function(e, n, r, i, a) {
		return t(e, n, r, i, a);
	}, rt = function(e) {
		return e;
	}, it = function(e) {
		return e.replace(/[\r\n]+/g, " ");
	}, at = function(e) {
		return e.trim();
	}, ot = function(e) {
		return e;
	}, st = function(e, t) {
		return {
			result: e,
			comment: t
		};
	}, O = o.peg$currPos | 0, ct = [{
		line: 1,
		column: 1
	}], lt = O, ut = o.peg$maxFailExpected || [], k = o.peg$silentFails | 0, dt;
	if (o.startRule) {
		if (!(o.startRule in l)) throw Error("Can't start parsing from rule \"" + o.startRule + "\".");
		u = l[o.startRule];
	}
	function A(e, t) {
		return {
			type: "literal",
			text: e,
			ignoreCase: t
		};
	}
	function ft(e, t, n) {
		return {
			type: "class",
			parts: e,
			inverted: t,
			ignoreCase: n
		};
	}
	function pt() {
		return { type: "end" };
	}
	function mt(e) {
		return {
			type: "other",
			description: e
		};
	}
	function ht(e) {
		var t = ct[e], n;
		if (t) return t;
		if (e >= ct.length) n = ct.length - 1;
		else for (n = e; !ct[--n];);
		for (t = ct[n], t = {
			line: t.line,
			column: t.column
		}; n < e;) i.charCodeAt(n) === 10 ? (t.line++, t.column = 1) : t.column++, n++;
		return ct[e] = t, t;
	}
	function gt(e, t, n) {
		var r = ht(e), i = ht(t);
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
	function j(e) {
		O < lt || (O > lt && (lt = O, ut = []), ut.push(e));
	}
	function _t(e, t, n) {
		return new a(a.buildMessage(e, t), e, t, n);
	}
	function vt() {
		var e = O;
		return e = Ze(yt(), Ct()), e;
	}
	function yt() {
		for (var e = O, t = [], n = bt(); n !== s;) t.push(n), n = bt();
		return n = Pt(), e = Qe(t), e;
	}
	function bt() {
		var e, t, n, r, a, o, c;
		return k++, e = O, Pt(), i.charCodeAt(O) === 91 ? (t = d, O++) : (t = s, k === 0 && j(ge)), t === s ? (O = e, e = s) : (Pt(), n = xt(), n === s ? (O = e, e = s) : (Pt(), i.charCodeAt(O) === 34 ? (r = f, O++) : (r = s, k === 0 && j(_e)), r === s ? (O = e, e = s) : (a = St(), i.charCodeAt(O) === 34 ? (o = f, O++) : (o = s, k === 0 && j(_e)), o === s ? (O = e, e = s) : (Pt(), i.charCodeAt(O) === 93 ? (c = p, O++) : (c = s, k === 0 && j(ve)), c === s ? (O = e, e = s) : e = $e(n, a))))), k--, e === s && k === 0 && j(he), e;
	}
	function xt() {
		var e, t, n;
		if (k++, e = O, t = [], n = i.charAt(O), ae.test(n) ? O++ : (n = s, k === 0 && j(w)), n !== s) for (; n !== s;) t.push(n), n = i.charAt(O), ae.test(n) ? O++ : (n = s, k === 0 && j(w));
		else t = s;
		return e = t === s ? t : i.substring(e, O), k--, e === s && (t = s, k === 0 && j(ye)), e;
	}
	function St() {
		var e, t, n;
		for (k++, e = O, t = [], n = i.charAt(O), oe.test(n) ? O++ : (n = s, k === 0 && j(xe)); n !== s;) t.push(n), n = i.charAt(O), oe.test(n) ? O++ : (n = s, k === 0 && j(xe));
		return e = i.substring(e, O), k--, t = s, k === 0 && j(be), e;
	}
	function Ct() {
		var e = O, t = wt(), n;
		return Pt(), n = Nt(), n === s && (n = null), Pt(), e = et(t, n), e;
	}
	function wt() {
		var e = O, t = At(), n, r;
		for (t === s && (t = null), n = [], r = Tt(); r !== s;) n.push(r), r = Tt();
		return e = tt(t, n), e;
	}
	function Tt() {
		var e = O, t, n, r, i, a, o, c;
		if (Pt(), Et(), Pt(), t = Dt(), t !== s) {
			for (n = Ot(), n === s && (n = null), r = [], i = kt(); i !== s;) r.push(i), i = kt();
			for (i = Pt(), a = At(), a === s && (a = null), o = [], c = Mt(); c !== s;) o.push(c), c = Mt();
			e = nt(t, n, r, a, o);
		} else O = e, e = s;
		return e;
	}
	function Et() {
		var e, t, n, r, a, o;
		for (k++, e = O, t = [], n = i.charAt(O), se.test(n) ? O++ : (n = s, k === 0 && j(Ce)); n !== s;) t.push(n), n = i.charAt(O), se.test(n) ? O++ : (n = s, k === 0 && j(Ce));
		if (i.charCodeAt(O) === 46 ? (n = m, O++) : (n = s, k === 0 && j(we)), n !== s) {
			for (r = Pt(), a = [], o = i.charAt(O), ce.test(o) ? O++ : (o = s, k === 0 && j(Te)); o !== s;) a.push(o), o = i.charAt(O), ce.test(o) ? O++ : (o = s, k === 0 && j(Te));
			t = [
				t,
				n,
				r,
				a
			], e = t;
		} else O = e, e = s;
		return k--, e === s && (t = s, k === 0 && j(Se)), e;
	}
	function Dt() {
		var e, t, n, r, a, o;
		if (k++, e = O, t = O, i.substr(O, 5) === h ? (n = h, O += 5) : (n = s, k === 0 && j(Ee)), n === s && (i.substr(O, 3) === g ? (n = g, O += 3) : (n = s, k === 0 && j(De)), n === s && (i.substr(O, 5) === _ ? (n = _, O += 5) : (n = s, k === 0 && j(Oe)), n === s && (i.substr(O, 3) === v ? (n = v, O += 3) : (n = s, k === 0 && j(ke)), n === s)))) if (n = O, r = i.charAt(O), ae.test(r) ? O++ : (r = s, k === 0 && j(w)), r !== s) {
			if (a = [], o = i.charAt(O), le.test(o) ? O++ : (o = s, k === 0 && j(Ae)), o !== s) for (; o !== s;) a.push(o), o = i.charAt(O), le.test(o) ? O++ : (o = s, k === 0 && j(Ae));
			else a = s;
			a === s ? (O = n, n = s) : (r = [r, a], n = r);
		} else O = n, n = s;
		return n === s ? (O = t, t = s) : (r = i.charAt(O), ue.test(r) ? O++ : (r = s, k === 0 && j(je)), r === s && (r = null), n = [n, r], t = n), e = t === s ? t : i.substring(e, O), k--, e === s && (t = s, k === 0 && j(T)), e;
	}
	function Ot() {
		var e, t, n;
		for (k++, e = O, t = [], n = i.charAt(O), de.test(n) ? O++ : (n = s, k === 0 && j(Ne)); n !== s;) t.push(n), t.length >= 2 ? n = s : (n = i.charAt(O), de.test(n) ? O++ : (n = s, k === 0 && j(Ne)));
		return t.length < 1 ? (O = e, e = s) : e = t, k--, e === s && (t = s, k === 0 && j(Me)), e;
	}
	function kt() {
		var e, t, n, r, a;
		if (k++, e = O, Pt(), i.charCodeAt(O) === 36 ? (t = y, O++) : (t = s, k === 0 && j(Fe)), t !== s) {
			if (n = O, r = [], a = i.charAt(O), se.test(a) ? O++ : (a = s, k === 0 && j(Ce)), a !== s) for (; a !== s;) r.push(a), a = i.charAt(O), se.test(a) ? O++ : (a = s, k === 0 && j(Ce));
			else r = s;
			n = r === s ? r : i.substring(n, O), n === s ? (O = e, e = s) : e = rt(n);
		} else O = e, e = s;
		return k--, e === s && k === 0 && j(Pe), e;
	}
	function At() {
		var e = M();
		return e === s && (e = jt()), e;
	}
	function M() {
		var e, t, n, r, a;
		if (k++, e = O, i.charCodeAt(O) === 123 ? (t = b, O++) : (t = s, k === 0 && j(Le)), t !== s) {
			for (n = O, r = [], a = i.charAt(O), fe.test(a) ? O++ : (a = s, k === 0 && j(E)); a !== s;) r.push(a), a = i.charAt(O), fe.test(a) ? O++ : (a = s, k === 0 && j(E));
			n = i.substring(n, O), i.charCodeAt(O) === 125 ? (r = x, O++) : (r = s, k === 0 && j(D)), r === s ? (O = e, e = s) : e = it(n);
		} else O = e, e = s;
		return k--, e === s && (t = s, k === 0 && j(Ie)), e;
	}
	function jt() {
		var e, t, n, r, a;
		if (k++, e = O, i.charCodeAt(O) === 59 ? (t = S, O++) : (t = s, k === 0 && j(ze)), t !== s) {
			for (n = O, r = [], a = i.charAt(O), pe.test(a) ? O++ : (a = s, k === 0 && j(Be)); a !== s;) r.push(a), a = i.charAt(O), pe.test(a) ? O++ : (a = s, k === 0 && j(Be));
			n = i.substring(n, O), e = at(n);
		} else O = e, e = s;
		return k--, e === s && (t = s, k === 0 && j(Re)), e;
	}
	function Mt() {
		var e, t, n, r;
		return k++, e = O, Pt(), i.charCodeAt(O) === 40 ? (t = ee, O++) : (t = s, k === 0 && j(He)), t === s ? (O = e, e = s) : (n = wt(), n === s ? (O = e, e = s) : (Pt(), i.charCodeAt(O) === 41 ? (r = te, O++) : (r = s, k === 0 && j(Ue)), r === s ? (O = e, e = s) : e = ot(n))), k--, e === s && k === 0 && j(Ve), e;
	}
	function Nt() {
		var e, t, n;
		return k++, e = O, i.substr(O, 3) === C ? (t = C, O += 3) : (t = s, k === 0 && j(Ge)), t === s && (i.substr(O, 3) === ne ? (t = ne, O += 3) : (t = s, k === 0 && j(Ke)), t === s && (i.substr(O, 7) === re ? (t = re, O += 7) : (t = s, k === 0 && j(qe)), t === s && (i.charCodeAt(O) === 42 ? (t = ie, O++) : (t = s, k === 0 && j(Je))))), t === s ? (O = e, e = s) : (Pt(), n = At(), n === s && (n = null), e = st(t, n)), k--, e === s && (t = s, k === 0 && j(We)), e;
	}
	function Pt() {
		var e, t;
		for (k++, e = [], t = i.charAt(O), me.test(t) ? O++ : (t = s, k === 0 && j(Xe)); t !== s;) e.push(t), t = i.charAt(O), me.test(t) ? O++ : (t = s, k === 0 && j(Xe));
		return k--, t = s, k === 0 && j(Ye), e;
	}
	if (dt = u(), o.peg$library) return {
		peg$result: dt,
		peg$currPos: O,
		peg$FAILED: s,
		peg$maxFailExpected: ut,
		peg$maxFailPos: lt
	};
	if (dt !== s && O === i.length) return dt;
	throw dt !== s && O < i.length && j(pt()), _t(ut, lt < i.length ? i.charAt(lt) : null, lt < i.length ? gt(lt, lt + 1) : gt(lt, lt));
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
		let { color: n, piece: r, from: i, to: a, flags: o, captured: s, promotion: c } = t, l = w(i), u = w(a);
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
function w(e) {
	let t = ve(e), n = _e(e);
	return "abcdefgh".substring(t, t + 1) + "87654321".substring(n, n + 1);
}
function be(e) {
	return e === "w" ? "b" : "w";
}
function xe(e) {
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
function Se(e, t) {
	let n = e.from, r = e.to, i = e.piece, a = 0, o = 0, s = 0;
	for (let e = 0, c = t.length; e < c; e++) {
		let c = t[e].from, l = t[e].to;
		i === t[e].piece && n !== c && r === l && (a++, _e(n) === _e(c) && o++, ve(n) === ve(c) && s++);
	}
	return a > 0 ? o > 0 && s > 0 ? w(n) : s > 0 ? w(n).charAt(1) : w(n).charAt(0) : "";
}
function Ce(e, t, n, r, i, a = void 0, o = x.NORMAL) {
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
function we(e) {
	let t = e.charAt(0);
	return t >= "a" && t <= "h" ? e.match(/[a-h]\d.*[a-h]\d/) ? void 0 : "p" : (t = t.toLowerCase(), t === "o" ? "k" : t);
}
function Te(e) {
	return e.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
}
var T = class {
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
			let { ok: t, error: n } = xe(e);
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
				}, w(a)), a++;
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
		if (this._epSquare !== y) if (e) i = w(this._epSquare);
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
						i = w(this._epSquare);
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
			!this._board[n] || this._board[n]?.color !== e.color || this._board[n].color === e.color && this._board[n].type === e.type && t.push(w(n));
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
		if (this._board[e] !== null || this._board[this._epSquare] !== null || this._board[t]?.color !== be(this._turn) || this._board[t]?.type !== "p") {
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
					if (o > 0 && a.color === "w" || o <= 0 && a.color === "b") if (n) r.push(w(i));
					else return !0;
					continue;
				}
				if (a.type === "n" || a.type === "k") if (n) {
					r.push(w(i));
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
					r.push(w(i));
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
		return t === -1 ? !1 : this._attacked(be(e), t);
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
		let r = n ? n.toLowerCase() : void 0, i = t?.toLowerCase(), a = [], o = this._turn, s = be(o), c = C.a8, l = C.h1, u = !1;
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
				n = e + ne[o][0], this._board[n] || (Ce(a, o, e, n, "p"), n = e + ne[o][1], he[o] === _e(e) && !this._board[n] && Ce(a, o, e, n, "p", void 0, x.BIG_PAWN));
				for (let t = 2; t < 4; t++) n = e + ne[o][t], !(n & 136) && (this._board[n]?.color === s ? Ce(a, o, e, n, "p", this._board[n].type, x.CAPTURE) : n === this._epSquare && Ce(a, o, e, n, "p", "p", x.EP_CAPTURE));
			} else {
				if (i && i !== t) continue;
				for (let r = 0, i = re[t].length; r < i; r++) {
					let i = re[t][r];
					for (n = e; n += i, !(n & 136);) {
						if (!this._board[n]) Ce(a, o, e, n, t);
						else {
							if (this._board[n].color === o) break;
							Ce(a, o, e, n, t, this._board[n].type, x.CAPTURE);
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
				!this._board[e + 1] && !this._board[t] && !this._attacked(s, this._kings[o]) && !this._attacked(s, e + 1) && !this._attacked(s, t) && Ce(a, o, this._kings[o], t, "k", void 0, x.KSIDE_CASTLE);
			}
			if (this._castling[o] & x.QSIDE_CASTLE) {
				let e = this._kings[o], t = e - 2;
				!this._board[e - 1] && !this._board[e - 2] && !this._board[e - 3] && !this._attacked(s, this._kings[o]) && !this._attacked(s, e - 1) && !this._attacked(s, t) && Ce(a, o, this._kings[o], t, "k", void 0, x.QSIDE_CASTLE);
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
			for (let r = 0, i = t.length; r < i; r++) if (e.from === w(t[r].from) && e.to === w(t[r].to) && (!("promotion" in t[r]) || e.promotion === t[r].promotion)) {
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
		let t = this._turn, n = be(t);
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
		let n = this._turn, r = be(n);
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
				let r = Se(e, t);
				n += e.piece.toUpperCase() + r;
			}
			e.flags & (x.CAPTURE | x.EP_CAPTURE) && (e.piece === "p" && (n += w(e.from)[0]), n += "x"), n += w(e.to), e.promotion && (n += "=" + e.promotion.toUpperCase());
		}
		return this._makeMove(e), this.isCheck() && (this.isCheckmate() ? n += "#" : n += "+"), this._undoMove(), n;
	}
	_moveFromSan(e, t = !1) {
		let n = Te(e);
		if (t || (n === "0-0" ? n = "O-O" : n === "0-0-0" && (n = "O-O-O")), n == ge) return {
			color: this._turn,
			from: 0,
			to: 0,
			piece: "k",
			flags: x.NULL_MOVE
		};
		let r = we(n), i = this._moves({
			legal: !0,
			piece: r
		});
		for (let e = 0, t = i.length; e < t; e++) if (n === Te(this._moveToSan(i[e], i))) return i[e];
		if (t) return null;
		let a, o, s, c, l, u = !1;
		if (o = n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/), o ? (a = o[1], s = o[2], c = o[3], l = o[4], s.length == 1 && (u = !0)) : (o = n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/), o && (a = o[1], s = o[2], c = o[3], l = o[4], s.length == 1 && (u = !0))), r = we(n), i = this._moves({
			legal: !0,
			piece: a || r
		}), !c) return null;
		for (let e = 0, t = i.length; e < t; e++) if (!s) {
			if (n === Te(this._moveToSan(i[e], i)).replace("x", "")) return i[e];
		} else if ((!a || a.toLowerCase() == i[e].piece) && C[s] == i[e].from && C[c] == i[e].to && (!l || l.toLowerCase() == i[e].promotion)) return i[e];
		else if (u) {
			let t = w(i[e].from);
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
			square: w(n),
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
}, Ee = ".gr{--g:#81b64c;--t1:#fff;--t2:#c3c2c1;--t3:#989795;--card:#34312f;--line:#434243;z-index:200;color:var(--t1);-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;padding:env(safe-area-inset-top) env(safe-area-inset-right) 0 env(safe-area-inset-left);background:linear-gradient(#21201e,#262421 14%,#302e2b 62%,#312e2b);flex-direction:column;font:400 15px/1.2 -apple-system,BlinkMacSystemFont,SF Pro Text,Inter,system-ui,sans-serif;animation:.34s cubic-bezier(.2,.8,.2,1) grin;display:flex;position:fixed;inset:0;overflow:hidden}.gr.bye{animation:.24s ease-in forwards grout}@keyframes grin{0%{transform:translateY(100%)}}@keyframes grout{to{transform:translateY(100%)}}.gr *{box-sizing:border-box;letter-spacing:normal;margin:0}.gr button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;min-height:0;box-shadow:none;background:0 0;border:0;border-radius:0;padding:0}.gr button:disabled{cursor:default}.gr button:focus-visible{outline:2px solid var(--g);outline-offset:2px}.gr svg{display:block}.gr [hidden]{display:none!important}.gr .fig{vertical-align:-.13em;width:1.02em;height:1.02em;margin-right:.02em;display:inline-block}.gr .mk{flex:none;width:24px;height:24px}.gr .hd{flex:none;grid-template-columns:104px 1fr 104px;align-items:center;height:66px;padding-top:4px;display:grid;position:relative}.gr .hd h1{letter-spacing:.012em;text-align:center;white-space:nowrap;justify-content:center;align-items:center;gap:8px;font:800 23.3px/1 Figtree,sans-serif;display:flex}.gr .hd h1 svg{color:#9fb6c9;width:24px;height:24px}.gr .hd button{color:#91908f;place-items:center;width:48px;height:48px;display:grid}.gr .hd button svg{width:22px;height:22px}.gr .hd>button{margin-left:4px}.gr .hd h1{padding-top:3px}.gr .hd div{color:#b2b1b0;justify-content:flex-end;padding-right:15px;display:flex}.gr .hd div button{color:#b2b1b0;width:44px}.gr .hd div button svg{width:24px;height:24px}.gr .hd [data-a=lens] svg{width:27px;height:27px}.gr .chip32{color:#fff;background:#5a5754;border-radius:4px;align-self:center;padding:0 6px;font:700 11px/20px Figtree}.gr .ev{background:#403d39;border-radius:2.5px;flex:none;height:20px;margin:4px 12px 0;position:relative;overflow:hidden}.gr .ev i{transform-origin:0;background:#fff;transition:transform .5s cubic-bezier(.3,.7,.3,1);position:absolute;inset:0}.gr .ev b{color:#312e2b;letter-spacing:.02em;font:700 12.5px/20px -apple-system,SF Pro Text,Inter,sans-serif;position:absolute;top:0;left:4.5px}.gr .ev.blk b{color:#fff;left:auto;right:5px}.gr.flip .ev,.gr.flip .ev b{transform:scaleX(-1)}.gr .coach{z-index:3;pointer-events:none;flex:1 1 0;min-height:112px;transition:transform .25s;position:relative}.gr .face{pointer-events:auto;width:80px;position:absolute;bottom:16px;left:8px}.gr .face svg{width:80px;height:78px;overflow:visible}.gr .bub{color:#312e2b;pointer-events:auto;touch-action:none;background:#fff;border-radius:10px;flex-direction:column;justify-content:safe center;min-height:64px;padding:16px;display:flex;position:absolute;bottom:16px;left:83px;right:16px;overflow:visible;box-shadow:0 2px 6px #0005}.gr .bub>.bt{scrollbar-width:none;flex:0 auto;min-height:36px;overflow-y:auto}.gr .bub>.bh,.gr .bub>.bl,.gr .bub>.bopen{flex:none}.gr .bh.sm{gap:6px;font-size:14px}.gr .noface .bub{left:16px}.gr .noface .face,.gr .noface .bub:before{display:none}.gr .bub:before{content:\"\";width:15px;height:26px;clip-path:path(\"M15 0C14 11 8 16 0 18c4 6 9 7.500 15 7.500z\");background:#fff;position:absolute;bottom:22px;left:-14px}.gr .bub.pop{animation:.22s cubic-bezier(.2,.9,.3,1.15) pop}@keyframes pop{0%{opacity:.3;transform-origin:0 100%;transform:scale(.94)}}.gr .bh{align-items:center;gap:8px;margin:-4px 0 9px;font-size:15px;font-weight:600;line-height:20px;display:flex}.gr .bh span{flex:1;min-width:0}.gr .bh .fig{width:1.1em;height:1.1em}.gr .bh em{letter-spacing:.02em;color:#4b4847;background:#e7e6e5;border-radius:3px;flex:none;padding:0 8px;font:600 14.5px/25px -apple-system,SF Pro Text,Inter,sans-serif}.gr .bh em.blk{color:#fff;background:#312e2b}.gr .bt{letter-spacing:.003em;font-size:15px;line-height:18px}.gr .bt.ch{line-height:22px}.gr .bt .hi{cursor:pointer;-webkit-box-decoration-break:clone;box-decoration-break:clone;font-weight:inherit;background:#f1f1f1;border-radius:3px;margin:0 1px;padding:2px 4px;line-height:18px;display:inline;box-shadow:0 1.5px #aaa9a8}.gr .bt .hi.on{background:#ffe3a8;box-shadow:0 1.5px #d39b1d}.gr .bl{touch-action:pan-y;flex-wrap:wrap;align-items:baseline;gap:0 4px;max-height:92px;margin-top:12px;font-size:16.5px;line-height:28px;display:flex;overflow:auto}.gr .bl span{font-size:14.5px;font-weight:600}.gr .bl button{border-radius:3px;padding:0 1px;line-height:23px}.gr .bl button.on{background:#f1f1f1;box-shadow:0 1.5px #aaa9a8}.gr .bopen{color:#666462;text-align:left;background:#f1f0ef;border-radius:5px;margin-top:10px;padding:8px 10px;font-size:13px;line-height:17px}.gr .bopen u{color:#312e2b;text-underline-offset:2px;font-weight:700;display:block}.gr .dots{gap:4px;padding:6px 0;display:inline-flex}.gr .dots i{background:#989795;border-radius:50%;width:7px;height:7px;animation:1s infinite dot}.gr .dots i:nth-child(2){animation-delay:.15s}.gr .dots i:nth-child(3){animation-delay:.3s}@keyframes dot{30%{transform:translateY(-4px)}60%{transform:none}}.gr .time{color:#8b8987;font-size:12.5px;font-weight:500}.gr .bdw{flex:none;justify-items:center;width:100%;display:grid}.gr .bd{width:min(100%,var(--bs,100vw));aspect-ratio:1;touch-action:none;position:relative;overflow:hidden}.gr .bd>*{position:absolute;inset:0}.gr .bd svg.ars{pointer-events:none;z-index:4;opacity:.8;width:100%;height:100%}.gr .bd .mks,.gr .bd .bd .dots{pointer-events:none}.gr .sqs{grid-template:repeat(8,1fr)/repeat(8,1fr);display:grid}.gr .sqs i{font-style:normal;position:relative}.gr .sqs .lt{color:#769656;background:#eeeed2}.gr .sqs .dk{color:#eeeed2;background:#769656}.gr .sqs b{opacity:.5;position:absolute;inset:0}.gr .sqs b.ov{opacity:.75}.gr .sqs u,.gr .sqs s{font:600 clamp(9px,2.6vw,15px)/1 -apple-system,SF Pro Text,Inter,sans-serif;text-decoration:none;position:absolute}.gr .sqs u{top:5%;left:3%}.gr .sqs s{bottom:5%;right:5%}.gr .pc{z-index:1;will-change:transform;background-position:50%;background-repeat:no-repeat;background-size:92%;width:12.5%;height:12.5%;transition:transform .2s ease-in-out;position:absolute}.gr .pcs{pointer-events:none}.gr .pcs.still .pc,.gr .pc.drag,.gr .pc.snap{transition:none}.gr .pc.mv{z-index:3}.gr .pc.drag{z-index:9}.gr .pc.in{animation:.18s fin}.gr .pc.out{opacity:0;z-index:0;transition:opacity .16s 60ms}@keyframes fin{0%{opacity:0}}.gr .bd.can{cursor:grab}.gr .bd .dots{z-index:3;pointer-events:none;padding:0;display:block}.gr .bd .dots i{background:radial-gradient(circle,#0003 24%,#0000 25.5%);border-radius:0;width:12.5%;height:12.5%;animation:none;position:absolute}.gr .bd .dots i.cap{background:0 0;border:5px solid #0003;border-radius:50%}.gr .bdg{aspect-ratio:1;z-index:6;filter:drop-shadow(0 1px 1px #0005);width:6.2%;animation:.26s cubic-bezier(.3,1.6,.5,1) .13s backwards bdg;position:absolute;transform:translate(-50%,-50%)}.gr .bdg svg{width:100%;height:100%}@keyframes bdg{0%{transform:translate(-50%,-50%)scale(0)}}.gr .promo{z-index:12;background:#0005}.gr .promo div{background:#fff;border-radius:3px;width:12.5%;position:absolute;overflow:hidden;box-shadow:0 4px 14px #0008}.gr .promo button{aspect-ratio:1;background-position:50%;background-repeat:no-repeat;background-size:90%;width:100%;display:block}.gr .ars .ar{animation:.2s fin}.gr .strip{flex:none;grid-template-columns:48px 1fr 48px;align-items:center;height:92px;display:grid}.gr .strip>button{color:#c3c2c1;place-items:center;height:56px;display:grid}.gr .strip>button svg{width:22px;height:22px}.gr .strip>button:disabled{opacity:.35}.gr .st{white-space:nowrap;touch-action:pan-y;height:40px;position:relative;overflow:hidden;-webkit-mask:linear-gradient(90deg,#0000,#000 14% 86%,#0000);mask:linear-gradient(90deg,#0000,#000 14% 86%,#0000)}.gr .st>div{will-change:transform;align-items:center;height:40px;transition:transform .25s ease-out;display:inline-flex}.gr .st span{color:#989795;margin:0 4px 0 18px;font-size:16px}.gr .st span:first-child{margin-left:0}.gr .mv{color:#fff;align-items:center;height:26px;font-size:16px;font-weight:600;display:inline-flex}.gr .mv .mk{width:16px;height:16px;margin:0 4px 0 9px}.gr .mv b{border-radius:3px;padding:2px 4px 3px;font-weight:600;line-height:20px}.gr .mv.on b{background:#383633;box-shadow:0 2px #9c9b99}.gr .st .mv.var b{font-style:italic}.gr .acts{padding:0 16px max(22px,calc(env(safe-area-inset-bottom) + 4px)) 8px;flex:none;grid-template-columns:repeat(3,1fr) 118px;align-items:center;min-height:80px;display:grid}.gr .ab{color:#c3c2c1;flex-direction:column;justify-content:center;align-items:center;gap:7px;height:56px;font-size:13px;font-weight:600;display:flex}.gr .ab svg{color:#979694;width:22px;height:22px}.gr .ab:disabled{color:#7d7b79}.gr .ab:disabled svg{color:#63615f}.gr .ab.gold svg{color:#e8b031}.gr .go{color:#fff;text-shadow:0 1px 1px #0005;background:linear-gradient(#81b64c,#5d9948);border-radius:9px;width:100%;height:56px;font:800 21.5px/54px Figtree,sans-serif;box-shadow:inset 0 1px 1px #a3d160,inset 0 -2px #45753c,0 1px 2px #0006}.gr button.go{color:#fff;background:linear-gradient(#81b64c,#5d9948);border-radius:9px;font:800 21.5px/54px Figtree,sans-serif;box-shadow:inset 0 1px 1px #a3d160,inset 0 -2px #45753c,0 1px 2px #0006}.gr .go:active{filter:brightness(.92);transform:translateY(1px)}@media (hover:hover){.gr .go:hover{filter:brightness(1.07)}}.gr button.sec{background:#454341;border-radius:7px;justify-content:center;align-items:center;gap:9px;width:100%;height:48px;font:700 16px/48px Figtree,sans-serif;display:flex;box-shadow:inset 0 -2px #2b2927,inset 0 1px #ffffff14}.gr button.sec svg{color:#b2b1b0;width:18px;height:18px}.gr .skbar{display:none;position:absolute;bottom:-1px;left:16px;right:16px}.gr .pane{-webkit-overflow-scrolling:touch;overscroll-behavior:contain;scrollbar-width:none;flex:1;min-height:0;padding:0 16px 18px;overflow-y:auto}.gr .pane::-webkit-scrollbar{display:none}.gr .pane .cr{min-height:78px;margin:4px -16px 16px;padding-top:21px;position:relative}.gr .pane .cr .face{bottom:0}.gr .pane .cr .bub{touch-action:auto;margin:0 16px 0 83px;position:relative;bottom:auto;left:auto;right:auto}.gr .graph{touch-action:none;cursor:pointer;background:#403d39;border-radius:4px;height:70px;position:relative;overflow:hidden}.gr .graph svg{width:100%;height:100%;overflow:visible}.gr .graph .gd{pointer-events:none;border-radius:50%;width:8px;height:8px;position:absolute;transform:translate(-50%,-50%)}.gr .graph .gl{pointer-events:none;background:#fff;width:2px;position:absolute;top:0;bottom:0;transform:translate(-50%)}.gr .graph.wipe{animation:.7s ease-out wipe}@keyframes wipe{0%{clip-path:inset(0 100% 0 0 round 4px)}to{clip-path:inset(0 round 4px)}}.gr .row{grid-template-columns:1fr 88px 31.5px 88px 15.5px;align-items:center;min-height:43px;font-size:14px;font-weight:600;display:grid}.gr .row>*{justify-self:center}.gr .row>:first-child{justify-self:start}.gr .row .n{font:800 21px/1 Figtree,sans-serif}.gr .row.cl{grid-template-columns:1fr 88px 31.5px 88px 15.5px}.gr .row.cl .mk{width:24px;height:24px}.gr .who{align-items:end;min-height:92px;padding-top:0}.gr .who>:first-child{padding-bottom:28px}.gr .who div{justify-items:center;gap:7px;max-width:112px;font-size:14px;display:grid}.gr .who div span{text-overflow:ellipsis;white-space:nowrap;max-width:112px;overflow:hidden}.gr .av{background:#dedcda;border-radius:7px;place-items:center;width:75px;height:75px;display:grid;overflow:hidden}.gr .av.me{border:3px solid var(--g)}.gr .av i{background-repeat:no-repeat;background-size:contain;width:58px;height:58px}.gr .pill{text-align:center;color:#000;background:#fff;border-radius:5px;width:88px;height:48px;font:800 21px/48px Figtree,sans-serif}.gr .pill.b{color:#fff;background:#34312f;box-shadow:inset 0 0 0 1px #ffffff08}.gr .hr{background:var(--line);height:1px;margin:16px 0 8px}.gr .chev{color:#989795;place-items:center;width:100%;height:36px;display:grid}.gr .chev svg{width:20px;height:20px;transition:transform .25s}.gr .chev.up svg{transform:rotate(180deg)}.gr .fold{grid-template-rows:0fr;transition:grid-template-rows .28s;display:grid}.gr .fold>div{min-height:0;overflow:hidden}.gr .fold.op{grid-template-rows:1fr}.gr .foot{padding:16px 16px max(32px,calc(env(safe-area-inset-bottom) + 14px));background:#21201e;flex:none;gap:10px;display:grid}.gr .skpt{color:#e8b031;align-items:center;gap:6px;font:800 15px/1 Figtree;display:inline-flex}.gr .skpt .mk{width:20px;height:20px}.gr .pg{background:#403d39;border-radius:4px;height:8px;margin-top:14px;overflow:hidden}.gr .pg i{background:var(--g);transform-origin:0;border-radius:4px;width:100%;height:100%;transition:transform .3s;display:block}.gr .tk{gap:10px;margin-top:4px;display:grid}.gr .tc{text-align:left;background:#3a3734;border-radius:9px;width:100%;padding:14px}.gr .tc h3{align-items:center;gap:10px;font:800 17px/1.2 Figtree;display:flex}.gr .tc h3 em{color:#c3c2c1;margin-left:auto;font:800 15px/1 Figtree}.gr .tc p{color:#c3c2c1;margin:8px 0 0;font-size:14px;line-height:19px}.gr .tb{grid-auto-columns:1fr;grid-auto-flow:column;gap:8px;margin-top:12px;display:grid}.gr button.sm{background:#4b4847;border-radius:6px;height:38px;padding:0 10px;font:700 14px/38px Figtree;box-shadow:inset 0 -2px #2b2927}.gr button.sm.p{background:#81b64c;box-shadow:inset 0 -2px #45753c}.gr .ml{border-radius:7px;gap:1px;margin-top:10px;display:grid;overflow:hidden}.gr .ml button{text-align:left;background:#2b2927;align-items:center;gap:10px;width:100%;padding:11px 12px;font-size:14.5px;font-weight:600;display:flex}.gr .ml button span{color:#c3c2c1;flex:1;font-size:13.5px;font-weight:400;line-height:17px}.gr .ml .mk{width:20px;height:20px}.gr .ml svg:last-child:not(.mk){color:#7d7b79;width:13px;height:13px}.gr .seg{background:#21201e;border-radius:7px;margin:0 0 12px;padding:3px;display:flex}.gr .seg button{color:#989795;border-radius:5px;flex:1;height:34px;font:700 14px/1 Figtree}.gr .seg button.on{color:#fff;background:#454341}.gr .lines{flex:none;align-content:start;gap:6px;min-height:70px;padding:6px 8px 4px;display:grid}.gr .ln{white-space:nowrap;align-items:center;gap:8px;height:26px;font-size:15px;font-weight:500;display:flex;overflow:hidden}.gr .ln em{color:#312e2b;text-align:center;background:#fff;border-radius:3px;flex:none;min-width:56px;padding:0 6px;font:700 13px/25px -apple-system,Inter,sans-serif}.gr .ln em.blk{color:#fff;background:#403d39}.gr .ln div{scrollbar-width:none;color:#dddcdb;align-items:center;gap:5px;display:flex;overflow-x:auto}.gr .ln div::-webkit-scrollbar{display:none}.gr .ln span{color:#989795;margin-left:4px}.gr .oname{text-align:center;color:#c3c2c1;text-overflow:ellipsis;white-space:nowrap;flex:none;height:24px;padding:0 12px;font-size:13.5px;font-weight:600;line-height:22px;overflow:hidden}.gr .list{flex:1;min-height:70px;padding:0 8px;font-size:15px;font-weight:600;overflow-y:auto}.gr .lr{border-radius:4px;grid-template-columns:42px 1fr 1fr;align-items:center;min-height:35px;display:grid}.gr .lr.alt{background:#ffffff08}.gr .lr>span{color:#989795;padding-left:10px;font-weight:500}.gr .list .mv{font-size:15px}.gr .list .mv .mk{margin:0 5px 0 0}.gr .vr{color:#c3c2c1;border-left:1px solid #ffffff2e;flex-wrap:wrap;align-items:center;gap:3px 4px;margin-left:12px;padding:5px 8px 7px 14px;font-weight:500;display:flex}.gr .vr span{color:#989795;margin-left:4px;font-size:13px}.gr .vr .mv{color:#d5d4d3;font-size:14px;font-weight:500}.gr .tabs5{padding:8px 8px max(16px,calc(env(safe-area-inset-bottom) + 2px));background:#262421;flex:none;grid-template-columns:1fr 1fr 78px 1fr 1fr;align-items:center;gap:2px;display:grid}.gr .tabs5 .go{place-items:center;height:48px;display:grid}.gr .tabs5 .go svg{color:#fff;width:24px;height:24px}.gr .tabs5 .ab{font-size:12px}.gr .ex{text-align:left;border-radius:4px;grid-template-columns:64px 1fr 48px;align-items:center;gap:8px;width:100%;min-height:40px;padding:4px 10px;font-size:14.5px;font-weight:600;display:grid}.gr .ex:nth-child(odd){background:#ffffff08}.gr .ex span{color:#c3c2c1;font-size:13px;font-weight:400}.gr .ex em{color:#989795;text-align:right;font-size:13px;font-style:normal}.gr .shade{z-index:20;background:#000a;justify-content:center;align-items:flex-end;animation:.2s fin;display:flex;position:absolute;inset:0}.gr .sheet{width:100%;max-height:92%;padding:0 24px max(28px,env(safe-area-inset-bottom));overscroll-behavior:contain;background:#262421;border-radius:12px 12px 0 0;animation:.28s cubic-bezier(.2,.8,.2,1) shup;position:relative;overflow:auto}.gr .sheet,.gr .list,.gr .bl{scrollbar-width:none}.gr .sheet:focus,.gr:focus{outline:none}.gr .sheet.full{height:calc(100% - 24px);max-height:none}@keyframes shup{0%{transform:translateY(100%)}}.gr .sheet>h2{color:#e7e6e5;background:inherit;z-index:2;justify-content:space-between;align-items:center;height:64px;font-size:16px;font-weight:600;display:flex;position:sticky;top:0}.gr .sheet>h2.big{color:#fff;font:800 21px/1 Figtree}.gr .sheet>h2 button{color:#c3c2c1;place-items:center;width:44px;height:44px;margin-right:-12px;display:grid}.gr .sheet>h2 svg{width:18px;height:18px}.gr .set{color:#c3c2c1;text-align:left;justify-content:space-between;align-items:center;gap:12px;width:100%;min-height:56px;font-size:16px;font-weight:600;display:flex;position:relative}.gr .set select{opacity:0;cursor:pointer;width:100%;height:100%;font-size:16px;position:absolute;inset:0}.gr .set em{color:var(--g);text-align:right;align-items:center;gap:6px;font-style:normal;display:flex}.gr .set em svg{flex:none;width:16px;height:16px}.gr .set:focus-within em{text-decoration:underline}.gr .tg{background:#454341;border-radius:16px;flex:none;width:51px;height:31px;transition:background .2s;position:relative}.gr .tg:after{content:\"\";background:#fff;border-radius:50%;width:27px;height:27px;transition:transform .2s;position:absolute;top:2px;left:2px;box-shadow:0 2px 4px #0005}.gr [aria-checked=true] .tg{background:var(--g)}.gr [aria-checked=true] .tg:after{transform:translate(20px)}.gr .opt{color:#e7e6e5;text-align:left;align-items:center;gap:14px;width:100%;min-height:54px;font-size:16px;font-weight:600;display:flex}.gr .opt svg{color:#979694;flex:none;width:22px;height:22px}.gr .stabs{scrollbar-width:none;z-index:2;background:#262421;border-bottom:1px solid #454441;margin:0 -24px;padding:0 12px;display:flex;position:sticky;top:64px;overflow-x:auto}.gr .stabs button{color:#b2b1b0;border-bottom:3px solid #0000;flex:none;height:46px;padding:0 12px;font-size:15px;font-weight:600}.gr .stabs button.on{color:#fff;border-color:var(--g)}.gr .sk{text-align:left;grid-template-columns:56px 1fr;align-items:center;gap:12px;width:100%;padding:14px 0;display:grid}.gr .sk i{background-repeat:no-repeat;background-size:contain;border-radius:8px;width:54px;height:54px}.gr .sk.lock i{filter:grayscale();opacity:.45}.gr .sk.lock h4{color:#a5a4a2}.gr .sk h4{justify-content:space-between;gap:8px;font:700 16.5px/1.2 Figtree;display:flex}.gr .sk h4 b{color:var(--g)}.gr .mt{background:#434441;border-radius:8px;height:16px;margin-top:9px;overflow:hidden}.gr .mt i,.gr .sk .mt i{background:var(--g);filter:none;opacity:1;border-radius:8px;width:auto;height:100%;transition:width .6s .25s;display:block}.gr .coaches{grid-template-columns:1fr 1fr;gap:12px;display:grid}.gr .cc{background:#34312f;border:3px solid #0000;border-radius:10px;justify-items:center;gap:6px;padding:14px 10px;font:700 16px/1 Figtree;display:grid}.gr .cc.on{border-color:var(--g)}.gr .cc svg{width:84px;height:82px}.gr .cc span{color:#989795;font:400 12.5px/1.2 Inter,sans-serif}.gr .fld{color:#fff;-webkit-user-select:text;user-select:text;background:#21201e;border:1px solid #4b4847;border-radius:7px;width:100%;padding:12px;font:400 16px/1.35 -apple-system,Inter,sans-serif}.gr .fld::placeholder{color:#8b8987}.gr textarea.fld{resize:none;height:112px}.gr label.lb{color:#c3c2c1;margin:18px 0 8px;font-size:14px;font-weight:600;display:block}.gr .err{color:#ff8f82;margin-top:10px;font-size:14px;line-height:19px}.gr .gm{text-align:left;border-bottom:1px solid #ffffff14;align-items:center;gap:10px;width:100%;padding:11px 4px;font-size:15px;font-weight:600;display:flex}.gr .gm span{flex:1;min-width:0;line-height:19px}.gr .gm small{color:#989795;font-size:13px;font-weight:400;display:block}.gr .gm i{background:#6b6967;border-radius:4px;place-items:center;width:22px;height:22px;font:800 14px/1 Figtree;display:grid}.gr .gm i.w{background:var(--g)}.gr .gm i.l{background:#fa412d}.gr .skc{z-index:8;left:12px;right:12px;bottom:calc(98px + env(safe-area-inset-bottom)*0);background:#2b2927;border-radius:10px;grid-template-columns:46px 1fr;align-items:center;gap:12px;height:64px;padding:8px 14px;animation:.3s cubic-bezier(.2,1.2,.4,1) skc;display:grid;position:absolute;box-shadow:0 4px 18px #000a}.gr .skc>i{background-repeat:no-repeat;background-size:contain;width:44px;height:44px}.gr .skc h4{justify-content:space-between;font:800 15px/1 Figtree;display:flex}.gr .skc .mt{height:9px;margin-top:8px}.gr .skc.gone{opacity:0;transition:opacity .3s}@keyframes skc{0%{opacity:0;transform:translateY(24px)}}.gr .fly{z-index:30;pointer-events:none;width:30px;height:30px;position:absolute}.gr .conf{z-index:40;pointer-events:none;width:9px;height:14px;position:absolute}.gr .toast{z-index:40;color:#312e2b;white-space:nowrap;background:#fff;border-radius:7px;padding:10px 16px;font-size:14px;font-weight:600;animation:.2s fin;position:absolute;bottom:150px;left:50%;transform:translate(-50%);box-shadow:0 4px 16px #0008}.gr .pb,.gr .nav,.gr .evv,.gr .deskg,.gr[data-v=sum] :is(.ev,.coach,.lines,.bdw,.strip,.oname,.list,.acts,.tabs5),.gr[data-v=rev] :is(.pane,.foot,.lines,.oname,.list,.tabs5),.gr[data-v=ana] :is(.pane,.foot,.coach,.strip,.acts),.gr[data-v=drill] :is(.pane,.foot,.lines,.oname,.list,.tabs5){display:none}.gr[data-v=ana] .ev{margin-top:0}@media (height<=700px) and (width<=899px){.gr{--bs:min(100vw,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 262px))}.gr .hd{height:46px;padding-top:0}.gr .hd button,.gr .strip,.gr .strip>button{height:46px}.gr .acts{min-height:60px;padding-bottom:max(6px,env(safe-area-inset-bottom))}.gr .go,.gr button.go{height:46px;line-height:44px}.gr .coach{min-height:84px}.gr .bub,.gr .face{bottom:8px}.gr .skc{height:56px;bottom:62px}}@media (width>=900px),(orientation:landscape) and (height<=560px){.gr{--bs:min(calc(100dvh - 120px),calc(100vw - min(400px,42vw) - 90px));background:#302e2b;grid-template-rows:auto auto auto auto minmax(0,1fr) auto auto auto;grid-template-columns:minmax(0,1fr) min(400px,42vw);animation:.25s fin;display:grid}.gr>*{background:#262421;grid-column:2}.gr .hd{background:#21201e;grid-row:1;height:52px;padding:0}.gr .hd h1{font-size:18px}.gr .hd button svg,.gr .hd div button svg{width:19px;height:19px}.gr .bdw{grid-area:1/1/-1;grid-template-columns:28px var(--bs);background:0 0;place-content:center;align-self:center;column-gap:8px;padding:0 18px;display:grid!important}.gr .bd{width:var(--bs);border-radius:4px;grid-column:2}.gr .sqs u,.gr .sqs s{font-size:15px}.gr .ev{display:none!important}.gr .evv{background:#403d39;border-radius:3px;grid-column:1;width:28px;display:block;position:relative;overflow:hidden}.gr .evv i{transform-origin:bottom;background:#fff;transition:transform .5s cubic-bezier(.3,.7,.3,1);position:absolute;inset:0}.gr .evv b{text-align:center;color:#312e2b;font:700 10px/1 Inter,sans-serif;position:absolute;bottom:5px;left:0;right:0}.gr .evv.blk b{color:#fff;top:5px;bottom:auto}.gr.flip .evv,.gr.flip .evv b{transform:scaleY(-1)}.gr .pb{grid-column:2;align-items:center;gap:10px;height:46px;font-size:14px;font-weight:600;display:flex}.gr .pb .av{border-radius:4px;width:34px;height:34px}.gr .pb .av i{width:27px;height:27px}.gr .pb small{color:#989795;font-weight:400}.gr .pb .cap{color:#989795;align-items:center;height:16px;margin-top:2px;font-size:14px;display:flex}.gr .pb .cap .fig{margin-right:-.32em}.gr .pb .cap small{margin-left:8px;font-size:12px}.gr .pb .ck{color:#b2b1b0;background:#262421;border-radius:4px;margin-left:auto;padding:0 12px;font:700 20px/34px Figtree}.gr .pb .ck.on{color:#262421;background:#fff}.gr .coach{flex:none;grid-row:2;align-items:flex-end;min-height:140px;padding:22px 16px 6px;display:flex}.gr .coach .face,.gr .coach .bub{position:relative;bottom:auto;left:auto;right:auto}.gr .coach .bub{touch-action:auto;flex:1;justify-content:flex-start;min-height:78px}.gr .acts{grid-row:3;grid-template-columns:repeat(4,1fr);gap:6px;min-height:0;padding:8px 16px}.gr .ab{background:#3a3734;border-radius:6px;flex-direction:row;height:40px;box-shadow:inset 0 -2px #1f1e1c}.gr .ab svg{width:17px;height:17px}.gr .acts .go{height:40px;font-size:16px;line-height:38px}.gr .strip{display:none!important}.gr[data-v=rev] .list{grid-row:5;padding:4px 16px;display:block}.gr[data-v=ana] .list{grid-row:5}.gr .lines{grid-row:2;padding:12px 16px}.gr .oname{grid-row:3}.gr .lr{min-height:29px}.gr .list,.gr .list .mv{font-size:14px}.gr[data-v=rev] .deskg{grid-row:6;padding:8px 16px;display:block}.gr[data-v=rev] .nav{background:#21201e;grid-row:7;grid-template-columns:repeat(5,1fr);gap:8px;padding:8px 16px 16px;display:grid}.gr .nav button{color:#dddcdb;background:#3a3734;border-radius:6px;place-items:center;height:42px;display:grid;box-shadow:inset 0 -2px #1a1918}.gr .nav button svg{width:18px;height:18px}.gr .nav button:disabled{color:#666462}.gr .pane{grid-row:2/-2;padding-top:4px}.gr .foot{grid-row:-2;padding:12px 16px 16px}.gr .tabs5{grid-row:7;padding:10px 12px}.gr .shade{background:#0009;grid-column:1/-1;align-items:center}.gr .sheet,.gr .sheet,.gr .list,.gr .bl{scrollbar-width:none}.gr .sheet:focus,.gr:focus{outline:none}.gr .sheet.full{border-radius:8px;width:460px;height:auto;max-height:82%;animation:.2s pop}.gr .skc{width:min(368px,38vw);bottom:180px;left:auto;right:16px}.gr .toast,.gr .fly,.gr .conf{background:0 0}.gr .toast{background:#fff}}@media (orientation:landscape) and (height<=560px){.gr .skc{display:none}.gr{--bs:min(calc(100dvh - 20px),50vw)}.gr .pb,.gr .deskg{display:none!important}.gr .coach{min-height:96px;padding:8px 10px 4px}.gr .hd,.gr .hd button{height:42px}.gr[data-v=rev] .nav{padding:4px 10px}.gr .nav button{height:34px}.gr .face,.gr .bub:before{display:none}}@media (prefers-reduced-motion:reduce){.gr,.gr *{transition-duration:10ms!important;animation-duration:10ms!important}}.gr .bt.more{padding-bottom:12px;-webkit-mask:linear-gradient(#000 calc(100% - 18px),#0000);mask:linear-gradient(#000 calc(100% - 18px),#0000)}@media (height<=700px) and (width<=899px){.gr[data-v=ana]{--bs:min(100vw,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 306px))}.gr .bub:has(.bl) .bt.more{display:none}.gr .bub:has(.bl){justify-content:flex-start}.gr .bub .bl{flex:0 auto;overflow-y:auto}}", De = "M24 75h52c3 0 5 2 5 5v8H19v-8c0-3 2-5 5-5z", Oe = {
	p: { body: ["M50 44c9 0 11 2 11 5 0 3-3 4-3 6 1 9 11 13 14 23 1 4 1 7 1 10H27c0-3 0-6 1-10 3-10 13-14 14-23 0-2-3-3-3-6 0-3 2-5 11-5z", "M50 18a14 14 0 1 1 0 28 14 14 0 0 1 0-28z"] },
	r: { body: ["M24 20h12v8h8v-8h12v8h8v-8h12v17l-8 7 3 31H29l3-31-8-7z", De] },
	b: {
		body: [
			"M50 22c13 9 20 20 18 32-1 6-5 10-9 12l3 9H38l3-9c-4-2-8-6-9-12-2-12 5-23 18-32z",
			"M50 11a6 6 0 1 1 0 12 6 6 0 0 1 0-12z",
			De
		],
		extra: "M58 33 48 50"
	},
	n: {
		body: ["M45 20l6-9 5 10c18 6 24 25 20 54H33c0-14 16-17 18-29-6 5-12 4-17 9-4 5-12 4-15-2-3-7 9-18 13-25 3-5 8-7 13-8z", De],
		extra: "EYE"
	},
	q: { body: [
		"M17 34l16 21 1-30 12 27 4-31 4 31 12-27 1 30 16-21-8 41H25z",
		"M16 27a6 6 0 1 1 0 12 6 6 0 0 1 0-12z",
		"M33 17a6 6 0 1 1 0 12 6 6 0 0 1 0-12z",
		"M50 12a6 6 0 1 1 0 12 6 6 0 0 1 0-12z",
		"M67 17a6 6 0 1 1 0 12 6 6 0 0 1 0-12z",
		"M84 27a6 6 0 1 1 0 12 6 6 0 0 1 0-12z",
		De
	] },
	k: {
		body: [
			"M46 8h8v6h6v8h-6v9h-8v-9h-6v-8h6z",
			"M50 30c8 0 9 6 9 11 11-8 27-3 27 11 0 10-9 15-12 23H26c-3-8-12-13-12-23 0-14 16-19 27-11 0-5 1-11 9-11z",
			De
		],
		extra: "M50 45c-3 8-3 20 0 30"
	}
}, ke = {
	w: {
		fill: "#f9f9f9",
		shade: "#d4d3d1",
		line: "#4c4845",
		mark: "#4c4845"
	},
	b: {
		fill: "#5c5755",
		shade: "#47423f",
		line: "#282523",
		mark: "#8d8784"
	}
}, Ae = (e, t) => {
	let n = Oe[e], r = ke[t], i = n.body.join(""), a = n.extra === "EYE" ? `<circle cx="42" cy="33" r="3" fill="${r.mark}"/>` : n.extra ? `<path d="${n.extra}" fill="none" stroke="${r.mark}" stroke-width="4.4" stroke-linecap="round"/>` : "";
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><clipPath id="c"><path d="${i}"/></clipPath></defs><g stroke="${r.line}" stroke-width="6.4" stroke-linejoin="round">${n.body.map((e) => `<path d="${e}"/>`).join("")}</g><path d="${i}" fill="${r.fill}"/><path clip-path="url(#c)" fill="${r.shade}" d="M64 0h36v100H19v-6h44c8-14 2-30 0-44s4-30 1-50z"/><g fill="none" stroke="${r.line}" stroke-width="2.6" stroke-linejoin="round">${n.body.map((e) => `<path d="${e}"/>`).join("")}</g>${a}</svg>`;
}, je = {};
for (let e of ["w", "b"]) for (let t of "pnbrqk") je[e + t] = `url("data:image/svg+xml,${encodeURIComponent(Ae(t, e))}")`;
var Me = (e, t) => `<svg class="fig" viewBox="8 6 84 86" aria-hidden="true">${Oe[e].body.map((e) => `<path d="${e}" ${t ? "fill=\"currentColor\"" : "fill=\"none\" stroke=\"currentColor\" stroke-width=\"5.5\" stroke-linejoin=\"round\""}/>`).join("")}</svg>`, Ne = {
	Brilliant: "#26c2a3",
	Great: "#749bbf",
	Tricky: "#7a66f4",
	Book: "#d5a47d",
	Best: "#81b64c",
	Excellent: "#81b64c",
	Good: "#95b776",
	Inaccuracy: "#f7c631",
	Mistake: "#ffa459",
	Miss: "#ff7769",
	Blunder: "#fa412d",
	Forced: "#96af8b"
}, Pe = (e, t = 12.5, n = 13.6) => `<text x="9" y="${n}" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="900" font-size="${t}">${e}</text>`, Fe = {
	Brilliant: Pe("!!", 12.6),
	Great: Pe("!", 13),
	Tricky: Pe("!?", 11.6, 13.2),
	Inaccuracy: Pe("?!", 11.6, 13.2),
	Mistake: Pe("?", 12.8),
	Blunder: Pe("??", 11.4, 13.2),
	Best: "<path d=\"M9 3.2l1.75 3.75 4.1.5-3 2.85.76 4.05L9 12.35l-3.6 2 .75-4.05-3-2.85 4.1-.5z\"/>",
	Excellent: "<path d=\"M4 8.2h2.1v5.6H4zM6.9 8.1C8.3 7 8.6 5.6 8.7 4c1.5-.1 2 1 1.7 3h2.7c.9 0 1.3.7 1.1 1.4l-1.2 4.4c-.2.7-.7 1-1.4 1H8.2l-1.3-.6z\"/>",
	Good: "<path d=\"M7.6 13.6 3.7 9.8l1.6-1.6 2.3 2.2L12.7 5l1.6 1.6z\"/>",
	Book: "<path d=\"M3.4 5.1c2-.7 3.700-.5 5.100.5v7.500c-1.500-1-3.200-1.100-5.100-.5zM14.600 5.100c-2-.700-3.700-.500-5.100.500v7.500c1.500-1 3.200-1.100 5.100-.5z\"/>",
	Miss: "<path d=\"M5.700 4.200 9 7.500l3.300-3.300 1.500 1.500L10.500 9l3.300 3.300-1.500 1.500L9 10.500l-3.300 3.300-1.500-1.500L7.500 9 4.200 5.700z\"/>",
	Forced: "<path d=\"M4 7.500h5.200V4.600L14.300 9l-5.100 4.400v-2.900H4z\"/>",
	Right: "<path d=\"M7.600 13.600 3.700 9.800l1.600-1.600 2.300 2.200L12.700 5l1.600 1.600z\"/>",
	Wrong: "<path d=\"M5.700 4.200 9 7.500l3.300-3.300 1.500 1.500L10.500 9l3.300 3.300-1.500 1.500L9 10.500l-3.300 3.300-1.500-1.500L7.500 9 4.200 5.700z\"/>",
	Skill: "<path d=\"M9 3.200l1.750 3.750 4.100.5-3 2.850.760 4.050L9 12.350l-3.600 2 .750-4.050-3-2.850 4.100-.5z\"/>"
}, Ie = {
	Right: "#81b64c",
	Wrong: "#fa412d",
	Skill: "#e8b031"
}, Le = (e, t = "") => `<svg class="mk ${t}" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="9" fill="${Ie[e] ?? Ne[e]}"/><g opacity=".18" transform="translate(0 .7)">${Fe[e]}</g><g fill="#fff">${Fe[e]}</g></svg>`, E = (e, t = "0 0 24 24") => `<svg viewBox="${t}" fill="currentColor" aria-hidden="true">${e}</svg>`, D = {
	back: E("<path d=\"M10.600 4.200 3 12l7.600 7.800 2.300-2.300-3.800-3.900H21v-3.200H9.100l3.800-3.900z\"/>"),
	close: E("<path d=\"M5.600 3.600 12 10l6.400-6.400 2 2L14 12l6.400 6.400-2 2L12 14l-6.400 6.400-2-2L10 12 3.600 5.600z\"/>"),
	lens: E("<path fill-rule=\"evenodd\" d=\"M10.500 1.500a9 9 0 0 1 7.200 14.400l4.300 4.300-2 2-4.400-4.300a9 9 0 1 1-5.100-16.400zm0 2.700a6.300 6.300 0 1 0 0 12.600 6.300 6.300 0 0 0 0-12.600z\"/><path d=\"M10.500 6.200v4.300H6.200a4.300 4.300 0 0 1 4.300-4.300zM10.500 10.500h4.300a4.300 4.300 0 0 1-4.300 4.300z\"/>"),
	gear: E("<path fill-rule=\"evenodd\" d=\"M10 1.500h4l.7 3 2 .8 2.600-1.600 2.800 2.800-1.600 2.600.8 2 3 .7v4l-3 .700-.800 2 1.600 2.600-2.800 2.800-2.600-1.600-2 .800-.700 3h-4l-.700-3-2-.800-2.600 1.600-2.800-2.800 1.600-2.600-.800-2-3-.700v-4l3-.700.800-2L1.900 6.500l2.800-2.800 2.600 1.600 2-.800zM12 8.200a3.800 3.800 0 1 0 0 7.600 3.800 3.800 0 0 0 0-7.600z\" transform=\"translate(.4 .9) scale(.93)\"/>"),
	hand: E("<path d=\"M9.300 6.700 14 3.200c.7-.5 1.500-.7 2.400-.7H22v7.300h-3.400c-1 0-1.800.3-2.500.9l-1.700 1.400c-.5.400-1.100.6-1.800.5L8.800 12c-1.600-.3-1.500-2.300 0-2.400l3.500-.2-.9-1.100-4.600 3.200c-1.300.8-2.700-.8-1.600-1.900zM8.700 13.300a2.200 2.200 0 0 1 1 3.900c.2 1.500 1.400 2.200 1.900 3.400.2.500.2.900.2 1.400H4.200c0-.500 0-.900.200-1.400.5-1.200 1.700-1.900 1.900-3.400a2.200 2.200 0 0 1 .900-3.900z\"/>"),
	best: E("<path fill-rule=\"evenodd\" d=\"M12 1.500a10.500 10.500 0 1 1 0 21 10.500 10.500 0 0 1 0-21zM12 5l2.050 4.500 4.900.6-3.600 3.400.9 4.850L12 15.950l-4.250 2.400.9-4.850-3.600-3.400 4.900-.6z\"/>"),
	retry: E("<path d=\"M3 3.500 4.900 6.700A10 10 0 1 1 2.600 15l3-.7A7 7 0 1 0 7.500 8.500l3 1.900L2 12.200z\"/>"),
	hint: E("<path d=\"M12 6a5.600 5.600 0 0 1 3.300 10.100c-.4.300-.6.700-.6 1.200v.4H9.300v-.4c0-.5-.2-.9-.6-1.200A5.600 5.600 0 0 1 12 6zM9.300 18.800h5.400v1.300H9.300zM10 21.200h4c-.3 1-1 1.500-2 1.500s-1.700-.5-2-1.500zM11.300 1h1.400v3h-1.400zM4.800 3.900l1-1 2.100 2.100-1 1zM16.100 5l2.100-2.100 1 1L17.100 6zM2 10.300h3v1.400H2zM19 10.300h3v1.400h-3z\"/>"),
	star: E("<path transform=\"translate(-3.600 -3.700) scale(1.300)\" d=\"M12 4.600l2.250 4.800 5.250.650-3.850 3.650.970 5.200L12 16.350 7.380 18.900l.970-5.200L4.500 10.050l5.250-.650z\"/>"),
	left: E("<path d=\"M15.300 3.200 18 5.800 11.700 12l6.300 6.200-2.700 2.600L6.500 12z\"/>"),
	right: E("<path d=\"M8.700 3.200 6 5.800l6.300 6.200L6 18.200l2.700 2.600L17.500 12z\"/>"),
	first: E("<path d=\"M4 4h3v16H4zM17.300 4 20 6.600 14.500 12l5.500 5.400-2.700 2.600L9.200 12z\"/>"),
	last: E("<path d=\"M17 4h3v16h-3zM6.700 4 4 6.600 9.500 12 4 17.400 6.700 20l8.100-8z\"/>"),
	play: E("<path d=\"M6 3.500 20 12 6 20.500z\"/>"),
	pause: E("<path d=\"M5 4h5v16H5zM14 4h5v16h-5z\"/>"),
	down: E("<path d=\"M3.200 8.700 5.800 6l6.200 6.300L18.200 6l2.600 2.700L12 17.500z\"/>"),
	menu: E("<path d=\"M2 4h3v3H2zM7.500 4H22v3H7.500zM2 10.500h3v3H2zM7.500 10.500H22v3H7.500zM2 17h3v3H2zM7.500 17H22v3H7.500z\"/>"),
	compass: E("<path fill-rule=\"evenodd\" d=\"M12 1.500a10.500 10.500 0 1 1 0 21 10.500 10.500 0 0 1 0-21zm0 2.300a8.200 8.200 0 1 0 0 16.400 8.200 8.200 0 0 0 0-16.400z\"/><path fill-rule=\"evenodd\" d=\"m17.300 6.700-3 7.600-7.600 3 3-7.600zM12 10.700a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600z\"/>"),
	share: E("<path d=\"M18 2a3.600 3.600 0 1 1-2.700 6L9 11.200a3.600 3.600 0 0 1 0 1.700l6.300 3.200a3.600 3.600 0 1 1-1 2l-6.300-3.200a3.600 3.600 0 1 1 0-5.800l6.300-3.200A3.600 3.600 0 0 1 18 2z\"/>"),
	flip: E("<path d=\"M7 3 2 8l5 5V9.600h9V6.400H7zM17 11l5 5-5 5v-3.400H8v-3.200h9z\"/>"),
	sound: E("<path d=\"M2 8.500h4L12 3.500v17l-6-5H2zM14.500 7.500a6 6 0 0 1 0 9zM16.500 3.800a10 10 0 0 1 0 16.400l-1-1.700a8 8 0 0 0 0-13z\"/>"),
	mute: E("<path d=\"M2 8.500h4L12 3.500v17l-6-5H2zM14.200 9l1.400-1.400L18 10l2.400-2.400L21.800 9l-2.400 2.500 2.400 2.500-1.400 1.400L18 13l-2.400 2.400-1.400-1.400 2.400-2.500z\"/>"),
	bot: E("<path fill-rule=\"evenodd\" d=\"M11 2h2v3h5a2.500 2.500 0 0 1 2.500 2.500V10H22v5h-1.500v2.500A2.500 2.500 0 0 1 18 20H6a2.500 2.500 0 0 1-2.500-2.500V15H2v-5h1.500V7.500A2.500 2.500 0 0 1 6 5h5zM8.500 9a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zm7 0a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zM8 15v1.800h8V15z\"/>"),
	plus: E("<path d=\"M10.200 3h3.600v7.200H21v3.600h-7.200V21h-3.600v-7.200H3v-3.600h7.200z\"/>"),
	undo: E("<path d=\"M9.500 3 2.500 9.500l7 6.500v-4h4a4 4 0 0 1 0 8H7v3h6.500a7 7 0 0 0 0-14h-4z\"/>"),
	sort: E("<path d=\"M12 2.500 18.500 9l-1.800 1.800L12 6.100l-4.700 4.700L5.500 9zM12 21.500 5.500 15l1.800-1.800 4.700 4.700 4.700-4.700 1.800 1.800z\"/>"),
	key: E("<path d=\"M10 4.200 17.800 12 10 19.800l-2.300-2.300 3.900-3.900H3v-3.200h8.600L7.700 6.500z\"/>"),
	target: E("<path fill-rule=\"evenodd\" d=\"M12 1.500a10.500 10.500 0 1 1 0 21 10.500 10.500 0 0 1 0-21zm0 3a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15zm0 3.200a4.300 4.300 0 1 1 0 8.600 4.300 4.300 0 0 1 0-8.600z\"/>")
}, Re = (e, t, n, r, i, a, o, s) => `<svg viewBox="0 0 80 78" aria-hidden="true">${i}<path fill="${n}" d="M0 78v-4c0-9 8-12 27-18h26c19 6 27 9 27 18v4z"/><path fill="${t}" d="M28 44h24v15c-4 7-20 7-24 0z"/><path fill="${t}" d="M21 29c-4-1-4 9 1 10zM59 29c4-1 4 9-1 10z"/><path fill="${e}" d="M22 20c0-13 36-13 36 0 1 16-1 33-18 33S21 36 22 20z"/><ellipse cx="33" cy="30" rx="3.300" ry="1.900" fill="#fff"/><ellipse cx="47" cy="30" rx="3.300" ry="1.900" fill="#fff"/><circle cx="33.300" cy="30" r="1.700" fill="#2d2622"/><circle cx="46.700" cy="30" r="1.700" fill="#2d2622"/><g stroke="${o}" stroke-width="1.900" stroke-linecap="round" fill="none"><path d="M28.500 25.500q4-2.200 8 0M43.500 25.500q4-2.200 8 0"/></g><path d="M38.500 36q1.500 1.200 3 0" stroke="${t}" stroke-width="1.600" fill="none" stroke-linecap="round"/>${a}${r}<path fill="${s}" d="M40 66a2.600 2.600 0 0 1 1.600 4.700c.2 1.700 1.900 2.300 2.200 4.300v3h-7.600v-3c.3-2 2-2.600 2.200-4.300A2.600 2.600 0 0 1 40 66z"/></svg>`, ze = [
	{
		id: "theo",
		name: "Theo",
		note: "Calm and clear",
		svg: Re("#f0b796", "#d99a78", "#33506b", "<path fill=\"#3f2d22\" d=\"M21 27C17 14 23 4 36 2c5-3 14-1 18 4 6 3 7 12 5 21-2-2-2-7-4-11-3-4-6-4-9-4-6 2-13 1-18 1-4 3-4 9-7 14z\"/>", "", "<path fill=\"#3f2d22\" opacity=\".2\" d=\"M22.500 34c2 7 5 8 9.500 5.500 5-2 11-2 16 0C52.500 42 56 41 57.500 34c0 11-5 19-17.500 19s-18-8-17.500-19z\"/><path d=\"M35 42q5 4 10 0\" stroke=\"#a8504a\" stroke-width=\"1.900\" fill=\"none\" stroke-linecap=\"round\"/>", "#3f2d22", "#81b64c")
	},
	{
		id: "maya",
		name: "Maya",
		note: "Warm and encouraging",
		svg: Re("#c98d63", "#ab7049", "#7c3f58", "<path fill=\"#1f1a1c\" d=\"M20 32C14 6 32 2 41 3c17 0 23 11 19 29-3-6-4-11-9-15-10 5-22 4-27 6-2 3-3 6-4 9z\"/>", "<path fill=\"#1f1a1c\" d=\"M17 26c0-30 46-30 46 0 0 14 4 22 2 32-12 5-38 5-50 0-2-10 2-18 2-32z\"/>", "<path d=\"M34 41.500q6 5.500 12 0-6 1-12 0z\" fill=\"#fff\" stroke=\"#8c3a3a\" stroke-width=\"1.300\" stroke-linejoin=\"round\"/>", "#1f1a1c", "#f7c631")
	},
	{
		id: "anders",
		name: "Anders",
		note: "Direct and precise",
		svg: Re("#f3c5a5", "#dca482", "#3d5a49", "<path fill=\"#c98a3c\" d=\"M20 24C18 5 32 2 43 3c14 0 19 9 17 21-3-4-3-7-7-9H29c-5 1-7 4-9 9z\"/>", "", "<path fill=\"#c98a3c\" d=\"M22 32c3 6 5 6 10 5 5-1.500 11-1.500 16 0 5 1 7 1 10-5 1 14-6 25-18 25S21 46 22 32z\"/><path d=\"M35 43q5 3.500 10 0\" stroke=\"#7a3f36\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><g fill=\"none\" stroke=\"#4a4340\" stroke-width=\"1.500\"><circle cx=\"33\" cy=\"30\" r=\"5.300\"/><circle cx=\"47\" cy=\"30\" r=\"5.300\"/><path d=\"M38.300 29.500h3.400\"/></g>", "#a56d2b", "#26c2a3")
	},
	{
		id: "iris",
		name: "Iris",
		note: "Playful and quick",
		svg: Re("#8d5a3b", "#6f4329", "#d9a441", "<path fill=\"#2a1a16\" d=\"M21 27c-1-9 2-15 8-17 7-3 15-3 22 0 6 2 9 8 8 17-3-4-5-8-9-9H30c-4 1-6 5-9 9z\"/><circle cx=\"40\" cy=\"6\" r=\"8\" fill=\"#2a1a16\"/>", "", "<path d=\"M34 41.500q6 6 12 0-6 1.200-12 0z\" fill=\"#fff\" stroke=\"#5a2620\" stroke-width=\"1.300\" stroke-linejoin=\"round\"/>", "#2a1a16", "#749bbf")
	}
], Be = {
	green: "#96be46",
	red: "#eb6150",
	orange: "#ffaa00",
	blue: "#48c1f9"
}, Ve = (e) => e === "Right" ? Ne.Best : e === "Wrong" ? Ne.Blunder : e === "Skill" ? "#e8b031" : Ne[e], He = (e) => e.charCodeAt(0) - 97, Ue = (e) => e[1] - 1, We = class {
	el;
	flipped = !1;
	onMove = () => {};
	sq;
	pc;
	ar;
	mk;
	dots;
	pieces = /* @__PURE__ */ new Map();
	view = { fen: "" };
	sel = null;
	legal = [];
	constructor(e) {
		this.el = e, e.innerHTML = "<div class=\"sqs\"></div><div class=\"dots\"></div><div class=\"pcs\"></div><svg class=\"ars\" viewBox=\"0 0 800 800\"></svg><div class=\"mks\"></div>";
		let [t, n, r, i, a] = Array.from(e.children);
		this.sq = t, this.dots = n, this.pc = r, this.ar = i, this.mk = a, e.addEventListener("pointerdown", (e) => this.down(e));
	}
	xy(e) {
		return this.flipped ? [7 - He(e), Ue(e)] : [He(e), 7 - Ue(e)];
	}
	at(e) {
		let t = this.el.getBoundingClientRect(), n = Math.floor((e.clientX - t.left) / t.width * 8), r = Math.floor((e.clientY - t.top) / t.height * 8);
		return n < 0 || n > 7 || r < 0 || r > 7 ? null : this.flipped ? "hgfedcba"[n] + (r + 1) : "abcdefgh"[n] + (8 - r);
	}
	place(e, t) {
		let [n, r] = this.xy(t);
		e.style.transform = `translate(${n * 100}%,${r * 100}%)`;
	}
	flip(e) {
		this.flipped = e ?? !this.flipped, this.set({
			...this.view,
			instant: !0
		});
	}
	set(e) {
		let t = this.view;
		this.view = e, t.fen !== e.fen && this.pick(null), this.squares(e), this.move(e.fen, !!e.instant), this.arrows(e.arrows ?? []);
		let n = e.mark && e.last ? e.mark + e.last.to + e.fen + this.flipped : "";
		if (this.mk.dataset.k !== n && (this.mk.dataset.k = n, this.mk.innerHTML = "", e.mark && e.last)) {
			let t = document.createElement("div");
			t.className = "bdg", t.innerHTML = Le(e.mark);
			let [n, r] = this.xy(e.last.to), i = n === 7;
			t.style.left = `${(n + (i ? .76 : .925)) * 12.5}%`, t.style.top = `${(r + (r === 0 ? .24 : .09)) * 12.5}%`, this.mk.append(t);
		}
		try {
			this.legal = e.movable ? new T(e.fen).moves({ verbose: !0 }) : [];
		} catch {
			this.legal = [];
		}
		let r = e.fen.split(" ")[1];
		e.movable && e.movable !== "both" && e.movable !== r && (this.legal = []), this.el.classList.toggle("can", this.legal.length > 0);
	}
	squares(e) {
		let t = "", n = /* @__PURE__ */ new Map();
		if (e.last) {
			let t = e.mark ? Ve(e.mark) : "#ffff33";
			n.set(e.last.from, t), n.set(e.last.to, t);
		}
		let r = new Map((e.tints ?? []).map((e) => [e.sq, e.color]));
		for (let e = 0; e < 8; e++) for (let i = 0; i < 8; i++) {
			let a = this.flipped ? "hgfedcba"[i] + (e + 1) : "abcdefgh"[i] + (8 - e), o = (i + e) % 2 == 1;
			t += `<i class="${o ? "dk" : "lt"}">${n.has(a) ? `<b style="background:${n.get(a)}"></b>` : ""}${r.has(a) ? `<b class="ov" style="background:${r.get(a)}"></b>` : ""}${this.sel === a ? "<b style=\"background:#ffff33\"></b>" : ""}${i === 0 ? `<u>${a[1]}</u>` : ""}${e === 7 ? `<s>${a[0]}</s>` : ""}</i>`;
		}
		this.sq.dataset.h !== t && (this.sq.dataset.h = t, this.sq.innerHTML = t);
	}
	move(e, t) {
		let n = /* @__PURE__ */ new Map();
		e.split(" ")[0].split("/").forEach((e, t) => {
			let r = 0;
			for (let i of e) /\d/.test(i) ? r += +i : (n.set("abcdefgh"[r] + (8 - t), (i === i.toUpperCase() ? "w" : "b") + i.toLowerCase()), r++);
		});
		let r = [], i = /* @__PURE__ */ new Map();
		for (let [e, t] of this.pieces) n.get(e) === t.t ? i.set(e, t) : r.push({
			s: e,
			...t
		});
		this.pc.classList.toggle("still", t);
		for (let [e, a] of n) {
			if (i.has(e)) {
				t && this.place(i.get(e).el, e);
				continue;
			}
			let n = -1, o = 99;
			if (r.forEach((t, r) => {
				let i = t.t === a, s = t.t[0] === a[0] && t.t[1] === "p" && /[18]/.test(e) && /[27]/.test(t.s), c = t.t[0] === a[0] && a[1] === "p" && /[18]/.test(t.s) && /[27]/.test(e);
				if (!i && !s && !c) return;
				let l = Math.abs(He(t.s) - He(e)) + Math.abs(Ue(t.s) - Ue(e)) + (i ? 0 : 10);
				l < o && (o = l, n = r);
			}), n >= 0) {
				let [t] = r.splice(n, 1);
				t.el.style.backgroundImage = je[a], t.el.classList.add("mv"), this.place(t.el, e), i.set(e, {
					t: a,
					el: t.el
				});
			} else {
				let n = document.createElement("div");
				n.className = "pc", n.style.backgroundImage = je[a], this.place(n, e), t || n.classList.add("in"), this.pc.append(n), i.set(e, {
					t: a,
					el: n
				});
			}
		}
		for (let e of r) t ? e.el.remove() : (e.el.classList.add("out"), setTimeout(() => e.el.remove(), 180));
		for (let e of i.values()) e.el.classList.contains("mv") && setTimeout(() => e.el.classList.remove("mv"), 230);
		this.pieces = i;
	}
	arrows(e) {
		let t = (e) => {
			let [t, n] = this.xy(e);
			return [t * 100 + 50, n * 100 + 50];
		}, n = "", r = /* @__PURE__ */ new Set();
		for (let i of e) {
			let e = i.from + i.to;
			if (i.from === i.to || r.has(e)) continue;
			r.add(e);
			let [a, o] = t(i.from), [s, c] = t(i.to), l = s - a, u = c - o, d;
			if (Math.abs(l * u) === 2e4) {
				let e = Math.abs(l) > Math.abs(u), t = Math.max(Math.abs(l), Math.abs(u)), n = Math.min(Math.abs(l), Math.abs(u));
				d = [
					[36, -11],
					[t + 11, -11],
					[t + 11, n - 36],
					[t + 26, n - 36],
					[t, n],
					[t - 26, n - 36],
					[t - 11, n - 36],
					[t - 11, 11],
					[36, 11]
				].map(([t, n]) => e ? [a + t * Math.sign(l), o + n * Math.sign(u)] : [a + n * Math.sign(l), o + t * Math.sign(u)]);
			} else {
				let e = Math.hypot(l, u), t = l / e, n = u / e;
				d = [
					[36, -11],
					[e - 36, -11],
					[e - 36, -26],
					[e, 0],
					[e - 36, 26],
					[e - 36, 11],
					[36, 11]
				].map(([e, r]) => [a + e * t - r * n, o + e * n + r * t]);
			}
			n += `<polygon class="ar" fill="${Be[i.tone]}" points="${d.map((e) => e.map((e) => e.toFixed(1)).join(",")).join(" ")}"/>`;
		}
		this.ar.dataset.h !== n && (this.ar.dataset.h = n, this.ar.innerHTML = n);
	}
	pick(e) {
		this.sel = e;
		let t = e ? this.legal.filter((t) => t.from === e) : [];
		this.dots.innerHTML = [...new Map(t.map((e) => [e.to, e])).values()].map((e) => {
			let [t, n] = this.xy(e.to);
			return `<i class="${e.captured ? "cap" : ""}" style="left:${t * 12.5}%;top:${n * 12.5}%"></i>`;
		}).join(""), this.view.fen && this.squares(this.view);
	}
	go(e, t) {
		let n = this.legal.filter((n) => n.from === e && n.to === t);
		return this.pick(null), n.length ? (n[0].promotion ? this.promo(e, t, n[0].color) : this.onMove(e, t), !0) : !1;
	}
	promo(e, t, n) {
		let r = document.createElement("div");
		r.className = "promo";
		let [i, a] = this.xy(t);
		r.innerHTML = `<div style="left:${i * 12.5}%;${a < 4 ? "top:0" : "bottom:0"}">${"qnrb".split("").map((e) => `<button data-p="${e}" aria-label="${{
			q: "Queen",
			n: "Knight",
			r: "Rook",
			b: "Bishop"
		}[e]}" style='background-image:${je[n + e]}'></button>`).join("")}</div>`, r.onpointerdown = (n) => {
			n.stopPropagation();
			let i = n.target.closest("button");
			r.remove(), i ? this.onMove(e, t, i.dataset.p) : this.set({
				...this.view,
				instant: !0
			});
		}, this.el.append(r);
	}
	down(e) {
		if (e.button || !this.legal.length) return;
		let t = this.at(e);
		if (!t) return;
		if (this.sel && this.sel !== t && this.legal.some((e) => e.from === this.sel && e.to === t)) {
			this.go(this.sel, t);
			return;
		}
		let n = this.pieces.get(t);
		if (!n || !this.legal.some((e) => e.from === t)) {
			this.pick(null);
			return;
		}
		let r = this.sel === t;
		this.pick(t), e.preventDefault();
		let i = this.el.getBoundingClientRect(), a = i.width / 8, o = e.clientX, s = e.clientY, c = !1, l = (e) => {
			if (!c && Math.hypot(e.clientX - o, e.clientY - s) < 5) return;
			c = !0, n.el.classList.add("drag");
			let t = e.pointerType === "touch" ? a * .6 : 0;
			n.el.style.transform = `translate(${e.clientX - i.left - a / 2}px,${e.clientY - i.top - a / 2 - t}px)${t ? " scale(1.35)" : ""}`;
		}, u = (e) => {
			if (removeEventListener("pointermove", l), removeEventListener("pointerup", u), removeEventListener("pointercancel", u), n.el.classList.remove("drag"), !c) {
				r && this.pick(null);
				return;
			}
			let i = this.at(e);
			n.el.classList.add("snap"), setTimeout(() => n.el.classList.remove("snap"), 60), i && i !== t && e.type === "pointerup" && this.legal.some((e) => e.from === t && e.to === i) ? (this.place(n.el, i), this.go(t, i)) : this.place(n.el, t);
		};
		addEventListener("pointermove", l), addEventListener("pointerup", u), addEventListener("pointercancel", u);
	}
}, Ge = {
	p: 1,
	n: 3,
	b: 3,
	r: 5,
	q: 9,
	k: 0
};
function Ke(e, t) {
	let n;
	try {
		n = new T(e);
	} catch {
		return 0;
	}
	return qe(n, t);
}
function qe(e, t) {
	let n = e.get(t);
	if (!n || n.color === e.turn()) return 0;
	let r = e.attackers(t, e.turn()).map((t) => ({
		from: t,
		value: Je(e.get(t)?.type ?? "k")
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
		let o = (Ge[n.type] ?? 0) - qe(e, t);
		return e.undo(), Math.max(0, o);
	}
	return 0;
}
function Je(e) {
	return e === "k" ? 100 : Ge[e] ?? 0;
}
//#endregion
//#region src/lib/analysis/side.ts
function Ye(e, t) {
	return t ? t === "w" : e % 2 == 0;
}
//#endregion
//#region src/lib/analysis/classify.ts
function Xe(e) {
	let t = 103.1668 * Math.exp(-.09 * e) - 3.1669;
	return Math.min(100, Math.max(0, t));
}
var Ze = .37, Qe = 1;
function $e(e) {
	if (e.length === 0) return null;
	let t = e.reduce((e, t) => e + Math.max(t.accuracy, Qe) ** Ze, 0);
	return Math.min(100, Math.max(0, (t / e.length) ** (1 / Ze)));
}
function et(e, t) {
	return $e(e.filter((e) => Ye(e.moveIndex, e.color) === (t === "white") && e.classification !== "Book" && e.classification !== "Forced"));
}
function tt(e, t) {
	let n = (e) => Ye(e.moveIndex, e.color) === (t === "white") && e.classification !== "Book" && e.classification !== "Forced", r = (t) => $e(e.filter((e) => n(e) && e.phase === t));
	return {
		opening: r("opening"),
		middlegame: r("middlegame"),
		endgame: r("endgame")
	};
}
function nt(e) {
	return 50 + 50 * (2 / (1 + Math.exp(-.00368208 * e)) - 1);
}
function rt(e) {
	return e.cp === null ? e.mate === null ? 0 : e.mate > 0 ? 1e4 : -1e4 : e.cp;
}
var it = 80, at = 55, ot = 10, st = 45, O = 1, ct = 20, lt = 20;
function ut(e) {
	let t = e.split(" ")[0], n = 0;
	for (let e of t) {
		let t = e.toLowerCase();
		(t === "n" || t === "b" || t === "r" || t === "q") && (n += Ge[t]);
	}
	return n;
}
function k(e, t, n) {
	let r = e.get(t);
	if (!r) return !1;
	let i = r.color === "w" ? "b" : "w", a = e.attackers(t, r.color), o = e.attackers(t, i).filter((t) => a.length === 0 || e.get(t)?.type !== "k").filter((r) => !n || dt(e, r, t));
	if (o.length === 0) return !1;
	let s = Ge[r.type] ?? 0;
	return o.some((t) => (Ge[e.get(t)?.type ?? "k"] ?? 0) < s) ? !0 : o.length > a.length;
}
function dt(e, t, n) {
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
function A(e) {
	if (!e.color || !e.before || !e.after || e.piece === "k" || e.piece === "p") return [];
	try {
		let t = new T(e.after), n = Ge[e.piece] ?? 0;
		if (e.captured && (Ge[e.captured] ?? 0) >= n || !k(t, e.to, !0)) return [];
		let r = new T(e.before);
		for (let i of r.board()) for (let a of i) if (!(!a || a.color !== e.color || a.square === e.from || a.type === "k" || a.type === "p") && !((Ge[a.type] ?? 0) < n) && k(r, a.square, !1) && !k(t, a.square, !0)) return [];
		return [e.to];
	} catch {
		return [];
	}
}
function ft(e) {
	return A(e).length > 0;
}
function pt(e, t) {
	if (!t?.before || !e.color || !e.before || !e.after || e.captured || e.piece === "k" || e.piece === "p") return [];
	try {
		let n = new T(e.after);
		if (n.isCheck()) return [];
		let r = new T(e.before), i = new T(t.before);
		return n.board().flat().filter((t) => t != null && t.color === e.color && t.square !== e.to && t.type !== "k" && t.type !== "p").map((e) => e.square).filter((t) => n.attackers(t, e.color).length === 0 && k(n, t, !0) && k(r, t, !1) && !k(i, t, !1));
	} catch {
		return [];
	}
}
function mt(e, t) {
	let n = 0;
	for (let r of e.split(" ")[0]) {
		let e = Ge[r.toLowerCase()];
		e != null && (n += (r === r.toLowerCase() ? "b" : "w") === t ? e : -e);
	}
	return n;
}
function ht(e, t, n) {
	if (!t || n.length === 0 || !e.color || !e.before || !e.after) return !1;
	try {
		let r = new T(e.after), [i, a, o] = t.split(" "), s = r.move(i);
		if (!s.captured || !n.includes(s.to) || (a && r.move(a), mt(r.fen(), e.color) < mt(e.before, e.color))) return !1;
		let c = o ? r.move(o).captured : void 0;
		return c == null || c === "p";
	} catch {
		return !1;
	}
}
function gt(e) {
	if (!e.after || !e.piece || !e.color) return !1;
	let t = Ge[e.piece] ?? 0;
	try {
		let n = new T(e.after), r = e.color === "w" ? "b" : "w";
		for (let i of n.board()) for (let a of i) if (!(!a || a.color !== e.color || a.square === e.to) && !((Ge[a.type] ?? 0) <= t) && n.isAttacked(a.square, r) && !n.isAttacked(a.square, e.color)) return !0;
		return !1;
	} catch {
		return !1;
	}
}
function j(e) {
	if (!e.before) return !1;
	try {
		return new T(e.before).moves().length === 1;
	} catch {
		return !1;
	}
}
var _t = 1600, vt = 2e3, yt = {
	brilliantLossMax: 2,
	greatNearBestLossMax: 1.5,
	greatHeldLossMax: Infinity,
	greatRefutationGapMin: 15,
	greatRefutationWinPctMin: 0,
	greatOnlyMoveGapMin: 30,
	greatOnlyMoveWinPctMin: 0,
	greatOnlyMoveSecondMax: 50
}, bt = {
	brilliantLossMax: 3,
	greatNearBestLossMax: 2.5,
	greatHeldLossMax: 2.5,
	greatRefutationGapMin: 5,
	greatRefutationWinPctMin: 40,
	greatOnlyMoveGapMin: 12,
	greatOnlyMoveWinPctMin: 55,
	greatOnlyMoveSecondMax: 100
}, xt = {
	brilliantLossMax: 1,
	greatNearBestLossMax: 1,
	greatHeldLossMax: Infinity,
	greatRefutationGapMin: 15,
	greatRefutationWinPctMin: 0,
	greatOnlyMoveGapMin: 35,
	greatOnlyMoveWinPctMin: 0,
	greatOnlyMoveSecondMax: 50
};
function St(e) {
	return e == null ? yt : e < _t ? bt : e > vt ? xt : yt;
}
var Ct = 50, wt = 85, Tt = 5, Et = 620;
function Dt(e, t, n, r, i, a, o, s, c, l = !1, u = !1, d = !1, f = !1, p = !1) {
	let m = r == null ? void 0 : r - e, h = St(c), g = !l && n != null && r != null && m != null && e <= h.brilliantLossMax && m >= 50 && !u && !n.promotion && (p || ft(n)) && !gt(n), _ = !f && t && e <= h.greatHeldLossMax && i != null && r != null, v = _ && d && nt(i) >= Math.max(h.greatRefutationGapMin, h.greatRefutationWinPctMin), y = _ && r < wt && nt(i) >= Math.max(h.greatOnlyMoveGapMin, h.greatOnlyMoveWinPctMin), b = g || v || y, x = (e) => ({
		classification: e,
		secondLineMatters: b
	});
	if (g && !(a != null && a >= Et && a < 1e4)) return x("Brilliant");
	if (v && a != null) {
		let e = nt(i) - nt(a);
		if (e >= h.greatRefutationGapMin && (r < 90 || e >= Ct)) return x("Great");
	}
	if (y && a != null && nt(i) - nt(a) >= h.greatOnlyMoveGapMin && nt(a) < h.greatOnlyMoveSecondMax) return x("Great");
	let S = e <= h.greatNearBestLossMax;
	return !f && S && r != null && s != null && (r < 50 && s >= 50 && s - r >= Tt || r <= 55 && s >= 75) ? x("Great") : x(t ? "Best" : r != null && m != null && r >= it && m <= at && (o == null || o < it) || d && e > ot && r != null && r >= st && o != null && o < it && s != null && s > O ? "Miss" : e <= 2 ? "Excellent" : e <= 5 ? "Good" : e <= 10 ? "Inaccuracy" : e <= 20 ? "Mistake" : "Blunder");
}
function Ot(e, t, n = 0, r, i) {
	return At(e, t, n, r, i, null);
}
function kt(e, t, n, r) {
	let i = /* @__PURE__ */ new Set();
	return {
		analyses: At(e, t, 0, n, r, i),
		sensitivePlies: i
	};
}
function At(e, t, n, r, i, a) {
	let o = [], s = /* @__PURE__ */ new Map(), c = Math.max(n, ct), l = !1;
	for (let u = 0; u < e.length; u++) {
		!l && e[u].after && ut(e[u].after) <= lt && (l = !0);
		let d = u < c ? "opening" : l ? "endgame" : "middlegame", f = u < n, p = e[u].color;
		if (!f && j(e[u])) {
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
		let g = Ye(u, p), _ = g ? rt(m) : -rt(m), v = g ? rt(h) : -rt(h), y = Math.max(0, nt(_) - nt(v)), b = nt(v), x = m.bestMoveSan !== null && e[u].san === m.bestMoveSan, S = m.secondBestCp === null ? null : g ? m.secondBestCp : -m.secondBestCp, ee = u > 0 ? t[u - 1] : null, te = ee ? g ? rt(ee) : -rt(ee) : null, C = te == null ? void 0 : nt(te), ne = g ? r : i, re = A(e[u]), ie = re.length === 0 && x ? pt(e[u], e[u - 1]) : [], ae = [...re, ...ie], oe = ht(e[u], h.pv, ae), se = rt(m) * (g ? 1 : -1) >= 1e4 && rt(h) * (g ? 1 : -1) < 1e4, ce = s.get(u - 1), le = ce === "Mistake" || ce === "Blunder" || ce === "Miss", ue = u > 0 ? e[u - 1] : void 0, de = e[u].captured, fe = !!(ue?.captured && de && ue.to === e[u].to && Ge[de] <= Ge[ue.captured]), { classification: pe, secondLineMatters: me } = Dt(y, x, e[u], nt(_), _, S, C, b, ne, a == null && s.get(u - 2) === "Brilliant" || se, oe, le, fe, ie.length > 0);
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
			accuracy: Xe(y),
			winPctAfterRaw: b,
			phase: d
		});
	}
	return o;
}
//#endregion
//#region src/app/coach.ts
var M = {
	p: "pawn",
	n: "knight",
	b: "bishop",
	r: "rook",
	q: "queen",
	k: "king"
}, jt = (e) => e.charCodeAt(0) - 97, Mt = (e) => e[1] - 1, Nt = (e, t) => e < 0 || e > 7 || t < 0 || t > 7 ? null : "abcdefgh"[e] + (t + 1), Pt = (e) => e === "w" ? "b" : "w", Ft = (e) => e === "k" ? 100 : Ge[e] ?? 0, It = [
	"d4",
	"e4",
	"d5",
	"e5"
], Lt = () => ({
	arrows: [],
	squares: []
}), Rt = (e, t) => e[(t * 7919 >>> 3) % e.length], zt = (e) => e.cp ?? (e.mate ? Math.sign(e.mate) * 1e4 : 0);
function Bt(e, t) {
	let n = e.split(" ");
	return n[1] = t, n[3] = "-", n.join(" ");
}
var Vt = (e) => {
	try {
		return new T(e);
	} catch {
		return null;
	}
};
function Ht(e, t) {
	let n = [], r = e.color, i = Pt(r), a = e.promotion ?? e.piece, o = M[e.piece], s = e.to, c = e.from, l = Vt(e.after), u = Vt(e.before);
	if (!l || !u) return n;
	let d = (e, t, r, i, a, ...o) => n.push({
		kind: e,
		theme: t,
		weight: r,
		to: i,
		hint: {
			...Lt(),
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
	let _ = l.board().flat().filter((e) => e && e.color === i && l.attackers(e.square, r).includes(s)), v = Ke(e.after, s) <= 0, y = _.filter((e) => e.type === "k" || Ft(e.type) > Ft(a) || !l.attackers(e.square, i).length && e.type !== "p");
	if (v && y.length >= 2) {
		let e = [...y].sort((e, t) => Ft(t.type) - Ft(e.type)).slice(0, 2).map((e) => M[e.type]), t = e[0] === e[1] ? `both ${e[0]}s` : `the ${e[0]} and ${e[1]}`, n = y.map((e) => f(s, e.square));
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
	if (e.promotion && d("promote", "endgame", 88, "promote the pawn", {}, [`The pawn makes it all the way and becomes a ${M[e.promotion]}!`], [`Promotion! A brand new ${M[e.promotion]} joins the board.`]), e.captured) {
		let n = t && t.captured && t.to === s, r = Ft(e.captured) - Math.max(0, Ke(e.after, s)), i = M[e.captured];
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
			let a = Nt(jt(s) + e * i, Mt(s) + t * i);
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
				if ((o.type === "k" || o.type === "q" && Ft(n.t) < 9) && v) {
					let e = [f(s, a)];
					d("pin", "pin", 66, `pin the ${M[n.t]}`, { arrows: e }, [
						"This ",
						p("pins", e, [n.sq]),
						` the ${M[n.t]} to the ${M[o.type]}.`
					], [
						`The ${M[n.t]} is `,
						p("pinned", e, [n.sq]),
						`: moving it would expose the ${M[o.type]}.`
					]);
				}
				break;
			}
		}
	}
	for (let e of u.board().flat()) if (e && e.color === r && "brq".includes(e.type) && e.square !== c) {
		for (let t of l.board().flat()) if (t && t.color === i && (t.type === "k" || Ft(t.type) > Ft(e.type)) && l.attackers(t.square, r).includes(e.square) && !u.attackers(t.square, r).includes(e.square)) {
			let n = [f(e.square, t.square)];
			d("discover", "fork", 72, `uncover an attack on the ${M[t.type]}`, { arrows: n }, [
				`Moving the ${o} `,
				p("uncovers an attack", n, [e.square]),
				` on the ${M[t.type]}.`
			]);
			break;
		}
	}
	l.isCheck() && !n.some((e) => e.weight > 65) && d("check", "king", 50, "give check", {}, ["Check! The king has to respond right away."], ["Giving check keeps the initiative."], ["A check that forces the opponent's hand."]);
	let b = y.filter((e) => e.type !== "k").sort((e, t) => Ft(t.type) - Ft(e.type))[0];
	if (v && y.length === 1 && b) {
		let e = [f(s, b.square)];
		d("attack", "position", 58, `attack the ${M[b.type]}`, { arrows: e }, [
			"This attacks the ",
			p(M[b.type], e, [b.square]),
			", which now has to move or be defended."
		], [
			"Going after the ",
			p(M[b.type], e, [b.square]),
			` on ${b.square}.`
		]);
	}
	if (!e.captured && Ke(Bt(e.before, i), c) >= 2 && v) d("escape", "position", 60, `move the ${o} to safety`, {}, [`The ${o} was under attack, so it steps to safety.`], [`Getting the ${o} out of danger.`]);
	else for (let t of l.board().flat()) if (t && t.color === r && t.square !== s && t.type !== "k" && Ke(Bt(e.before, i), t.square) >= 1 && Ke(e.after, t.square) <= 0) {
		let e = l.attackers(t.square, r).includes(s) ? [f(s, t.square)] : [];
		d("defend", "position", 55, `protect the ${M[t.type]}`, { arrows: e }, [
			"This ",
			p("protects", e, [t.square]),
			` the ${M[t.type]} on ${t.square}.`
		], [
			`Good awareness! The ${M[t.type]} on ${t.square} needed `,
			p("defending", e, [t.square]),
			"."
		]);
		break;
	}
	if (/^O-O/.test(e.san) && d("castle", "king", 65, "castle and get the king safe", { squares: [{
		sq: s,
		tone: "orange"
	}] }, ["Castling tucks the king away and brings the rook into the game."], ["The king is safe, and the rook is ready to join in."], ["King safety first. Now the rook can help too."]), (e.piece === "n" || e.piece === "b") && c[1] === h && "bcfg".includes(c[0]) && s[1] !== h && !e.captured) {
		let t = It.filter((e) => l.attackers(e, r).includes(s)), n = t.slice(0, 2).map((e) => f(s, e));
		if (e.piece === "b" && /^[bg][27]$/.test(s)) {
			let e = Nt(s[0] === "b" ? 4 : 3, r === "w" ? 4 : 3);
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
		let t = jt(s), n = Mt(s), a = r === "w" ? 1 : -1, o = !0;
		for (let e = n + a; e >= 0 && e < 8; e += a) for (let n of [
			t - 1,
			t,
			t + 1
		]) {
			let r = Nt(n, e), a = r && l.get(r);
			a && a.type === "p" && (a.color === i || n === t) && (o = !1);
		}
		o && g > 30 && d("passed", "endgame", 57, "push the passed pawn", { arrows: [f(s, Nt(t, r === "w" ? 7 : 0))] }, [
			"The ",
			p("passed pawn", [f(s, Nt(t, r === "w" ? 7 : 0))], [s]),
			" marches forward. No enemy pawn can stop it."
		], ["Pushing the passed pawn makes the opponent keep an eye on it."]), It.includes(s) && g < 30 && !e.captured && d("center", "opening", 46, "claim space in the center", { squares: [{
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
		]].some(([, e, t]) => jt(c) >= e && jt(c) <= t) && g < 24, m = r === "w" ? 0 : 7, h = null;
		for (let e of [2, 5]) {
			let t = Nt(e, m), n = l.get(t);
			n?.type === "b" && n.color === r && Math.abs(jt(c) - e) === 1 && Mt(c) === (r === "w" ? 1 : 6) && (h = t);
		}
		u && h && d("openb", "opening", 38, "prepare a bishop for development", {}, [
			"Opening the ",
			p("diagonal", [f(h, Nt(jt(h) + (jt(c) - jt(h)) * 3, r === "w" ? 3 : 4))], [h]),
			" so the bishop can be developed."
		], ["The bishop can now get to an active square."]), (/^[ah][36]$/.test(s) || /^[gh][36]$/.test(s)) && d("luft", "position", 30, "make a useful pawn move", {}, [`A small pawn move that takes away ${/^[ah]/.test(s) ? s[0] === "a" ? "b" : "g" : "h"}${r === "w" ? 4 : 5} from the opponent's pieces.`]);
	}
	if (e.piece === "r") {
		let e = [...Array(8).keys()].some((e) => {
			let t = l.get(Nt(jt(s), e));
			return t?.type === "p" && t.color === r;
		}), t = [...Array(8).keys()].some((e) => l.get(Nt(jt(s), e))?.type === "p");
		Mt(s) === (r === "w" ? 6 : 1) ? d("seventh", "position", 52, "bring the rook to the seventh rank", {}, [
			"A rook on the ",
			p("seventh rank", [], [s]),
			" ties the opponent down."
		]) : !e && jt(c) !== jt(s) && d("file", "position", 44, `put the rook on the ${t ? "half-open" : "open"} file`, { arrows: [f(s, Nt(jt(s), r === "w" ? 6 : 1))] }, [
			"The rook takes over the ",
			p(t ? "half-open file" : "open file", [f(s, Nt(jt(s), r === "w" ? 6 : 1))]),
			". Rooks love open lines."
		]);
	}
	if (e.piece === "k" && m) {
		let e = (e) => Math.max(Math.abs(jt(e) - 3.5), Math.abs(Mt(e) - 3.5));
		e(s) < e(c) && d("king", "endgame", 42, "activate the king", {}, ["In the endgame the king is a fighting piece. Bring it to the center!"], ["The king heads toward the action."]);
	}
	return e.piece === "n" && !e.captured && c[1] !== h && "cdef".includes(s[0]) && "3456".includes(s[1]) && v && d("outpost", "position", 34, "centralize the knight", {}, ["The knight is at its best near the center, where it reaches the most squares."]), d("improve", "position", 10, `bring the ${o} to ${s}`, {}, [`Finding a better square for the ${o}.`], [`The ${o} gets a little more active.`], ["A steady move that keeps everything under control."]), n.sort((e, t) => t.weight - e.weight);
}
var Ut = (e, t) => {
	if (!t) return null;
	try {
		return new T(e).move(t);
	} catch {
		return null;
	}
}, Wt = Ut, Gt = (e) => e?.pv?.split(" ").filter(Boolean) ?? [];
function Kt(e, t) {
	let n = Vt(e);
	if (!n) return 0;
	let r = n.turn(), i = () => n.board().flat().reduce((e, t) => e + (t && t.type !== "k" ? (t.color === r ? 1 : -1) * Ft(t.type) : 0), 0), a = i(), o = 0;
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
var qt = (e) => e >= 8 ? "the queen" : e >= 5 ? "a rook" : e >= 3 ? "a piece" : e >= 2 ? "two pawns" : "a pawn";
function Jt(e) {
	let { m: t, cls: n, before: r, after: i, best: a, seed: o, you: s } = e, c = t.color, l = c === "w" ? 1 : -1, u = s === c, d = u ? "your" : "the", f = s ? u ? "your opponent" : "you" : c === "w" ? "Black" : "White", p = f[0].toUpperCase() + f.slice(1), m = Ht(t, e.prev)[0], h = (e, t = Lt(), n = "Show Moves", r = null) => ({
		toks: e,
		hint: t,
		show: n,
		theme: r
	}), g = (e, t = 0) => e.ing[(o + t) % e.ing.length], _ = (e) => e ? h(g(e), e.hint, e.kind === "fork" ? "Show Fork" : e.kind === "mate" ? "Show Checkmate" : "Show Idea", e.theme) : h([]);
	if (e.last && !e.tried) {
		let t = e.last.result, n = t === "1-0" ? "w" : t === "0-1" ? "b" : null;
		if (s && n === s) return h([Rt([
			"A win is a win! What a way to bring it home.",
			"Victory! You saw this one through to the end.",
			"Nicely finished. Enjoy that one!"
		], o)]);
		if (s && n) return h([Rt([
			"Tough one, but every loss teaches something. You know what to work on now.",
			"Not your day, but there is plenty here to learn from.",
			"That one got away. Next time you will be ready for it."
		], o)]);
		if (t === "1/2-1/2") return h(["A draw! Both sides held their ground."]);
		if (n) return h([`${n === "w" ? "White" : "Black"} takes the game.`]);
	}
	if (n === "Book") {
		let t = e.opening?.split(":")[0];
		return e.lastBook && e.opening ? h([Rt([`This is the ${e.opening}. From here on, you're on your own.`, `That's the last book move: the ${e.opening}.`], o)], m?.hint) : t && e.ply > 1 ? h([Rt([
			`The ${t} can branch in many directions from here.`,
			`A well-known move in the ${t}.`,
			`Still in theory: this is the ${t}.`
		], o)], m?.hint) : _(m);
	}
	if (n === "Forced") return h([i && i.mate && Math.sign(i.mate) !== l ? "The only legal move, and it won't be enough." : "There was no choice here: this is the only legal move."]);
	let v = a && a.san !== t.san ? Ht(a, e.prev)[0] : null, y = v && a ? [
		Rt([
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
	] : [], b = r ? nt(l * zt(r)) : 50, x = i ? nt(l * zt(i)) : 50, S = i ? Ut(t.after, i.bestMoveSan) : null, ee = S ? [{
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
				e === 1 ? "! It was right there." : ". The king had no way out."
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
		let s = r ? Kt(t.before, Gt(r)) : 0;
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
					].includes(v.kind) ? v.to : `win ${qt(s)}`,
					h: e
				},
				"."
			], e, v.kind === "fork" ? "Show Fork" : "Show Miss", v.kind === "fork" ? "fork" : "material");
		}
		if (S) {
			let e = Ht(S, t)[0], n = Kt(t.after, Gt(i)), r = {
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
				`. ${p} can attack two pieces at once.`,
				...y
			], r, "Show Fork", "fork");
			if (S.captured && S.to === t.to && !t.captured && Ke(t.after, t.to) >= 2) return h([
				`This puts ${d} `,
				{
					t: M[t.promotion ?? t.piece],
					h: {
						arrows: ee,
						squares: [{
							sq: t.to,
							tone: "red"
						}]
					}
				},
				" on a square where it can simply be taken.",
				...y
			], r, "Show Lost Piece", "hanging");
			if (S.captured && Ke(t.after, S.to) >= 2) return h([
				`This leaves ${d} `,
				{
					t: `${M[S.captured]} on ${S.to}`,
					h: {
						arrows: ee,
						squares: [{
							sq: S.to,
							tone: "red"
						}]
					}
				},
				Ke(Bt(t.before, Pt(c)), S.to) >= 2 ? " hanging. It was already under attack." : " without enough protection.",
				...y
			], r, "Show Lost Piece", "hanging");
			if (n >= 1.5) return h([
				`After this, ${f} can `,
				{
					t: `win ${qt(n)}`,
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
					t: `win ${qt(s)}`,
					h: e
				},
				" here."
			], e, "Show Miss", "material");
		}
		return t.piece === "q" && e.ply < 16 && !t.captured ? h(["The queen comes out early here, and she can be chased around while the other pieces wait.", ...y], Lt(), "Show Moves", "opening") : t.piece === "k" && e.ply < 30 && !/^O-O/.test(t.san) && /[kq]/i.test(t.before.split(" ")[2]) ? h(["Moving the king gives up castling, so it stays in the middle where it is easier to attack.", ...y], Lt(), "Show Moves", "king") : h([Rt(b > 66 && x <= 60 ? [`This lets ${u ? "your" : "the"} advantage slip.`, "Most of the advantage is gone after this."] : x < 34 && b >= 40 ? [`This hands ${f} the better position.`, `Now ${f} can take over.`] : n === "Inaccuracy" ? [
			"Not a disaster, but there was something better.",
			"This is a little slow.",
			"Playable, though it misses the point of the position.",
			`The ${M[t.piece]} could do more elsewhere.`
		] : [
			"This lets the other side get comfortable.",
			"The position needed something more active here.",
			"This move spends time without solving the main problem.",
			`The ${M[t.piece]} has less to do on ${t.to}.`
		], o), ...y], v && a ? {
			arrows: [{
				from: a.from,
				to: a.to,
				tone: "green"
			}],
			squares: []
		} : Lt(), "Show Moves", e.ply < 20 ? "opening" : "position");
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
	let te = i?.mate && Math.sign(i.mate) !== l ? [` ${p} still ${f === "you" ? "have" : "has"} a forced checkmate, though.`] : [];
	if (n === "Brilliant") return h([Rt([
		"Wow! Giving up material like this takes real vision. ",
		"What a find! ",
		"Outstanding! Few players would even consider this. "
	], o), ...m && m.kind !== "improve" ? g(m) : ["The sacrifice works because the attack is worth more."]], m?.hint, "Show Follow-Up", m?.theme ?? "material");
	if (n === "Great") return h([Rt([
		"The only move that works here! ",
		"Great find! Everything else was worse. ",
		"Sharp eye! "
	], o), ...m && m.kind !== "improve" ? g(m) : []], m?.hint, "Show Follow-Up", m?.theme ?? null);
	if (n === "Tricky") return h([`Sneaky! ${p} now ${f === "you" ? "have" : "has"} only one good answer, and it isn't easy to spot. `, ...m && m.weight > 45 ? g(m) : []], m?.hint, "Show Idea", m?.theme ?? null);
	if (n === "Good" && v && m?.kind === "improve") return h(["A reasonable move.", ...y], Lt(), "Show Moves", "position");
	let C = _(m);
	return {
		...C,
		toks: [...C.toks, ...te]
	};
}
function Yt(e, t) {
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
var Xt = /chess\.com\/(?:[a-z]{2}\/)?(?:analysis\/)?game\/(?:(live|daily)\/)?(\d+)/i, Zt = /([\w-]{3,25})\s+\S+\s+([\w-]{3,25})\s+-\s+https?:\/\//;
function Qt(e) {
	return /^\[\w+\s+"/.test(e) || /\b1\.\s*[a-hNBRQKO]/.test(e);
}
function $t(e) {
	let t = e.trim();
	if (Qt(t)) return null;
	if (/^\d{6,}$/.test(t)) return {
		id: t,
		type: null,
		usernames: []
	};
	let n = t.match(Xt);
	if (!n) return null;
	let r = t.match(Zt);
	return {
		id: n[2],
		type: n[1]?.toLowerCase() ?? null,
		usernames: r ? [r[1], r[2]] : []
	};
}
async function en(e, t) {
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
var tn = class extends Error {};
async function nn(e, { fresh: t = !1 } = {}) {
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
		let t = new tn("Could not reach chess.com. Check your internet connection or try again in a few minutes.");
		if (o.length < a.length) throw t;
		if (o.every((e) => e === null)) {
			let n = await fetch(i).catch(() => {
				throw t;
			});
			if (n.status === 404) throw new tn(`chess.com has no player named “${e}”.`);
			if (!n.ok) throw t;
		}
	}
	return s.filter((e) => typeof e.pgn == "string" && e.pgn.length > 10).sort((e, t) => t.end_time - e.end_time).slice(0, 20);
}
async function rn(e, t) {
	let n = [...e.usernames, t ?? ""].map((e) => e.trim()).filter((e, t, n) => e && n.findIndex((t) => t.toLowerCase() === e.toLowerCase()) === t);
	for (let t of n) {
		let n = await en(e.id, t);
		if (n) return n;
	}
	return null;
}
//#endregion
//#region src/lib/pgn.ts
var an = /(\[\s*\w+\s*"(?:\\.|[^"\\\r\n])*"\s*\])|\{[^}]*\}|;[^\r\n]*|^%[^\r\n]*/gm, on = "";
function sn(e) {
	let t = new T();
	t.loadPgn(ln(e));
	for (let [e, n] of Object.entries(t.getHeaders())) n.includes(on) && t.setHeader(e, n.replaceAll(on, "\""));
	return t;
}
function cn(e) {
	return e && e !== "?" ? e : void 0;
}
function ln(e) {
	return e.trim().replace(an, (e, t) => t?.replace(/\\(["\\])/g, (e, t) => t === "\"" ? on : t) ?? " ").replace(/\s+/g, " ").trim();
}
function un(e) {
	let t = ln(e).replace(/\[\s*\w+\s*"[^"]*"\s*\]/g, "[]");
	return /(?:\d\s*\.|1-0|0-1|1\/2-1\/2|\*)[^[\]]*\[\]/.test(t) || /(?:1-0|0-1|1\/2-1\/2|\*)\s+\d+\s*\./.test(t);
}
var dn = /^([pnbrqk1-8]+\/){7}[pnbrqk1-8]+(\s|$)/i;
function fn(e, t) {
	let n = e.trim();
	if (Qt(n)) {
		if (un(n)) return "This PGN contains several games. Only one game can be loaded at a time.";
		let e = String(t).match(/Invalid move in PGN: (\S+)/)?.[1];
		return e ? `This PGN contains a move that is not possible: ${e}` : "This PGN could not be read. Check that it was copied completely.";
	}
	return /https?:\/\/|www\.|chess\.com\//i.test(n) ? "This link does not lead to a chess.com game. For games from other sites, paste the PGN." : dn.test(n) ? "This is a single position (FEN). Paste the PGN of the whole game." : "This is not a PGN or a chess.com game link.";
}
//#endregion
//#region src/lib/analysis/clocks.ts
function pn(e) {
	if (!e) return null;
	let t = e.match(/^(\d+)(?:\+(\d+))?$/);
	return t ? {
		initialSeconds: parseInt(t[1], 10),
		incrementSeconds: t[2] ? parseInt(t[2], 10) : 0
	} : null;
}
function mn(e) {
	let t = e.split(":");
	return t.length === 0 || t.some((e) => e === "" || Number.isNaN(Number(e))) ? null : t.reduce((e, t) => e * 60 + Number(t), 0);
}
function hn(e) {
	let t = /\{[^}]*\[%clk\s+([\d:.]+)\][^}]*\}/g, n = [], r;
	for (; (r = t.exec(e)) !== null;) n.push(mn(r[1]));
	return n;
}
function gn(e, t) {
	return e.map((n, r) => {
		if (n === null) return null;
		let i = r >= 2 ? e[r - 2] : t?.initialSeconds ?? null;
		if (i === null) return null;
		let a = i - n + (t?.incrementSeconds ?? 0);
		return a >= 0 ? a : null;
	});
}
function _n(e) {
	let t = Math.round(e);
	return `${Math.floor(t / 60)}:${(t % 60).toString().padStart(2, "0")}`;
}
function vn(e) {
	let t = Math.max(0, Math.round(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
	return n > 0 ? `${n}:${r.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}` : `${r}:${i.toString().padStart(2, "0")}`;
}
//#endregion
//#region src/lib/analysis/puzzles.ts
var yn = /* @__PURE__ */ new Set([
	"Mistake",
	"Miss",
	"Blunder"
]);
//#endregion
//#region src/lib/analysis/candidates.ts
function bn(e, t, n, r) {
	let { analyses: i, sensitivePlies: a } = kt(e, t, n, r);
	for (let e of i) yn.has(e.classification) && a.add(e.moveIndex);
	return [...a].sort((e, t) => e - t);
}
//#endregion
//#region src/lib/analysis/gameRating.ts
var xn = [
	[200, 65.7],
	[600, 70.4],
	[1e3, 73.6],
	[1400, 76.8],
	[1800, 79.8],
	[2200, 83.2],
	[2600, 86],
	[3e3, 88]
], Sn = [
	[200, 18],
	[600, 15.1],
	[1e3, 12.3],
	[1400, 11.5],
	[1800, 11],
	[2200, 9.6],
	[2600, 7.5],
	[3e3, 7.4]
], Cn = .008, wn = 30, Tn = 725, En = 105, Dn = 900, On = [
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
function kn(e, t) {
	if (t <= e[0][0]) return e[0][1];
	for (let n = 0; n < e.length - 1; n++) {
		let [r, i] = e[n], [a, o] = e[n + 1];
		if (t <= a) return i + (t - r) / (a - r) * (o - i);
	}
	return e[e.length - 1][1];
}
function An(e) {
	return kn(xn, e);
}
function jn(e, t) {
	let n = kn(Sn, e) * Math.sqrt(wn / Math.max(1, t)), r = Tn ** 2;
	return r * Cn / (r * Cn ** 2 + n ** 2);
}
var Mn = {
	Blunder: -40,
	Miss: -30,
	Mistake: -20,
	Brilliant: 30,
	Great: 15
}, Nn = 100, Pn = 4e3, Fn = 50;
function In(e) {
	let { analyses: t, player: n, accuracy: r, playerElo: i, opponentElo: a } = e;
	if (r == null) return null;
	let o = t.filter((e) => Ye(e.moveIndex, e.color) === (n === "white") && e.classification !== "Book" && e.classification !== "Forced"), s = i ?? a, c;
	if (s != null) {
		let e = jn(s, o.length) * (r - An(s));
		c = s + En + Dn * Math.tanh(e / Dn);
	} else {
		let e = 0;
		if (o.length > 0) {
			let t = 0;
			for (let e of o) t += Mn[e.classification] ?? 0;
			e = t / o.length;
		}
		c = kn(On, r) + e;
	}
	return c = Math.min(Pn, Math.max(Nn, c)), Math.round(c / Fn) * Fn;
}
//#endregion
//#region src/lib/analysis/summary.ts
var Ln = [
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
function Rn(e, t) {
	let n = Object.fromEntries(Ln.map((e) => [e, 0])), r = (e) => Ye(e.moveIndex, e.color) === (t === "white");
	for (let t of e) r(t) && n[t.classification]++;
	return n;
}
var zn = 95, Bn = 90, Vn = 75, Hn = 60, Un = 45;
function Wn(e) {
	return e == null ? null : e >= zn ? "Great" : e >= Bn ? "Excellent" : e >= Vn ? "Good" : e >= Hn ? "Inaccuracy" : e >= Un ? "Mistake" : "Blunder";
}
function Gn(e, t, n = {}) {
	let r = et(e, t), i = tt(e, t), a = In({
		analyses: e,
		player: t,
		accuracy: r,
		...n
	});
	return {
		accuracy: r,
		phaseAccuracy: i,
		phaseGrades: {
			opening: Wn(i.opening),
			middlegame: Wn(i.middlegame),
			endgame: Wn(i.endgame)
		},
		classificationCounts: Rn(e, t),
		gameRating: a
	};
}
//#endregion
//#region src/lib/engine/uci.ts
function Kn(e, t) {
	if (!e.startsWith("info") || !e.includes(" score ")) return null;
	let n = e.match(/multipv (\d+)/), r = n ? parseInt(n[1], 10) : 1, i = e.match(/score cp (-?\d+)/), a = e.match(/score mate (-?\d+)/), o = i ? parseInt(i[1], 10) : null, s = a ? parseInt(a[1], 10) : null, c = o === null ? s === null ? null : (t ? -1 : 1) * (s > 0 ? 1e4 : -1e4) : t ? -o : o, l = s !== null && s !== 0 ? t ? -s : s : null, u = e.match(/ pv (.+)$/);
	return {
		multipvIdx: r,
		cp: c,
		mate: l,
		pvUci: u ? u[1].trim().split(" ") : []
	};
}
function qn(e, t) {
	if (!t || t === "(none)" || !e) return null;
	try {
		return new T(e).move({
			from: t.slice(0, 2),
			to: t.slice(2, 4),
			promotion: t[4] ?? void 0
		})?.san ?? null;
	} catch {
		return null;
	}
}
function Jn(e, t) {
	let n = new T(e), r = [];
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
function Yn(e) {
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
function Xn(e, t) {
	let n = Kn(t, e.fen.split(" ")[1] === "b");
	n && (n.multipvIdx === 1 ? (e.cp = n.cp, e.mate = n.mate, n.pvUci.length > 0 && (e.pv = n.pvUci.slice(0, 10))) : n.multipvIdx === 2 && n.cp !== null ? (e.secondCp = n.cp, n.pvUci.length > 0 && (e.secondUci = n.pvUci[0])) : n.multipvIdx === 3 && n.cp !== null && (e.thirdCp = n.cp, n.pvUci.length > 0 && (e.thirdUci = n.pvUci[0])));
}
function Zn(e, t) {
	let n = t.split(" ")[1];
	return {
		cp: e.cp,
		mate: e.mate,
		bestMoveSan: qn(e.fen, n),
		pv: e.pv.length > 0 ? Jn(e.fen, e.pv) : null,
		secondBestCp: e.secondCp,
		secondBestMoveSan: qn(e.fen, e.secondUci),
		thirdBestCp: e.thirdCp,
		thirdBestMoveSan: qn(e.fen, e.thirdUci)
	};
}
var Qn = ["setoption name MultiPV value 1", "setoption name Hash value 8"], $n = {
	12: 7e3,
	15: 1e4,
	18: 2e4
};
function er(e) {
	return $n[e] ?? 1e4;
}
function tr(e, t, n, r) {
	let i = r && r.length > 0 ? ` searchmoves ${r.join(" ")}` : "";
	return [
		"ucinewgame",
		`position fen ${e}`,
		`go depth ${t} movetime ${n}${i}`
	];
}
function nr(e, t) {
	if (!t) return [];
	try {
		return new T(e).moves({ verbose: !0 }).filter((e) => e.san !== t).map((e) => e.lan);
	} catch {
		return [];
	}
}
var rr = 1e4;
function ir(e, t, n) {
	return t === null || Math.abs(n) >= rr ? n : e.split(" ")[1] === "b" ? Math.max(n, t) : Math.min(n, t);
}
function ar(e, t, n) {
	return !n || n.cp === null || n.bestMoveSan === null ? t : {
		...t,
		secondBestCp: ir(e, t.cp, n.cp),
		secondBestMoveSan: n.bestMoveSan
	};
}
//#endregion
//#region src/lib/engine/enginePool.ts
var or = 2e3, sr = 15e3, cr = 4, lr = 8;
function ur(e = navigator.hardwareConcurrency ?? 4) {
	return e <= 8 ? Math.min(cr, Math.max(1, e - 1)) : Math.min(lr, Math.floor(e / 2));
}
var dr = [], fr = null, pr = 0;
function mr(e) {
	e.alive = !1, e.search = null, e.worker.terminate();
}
function hr(e) {
	e.stopTimer !== null && clearTimeout(e.stopTimer), e.graceTimer !== null && clearTimeout(e.graceTimer), e.stopTimer = null, e.graceTimer = null;
}
function gr(e) {
	e.settled || (e.settled = !0, fr === e && (fr = null), e.resolve(e.results));
}
function _r(e) {
	let t = fr;
	if (!t || t.aborted || !e.alive || e.search !== null || e.outstanding > 0 || t.cursor >= t.jobs.length) return;
	let n = t.cursor++, r = t.jobs[n], i = {
		batch: t,
		idx: n,
		acc: Yn(r.fen),
		stopTimer: null,
		graceTimer: null
	};
	e.search = i;
	for (let n of tr(r.fen, t.depth, t.movetime, r.searchMoves)) e.worker.postMessage(n);
	e.outstanding++, i.stopTimer = setTimeout(() => {
		i.stopTimer = null, e.worker.postMessage("stop"), i.graceTimer = setTimeout(() => {
			i.graceTimer = null;
			let t = i.batch;
			mr(e), t === fr && !t.aborted && (t.remaining--, t.onProgress(t.done, t.jobs.length), (t.remaining === 0 || !dr.some((e) => e.alive)) && gr(t));
		}, or);
	}, t.movetime + or);
}
function vr(e, t) {
	let n = e.search;
	if (t.startsWith("info")) {
		n && Xn(n.acc, t);
		return;
	}
	if (t.startsWith("bestmove")) {
		if (e.outstanding = Math.max(0, e.outstanding - 1), e.outstanding > 0) return;
		if (e.search = null, n) {
			hr(n);
			let e = n.batch;
			if (e === fr && !e.aborted && !e.settled && (e.results[n.idx] = Zn(n.acc, t), e.done++, e.remaining--, e.onProgress(e.done, e.jobs.length), e.remaining === 0)) {
				gr(e);
				return;
			}
		}
		_r(e);
	}
}
function yr() {
	let e = new Worker("stockfish-19-lite-single.js"), t = {
		worker: e,
		ready: Promise.resolve(),
		alive: !0,
		outstanding: 0,
		search: null
	};
	return t.ready = new Promise((n, r) => {
		let i = setTimeout(() => {
			mr(t), r(/* @__PURE__ */ Error("engine pool: init timeout"));
		}, sr), a = "uci";
		e.onmessage = (r) => {
			let o = String(r.data).trim();
			if (a === "uci" && o === "uciok") {
				a = "isready", e.postMessage("isready");
				return;
			}
			if (a === "isready" && o === "readyok") {
				clearTimeout(i);
				for (let t of Qn) e.postMessage(t);
				e.onmessage = (e) => vr(t, String(e.data).trim()), n();
			}
		}, e.onerror = () => {
			clearTimeout(i), mr(t), r(/* @__PURE__ */ Error("engine pool: worker error"));
		}, e.postMessage("uci");
	}), t;
}
function br() {
	pr++;
	let e = fr;
	if (e) {
		e.aborted = !0, fr = null;
		for (let e of dr) e.alive && e.search !== null && e.worker.postMessage("stop");
		gr(e);
	}
}
function xr() {
	dr = dr.filter((e) => e.alive);
	let e = ur();
	for (; dr.length < e;) {
		let e = yr();
		e.ready.catch(() => {}), dr.push(e);
	}
}
async function Sr(e, t, n) {
	br();
	let r = ++pr;
	if (e.length === 0) return [];
	if (xr(), await Promise.allSettled(dr.map((e) => e.ready)), dr = dr.filter((e) => e.alive), pr !== r) return Array(e.length).fill(null);
	if (dr.length === 0) throw Error("engine pool: no worker initialized");
	return new Promise((r) => {
		fr = {
			jobs: e,
			depth: t,
			movetime: er(t),
			results: Array(e.length).fill(null),
			cursor: 0,
			remaining: e.length,
			done: 0,
			aborted: !1,
			settled: !1,
			onProgress: n,
			resolve: r
		};
		for (let e of dr) _r(e);
	});
}
//#endregion
//#region src/lib/engine/analysisCache.ts
var Cr = "chess-review-analysis", wr = "evals", Tr = "sf18-lite-single|2pass|hash8|newgame|v2", Er = 5e4, Dr = 45e3;
function Or(e, t) {
	return `${Tr}|d${t}|${e}`;
}
var kr = null;
function Ar() {
	return kr ||= new Promise((e) => {
		try {
			let t = indexedDB.open(Cr, 1);
			t.onupgradeneeded = () => {
				t.result.createObjectStore(wr, { keyPath: "key" }).createIndex("ts", "ts");
			}, t.onsuccess = () => e(t.result), t.onerror = () => e(null), t.onblocked = () => e(null);
		} catch {
			e(null);
		}
	}), kr;
}
async function jr(e, t) {
	let n = () => Array(e.length).fill(null), r = await Ar();
	return r ? new Promise((i) => {
		try {
			let a = n(), o = r.transaction(wr, "readonly"), s = o.objectStore(wr);
			e.forEach((e, n) => {
				let r = s.get(Or(e, t));
				r.onsuccess = () => {
					a[n] = r.result?.result ?? null;
				};
			}), o.oncomplete = () => i(a), o.onerror = () => i(n()), o.onabort = () => i(n());
		} catch {
			i(n());
		}
	}) : n();
}
async function Mr(e, t, n) {
	let r = await Ar();
	if (r) try {
		let i = r.transaction(wr, "readwrite").objectStore(wr), a = Date.now();
		e.forEach((e, r) => {
			let o = n[r];
			o && i.put({
				key: Or(e, t),
				result: o,
				ts: a
			});
		});
		let o = i.count();
		o.onsuccess = () => {
			let e = o.result - Dr;
			if (o.result <= Er || e <= 0) return;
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
var Nr = .3;
async function Pr(e) {
	let { fens: t, known: n, selectCandidates: r, runBatch: i, isCancelled: a, onProgress: o } = e, s = [...n], c = /* @__PURE__ */ new Set(), l = 0, u = (e, t) => {
		let n = t > 0 ? Math.min(1, e / t) : 1;
		n > l && (l = n, o?.(n));
	}, d = [];
	if (s.forEach((e, t) => {
		e ?? d.push(t);
	}), d.length > 0) {
		let e = d.length + Math.round(Nr * d.length), n = await i(d.map((e) => ({ fen: t[e] })), (t) => u(t, e));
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
		let r = nr(t[e], n.bestMoveSan);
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
			let a = ar(t[e], i, n[r] ?? null);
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
var Fr = null, Ir = () => Fr ??= import("./openings.js"), Lr = (e) => {
	let t = Number(e);
	return Number.isFinite(t) && t > 0 ? t : void 0;
};
function Rr(e, t, n) {
	let r = sn(e), i = r.history({ verbose: !0 });
	if (!i.length) throw Error("This game has no moves yet.");
	let a = r.getHeaders(), o = cn(a.White) ?? "White", s = cn(a.Black) ?? "Black", c = n?.trim().toLowerCase();
	!t && c && (t = o.toLowerCase() === c ? "w" : s.toLowerCase() === c ? "b" : null);
	let l = hn(e);
	return {
		pgn: e,
		moves: i,
		fens: [i[0].before, ...i.map((e) => e.after)],
		white: o,
		black: s,
		wElo: Lr(a.WhiteElo),
		bElo: Lr(a.BlackElo),
		result: a.Result ?? "*",
		clocks: l,
		times: gn(l, pn(a.TimeControl)),
		you: t,
		id: (a.Link ?? "") + (a.Date ?? "") + i.map((e) => e.lan).join("")
	};
}
var zr = 0;
async function Br(e, t, n) {
	let r = ++zr, i = () => r !== zr, a = await Ir(), o = a.detectOpening(e.fens), s = o?.fenPly ?? 0, c = await jr(e.fens, t);
	if (i()) return null;
	let l = c.filter(Boolean).length / e.fens.length;
	n(l);
	let u = await Pr({
		fens: e.fens,
		known: c,
		selectCandidates: (t) => bn(e.moves, t, e.wElo, e.bElo),
		runBatch: (e, n) => Sr(e, t, n),
		isCancelled: i,
		onProgress: (e) => n(l + e * (1 - l))
	});
	return !u || i() ? null : (Mr(u.changed.map((t) => e.fens[t]), t, u.changed.map((e) => u.results[e])), Ur(e, u.results, s, o?.opening.name ?? null, e.fens.map((e) => a.detectOpening([e])?.opening.name ?? null)));
}
function Vr() {
	zr++, br();
}
function Hr(e, t, n) {
	let r = t[n + 1], i = e.moves[n];
	if (!r || r.cp == null || r.secondBestCp == null || r.mate) return !1;
	let a = i.color === "w" ? 1 : -1, o = r.bestMoveSan ?? "";
	return /[+#]/.test(i.san) || RegExp("x" + i.to).test(o) ? !1 : a * (r.secondBestCp - r.cp) >= 160 && a * r.cp > -120 && a * r.secondBestCp >= 80;
}
function Ur(e, t, n, r, i) {
	let a = Ot(e.moves, t, n, e.wElo, e.bElo), o = new Map(a.map((e) => [e.moveIndex, e])), s = e.moves.map((n, r) => {
		let i = o.get(r) ?? null, a = i?.classification ?? "Good";
		return (a === "Excellent" || a === "Good" || a === "Inaccuracy") && Hr(e, t, r) && (a = "Tricky"), {
			cls: a,
			a: i
		};
	}), c = (t) => Gn(a, t, t === "white" ? {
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
var Wr = new class {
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
			let n = Kn(e, t.fen.split(" ")[1] === "b");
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
			san: Jn(e.fen, t.uci).split(" ").filter(Boolean)
		}));
		return t && e.skill < 20 && t !== "(none)" && n[0]?.uci[0] !== t ? [{
			cp: n[0]?.cp ?? 0,
			mate: null,
			uci: [t],
			san: Jn(e.fen, [t]).split(" ")
		}] : n;
	}
}(), Gr = (e) => e[0] ? {
	cp: e[0].cp,
	mate: e[0].mate,
	bestMoveSan: e[0].san[0] ?? null,
	pv: e[0].san.join(" "),
	secondBestCp: e[1]?.cp ?? null,
	secondBestMoveSan: e[1]?.san[0] ?? null,
	thirdBestCp: e[2]?.cp ?? null,
	thirdBestMoveSan: e[2]?.san[0] ?? null
} : null, N = (e, ...t) => e.some((e) => t.includes(e.kind)), P = (e, t, n, r, i, a, o) => ({
	cat: e,
	id: t,
	name: n,
	need: r,
	pc: i,
	text: a,
	ok: o
}), Kr = [
	"Fundamentals",
	"Openings",
	"Tactics",
	"Strategy",
	"Endgame"
], qr = [
	P("Fundamentals", "recap", "Recaptures", 10, "wp", "Take back when a piece of yours is captured.", (e) => N(e.f, "recapture")),
	P("Fundamentals", "free", "Takes Free Pieces", 10, "wn", "Capture material that is not protected.", (e) => N(e.f, "wins")),
	P("Fundamentals", "castle", "Castles", 5, "wk", "Bring the king to safety by castling.", (e) => N(e.f, "castle")),
	P("Fundamentals", "escape", "Escapes Attacks", 10, "wr", "Move an attacked piece out of danger.", (e) => N(e.f, "escape")),
	P("Fundamentals", "defend", "Defends Pieces", 10, "wb", "Protect a piece that is under attack.", (e) => N(e.f, "defend")),
	P("Fundamentals", "mate", "Checkmates", 5, "wq", "End the game with checkmate.", (e) => N(e.f, "mate")),
	P("Openings", "develop", "Develops Pieces", 10, "wb", "Bring knights and bishops off the back rank.", (e) => N(e.f, "develop", "fianchetto") && e.ply < 24),
	P("Openings", "center", "Controls the Center", 8, "wp", "Place a pawn on one of the four center squares.", (e) => N(e.f, "center")),
	P("Openings", "fian", "Fianchettos", 3, "bb", "Develop a bishop to the long diagonal.", (e) => N(e.f, "fianchetto")),
	P("Openings", "strike", "Strikes at Center", 5, "bp", "Challenge a pawn in the center with one of yours.", (e) => e.m.piece === "p" && !!e.m.captured && /[de][45]/.test(e.m.to) && e.ply < 30),
	P("Openings", "early", "Castles Early", 5, "bk", "Castle within the first ten moves.", (e) => N(e.f, "castle") && e.ply <= 20),
	P("Openings", "book", "Follows Theory", 10, "bn", "Play a known opening move after move five.", (e) => e.cls === "Book" && e.ply > 10),
	P("Tactics", "fork", "Forks", 5, "wn", "Attack two pieces with one move.", (e) => N(e.f, "fork")),
	P("Tactics", "pin", "Pins", 5, "wb", "Attack a piece that shields a bigger one.", (e) => N(e.f, "pin")),
	P("Tactics", "disc", "Discovered Attacks", 3, "wr", "Move one piece to open an attack from another.", (e) => N(e.f, "discover")),
	P("Tactics", "only", "Finds the Only Move", 5, "wq", "Play a Great move.", (e) => e.cls === "Great"),
	P("Tactics", "sac", "Brilliant Sacrifice", 3, "bq", "Give up material in a Brilliant move.", (e) => e.cls === "Brilliant"),
	P("Tactics", "qsac", "Queen Sacrifice", 1, "wq", "Give up the queen in a Brilliant move.", (e) => e.cls === "Brilliant" && e.m.piece === "q"),
	P("Strategy", "attack", "Attacks Bigger Pieces", 8, "wp", "Threaten a piece worth more than yours.", (e) => N(e.f, "attack")),
	P("Strategy", "file", "Uses Open Files", 5, "wr", "Place a rook on an open or half-open file.", (e) => N(e.f, "file")),
	P("Strategy", "out", "Centralizes Knights", 5, "bn", "Post a knight near the center.", (e) => N(e.f, "outpost")),
	P("Strategy", "seventh", "Seventh Rank", 3, "br", "Bring a rook to the opponent's second row.", (e) => N(e.f, "seventh")),
	P("Strategy", "trade", "Trades When Ahead", 5, "wq", "Exchange pieces while you are winning.", (e) => N(e.f, "trade") && e.won),
	P("Endgame", "king", "Activates the King", 5, "wk", "Bring the king toward the center in the endgame.", (e) => N(e.f, "king")),
	P("Endgame", "passed", "Pushes Passed Pawns", 8, "wp", "Advance a pawn that no pawn can stop.", (e) => N(e.f, "passed")),
	P("Endgame", "promo", "Promotes Pawns", 5, "wq", "Turn a pawn into a new piece.", (e) => !!e.m.promotion),
	P("Endgame", "win", "Wins Endgames", 3, "bk", "Win a game that reached the endgame.", (e) => e.end && e.last && e.won)
], Jr = "brilliancy.skills", Yr = {
	pts: {},
	got: {}
};
try {
	let e = JSON.parse(localStorage.getItem(Jr) ?? "");
	e?.pts && e?.got && (Yr = e);
} catch {}
var Xr = () => {
	try {
		localStorage.setItem(Jr, JSON.stringify(Yr));
	} catch {}
}, Zr = (e) => Yr.pts[e] ?? 0, Qr = (e) => Zr(e.id) >= e.need, $r = (e) => {
	let t = 5381;
	for (let n = 0; n < e.length; n++) t = (t * 33 ^ e.charCodeAt(n)) >>> 0;
	return t.toString(36);
};
function ei(e) {
	let t = qr.filter((t) => t.cat === e.cat);
	return t.indexOf(e) < 3 + t.filter(Qr).length;
}
function ti(e, t) {
	let n = /* @__PURE__ */ new Map();
	if (!e.you) return n;
	let r = {}, i = $r(e.id), a = [
		"Brilliant",
		"Great",
		"Tricky",
		"Book",
		"Best",
		"Excellent",
		"Good"
	];
	return e.moves.forEach((o, s) => {
		if (o.color !== e.you || !a.includes(t.rows[s].cls)) return;
		let c = i + "." + s;
		if (Yr.got[c]) return;
		let l = new T(o.after), u = l.board().flat().filter((e) => e && "nbrq".includes(e.type)).length, d = t.evals[s + 1]?.cp ?? 0, f = e.result === "1-0" ? "w" : e.result === "0-1" ? "b" : null, p = s >= e.moves.length - 2, m = {
			m: o,
			f: Ht(o, e.moves[s - 1]),
			cls: t.rows[s].cls,
			ply: s + 1,
			end: u <= 5,
			won: p ? f === e.you : (e.you === "w" ? d : -d) > 200,
			c: l,
			last: p
		}, h = qr.find((e) => !r[e.id] && ei(e) && Zr(e.id) < e.need && e.ok(m));
		h && (r[h.id] = (r[h.id] ?? 0) + 1, n.set(s, {
			skill: h,
			key: c
		}));
	}), n;
}
function ni(e) {
	return Yr.got[e.key] ? !1 : (Yr.got[e.key] = 1, Yr.pts[e.skill.id] = Zr(e.skill.id) + 1, Xr(), Zr(e.skill.id) === e.skill.need);
}
//#endregion
//#region src/lib/storage.ts
var ri = "chess-username";
function ii(e) {
	try {
		return localStorage.getItem(e);
	} catch {
		return null;
	}
}
function ai(e, t) {
	try {
		localStorage.setItem(e, t);
	} catch {}
}
//#endregion
//#region src/app/ui.ts
var oi = {
	voice: !1,
	skills: !0,
	face: !0,
	arrows: "both",
	as: "both",
	bar: "top",
	depth: 15,
	badges: !0,
	autoShow: !0,
	delay: 1,
	time: !1,
	sound: !0,
	auto: !1,
	coach: "theo",
	stops: [
		"Book",
		"Brilliant",
		"Great",
		"Tricky",
		"Mistake",
		"Miss",
		"Blunder"
	]
}, si = "brilliancy.review", F = { ...oi };
try {
	let e = JSON.parse(localStorage.getItem(si) ?? "{}");
	for (let t of Object.keys(oi)) typeof e[t] == typeof oi[t] && (F[t] = e[t]);
} catch {}
var ci = () => ai(si, JSON.stringify(F)), I = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]), li = (e) => e ? e.cp ?? (e.mate ? Math.sign(e.mate) * 1e4 : 0) : 0, ui = (e) => {
	if (!e) return .5;
	if (e.mate) return +(e.mate > 0);
	let t = li(e);
	return Math.abs(t) >= 9999 ? +(t > 0) : Math.min(.95, Math.max(.05, .5 + t / 800));
}, di = (e, t) => {
	if (t) return t;
	if (!e) return "…";
	if (e.mate) return `${e.mate > 0 ? "+" : "-"}M${Math.abs(e.mate)}`;
	let n = li(e) / 100;
	return Math.abs(n) >= 99 ? n > 0 ? "1-0" : "0-1" : (n >= 0 ? "+" : "") + n.toFixed(2);
}, fi = (e) => ui(e) < .5, L = (e, t = !1) => {
	let n = e.san, r = n[0], i = e.color;
	return "KQRBN".includes(r) ? Me(r.toLowerCase(), t ? i === "b" : i === "w") + I(n.slice(1)) : I(n);
}, pi = [
	"Brilliant",
	"Great",
	"Tricky",
	"Mistake",
	"Miss",
	"Blunder"
], mi = [
	"Inaccuracy",
	"Mistake",
	"Miss",
	"Blunder"
], hi = (e) => {
	let t = new T(e);
	return t.isCheckmate() ? t.turn() === "w" ? "0-1" : "1-0" : t.isDraw() || t.isStalemate() ? "½-½" : null;
}, gi = (e) => {
	let t = hi(e);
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
}, _i = {}, vi = (e) => {
	if (!F.sound) return;
	let t = _i[e] ??= new Audio(`review/sounds/${e}.wav`);
	t.currentTime = 0, t.play().catch(() => {});
}, yi = null, bi = (e) => {
	if (F.sound) try {
		yi ??= new AudioContext();
		let t = yi.currentTime;
		e.forEach((e, n) => {
			let r = yi.createOscillator(), i = yi.createGain();
			r.frequency.value = e, r.type = "triangle", i.gain.setValueAtTime(0, t + n * .09), i.gain.linearRampToValueAtTime(.13, t + n * .09 + .015), i.gain.exponentialRampToValueAtTime(.001, t + n * .09 + .3), r.connect(i).connect(yi.destination), r.start(t + n * .09), r.stop(t + n * .09 + .32);
		});
	} catch {}
}, xi = [660, 880], Si = [240, 190], Ci = [
	523,
	659,
	784,
	1047
], wi, R = null, Ti, z = null, B = null, Ei, V = "load", H = 0, U = "idle", W = null, G = [], K = -1, q = 0, Di = 0, Oi = [], ki = 0, Ai = null, ji = 0, Mi = 0, Ni = !1, Pi = 0, Fi = !1, Ii = /* @__PURE__ */ new Map(), Li = null, Ri = "", zi = !1, Bi = !1, Vi = 0, Hi = "w", Ui = null, Wi = "", Gi = !1, J = null, Ki, Y, qi = 0, Ji = [], Yi = !1, Xi = "rev", Zi = null, Qi = null, $i = null, X = (e) => R.querySelector(e), ea = () => z?.you ?? null, ta = (e, t, n, r = !1, i = "") => `<button class="ab ${i}" data-a="${e}" ${r ? "disabled" : ""}>${t}<span>${n}</span></button>`;
function na() {
	if (!z || !B) return null;
	if (U === "explore" && K >= 0) {
		let e = G[K];
		return {
			m: e.m,
			prev: K ? G[K - 1].m : z.moves[q - 1],
			before: e.before,
			after: e.after,
			cls: e.cls,
			ply: q + K + 1,
			main: !1
		};
	}
	let e = U === "explore" ? q : H;
	return e ? {
		m: z.moves[e - 1],
		prev: z.moves[e - 2],
		before: B.evals[e - 1],
		after: B.evals[e],
		cls: B.rows[e - 1].cls,
		ply: e,
		main: !0
	} : null;
}
var ra = (e) => Wt(e.m.before, e.before?.bestMoveSan);
function ia(e) {
	let t = z.moves.length;
	return Jt({
		m: e.m,
		prev: e.prev,
		cls: e.cls ?? "Good",
		before: e.before,
		after: e.after,
		best: ra(e),
		ply: e.ply,
		seed: e.ply + z.id.length % 13,
		you: ea(),
		opening: e.main ? B.names.slice(0, e.ply + 1).filter(Boolean).pop() ?? B.opening : B.opening,
		lastBook: e.main && e.ply === B.bookPly,
		last: e.main && e.ply === t && z.result !== "*" ? { result: z.result } : null,
		tried: !e.main
	});
}
function aa(e) {
	let t = ra(e);
	return Jt({
		m: t,
		prev: e.prev,
		cls: "Best",
		before: e.before,
		after: null,
		best: t,
		ply: e.ply,
		seed: e.ply,
		you: ea()
	});
}
var oa = () => {
	if (V === "ana") return Y.fen;
	if (V === "drill") return J.fen;
	if (!z) return new T().fen();
	let e = na();
	return W === "show" && Oi[ki] ? Oi[ki].fen : W === "best" && e ? ra(e).after : U === "explore" ? K >= 0 ? G[K].m.after : z.fens[q] : z.fens[H];
};
function sa() {
	R = document.createElement("div"), R.className = "gr", R.id = "gr", R.setAttribute("role", "dialog"), R.setAttribute("aria-label", "Game Review"), R.innerHTML = "<header class=\"hd\"></header><div class=\"ev\"><i></i><b></b></div><div class=\"coach\" aria-live=\"polite\"></div><div class=\"lines\"></div>\n<div class=\"bdw\"><div class=\"pb\" data-p=\"t\"></div><div class=\"evv\"><i></i><b></b></div><div class=\"bd\"></div><div class=\"pb\" data-p=\"b\"></div></div>\n<div class=\"strip\"></div><div class=\"oname\"></div><div class=\"list\"></div><div class=\"deskg\"></div><div class=\"acts\"></div><div class=\"nav\"></div><div class=\"tabs5\"></div><div class=\"pane\"></div><div class=\"foot\"></div>", wi = document.createElement("div"), wi.id = "review";
	let e = wi.attachShadow({ mode: "open" }), t = document.createElement("style");
	t.textContent = Ee, e.append(t, R), document.body.append(wi), Ti = new We(X(".bd")), Ti.onMove = co, R.addEventListener("click", Go), addEventListener("keydown", Jo, !0), Yo(X(".strip")), Xo(X(".coach"));
}
var ca = {
	load: "Game Review",
	busy: "Game Review",
	sum: "Game Review",
	rev: "Game Review",
	ana: "Analysis",
	take: "Takeaways",
	drill: "Practice"
};
function Z() {
	if (!R) return;
	R.dataset.v = V === "busy" || V === "load" || V === "take" ? "sum" : V, R.classList.toggle("flip", Ti.flipped);
	let e = V === "ana" || V === "load" || V === "busy", t = V === "drill" && J ? {
		tactics: "Puzzles",
		strategy: "Strategy",
		opening: "Opening",
		endgame: "Endgame"
	}[J.kind] : ca[V];
	Q(".hd", `<button data-a="back" aria-label="${V === "sum" || V === "load" || V === "busy" ? "Close" : "Back"}">${V === "sum" || V === "load" || V === "busy" ? D.close : D.back}</button><h1>${V === "ana" ? D.lens : ""}${t}</h1><div>${e ? "" : `<button data-a="lens" aria-label="Analysis">${D.lens}</button>`}<button data-a="gear" aria-label="Settings">${D.gear}</button></div>`), V === "rev" ? ga() : V === "ana" ? So() : V === "drill" ? Oo() : Na();
}
var la = /* @__PURE__ */ new Map();
function Q(e, t) {
	return la.get(e) === t && X(e).firstChild ? !1 : (la.set(e, t), X(e).innerHTML = t, !0);
}
function ua(e, t) {
	if (!e && !t) return;
	let n = t === "½-½" ? .5 : t ? +(t === "1-0") : ui(e), r = di(e, t), i = t ?? (e?.mate ? "M" + Math.abs(e.mate) : Math.abs(li(e) / 100).toFixed(1));
	for (let [e, t, a] of [[
		".ev",
		"X",
		r
	], [
		".evv",
		"Y",
		i
	]]) {
		let r = X(e);
		r.classList.toggle("blk", n < .5), r.children[0].style.transform = `scale${t}(${n})`, r.children[1].textContent = a;
	}
}
var da = (e, t) => e.map((e, n) => typeof e == "string" ? fa(e) : t ? `<span role="button" tabindex="0" class="hi ${Ai === e.h ? "on" : ""}" data-hi="${n}">${I(e.t)}</span>` : I(e.t)).join(""), fa = (e) => I(e);
function pa(e) {
	let t = `${F.face ? `<button class="face" data-a="coaches" aria-label="Choose your coach">${(ze.find((e) => e.id === F.coach) ?? ze[0]).svg}</button>` : ""}<div class="bub">${e.head ? `<div class="bh ${e.mk === "Skill" ? "sm" : ""}">${e.mk ? Le(e.mk) : ""}<span>${e.head}</span>${e.ev ? `<em class="${e.blk ? "blk" : ""}">${e.ev}</em>` : ""}</div>` : ""}${e.body}</div>`, n = X(".coach");
	n.classList.toggle("noface", !F.face);
	let r = () => {
		X(".bub").style.maxHeight = `${Math.max(90, n.getBoundingClientRect().bottom - R.getBoundingClientRect().top - 22)}px`;
		let e = R.querySelector(".bub .bt");
		e?.classList.toggle("more", e.scrollHeight > e.clientHeight + 4);
	};
	Q(".coach", t) && Ri !== e.key && (X(".bub").classList.add("pop"), zi = !1, n.style.transform = "", Ri = e.key, F.voice && !e.dots && ma(X(".bub"))), matchMedia("(min-width:900px)").matches || r();
}
function ma(e) {
	try {
		speechSynthesis.cancel();
		let t = e.cloneNode(!0);
		t.querySelectorAll("em,.bl,.bopen,.time").forEach((e) => e.remove());
		let n = na(), r = t.textContent ?? "";
		n && t.querySelector(".bh span") && (r = `${ha(W === "best" ? ra(n) : n.m)} ${r.replace(/^\S+\s/, "")}`);
		let i = new SpeechSynthesisUtterance(r);
		i.rate = 1.05, i.lang = "en-US", speechSynthesis.speak(i);
	} catch {}
}
var ha = (e) => e.san.startsWith("O-O-O") ? "Castling queenside" : e.san.startsWith("O-O") ? "Castling" : `${e.piece === "p" && !e.captured ? "" : M[e.piece] + " "}${e.captured ? "takes " : e.piece === "p" ? "" : "to "}${e.to}`;
function ga() {
	if (!z || !B) return;
	let e = na(), t = e ? ra(e) : null, n = !!(e && t && t.san === e.m.san), r = U === "retry", i = U === "explore", a = F.time && e?.main && z.times[e.ply - 1] != null ? ` <span class="time">${_n(z.times[e.ply - 1])}</span>` : "", o = e ? e.after : B.evals[0], s = {
		arrows: [],
		squares: []
	}, c = null, l = e ? e.m : null, u = hi(oa()) ?? (e?.main && e.ply === z.moves.length && !W && z.result !== "*" ? z.result.replace("1/2-1/2", "½-½") : null);
	if (!e) pa({
		body: `<div class="bt">${r ? "What would you have played instead?" : i ? "Your move! Try anything and I'll tell you what I think." : "Here we go! Use Next to visit the key moments, or move a piece to try your own ideas."}</div>`,
		key: "start" + U
	});
	else if (e.cls == null) pa({
		head: `${L(e.m, !0)}`,
		body: "<div class=\"bt\"><span class=\"dots\"><i></i><i></i><i></i></span></div>",
		key: "wait" + e.ply + e.m.san,
		dots: !0
	});
	else {
		let d = W === "best" || W === "show" && va === "best", f = d ? aa(e) : ia(e), p = d ? t : e.m, m = d ? e.before : e.after, h = !d && e.main && !W ? Li : null;
		_a = f, c = d || n && (e.cls === "Excellent" || e.cls === "Good") ? "Best" : e.cls;
		let g = `${L(p, !0)} ${h ? "earns a Skill Point" : d ? "is best" : Yt(e.cls, n)}${a}`, _ = `<div class="bt ${f.toks.some((e) => typeof e != "string") ? "ch" : ""}">${da(f.toks, !0)}</div>`;
		if (e.main && e.ply === B.bookPly && B.opening && !W && !r && (_ = _.slice(0, -6) + `<button class="bopen" data-a="opening"><u>${I(B.opening)}</u>${Sa()}</button></div>`), W === "show" ? _ += `<div class="bl">${Oi.map((e, t) => `${e.m.color === "w" || t === 0 ? `<span>${new T(e.m.before).moveNumber()}${e.m.color === "w" ? "." : "..."}</span>` : ""}<button data-step="${t}" class="${t === ki ? "on" : ""}">${L(e.m, !0)}</button>`).join("")}</div>` : i && !W && e.after?.pv && !u && (_ += `<div class="bl"><span>Best line:</span>${xa(e.m.after, e.after.pv, 4).map((e, t) => `<button data-pv="${t}">${L(e, !0)}</button>`).join("")}</div>`), pa({
			head: g,
			mk: h ? "Skill" : c,
			ev: di(m, d ? null : u && !W ? u : null),
			blk: u === "0-1" || fi(m),
			body: _,
			key: [
				e.ply,
				p.san,
				W,
				U,
				K
			].join()
		}), h && (c = "Skill"), W === "show" ? (o = ki === Oi.length - 1 ? e.after ?? e.before : ki === 0 && va !== "best" ? e.after : va === "best" ? e.before : e.after, l = Oi[ki].m, c = null) : (o = m, W === "best" && (l = t), s = Ai ?? (/coach|both/.test(F.arrows) ? f.hint : s)), !W && /best|both/.test(F.arrows) && !Ai) if (i && e.after) {
			let t = Wt(e.m.after, e.after.bestMoveSan);
			t && (s = {
				...s,
				arrows: [{
					from: t.from,
					to: t.to,
					tone: "blue"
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
	if (r && ji && ba()) {
		let e = ba();
		s = {
			arrows: ji > 1 ? [{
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
		fen: oa(),
		last: l,
		mark: F.badges && !r ? c : null,
		arrows: s.arrows,
		tints: s.squares.map(ya),
		movable: u && !B ? null : "both"
	};
	Ti.set(d), ua(o, u), Ca(e), Ta(), Oa(), Da();
	let f = e && e.main ? H : 0, p = !!t && !n && !!e && e.cls != null && e.cls !== "Book" && e.cls !== "Forced", m = !!e && e.cls != null && e.cls !== "Book" && !hi(e.m.after) && !!(e.after?.pv || e.before?.pv), h = ta("show", D.hand, W === "show" ? "Hide" : "Show", !m), g = ta("best", D.best, "Best", !p || W === "best"), _ = r ? ta("hint", D.hint, "Hint", !ba()) : i && Di !== q + 1 ? ta("undo", D.undo, "Undo", K < 0) : ta("retry", D.retry, "Retry", i ? !1 : !p), v = Li && !i && !r && !W && F.skills, y = W === "best" || W === "show" || i && Di !== q + 1 ? "Resume" : f >= z.moves.length && !r && !i ? "Finish" : "Next";
	Q(".acts", (v ? ta("skills", D.star, "Skills", !1, "gold") + h + g : h + g + _) + `<button class="go" data-a="next">${y}</button>`), Q(".nav", `<button data-a="first" aria-label="First move" ${H ? "" : "disabled"}>${D.first}</button><button data-a="prev" aria-label="Previous move">${D.left}</button><button data-a="auto" aria-label="${Ni ? "Pause" : "Play"}">${Ni ? D.pause : D.play}</button><button data-a="fwd" aria-label="Next move">${D.right}</button><button data-a="last" aria-label="Last move" ${H < z.moves.length ? "" : "disabled"}>${D.last}</button>`), ja(".deskg");
}
var _a = null, va = "move", ya = (e) => ({
	sq: e.sq,
	color: {
		green: "#96be46",
		red: "#eb6150",
		orange: "#f5a623",
		blue: "#48c1f9"
	}[e.tone]
}), ba = () => Wt(z.fens[H], B.evals[H]?.bestMoveSan), xa = (e, t, n) => {
	let r = new T(e), i = [];
	for (let e of t.split(" ").slice(0, n)) try {
		i.push(r.move(e));
	} catch {
		break;
	}
	return i;
};
function Sa() {
	let e = Math.ceil(B.bookPly / 2), t = z.moves[B.bookPly];
	return t ? `Book until move ${e}. ${t.color === ea() ? "You" : ea() ? "Your opponent" : t.color === "w" ? "White" : "Black"} left theory with ${t.san}.` : `Book until move ${e}.`;
}
function Ca(e) {
	let t = U === "explore" ? q : H, n = "", r = (e, t, n, r, i, a = "") => {
		let o = r && (pi.includes(r) || r === "Book" && t === B.bookPly - 1), s = Ii.get(t) && F.skills && !a, c = s ? "#e8b031" : o || r === "Inaccuracy" ? Ne[r] : "";
		return `<button class="mv ${n ? "on" : ""} ${a}" ${i} ${c ? `style="color:${c}"` : ""}>${s ? Le("Skill") : o ? Le(r) : ""}<b>${L(e)}</b></button>`;
	}, i = (e, t = ".") => `<span>${e}${t}</span>`;
	U === "explore" && G.length ? G.forEach((e, t) => {
		n += (e.m.color === "w" || !t ? i(new T(e.m.before).moveNumber(), e.m.color === "w" ? "." : "...") : "") + r(e.m, -1, t === K, e.cls, `data-n="${t}"`, "var");
	}) : z.moves.forEach((e, a) => {
		n += (e.color === "w" || !a ? i(new T(e.before).moveNumber(), e.color === "w" ? "." : "...") : "") + r(e, a, a === t - 1, B.rows[a].cls, `data-ply="${a + 1}"`);
	});
	let a = `<button data-a="prev" aria-label="Previous move" ${t || U === "explore" ? "" : "disabled"}>${D.left}</button><div class="st"><div>${n}</div></div><button data-a="fwd" aria-label="Next move" ${t < z.moves.length || U === "explore" ? "" : "disabled"}>${D.right}</button>`, o = R.querySelector(".st>div")?.style.transform, s = Q(".strip", a), c = X(".st>div");
	s && o && (c.style.transform = o);
	let l = c.querySelector(".on"), u = X(".st").clientWidth, d = c.querySelector(".mv");
	if (u) {
		let e = l ?? d;
		s && o && c.offsetWidth, e && (c.style.transform = `translateX(${(l ? u / 2 : u / 4) - e.offsetLeft - e.offsetWidth / 2}px)`);
	}
}
function wa(e, t, n, r, i = -1) {
	let a = t && (pi.includes(t) || t === "Book" && i === B.bookPly - 1), o = i >= 0 && Ii.get(i) && F.skills, s = o ? "#e8b031" : a || t === "Inaccuracy" ? Ne[t] : "";
	return `<div><button class="mv ${n ? "on" : ""}" ${r} ${s ? `style="color:${s}"` : ""}>${o ? Le("Skill") : a ? Le(t) : ""}<b>${L(e)}</b></button></div>`;
}
function Ta() {
	if (V !== "rev" || getComputedStyle(X(".list")).display === "none") return;
	let e = U === "explore" ? q : H, t = "", n = 0, r = () => U === "explore" && G.length ? `<div class="vr">${G.map((e, t) => `${e.m.color === "w" || !t ? `<span>${new T(e.m.before).moveNumber()}${e.m.color === "w" ? "." : "..."}</span>` : ""}<button class="mv ${t === K ? "on" : ""}" data-n="${t}"><b>${L(e.m)}</b></button>`).join("")}</div>` : W === "show" ? `<div class="vr">${Oi.map((e, t) => `${e.m.color === "w" || !t ? `<span>${new T(e.m.before).moveNumber()}${e.m.color === "w" ? "." : "..."}</span>` : ""}<button class="mv ${t === ki ? "on" : ""}" data-step="${t}"><b>${L(e.m)}</b></button>`).join("")}</div>` : "";
	for (let i = 0; i < z.moves.length;) {
		let a = z.moves[i], o = new T(a.before).moveNumber(), s = `<div class="lr ${n++ % 2 ? "" : "alt"}"><span>${o}.</span>`, c = i;
		a.color === "w" ? (s += wa(a, B.rows[i].cls, i === e - 1 && U !== "explore", `data-ply="${i + 1}"`, i), i++) : s += "<div></div>", z.moves[i]?.color === "b" && (s += wa(z.moves[i], B.rows[i].cls, i === e - 1 && U !== "explore", `data-ply="${i + 1}"`, i), i++), t += s + "</div>", e - 1 >= c && e - 1 < i && (t += r());
	}
	Q(".list", t) && Ea(".list .on");
}
function Ea(e) {
	let t = R.querySelector(e), n = X(".list");
	if (!t) return;
	let r = t.getBoundingClientRect(), i = n.getBoundingClientRect();
	(r.top < i.top + 30 || r.bottom > i.bottom - 30) && (n.scrollTop += r.top - i.top - i.height / 2);
}
function Da() {
	if (!z || getComputedStyle(X(".pb")).display === "none") return;
	let e = oa(), t = {};
	for (let n of e.split(" ")[0]) /[a-z]/i.test(n) && (t[n] = (t[n] ?? 0) + 1);
	let n = {
		p: 8,
		n: 2,
		b: 2,
		r: 2,
		q: 1
	}, r = {
		p: 1,
		n: 3,
		b: 3,
		r: 5,
		q: 9
	}, i = (e) => Object.keys(n).flatMap((r) => Array(Math.max(0, n[r] - (t[e === "w" ? r.toUpperCase() : r] ?? 0))).fill(r)), a = (e) => Object.keys(n).reduce((n, i) => n + r[i] * (t[e === "w" ? i.toUpperCase() : i] ?? 0), 0), o = a("w") - a("b"), s = (t) => {
		let n = t === "w" ? "b" : "w", r = t === "w" ? o : -o, a = [...Array(H).keys()].reverse().find((e) => z.moves[e].color === t), s = a == null ? null : z.clocks[a], c = t === "w" ? z.wElo : z.bElo;
		return `<div class="av"><i style='background-image:${je[t + "p"]}'></i></div><div>${I(t === "w" ? z.white : z.black)} ${c ? `<small>(${c})</small>` : ""}<div class="cap">${i(n).map((e) => Me(e, n === "w")).join("")}${r > 0 ? `<small>+${r}</small>` : ""}</div></div>${s == null ? "" : `<div class="ck ${e.split(" ")[1] === t ? "on" : ""}">${vn(s)}</div>`}`;
	};
	Q(".pb[data-p=t]", s(Ti.flipped ? "w" : "b")), Q(".pb[data-p=b]", s(Ti.flipped ? "b" : "w"));
}
function Oa() {
	let e = Li;
	if (R.querySelector(".skc")?.remove(), !e || !F.skills || W || U !== "idle" || !ka && matchMedia("(max-width:899px)").matches) return;
	let t = document.createElement("div");
	t.className = "skc";
	let n = Zr(e.skill.id), r = e.skill.need;
	t.innerHTML = `<i style='background-image:${je[e.skill.pc]}'></i><div><h4><span>${e.skill.name}</span><span>${Math.min(n, r)}/${r}</span></h4><div class="mt"><i style="width:${(ka ? (n - 1) / r : n / r) * 100}%"></i></div></div>`, ka || (t.style.animation = "none"), R.append(t), clearTimeout(Aa), matchMedia("(max-width:899px)").matches && (Aa = window.setTimeout(() => {
		t.style.animation = "", t.classList.add("gone"), setTimeout(() => t.remove(), 300);
	}, ka ? 2600 : 0)), ka &&= (requestAnimationFrame(() => requestAnimationFrame(() => {
		let e = t.querySelector(".mt i");
		e && (e.style.width = `${Math.min(1, n / r) * 100}%`);
	})), !1);
}
var ka = !1, Aa = 0;
function ja(e) {
	let t = X(e);
	if (!z || !B || getComputedStyle(t).display === "none" && e === ".deskg") return;
	let n = z.moves.length, r = 1e3, i = B.evals.map((e, t) => {
		let i = t === n ? hi(z.fens[n]) : null;
		return [n ? t / n * r : 0, 100 - (i === "1-0" ? 1 : i === "0-1" ? 0 : ui(e)) * 100];
	}), a = `M0 100L${i[0].join(" ")}`;
	for (let e = 1; e < i.length; e++) {
		let [t, n] = [i[e - 1], i[e]], r = (t[0] + n[0]) / 2;
		a += `C${r.toFixed(1)} ${t[1].toFixed(1)} ${r.toFixed(1)} ${n[1].toFixed(1)} ${n[0].toFixed(1)} ${n[1].toFixed(1)}`;
	}
	let o = B.rows.map((e, t) => pi.includes(e.cls) || t === B.bookPly - 1 ? `<div class="gd" style="left:${(t + 1) / n * 100}%;top:${Math.min(94, Math.max(6, i[t + 1][1]))}%;background:${Ne[e.cls]}"></div>` : "").join(""), s = H && B.rows[H - 1] ? Ne[B.rows[H - 1].cls] : "#fff", c = `<div class="graph ${e === ".pane" ? "wipe" : ""}" data-graph><svg viewBox="0 0 ${r} 100" preserveAspectRatio="none"><path d="${a}L${r} 100Z" fill="#fff"/><path d="M0 50H${r}" stroke="#8e8e93" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>${o}${V === "rev" ? `<div class="gl" style="left:${H / n * 100}%;background:${s}"></div>` : ""}</div>`;
	return e === ".deskg" && Q(e, c), c;
}
var Ma = (e) => `<div class="cr ${F.face ? "" : "noface"}">${F.face ? `<button class="face" data-a="coaches" aria-label="Choose your coach">${(ze.find((e) => e.id === F.coach) ?? ze[0]).svg}</button>` : ""}<div class="bub pop">${e}</div></div>`;
function Na() {
	let e = X(".foot");
	if (e.hidden = !1, V === "busy") {
		e.hidden = !0, Q(".pane", Ma(`<div class="bt">${[
			"Let me take a look at your game…",
			"Checking every move with Stockfish…",
			"Almost there. Looking for the key moments…"
		][Math.min(2, Math.floor(Vi * 3))]}</div><div class="pg" role="progressbar" aria-valuenow="${Math.round(Vi * 100)}"><i style="transform:scaleX(${Vi})"></i></div>`)), Fa();
		return;
	}
	if (V === "load") {
		Ua(), Fa();
		return;
	}
	if (V === "take") {
		Ha();
		return;
	}
	if (!z || !B) return;
	let t = B.w, n = B.b, r = Ii.size, i = (e) => `<div><span>${I(e === "w" ? z.white : z.black)}</span><div class="av ${ea() === e ? "me" : ""}"><i style='background-image:${je[e + "p"]}'></i></div></div>`, a = (e, t) => `<div class="pill ${t}">${e}</div>`, o = (e, t, n) => `<div class="row"><span>${e}</span>${t}<i></i>${n}</div>`, s = (e, t) => B.rows.filter((n, r) => n.cls === t && z.moves[r].color === e).length, c = (e) => `<div class="row cl"><span>${e}</span><span class="n" style="color:${Ne[e]}">${s("w", e)}</span>${Le(e)}<span class="n" style="color:${Ne[e]}">${s("b", e)}</span></div>`, l = [
		"Brilliant",
		"Great",
		"Best",
		"Mistake",
		"Miss",
		"Blunder"
	], u = [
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
	], d = (e) => e == null ? "–" : e.toFixed(1), f = (e, r) => o(r, t.phaseGrades[e] ? Le(t.phaseGrades[e]) : "<span>–</span>", n.phaseGrades[e] ? Le(n.phaseGrades[e]) : "<span>–</span>"), p = Ma(`<div class="bt">${I(Ia())}</div>`) + ja(".pane") + `<div class="row who" style="margin-top:16px"><span>Players</span>${i("w")}<i></i>${i("b")}</div><div class="row" style="margin-top:14px"><span>Accuracy</span>${a(d(t.accuracy), "w")}<i></i>${a(d(n.accuracy), "b")}</div><div class="hr"></div>` + u.map((e) => l.includes(e) ? c(e) : `<div class="fold ${Fi ? "op" : ""}"><div>${c(e)}</div></div>`).join("") + `<button class="chev ${Fi ? "up" : ""}" data-a="chev" aria-label="${Fi ? "Show fewer" : "Show all"} move types">${D.down}</button><div class="hr" style="margin-top:4px"></div><div class="row" style="margin:14px 0 8px"><span>Game Rating</span>${a(String(t.gameRating ?? "–"), "w")}<i></i>${a(String(n.gameRating ?? "–"), "b")}</div>` + f("opening", "Opening") + f("middlegame", "Middlegame") + f("endgame", "Endgame") + (r && F.skills ? `<div class="hr"></div><button class="row" data-a="skills" style="width:100%;grid-template-columns:1fr auto"><span>Skills</span><span class="skpt">${Le("Skill")}+${r}</span></button>` : "") + "<div class=\"hr\"></div><button class=\"sec\" data-a=\"take\">" + D.target + "Takeaways and practice</button>", m = X(".pane").scrollTop;
	Q(".pane", p) && (X(".pane").scrollTop = m, Bi ? X(".graph").classList.remove("wipe") : (Bi = !0, Pa())), Q(".foot", "<button class=\"go\" data-a=\"start\">Start Review</button>"), Fa();
}
function Pa() {
	R.querySelectorAll(".pane .pill").forEach((e) => {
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
function Fa() {
	if (!z) {
		Ti.set({ fen: new T().fen() });
		return;
	}
	Ti.set({
		fen: z.fens[V === "busy" ? 0 : H],
		last: H ? z.moves[H - 1] : null
	}), ua(B?.evals[H] ?? null), Da();
}
function Ia() {
	let e = ea(), t = e === "b" ? B.b : B.w, n = z.result === "1-0" ? "w" : z.result === "0-1" ? "b" : null, r = t.classificationCounts, i = (e) => e[z.id.length % e.length];
	if (!e) {
		let e = (B.w.accuracy ?? 0) >= (B.b.accuracy ?? 0) ? "White" : "Black";
		return B.rows.some((e) => e.cls === "Brilliant") ? "There is a brilliant move hiding in this one. Let's find it!" : i([`${e} played the cleaner game here. Let's see why.`, "Plenty to look at in this game. Shall we?"]);
	}
	return r.Brilliant ? "You found a brilliant move in this game! I can't wait to show you." : n === e && (t.accuracy ?? 0) >= 88 ? i(["That was a really clean win. Let's enjoy it together!", "Superb game! You barely gave anything away."]) : r.Great ? i(["You had a sharp find in there. Let's take a look!", "One of your moves really stood out. Let's go through it."]) : i(n === e ? ["Well played! Let's see what made the difference.", "A win to be proud of. A few moments are worth a second look."] : n ? [
		"That one slipped away, but there's a lot to learn from it.",
		"Tough game. Let's find the turning point.",
		"Every strong player studies their losses. Ready?"
	] : ["Let's dig into this one together.", "An interesting fight. Let's look closer."]);
}
function La() {
	let e = z, t = B, n = Hi === "w" ? t.w : t.b, r = ea() === Hi ? "You" : Hi === "w" ? "White" : "Black", i = t.rows.map((e, t) => t).filter((t) => e.moves[t].color === Hi), a = (e) => Ra(e).theme, o = [
		"mate",
		"fork",
		"pin",
		"hanging",
		"material"
	], s = (e) => e == null ? null : e >= 95 ? "Great" : e >= 90 ? "Excellent" : e >= 75 ? "Good" : e >= 60 ? "Inaccuracy" : e >= 45 ? "Mistake" : "Blunder", c = (e) => e == null ? "" : e.toFixed(0) + "%", l = (e) => mi.includes(t.rows[e].cls), u = (e) => t.rows[e].a?.phase, d = i.filter((e) => l(e) && o.includes(a(e) ?? "") || ["Brilliant", "Great"].includes(t.rows[e].cls)), f = d.filter((e) => !l(e)).length, p = d.length - f, m = za("tactics").length, h = i.filter((e) => l(e) && !d.includes(e) && u(e) !== "opening"), g = i.filter((e) => u(e) === "opening" && (l(e) || e === t.bookPly - 1 || e === t.bookPly - 2)), _ = i.filter((e) => u(e) === "endgame" && (l(e) || pi.includes(t.rows[e].cls))), v = e.moves[t.bookPly], y = t.rows.findIndex((e) => e.a?.phase === "endgame"), b = za("strategy").length, x = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`;
	return [
		{
			id: "opening",
			name: "Opening",
			grade: s(n.phaseAccuracy.opening),
			score: c(n.phaseAccuracy.opening),
			text: `${t.opening ? `${t.opening}. ` : ""}${v && t.bookPly ? `${v.color === Hi ? r : r === "You" ? "Your opponent" : "The other side"} left theory on move ${Math.ceil((t.bookPly + 1) / 2)} with ${v.san}.` : ""} ${g.some(l) ? `${x(g.filter(l).length, "move")} here could be better.` : "No slips in this phase."}`,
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
			practice: Ba() == null ? null : y < 0 ? "Play it out" : "Practice endgame",
			n: 1
		}
	];
}
var Ra = (e) => (z.moves.length, Jt({
	m: z.moves[e],
	prev: z.moves[e - 1],
	cls: B.rows[e].cls,
	before: B.evals[e],
	after: B.evals[e + 1],
	best: Wt(z.fens[e], B.evals[e]?.bestMoveSan),
	ply: e + 1,
	seed: e + 1,
	you: ea(),
	last: (e + 1, null)
}));
function za(e) {
	let t = (e) => [
		"mate",
		"fork",
		"pin",
		"hanging",
		"material"
	].includes(Ra(e).theme ?? "");
	return B.rows.flatMap((n, r) => z.moves[r].color === Hi && mi.includes(n.cls) && r >= B.bookPly && B.evals[r]?.bestMoveSan && t(r) === (e === "tactics") ? [{
		fen: z.fens[r],
		best: B.evals[r].bestMoveSan,
		played: z.moves[r].san,
		ply: r,
		cls: n.cls
	}] : []).slice(0, 10);
}
function Ba() {
	let e = B.rows.findIndex((e) => e.a?.phase === "endgame"), t = e < 0 ? z.moves.length : e;
	for (; t > 0 && hi(z.fens[t]);) t -= 2;
	return t > 0 ? t : null;
}
var Va = null;
function Ha() {
	let e = La(), t = e.filter((e) => e.grade && [
		"Inaccuracy",
		"Mistake",
		"Blunder"
	].includes(e.grade)).map((e) => e.name.toLowerCase()), n = [...e].filter((e) => e.grade && [
		"Great",
		"Excellent",
		"Good"
	].includes(e.grade))[0], r = ea() === Hi ? "Your" : Hi === "w" ? "White's" : "Black's";
	Q(".pane", Ma(`<div class="bt">${t.length ? `${n ? `${r} ${n.name.toLowerCase()} was a strength. ` : ""}The ${t.slice(0, 2).join(" and ")} ${t.length > 1 ? "are" : "is"} worth some practice.` : "Great job overall! Here is how each part of the game went."}</div>`) + (ea() ? "" : `<div class="seg"><button data-side="w" class="${Hi === "w" ? "on" : ""}">${I(z.white)}</button><button data-side="b" class="${Hi === "b" ? "on" : ""}">${I(z.black)}</button></div>`) + `<div class="tk">${e.map((e) => `<div class="tc"><h3>${e.grade ? Le(e.grade) : ""}${e.name}<em>${e.score}</em></h3><p>${I(e.text)}</p>${Va === e.id && e.list.length ? `<div class="ml">${e.list.map((e) => {
		let t = Ra(e);
		return `<button data-go="${e + 1}">${Le(B.rows[e].cls)}<b>${new T(z.fens[e]).moveNumber()}${Hi === "w" ? "." : "..."} ${L(z.moves[e])}</b><span>${da(t.toks, !1).split(". ")[0].replace(/\.$/, "")}</span>${D.right}</button>`;
	}).join("")}</div>` : ""}<div class="tb">${e.list.length ? `<button class="sm" data-topic="${e.id}">${Va === e.id ? "Hide moves" : `Review ${e.name.toLowerCase()}`}</button>` : ""}${e.practice ? `<button class="sm p" data-drill="${e.id}">${e.practice}</button>` : ""}</div></div>`).join("")}</div>`), X(".foot").hidden = !1, Q(".foot", "<button class=\"go\" data-a=\"done\">Done</button><button class=\"sec\" data-a=\"new\">" + D.plus + "Review another game</button>"), Fa();
}
function Ua() {
	let e = ii("chess-username") ?? "", t = X(".pane").scrollTop, n = R.querySelector("#gru")?.value ?? e, r = R.querySelector("#grp")?.value ?? "", i = (t) => {
		let n = (t.white.username.toLowerCase() === e.toLowerCase() ? t.white : t.black).result;
		return n === "win" ? "w" : /agreed|repetition|stalemate|insufficient|50move|timevsinsufficient/.test(n) ? "d" : "l";
	};
	Q(".pane", Ma("<div class=\"bt\">Which game should we look at?</div>") + `<label class="lb" for="gru">Chess.com username</label><div style="display:grid;grid-template-columns:1fr 92px;gap:8px"><input class="fld" id="gru" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Username"><button class="sec" data-a="recent" ${Gi ? "disabled" : ""}>${Gi ? "…" : "Find"}</button></div>${Wi ? `<div class="err" role="alert">${I(Wi)}</div>` : ""}${Ui ? Ui.map((e, t) => `<button class="gm" data-gm="${t}"><i class="${i(e)}">${{
		w: "+",
		d: "=",
		l: "–"
	}[i(e)]}</i><span>${I(e.white.username)} vs ${I(e.black.username)}<small>${e.time_class[0].toUpperCase() + e.time_class.slice(1)} · ${(/* @__PURE__ */ new Date(e.end_time * 1e3)).toLocaleDateString(void 0, {
		month: "short",
		day: "numeric"
	})}</small></span></button>`).join("") || "<div class=\"err\" style=\"color:#989795\">No games in the last two months.</div>" : ""}<label class="lb" for="grp">Or paste a PGN or Chess.com link</label><textarea class="fld" id="grp" placeholder="1. e4 e5 2. Nf3 …"></textarea>`), X("#gru").value = n, X("#grp").value = r, X(".pane").scrollTop = t, Q(".foot", "<button class=\"go\" data-a=\"load\">Review Game</button>");
}
async function Wa() {
	let e = X("#gru").value.trim();
	if (e) {
		ai(ri, e), Gi = !0, Wi = "", Ui = null, Z();
		try {
			Ui = await nn(e, { fresh: !0 });
		} catch (e) {
			Wi = e instanceof Error ? e.message : "Could not load games.";
		}
		Gi = !1, V === "load" && Z();
	}
}
async function Ga() {
	let e = X("#grp").value.trim();
	if (!e) {
		Wi = "Pick a game above or paste one.", Z();
		return;
	}
	let t = $t(e), n = e;
	if (Wi = "", t && !/\d\.\s*\S/.test(e.replace(/https?:\S+/g, "")) && (Gi = !0, Z(), n = await rn(t, ii(ri)).catch(() => null), Gi = !1, !n)) {
		Wi = "Could not find that game. Enter your username first, then try the link again.", Z();
		return;
	}
	Ka(n, null);
}
async function Ka(e, t) {
	let n;
	try {
		n = Rr(e, t, ii(ri));
	} catch (t) {
		Wi = fn(e, t), V = "load", Z();
		return;
	}
	$(), Wr.stop(), z = n, B = null, H = 0, U = "idle", W = null, G = [], Ai = null, Ii = /* @__PURE__ */ new Map(), Li = null, Fi = !1, Bi = !1, Va = null, Ri = "", J = null, la.clear(), Vi = 0, V = "busy", Hi = n.you ?? "w", Ti.flip(n.you === "b"), Z();
	let r = ++Pi;
	$i = await Ir(), fetch("book.json").then((e) => e.json()).then((e) => Qi = e, () => {});
	let i = null;
	try {
		i = await Br(n, F.depth, (e) => {
			if (r === Pi && V === "busy") {
				Vi = Math.max(Vi, e);
				let t = R?.querySelector(".pg i");
				t && (t.style.transform = `scaleX(${Vi})`);
				let n = Math.floor(Vi * 3);
				n !== qa && (qa = n, Z());
			}
		});
	} catch {
		r === Pi && (Wi = "Stockfish could not start. Close other tabs or apps, then try again.", V = "load", z = null, Z());
		return;
	}
	if (!i || r !== Pi || !R) return;
	B = i;
	let a = n.fens.length - 1;
	B.evals[a] || (B.evals[a] = gi(n.fens[a])), Ii = ti(n, i), V = "sum", Z();
}
var qa = 0, $ = () => {
	clearTimeout(Mi), Ni = !1;
};
function Ja() {
	U = "idle", W = null, G = [], K = -1, Ai = null, ji = 0, Zi = null, Wr.stop();
}
function Ya(e, t = !1) {
	e = Math.max(0, Math.min(z.moves.length, e));
	let n = e > H;
	Ja();
	let r = H;
	H = e, Li = null, e && e !== r && !t && vi(z.moves[e - 1].captured ? "capture" : "move");
	let i = Ii.get(e - 1);
	i && F.skills && n ? Za(i, e - 1) : i && F.skills && (Li = i), V !== "rev" && (V = "rev"), Z();
}
var Xa = /* @__PURE__ */ new Set();
function Za(e, t) {
	if (Li = e, Xa.has(e.key)) return;
	Xa.add(e.key), ka = !0;
	let n = ni(e);
	setTimeout(() => {
		R && V === "rev" && H === t + 1 && (Qa(z.moves[t].to), bi(n ? Ci : xi), n && ($a(), eo(`${e.skill.name} mastered!`)));
	}, 260);
}
function Qa(e) {
	let t = X(".bd").getBoundingClientRect(), n = R.getBoundingClientRect(), r = t.width / 8, i = Ti.flipped ? 104 - e.charCodeAt(0) : e.charCodeAt(0) - 97, a = Ti.flipped ? e[1] - 1 : 8 - e[1], o = R.querySelector(".skc")?.getBoundingClientRect();
	if (!o) return;
	let s = document.createElement("div");
	s.className = "fly", s.innerHTML = Le("Skill");
	let c = t.left - n.left + (i + .5) * r - 15, l = t.top - n.top + (a + .5) * r - 15;
	R.append(s), s.animate([
		{ transform: `translate(${c}px,${l}px) scale(.2)` },
		{
			transform: `translate(${c}px,${l - 24}px) scale(1.5) rotate(40deg)`,
			offset: .35
		},
		{ transform: `translate(${o.left - n.left + 20}px,${o.top - n.top + 14}px) scale(.7) rotate(360deg)` }
	], {
		duration: 850,
		easing: "ease-in-out"
	}).onfinish = () => s.remove();
}
function $a() {
	if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
	let e = R.clientWidth, t = R.clientHeight;
	for (let n = 0; n < 46; n++) {
		let r = document.createElement("div");
		r.className = "conf", r.style.background = Object.values(Ne)[n % 9], R.append(r);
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
function eo(e) {
	R.querySelector(".toast")?.remove();
	let t = document.createElement("div");
	t.className = "toast", t.setAttribute("role", "status"), t.textContent = e, R.append(t), setTimeout(() => t.remove(), 2200);
}
var to = (e) => {
	let t = B.rows[e], n = z.moves[e].color;
	return e === z.moves.length - 1 ? !0 : e === B.bookPly - 1 ? F.stops.includes("Book") : Ii.has(e) && F.skills && !Xa.has(Ii.get(e).key) ? !0 : F.as !== "both" && n !== (F.as === "me" ? ea() ?? "w" : F.as) ? !1 : t.cls !== "Book" && F.stops.includes(t.cls);
};
function no() {
	$();
	let e = H + 1;
	for (; e < z.moves.length && !to(e - 1);) e++;
	if (H >= z.moves.length) {
		V = "take", Va = null, Ja(), Z();
		return;
	}
	let t = Math.max(45, Math.min(170, 900 / (e - H))), n = () => {
		if (!(!R || V !== "rev")) {
			if (H + 1 >= e) {
				Ya(e);
				return;
			}
			H++, Ti.set({
				fen: z.fens[H],
				last: z.moves[H - 1]
			}), ua(B.evals[H]), vi(z.moves[H - 1].captured ? "capture" : "move"), Mi = window.setTimeout(n, t);
		}
	};
	Ja(), n();
}
function ro() {
	if (Ni) {
		$(), Z();
		return;
	}
	Ni = !0;
	let e = () => {
		if (!(!Ni || !R)) {
			if (H >= z.moves.length || V !== "rev") {
				$(), Z();
				return;
			}
			Ya(H + 1), Ni = !0, Z(), Mi = window.setTimeout(e, 1500);
		}
	};
	e();
}
function io(e) {
	if ($(), W === "show") {
		let t = ki + e;
		if (t < 0) {
			W = va === "best" ? "best" : null, Z();
			return;
		}
		t < Oi.length && (ki = t, ao(Oi[ki].m), Z());
		return;
	}
	if (W === "best") {
		W = null, Z();
		return;
	}
	if (U === "explore") {
		let t = K + e;
		t < -1 ? Ya(q) : t < G.length && (K = t, t >= 0 && ao(G[t].m), t < 0 ? Ya(q, !0) : Z());
		return;
	}
	if (U === "retry") {
		Ya(Di + (e > 0 ? 0 : -1));
		return;
	}
	Ya(H + e);
}
var ao = (e) => vi(e.captured ? "capture" : "move");
function oo() {
	if ($(), W === "show") {
		W = va === "best" ? "best" : null, Z();
		return;
	}
	let e = na();
	if (!e) return;
	va = W === "best" ? "best" : "move";
	let t = va === "best" ? ra(e) : e.m, n = va === "best" ? (e.before?.pv ?? "").split(" ").slice(1).join(" ") : e.after?.pv ?? "", r = va === "move" && e.cls === "Miss" && ra(e), i = r || t, a = r ? (e.before?.pv ?? "").split(" ").slice(1).join(" ") : n;
	if (Oi = [{
		m: i,
		fen: i.after
	}, ...xa(i.after, a, 8).map((e) => ({
		m: e,
		fen: e.after
	}))], ki = 0, W = "show", Ai = null, Z(), F.autoShow) {
		let e = () => {
			W !== "show" || !R || ki >= Oi.length - 1 || (ki++, ao(Oi[ki].m), Z(), Mi = window.setTimeout(e, F.delay * 1e3));
		};
		Mi = window.setTimeout(e, F.delay * 800);
	}
}
function so() {
	if ($(), U === "explore" && Di === q + 1) {
		H = q, U = "retry", W = null, G = [], K = -1, Ai = null, ji = 0, Z();
		return;
	}
	let e = H;
	Ja(), Di = e, H = e - 1, U = "retry", Li = null, vi("move"), Z();
}
function co(e, t, n) {
	if ($(), V === "ana") {
		go(e, t, n);
		return;
	}
	if (V === "drill") {
		ko(e, t, n);
		return;
	}
	let r = oa(), i;
	try {
		i = new T(r).move({
			from: e,
			to: t,
			promotion: n ?? "q"
		});
	} catch {
		return;
	}
	if (ao(i), U === "idle" && !W && z.moves[H]?.san === i.san) {
		Ya(H + 1, !0);
		return;
	}
	let a = na();
	if (U === "retry") q = H, G = [], K = -1, U = "explore";
	else if (U === "idle") {
		q = W ? H - 1 : H, Di = H, W && (Di = -1);
		let e = H;
		G = [], K = -1, W === "best" && a && (G = [{
			m: ra(a),
			before: a.before,
			after: null,
			cls: "Best"
		}]), W === "show" && (G = Oi.slice(0, ki + 1).map((e) => ({
			m: e.m,
			before: null,
			after: null,
			cls: "Good"
		}))), K = G.length - 1, U = "explore", lo = e;
	} else W === "best" && a ? (G = G.slice(0, K), G.push({
		m: ra(a),
		before: a.before,
		after: null,
		cls: "Best"
	}), K = G.length - 1) : W === "show" ? (G = G.slice(0, K), Oi.slice(0, ki + 1).forEach((e) => G.push({
		m: e.m,
		before: null,
		after: null,
		cls: "Good"
	})), K = G.length - 1) : G = G.slice(0, K + 1);
	W = null, Ai = null, Li = null, G.push({
		m: i,
		before: null,
		after: null,
		cls: null
	}), K = G.length - 1, Z(), fo(K);
}
var lo = 0;
async function uo(e, t) {
	return gi(e) || Gr(await Wr.ask(e, {
		depth: 17,
		pv: 3,
		ms: 1100,
		info: t ? (e) => {
			let n = Gr(e);
			n && t(n);
		} : void 0
	}));
}
async function fo(e) {
	let t = G[e], n = t, r = t.m.before;
	if (t.before = (e ? G[e - 1].after : q <= z.moves.length ? B.evals[q] : null) ?? await uo(r), G[e] !== n) return;
	e && !G[e - 1].after && (G[e - 1].after = t.before);
	let i = await uo(t.m.after, (t) => {
		G[e] === n && K === e && !n.cls && ua(t);
	});
	if (G[e] === n) {
		if (!i) {
			n.cls || (n.cls = "Good", Z());
			return;
		}
		t.after = i, t.cls = po(t.m, t.before, i, q + e < B.bookPly + 1), G[e] === n && V === "rev" && (K === e && bi(mi.includes(t.cls) ? Si : t.cls === "Best" || t.cls === "Great" || t.cls === "Brilliant" ? xi : []), Z());
	}
}
function po(e, t, n, r) {
	if (r && $i?.detectOpening([e.after])) return "Book";
	if (e.san.endsWith("#")) return "Best";
	let i = (t ? Ot([e], [t, n], 0)[0] : null)?.classification ?? "Good";
	return t?.bestMoveSan === e.san && ![
		"Brilliant",
		"Great",
		"Forced"
	].includes(i) ? "Best" : i;
}
function mo() {
	Ya(Di > 0 && Di === q + 1 ? Di : U === "explore" ? Math.max(lo, q) : H, !0);
}
function ho() {
	Xi = V === "ana" ? Xi : V, qi = 0;
	let e = (e, t, n) => {
		let r = {
			id: qi++,
			m: e,
			fen: n,
			up: t,
			kids: [],
			ev: null,
			ply: t ? t.ply + 1 : 0
		};
		return t?.kids.push(r), r;
	};
	Ki = e(null, null, z?.fens[0] ?? new T().fen()), Y = Ki;
	let t = Ki, n = U === "explore" ? q : H;
	if (B && (Ki.ev = B.evals[0]), z?.moves.forEach((r, i) => {
		t = e(r, t, r.after), t.ev = B?.evals[i + 1] ?? null, i + 1 === n && (Y = t);
	}), U === "explore" && G.length) {
		let t = Y;
		G.forEach((n, r) => {
			t = t.kids.find((e) => e.m?.san === n.m.san) ?? e(n.m, t, n.m.after), r === K && (Y = t);
		});
	}
	$(), Wr.stop(), Yi = !1, Zi = null, V = "ana", Ji = [], yo(), Z();
}
function go(e, t, n) {
	let r;
	try {
		r = new T(Y.fen).move({
			from: e,
			to: t,
			promotion: n ?? "q"
		});
	} catch {
		return;
	}
	ao(r), _o(r), Zi && new T(Y.fen).turn() === Zi && vo();
}
function _o(e) {
	let t = Y.kids.find((t) => t.m.san === e.san);
	if (t) Y = t;
	else {
		let t = {
			id: qi++,
			m: e,
			fen: e.after,
			up: Y,
			kids: [],
			ev: null,
			ply: Y.ply + 1
		};
		Y.kids.push(t), Y = t;
	}
	Ji = [], yo(), Z();
}
async function vo() {
	let e = Y;
	if (await new Promise((e) => setTimeout(e, 450)), Y !== e || V !== "ana" || hi(e.fen)) return;
	let t = await Wr.ask(e.fen, {
		depth: 12,
		ms: 500
	});
	if (Y !== e || !t[0]?.san[0]) return;
	let n = new T(e.fen).move(t[0].san[0]);
	ao(n), _o(n);
}
function yo() {
	let e = Y, t = gi(e.fen);
	if (t) {
		e.ev = t, Ji = [], Wr.stop();
		return;
	}
	Wr.ask(e.fen, {
		depth: 22,
		pv: 3,
		ms: 4e3,
		info: (t) => {
			Y === e && V === "ana" && (Ji = t, e.ev = Gr(t), xo());
		}
	}).then((t) => {
		t.length && Y === e && V === "ana" && (Ji = t, e.ev = Gr(t), xo());
	});
}
var bo = (e) => {
	e && (e.m && e !== Y && ao(e.m), Y = e, Ji = [], yo(), Z());
};
function xo() {
	let e = hi(Y.fen), t = new T(Y.fen).moveNumber(), n = Y.fen.split(" ")[1] === "w";
	ua(Y.ev, e), Q(".lines", e ? `<div class="ln"><em>${e}</em><div>${e === "½-½" ? "Draw" : "Checkmate"}</div></div>` : [0, 1].map((e) => {
		let r = Ji[e];
		if (!r) return "<div class=\"ln\"><em>…</em><div></div></div>";
		let i = Gr([r]);
		return `<div class="ln"><em class="${fi(i) ? "blk" : ""}">${di(i)}</em><div>${r.san.map((r, i) => `${(i + +!n) % 2 == 0 || !i ? `<span>${t + Math.floor((i + +!n) / 2)}${(i + +!n) % 2 ? "..." : "."}</span>` : ""}<button data-line="${e},${i}">${L({
			san: r,
			color: i % 2 == 0 === n ? "w" : "b"
		})}</button>`).join("")}</div></div>`;
	}).join(""));
	let r = Ji[0]?.uci[0], i = r && F.arrows !== "off" && !Zi ? [{
		from: r.slice(0, 2),
		to: r.slice(2, 4),
		tone: "blue"
	}] : [];
	Ti.set({
		fen: Y.fen,
		last: Y.m,
		arrows: i,
		movable: Zi ? Zi === "w" ? "b" : "w" : "both"
	});
}
function So() {
	R.querySelector(".skc")?.remove(), xo(), Da();
	let e = "";
	for (let t = Y; t && !e; t = t.up) e = $i?.detectOpening([t.fen])?.opening.name ?? "";
	if (Q(".oname", I(e || "Starting Position")), Yi) Co();
	else {
		let e = (e) => B && e.ply <= z.moves.length && z.moves[e.ply - 1] === e.m ? B.rows[e.ply - 1].cls : null, t = (t) => {
			let n = e(t), r = n ? t.ply - 1 : -1;
			return wa(t.m, n, t === Y, `data-t="${t.id}"`, F.skills ? r : -1);
		}, n = (e) => {
			let t = "", r = e, i = !0;
			for (; r;) {
				let e = r.m;
				t += `${e.color === "w" || i ? `<span>${new T(e.before).moveNumber()}${e.color === "w" ? "." : "..."}</span>` : ""}<button class="mv ${r === Y ? "on" : ""}" data-t="${r.id}"><b>${L(e)}</b></button>`, i = !1;
				let [a, ...o] = r.kids;
				o.forEach((e) => {
					t += `(${n(e)})`;
				}), r = a;
			}
			return t;
		}, r = "", i = Ki.kids[0], a = 0, o = (e) => e.kids.slice(1).map((e) => `<div class="vr">${n(e)}</div>`).join("");
		for (; i;) {
			let e = i.m, n = `<div class="lr ${a++ % 2 ? "" : "alt"}"><span>${new T(e.before).moveNumber()}.</span>`, s = o(i.up);
			if (e.color === "w") {
				n += t(i);
				let e = i.kids[0];
				e ? (n += t(e), s += o(i), i = e.kids[0]) : i = void 0;
			} else n += "<div></div>" + t(i), i = i.kids[0];
			r += n + "</div>" + s;
		}
		Q(".list", r || "<div class=\"oname\" style=\"padding-top:18px;height:auto\">Move a piece to begin.</div>") && Ea(".list .on");
	}
	Q(".tabs5", ta("options", D.menu, "Options") + ta("explore", D.compass, "Explore", !1, Yi ? "gold" : "") + `<button class="go" data-a="toreview" aria-label="Back to review">${D.best}</button>` + ta("tback", D.left, "Back", !Y.up) + ta("tfwd", D.right, "Forward", !Y.kids.length));
}
function Co() {
	let e = new T(Y.fen), t = Y.fen.split(" ").slice(0, 4).join(" "), n = Y.fen.split(" ").slice(0, 3).join(" ") + " -", r = Qi?.[t]?.[2] ?? Qi?.[n]?.[2] ?? {}, i = Object.values(r).reduce((e, t) => e + t, 0), a = e.moves({ verbose: !0 }).map((e) => ({
		m: e,
		n: r[e.san] ?? 0,
		nm: $i?.detectOpening([e.after])?.opening.name ?? ""
	})).filter((e) => e.n || e.nm).sort((e, t) => t.n - e.n);
	Q(".list", a.length ? a.map((e) => `<button class="ex" data-ex="${I(e.m.san)}"><b>${L(e.m)}</b><span>${I(e.nm)}</span><em>${i && e.n ? Math.max(1, Math.round(e.n / i * 100)) + "%" : ""}</em></button>`).join("") : "<div class=\"oname\" style=\"padding-top:18px;height:auto\">No known openings from this position.</div>");
}
function wo(e) {
	$(), Wr.stop();
	let t = Hi;
	Ti.flip(t === "b");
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
	if (e === "opening") J = n({
		fen: z.fens[0],
		start: z.fens[0],
		say: [`Let's replay the ${B.opening ?? "opening"}. Play a book move for ${t === "w" ? "White" : "Black"}, and I'll answer for the other side.`]
	});
	else if (e === "endgame") {
		let e = Ba();
		J = n({
			fen: z.fens[e],
			start: z.fens[e],
			ev: B.evals[e],
			prev: z.moves[e - 1] ?? null,
			say: [To(B.evals[e], t)]
		});
	} else J = n({ list: za(e) }), Eo(0);
	V = "drill", Ri = "", Z(), (J.kind === "opening" || J.kind === "endgame") && Ao();
}
var To = (e, t) => {
	let n = li(e) * (t === "w" ? 1 : -1);
	return n > 150 ? "You're winning here. Play it out against me and bring it home!" : n < -150 ? "This one is hard to hold. See how long you can make me work for it." : "This is balanced. Try to outplay me from here!";
};
function Eo(e) {
	let t = J, n = t.list[e];
	Object.assign(t, {
		i: e,
		fen: n.fen,
		prev: z.moves[n.ply - 1] ?? null,
		state: "ask",
		head: "",
		mk: null,
		hint: 0,
		ev: B.evals[n.ply],
		arrows: [],
		say: [`${t.kind === "tactics" ? Do([
			"There was something good here. Can you find it?",
			"What's the strongest move?",
			"Look for checks, captures and threats."
		], e) : Do(["What would improve the position most?", "Find the better plan here."], e)} ${n.played ? `In the game, ${n.played} was played.` : ""}`]
	});
}
var Do = (e, t) => e[t % e.length];
function Oo() {
	let e = J, t = e.kind === "tactics" || e.kind === "strategy", n = hi(e.fen), r = e.list.length;
	pa({
		head: e.head || void 0,
		mk: e.mk,
		body: `<div class="bt">${da(e.say, !1)}</div>`,
		key: `d${e.i}${e.state}${e.head}${e.line.length}`
	});
	let i = t ? Wt(e.fen, e.list[e.i].best) : null, a = e.arrows ?? [], o = e.hint && i ? [ya({
		sq: i.from,
		tone: "green"
	})] : [];
	Ti.set({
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
	}), ua(e.ev, n), Da(), R.querySelector(".skc")?.remove(), Q(".strip", `<span></span><div style="text-align:center;color:#c3c2c1;font-weight:600">${t ? `${e.i + 1} of ${r}<div style="display:flex;gap:6px;justify-content:center;margin-top:9px">${e.list.map((t, n) => `<i style="width:${n === e.i ? 20 : 8}px;height:8px;border-radius:4px;background:${n < e.i || n === e.i && e.state === "right" ? "#81b64c" : n === e.i ? "#fff" : "#4b4847"};transition:.25s"></i>`).join("")}</div>` : `${e.you === "w" ? "You are White" : "You are Black"}${e.line.length ? ` · ${Math.ceil(e.line.length / 2)} move${e.line.length > 2 ? "s" : ""}` : ""}`}</div><span></span>`);
	let s = e.i === r - 1;
	Q(".acts", t ? ta("dhint", D.hint, "Hint", e.state !== "ask" || e.hint > 1) + ta("dsolve", D.hand, "Solution", e.state === "right" || e.state === "shown") + ta("dagain", D.retry, "Retry", e.state === "ask") + `<button class="go" data-a="dnext">${s ? "Finish" : "Next"}</button>` : ta("dhint2", D.hint, "Hint", e.state !== "ask") + ta("dundo", D.undo, "Undo", e.line.length < 2 || e.state === "wait") + ta("drestart", D.retry, "Restart") + "<button class=\"go\" data-a=\"dend\">Finish</button>");
}
function ko(e, t, n) {
	let r = J, i;
	try {
		i = new T(r.fen).move({
			from: e,
			to: t,
			promotion: n ?? "q"
		});
	} catch {
		return;
	}
	if (ao(i), r.arrows = [], r.kind === "opening") {
		let e = $i?.detectOpening([i.after])?.opening.name, t = $i && new T(r.fen).moves({ verbose: !0 }).filter((e) => $i.detectOpening([e.after]));
		if (!e) {
			r.state = "wrong";
			let e = t?.[0];
			r.prev = i, r.fen = i.after, r.head = `${L(i, !0)} leaves the book`, r.mk = "Wrong", r.say = [e ? `Theory continues with ${t.slice(0, 3).map((e) => e.san).join(" or ")}. Try again!` : "That's the end of the line here. Well done!"], bi(Si), Z(), setTimeout(() => {
				J === r && r.state === "wrong" && (r.fen = i.before, r.prev = r.line[r.line.length - 1] ?? null, r.state = "ask", r.head = "", r.mk = null, Z());
			}, 1900);
			return;
		}
		r.fen = i.after, r.prev = i, r.line.push(i), r.head = `${L(i, !0)} is a book move`, r.mk = "Book", r.say = [`${e}.`], r.state = "wait", Z(), Ao();
		return;
	}
	if (r.kind === "endgame") {
		r.fen = i.after, r.prev = i, r.line.push(i), r.state = "wait", r.head = "", r.mk = null;
		let e = r.ev;
		r.say = ["Let me think…"], Z(), jo(i, e);
		return;
	}
	let a = r.list[r.i], o = i.san === a.best || i.san.endsWith("#");
	r.fen = i.after, r.prev = i;
	let s = (e, t) => {
		r.state = "right", r.hint < 2 && r.solved++, r.head = `${L(i, !0)} is ${t ? "correct!" : "good too!"}`, r.mk = "Right", r.say = e, bi(xi), Z();
	};
	if (o) {
		let e = Ht(i, z.moves[a.ply - 1])[0];
		s(e && e.kind !== "improve" ? e.ing[0] : ["That's the move Stockfish likes most. Nicely spotted!"], !0);
		return;
	}
	r.state = "wait", r.head = `${L(i, !0)}`, r.say = ["Let me check that…"], Z(), uo(i.after).then((e) => {
		if (J !== r || r.state !== "wait") return;
		r.ev = e ?? r.ev;
		let t = r.you === "w" ? 1 : -1, n = nt(t * li(B.evals[a.ply])) - nt(t * li(e));
		if (e && n <= 2) {
			s([`Stockfish slightly prefers ${a.best}, but this works just as well.`], !1);
			return;
		}
		r.state = "wrong", r.head = `${L(i, !0)} isn't it`, r.mk = "Wrong";
		let o = e && Wt(i.after, e.bestMoveSan);
		r.arrows = o ? [{
			from: o.from,
			to: o.to,
			tone: "red"
		}] : [], r.say = [i.san === a.played ? "That's what happened in the game. Look for something stronger!" : o ? `The reply ${o.san} is a problem. Give it another try!` : "Give it another try!"], bi(Si), Z();
	});
}
function Ao() {
	let e = J;
	if (new T(e.fen).turn() === e.you) return;
	if (e.kind === "endgame") {
		e.state = "wait", Z(), jo(null, e.ev);
		return;
	}
	e.state = "wait";
	let t = e.fen;
	setTimeout(() => {
		if (J !== e || e.fen !== t || !$i) return;
		let n = z.moves[e.line.length], r = new T(t).moves({ verbose: !0 }).filter((e) => $i.detectOpening([e.after])), i = e.line.every((e, t) => e.san === z.moves[t]?.san) && n && r.some((e) => e.san === n.san) ? r.find((e) => e.san === n.san) : r[Math.floor(Math.random() * r.length)];
		if (!i) {
			e.state = "done", e.head = "Well done!", e.mk = "Right", e.say = [`You know ${Math.ceil(e.line.length / 2)} moves of theory here. That's where the book ends.`], bi(Ci), Z();
			return;
		}
		ao(i), e.fen = i.after, e.prev = i, e.line.push(i), new T(e.fen).moves({ verbose: !0 }).some((e) => $i.detectOpening([e.after])) ? (e.state = "ask", e.head = `${L(i, !0)} is a book move`, e.mk = "Book", e.say = [`${$i.detectOpening([i.after]).opening.name}. Your turn!`]) : (e.state = "done", e.head = "Well done!", e.mk = "Right", e.say = [`That's all of the known theory in the ${$i.detectOpening([i.after]).opening.name}.`], bi(Ci)), Z();
	}, 650);
}
async function jo(e, t) {
	let n = J, r = n.fen, i = () => {
		let e = hi(n.fen);
		if (!e) return !1;
		n.state = "done";
		let t = e === (n.you === "w" ? "1-0" : "0-1");
		return n.head = e === "½-½" ? "Draw" : t ? "You won!" : "Checkmate", n.mk = t ? "Right" : null, n.say = [t ? "Excellent technique. You turned it into a full point!" : e === "½-½" ? "A draw. Sometimes that's a great result!" : "I got you this time. Press Restart to try again."], t && (bi(Ci), $a()), Z(), !0;
	};
	if (i()) return;
	let a = await Wr.ask(r, {
		depth: 16,
		pv: 1,
		ms: 900
	});
	if (J !== n || n.fen !== r || !a[0]?.san[0]) return;
	let o = Gr(a), s = ["Your turn."], c = null;
	e && t && o && (c = po(e, t, o, !1), s = Jt({
		m: e,
		cls: c,
		before: t,
		after: o,
		best: Wt(e.before, t.bestMoveSan),
		ply: 60 + n.line.length,
		seed: n.line.length,
		you: n.you,
		tried: !0
	}).toks);
	let l = new T(r).move(a[0].san[0]);
	ao(l), n.fen = l.after, n.prev = l, n.line.push(l), n.ev = o, !i() && (n.head = e && c ? `${L(e, !0)} ${Yt(c, c === "Best")}` : "", n.mk = c, n.say = s, n.state = "ask", Z(), uo(n.fen).then((e) => {
		e && J === n && n.fen === l.after && (n.ev = e, ua(e));
	}));
}
function Mo(e, t, n = {}) {
	let r = R.querySelector(".shade"), i = r && r.dataset.id === n.id ? r.querySelector(".sheet").scrollTop : 0, a = r?.dataset.id === n.id && !!r;
	if (r || (r = document.createElement("div"), r.className = "shade", R.append(r)), r.dataset.id = n.id ?? "", r.innerHTML = `<div class="sheet ${n.full ? "full" : ""}" role="dialog" aria-modal="true" aria-label="${e}"><h2 class="${n.big ? "big" : ""}"><span>${e}</span><button data-a="x" aria-label="Close">${D.close}</button></h2>${t}</div>`, a) {
		let e = r.querySelector(".sheet");
		e.style.animation = "none", e.scrollTop = i;
	} else {
		let e = r.querySelector(".sheet");
		e.tabIndex = -1, e.focus({ preventScroll: !0 });
	}
}
var No = () => R.querySelector(".shade")?.remove();
function Po() {
	let e = (e, t) => `<button class="set" role="switch" aria-checked="${F[e]}" data-tg="${e}">${t}<span class="tg"></span></button>`, t = (e, t, n) => `<label class="set">${t}<em>${n.find((t) => String(t[0]) === String(F[e]))?.[1] ?? ""}${D.sort}</em><select data-sel="${e}">${n.map((t) => `<option value="${t[0]}" ${String(t[0]) === String(F[e]) ? "selected" : ""}>${t[1]}</option>`).join("")}</select></label>`;
	Mo("Settings", e("voice", "Voice") + e("skills", "Skills") + e("face", "Show Coach Avatar") + t("arrows", "Arrows", [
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
	]) + e("time", "Show Time Spent On Move") + e("sound", "Sound") + `<button class="set" data-a="stops">Pause On<em>${F.stops.length} types${D.right}</em></button><button class="set" data-a="coaches">Coach<em>${ze.find((e) => e.id === F.coach)?.name}${D.right}</em></button>`, {
		full: !0,
		id: "set"
	});
}
var Fo = [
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
], Io = () => Mo("Pause On", Fo.map((e) => `<button class="set" role="switch" aria-checked="${F.stops.includes(e)}" data-stop="${e}"><span style="display:flex;gap:12px;align-items:center;flex:1">${Le(e)}${e === "Book" ? "Last Book Move" : e}</span><span class="tg"></span></button>`).join(""), {
	full: !0,
	id: "stops"
}), Lo = () => Mo("Choose Your Coach", `<div class="coaches">${ze.map((e) => `<button class="cc ${e.id === F.coach ? "on" : ""}" data-coach="${e.id}">${e.svg}${e.name}<span>${e.note}</span></button>`).join("")}</div>`, { id: "coach" }), Ro = "Fundamentals";
function zo() {
	let e = qr.filter((e) => e.cat === Ro).sort((e, t) => Bo(e) - Bo(t));
	Mo("Skills", `<div class="stabs">${Kr.map((e) => `<button data-cat="${e}" class="${e === Ro ? "on" : ""}">${e}</button>`).join("")}</div>${e.map((e) => `<button class="sk ${ei(e) ? "" : "lock"}" data-skill="${e.id}"><i style='background-image:${je[e.pc]}'></i><div><h4>${e.name}${Qr(e) ? "<b>Mastered</b>" : `<span>${Zr(e.id)}/${e.need}</span>`}</h4><div class="mt"><i style="width:${Math.min(100, Zr(e.id) / e.need * 100)}%"></i></div></div></button>`).join("")}`, {
		big: !0,
		full: !0,
		id: "sk" + Ro
	});
}
var Bo = (e) => Qr(e) ? 1 : ei(e) ? 0 : 2, Vo = (e) => Mo(e.name, `<div style="display:grid;justify-items:center;gap:16px;padding-bottom:18px;text-align:center"><i style='width:110px;height:110px;background:${je[e.pc]} center/contain no-repeat'></i><p style="line-height:21px;color:#c3c2c1">${e.text}</p><b>${Qr(e) ? "Mastered" : ei(e) ? `${Zr(e.id)} of ${e.need} points` : "Master another skill in this group to unlock it."}</b></div><button class="go" data-a="skills">Got it!</button>`, {
	big: !0,
	id: "ski"
}), Ho = () => Mo("Options", `<button class="opt" data-a="flip">${D.flip}Flip board</button><button class="opt" data-a="reset">${D.retry}Reset analysis</button><button class="opt" data-a="bot">${D.bot}${Zi ? "Stop playing Stockfish" : "Finish vs Stockfish"}</button><button class="opt" data-a="share">${D.share}Share game</button><button class="opt" data-a="new">${D.plus}Load another game</button>`, { id: "opt" });
async function Uo() {
	let e = z.pgn;
	No();
	try {
		navigator.share && matchMedia("(pointer:coarse)").matches ? await navigator.share({
			title: `${z.white} vs ${z.black}`,
			text: e
		}) : (await navigator.clipboard.writeText(e), eo("Game copied"));
	} catch {}
}
var Wo = {
	back: () => {
		V === "sum" || V === "load" || V === "busy" ? V === "load" && z && B ? (V = "sum", Z()) : $o() : V === "rev" ? U !== "idle" || W ? mo() : ($(), Ja(), V = "sum", Z()) : V === "ana" ? (Wr.stop(), Ja(), V = Xi === "drill" ? "take" : Xi, Z()) : V === "drill" ? (Wr.stop(), J = null, Ti.flip(ea() === "b"), V = "take", Z()) : (V = "sum", Z());
	},
	lens: ho,
	gear: Po,
	start: () => {
		Ja(), H = 0, V = "rev", Z(), F.auto ? ro() : Mi = window.setTimeout(() => {
			V === "rev" && H === 0 && U === "idle" && no();
		}, 350);
	},
	chev: () => {
		Fi = !Fi;
		let e = X(".pane").scrollTop;
		R.querySelectorAll(".fold").forEach((e) => e.classList.toggle("op", Fi)), X(".chev").classList.toggle("up", Fi), X(".chev").setAttribute("aria-label", Fi ? "Show fewer move types" : "Show all move types"), X(".pane").scrollTop = e, la.delete(".pane");
	},
	take: () => {
		V = "take", Z(), X(".pane").scrollTop = 0;
	},
	done: () => $o(),
	new: () => {
		No(), $(), Wr.stop(), V = "load", Wi = "", Z();
	},
	next: () => {
		if (W || U === "explore" && Di !== q + 1) U === "explore" && W ? (W = null, Z()) : mo();
		else if (U === "retry" || U === "explore") {
			let e = Di;
			Ja(), H = e, no();
		} else no();
	},
	show: oo,
	best: () => {
		$(), W = "best", Ai = null;
		let e = na();
		e && ao(ra(e)), Z();
	},
	retry: so,
	hint: () => {
		ji = Math.min(2, ji + 1), Z();
	},
	undo: () => {
		G = G.slice(0, K), K--, Wr.stop(), vi("move"), K < 0 ? Ya(lo, !0) : Z();
	},
	prev: () => io(-1),
	fwd: () => io(1),
	first: () => {
		$(), Ya(0);
	},
	last: () => {
		$(), Ya(z.moves.length);
	},
	auto: ro,
	opening: () => {
		ho(), Yi = !0, Z();
	},
	skills: zo,
	coaches: Lo,
	stops: Io,
	x: () => {
		No(), Z();
	},
	options: Ho,
	flip: () => {
		Ti.flip(), No(), la.delete(".pb[data-p=t]"), Z();
	},
	reset: () => {
		No(), U = "idle", G = [];
		let e = Y.ply;
		ho();
		let t = Ki;
		for (; t.kids[0] && t.ply < e;) t = t.kids[0];
		bo(t);
	},
	share: () => void Uo(),
	bot: () => {
		No(), Zi = Zi ? null : new T(Y.fen).turn() === "w" ? "b" : "w", eo(Zi ? `You play ${Zi === "w" ? "Black" : "White"} from here` : "Free analysis"), Z();
	},
	explore: () => {
		Yi = !Yi, Z();
	},
	toreview: () => {
		let e = Math.min(Y.ply, z?.moves.length ?? 0), t = Y;
		for (; t.up && z?.moves[t.ply - 1] !== t.m;) t = t.up;
		Wr.stop(), B && (Ja(), Ya(t.up || !e ? t.ply : 0, !0));
	},
	tback: () => bo(Y.up),
	tfwd: () => bo(Y.kids[0]),
	recent: () => void Wa(),
	load: () => void Ga(),
	dhint: () => {
		J.hint++, Z();
	},
	dsolve: () => {
		let e = J, t = e.list[e.i], n = Wt(t.fen, t.best);
		Object.assign(e, {
			fen: n.after,
			prev: n,
			state: "shown",
			head: `${L(n, !0)} is best`,
			mk: "Best",
			say: Ht(n, z.moves[t.ply - 1])[0].ing[0],
			hint: 0,
			arrows: []
		}), ao(n), Z();
	},
	dagain: () => {
		Eo(J.i), Z();
	},
	dnext: () => {
		let e = J;
		if (e.i < e.list.length - 1) Eo(e.i + 1), Z();
		else {
			let t = e.solved;
			t === e.list.length && ($a(), bi(Ci)), eo(`${t} of ${e.list.length} solved`), Wo.back();
		}
	},
	dhint2: () => {
		let e = J;
		if (e.kind === "opening") {
			e.arrows = new T(e.fen).moves({ verbose: !0 }).filter((e) => $i.detectOpening([e.after])).slice(0, 3).map((e) => ({
				from: e.from,
				to: e.to,
				tone: "green"
			})), Z();
			return;
		}
		let t = e.fen;
		uo(t).then((n) => {
			let r = n && Wt(t, n.bestMoveSan);
			r && J === e && e.fen === t && (e.arrows = [{
				from: r.from,
				to: r.to,
				tone: "green"
			}], Z());
		});
	},
	dundo: () => {
		let e = J, t = new T(e.fen).turn() === e.you ? 2 : 1;
		e.line.splice(-t);
		let n = e.line[e.line.length - 1];
		e.fen = n?.after ?? e.start, e.prev = n ?? null, Object.assign(e, {
			state: "ask",
			head: "",
			mk: null,
			say: ["Take another try from here."],
			arrows: []
		}), Wr.stop(), Z(), new T(e.fen).turn() !== e.you && Ao();
	},
	drestart: () => {
		Wr.stop(), wo(J.kind);
	},
	dend: () => Wo.back()
};
function Go(e) {
	let t = e.target;
	if (t.classList.contains("shade")) {
		No(), Z();
		return;
	}
	let n = t.closest("[data-graph]");
	if (n && z && B) {
		let t = n.getBoundingClientRect();
		$(), Ya(Math.round(Math.min(1, Math.max(0, (e.clientX - t.left) / t.width)) * z.moves.length));
		return;
	}
	let r = t.closest("button,[data-hi]");
	if (!r || r.disabled) return;
	let i = r.dataset;
	if (i.a) /^(gear|skills|coaches|options)$/.test(i.a) && $(), Wo[i.a]?.();
	else if (i.ply) $(), Ya(+i.ply);
	else if (i.n) K = +i.n, ao(G[K].m), W = null, Z();
	else if (i.step) $(), ki = +i.step, ao(Oi[ki].m), Z();
	else if (i.pv) {
		let e = na(), t = xa(e.m.after, e.after.pv, +i.pv + 1);
		G = G.slice(0, K + 1), t.forEach((e) => G.push({
			m: e,
			before: null,
			after: null,
			cls: null
		}));
		let n = K + 1;
		K = G.length - 1, ao(t[t.length - 1]);
		for (let e = n; e < K; e++) G[e].cls = "Best";
		Z(), fo(K);
	} else if (i.hi) {
		let e = _a?.toks[+i.hi];
		e && typeof e != "string" && (Ai = Ai === e.h ? null : e.h, Z());
	} else if (i.side) Hi = i.side, Va = null, Z();
	else if (i.topic) Va = Va === i.topic ? null : i.topic, Z();
	else if (i.go) Ya(+i.go);
	else if (i.drill) wo(i.drill);
	else if (i.t) {
		let e = (t) => {
			if (t.id === +i.t) return t;
			for (let n of t.kids) {
				let t = e(n);
				if (t) return t;
			}
			return null;
		};
		bo(e(Ki));
	} else if (i.line) {
		let [e, t] = i.line.split(",").map(Number), n = Ji[e].san.slice(0, t + 1);
		for (let e of n) {
			let t = new T(Y.fen).move(e), n = Y.kids.find((e) => e.m.san === t.san);
			if (n) Y = n;
			else {
				let e = {
					id: qi++,
					m: t,
					fen: t.after,
					up: Y,
					kids: [],
					ev: null,
					ply: Y.ply + 1
				};
				Y.kids.push(e), Y = e;
			}
		}
		ao(Y.m), Ji = [], yo(), Z();
	} else if (i.ex) {
		let e = new T(Y.fen).move(i.ex);
		ao(e), _o(e);
	} else if (i.gm) {
		let e = Ui[+i.gm], t = (ii("chess-username") ?? "").toLowerCase();
		Ka(e.pgn, e.white.username.toLowerCase() === t ? "w" : "b");
	} else if (i.tg) {
		let e = i.tg;
		if (F[e] = !F[e], ci(), e === "voice" && !F.voice) try {
			speechSynthesis.cancel();
		} catch {}
		Po(), Ko();
	} else i.stop ? (F.stops = F.stops.includes(i.stop) ? F.stops.filter((e) => e !== i.stop) : [...F.stops, i.stop], ci(), Io()) : i.coach ? (F.coach = i.coach, ci(), la.delete(".coach"), la.delete(".pane"), No(), Z()) : i.cat ? (Ro = i.cat, zo()) : i.skill && Vo(qr.find((e) => e.id === i.skill));
}
function Ko() {
	X(".ev").style.visibility = F.bar === "off" ? "hidden" : "", z && B && Z();
}
function qo(e) {
	let t = e.target, n = t.dataset?.sel;
	if (n) {
		if (F[n] = typeof oi[n] == "number" ? +t.value : t.value, ci(), n === "depth" && z) {
			No(), Ka(z.pgn, z.you);
			return;
		}
		Po(), Ko();
	}
}
function Jo(e) {
	if (!R || e.metaKey || e.ctrlKey || e.altKey) return;
	let t = e.composedPath()[0];
	if (/INPUT|TEXTAREA|SELECT/.test(t.tagName) && e.key !== "Escape") return;
	let n = R.querySelector(".shade");
	if (e.key === "Escape") {
		e.preventDefault(), e.stopPropagation(), n ? (No(), Z()) : Wo.back();
		return;
	}
	if (n) return;
	let r = e.key;
	if (e.stopPropagation(), V === "rev") {
		if (r === "ArrowLeft") io(-1);
		else if (r === "ArrowRight") io(1);
		else if (r === "ArrowUp") Wo.first();
		else if (r === "ArrowDown") Wo.last();
		else if (r === " " && t.tagName !== "BUTTON") Wo.next();
		else return;
		e.preventDefault();
	} else if (V === "ana") {
		if (r === "ArrowLeft") bo(Y.up);
		else if (r === "ArrowRight") bo(Y.kids[0]);
		else return;
		e.preventDefault();
	}
}
function Yo(e) {
	let t = 0, n = 0, r = !1, i = !1;
	e.addEventListener("pointerdown", (e) => {
		V === "rev" && (r = !0, i = !1, t = e.clientX, n = 0);
	}), addEventListener("pointermove", (e) => {
		if (!(!r || !R)) for (n += e.clientX - t, t = e.clientX; Math.abs(n) > 46;) i = !0, io(n > 0 ? -1 : 1), n -= Math.sign(n) * 46;
	}), addEventListener("pointerup", () => {
		r = !1;
	}), addEventListener("pointercancel", () => {
		r = !1;
	}), e.addEventListener("click", (e) => {
		i &&= (e.stopPropagation(), !1);
	}, !0);
}
function Xo(e) {
	let t = 0, n = !1, r = 0;
	e.addEventListener("pointerdown", (i) => {
		!i.target.closest(".bub") || matchMedia("(min-width:900px)").matches || (n = !0, t = i.clientY, r = 0, e.style.transition = "none");
	}), addEventListener("pointermove", (i) => {
		if (!n || !R) return;
		r = i.clientY - t;
		let a = X(".bub").offsetHeight - 24;
		e.style.transform = `translateY(${Math.max(0, Math.min(a, (zi ? a : 0) + r))}px)`;
	});
	let i = () => {
		!n || !R || (n = !1, e.style.transition = "", Math.abs(r) > 24 ? zi = r > 0 : zi && Math.abs(r) < 5 && (zi = !1), e.style.transform = zi ? `translateY(${X(".bub").offsetHeight - 24}px)` : "");
	};
	addEventListener("pointerup", i), addEventListener("pointercancel", i);
}
function Zo(e = {}) {
	R || (Ei = e.onClose, la.clear(), Ri = "", sa(), R.addEventListener("change", qo), addEventListener("resize", Qo), X(".ev").style.visibility = F.bar === "off" ? "hidden" : "", xr(), e.pgn ? Ka(e.pgn, e.you ?? null) : (z = null, B = null, V = "load", Wi = "", Z()), R.tabIndex = -1, R.focus({ preventScroll: !0 }));
}
var Qo = () => {
	R && (la.delete(".strip"), Z());
};
function $o() {
	if (!R) return;
	$(), Pi++, Vr(), Wr.kill();
	try {
		speechSynthesis.cancel();
	} catch {}
	let e = R, t = wi;
	R = null, removeEventListener("keydown", Jo, !0), removeEventListener("resize", Qo), e.classList.add("bye"), setTimeout(() => t.remove(), 240), Ei?.();
}
var es = () => !!R;
//#endregion
export { $o as close, es as isOpen, Zo as open };
