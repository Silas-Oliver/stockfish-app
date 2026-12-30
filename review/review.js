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
	var s = {}, c = o.grammarSource, l = { pgn: _t }, u = _t, d = "[", f = "\"", p = "]", m = ".", h = "O-O-O", g = "O-O", ee = "0-0-0", _ = "0-0", v = "$", y = "{", b = "}", x = ";", te = "(", ne = ")", S = "1-0", re = "0-1", ie = "1/2-1/2", ae = "*", oe = /^[a-zA-Z]/, se = /^[^"]/, ce = /^[0-9]/, le = /^[.]/, ue = /^[a-zA-Z1-8\-=]/, de = /^[+#]/, fe = /^[!?]/, pe = /^[^}]/, me = /^[^\r\n]/, he = /^[ \t\r\n]/, ge = j("tag pair"), _e = A("[", !1), ve = A("\"", !1), ye = A("]", !1), be = j("tag name"), C = ft([["a", "z"], ["A", "Z"]], !1, !1), xe = j("tag value"), Se = ft(["\""], !0, !1), Ce = j("move number"), we = ft([["0", "9"]], !1, !1), Te = A(".", !1), Ee = ft(["."], !1, !1), w = j("standard algebraic notation"), De = A("O-O-O", !1), Oe = A("O-O", !1), ke = A("0-0-0", !1), Ae = A("0-0", !1), T = ft([
		["a", "z"],
		["A", "Z"],
		["1", "8"],
		"-",
		"="
	], !1, !1), je = ft(["+", "#"], !1, !1), Me = j("suffix annotation"), Ne = ft(["!", "?"], !1, !1), Pe = j("NAG"), Fe = A("$", !1), Ie = j("brace comment"), Le = A("{", !1), Re = ft(["}"], !0, !1), ze = A("}", !1), Be = j("rest of line comment"), Ve = A(";", !1), He = ft(["\r", "\n"], !0, !1), Ue = j("variation"), We = A("(", !1), Ge = A(")", !1), Ke = j("game termination marker"), qe = A("1-0", !1), Je = A("0-1", !1), Ye = A("1/2-1/2", !1), Xe = A("*", !1), Ze = j("whitespace"), Qe = ft([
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
	}, E = function(e) {
		return e.trim();
	}, D = function(e) {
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
	function j(e) {
		return {
			type: "other",
			description: e
		};
	}
	function mt(e) {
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
	function ht(e, t, n) {
		var r = mt(e), i = mt(t);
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
	function M(e) {
		O < lt || (O > lt && (lt = O, ut = []), ut.push(e));
	}
	function gt(e, t, n) {
		return new a(a.buildMessage(e, t), e, t, n);
	}
	function _t() {
		var e = O;
		return e = $e(vt(), St()), e;
	}
	function vt() {
		for (var e = O, t = [], n = yt(); n !== s;) t.push(n), n = yt();
		return n = Nt(), e = et(t), e;
	}
	function yt() {
		var e, t, n, r, a, o, c;
		return k++, e = O, Nt(), i.charCodeAt(O) === 91 ? (t = d, O++) : (t = s, k === 0 && M(_e)), t === s ? (O = e, e = s) : (Nt(), n = bt(), n === s ? (O = e, e = s) : (Nt(), i.charCodeAt(O) === 34 ? (r = f, O++) : (r = s, k === 0 && M(ve)), r === s ? (O = e, e = s) : (a = xt(), i.charCodeAt(O) === 34 ? (o = f, O++) : (o = s, k === 0 && M(ve)), o === s ? (O = e, e = s) : (Nt(), i.charCodeAt(O) === 93 ? (c = p, O++) : (c = s, k === 0 && M(ye)), c === s ? (O = e, e = s) : e = tt(n, a))))), k--, e === s && k === 0 && M(ge), e;
	}
	function bt() {
		var e, t, n;
		if (k++, e = O, t = [], n = i.charAt(O), oe.test(n) ? O++ : (n = s, k === 0 && M(C)), n !== s) for (; n !== s;) t.push(n), n = i.charAt(O), oe.test(n) ? O++ : (n = s, k === 0 && M(C));
		else t = s;
		return e = t === s ? t : i.substring(e, O), k--, e === s && (t = s, k === 0 && M(be)), e;
	}
	function xt() {
		var e, t, n;
		for (k++, e = O, t = [], n = i.charAt(O), se.test(n) ? O++ : (n = s, k === 0 && M(Se)); n !== s;) t.push(n), n = i.charAt(O), se.test(n) ? O++ : (n = s, k === 0 && M(Se));
		return e = i.substring(e, O), k--, t = s, k === 0 && M(xe), e;
	}
	function St() {
		var e = O, t = N(), n;
		return Nt(), n = Mt(), n === s && (n = null), Nt(), e = nt(t, n), e;
	}
	function N() {
		var e = O, t = Ot(), n, r;
		for (t === s && (t = null), n = [], r = Ct(); r !== s;) n.push(r), r = Ct();
		return e = rt(t, n), e;
	}
	function Ct() {
		var e = O, t, n, r, i, a, o, c;
		if (Nt(), wt(), Nt(), t = Tt(), t !== s) {
			for (n = Et(), n === s && (n = null), r = [], i = Dt(); i !== s;) r.push(i), i = Dt();
			for (i = Nt(), a = Ot(), a === s && (a = null), o = [], c = jt(); c !== s;) o.push(c), c = jt();
			e = it(t, n, r, a, o);
		} else O = e, e = s;
		return e;
	}
	function wt() {
		var e, t, n, r, a, o;
		for (k++, e = O, t = [], n = i.charAt(O), ce.test(n) ? O++ : (n = s, k === 0 && M(we)); n !== s;) t.push(n), n = i.charAt(O), ce.test(n) ? O++ : (n = s, k === 0 && M(we));
		if (i.charCodeAt(O) === 46 ? (n = m, O++) : (n = s, k === 0 && M(Te)), n !== s) {
			for (r = Nt(), a = [], o = i.charAt(O), le.test(o) ? O++ : (o = s, k === 0 && M(Ee)); o !== s;) a.push(o), o = i.charAt(O), le.test(o) ? O++ : (o = s, k === 0 && M(Ee));
			t = [
				t,
				n,
				r,
				a
			], e = t;
		} else O = e, e = s;
		return k--, e === s && (t = s, k === 0 && M(Ce)), e;
	}
	function Tt() {
		var e, t, n, r, a, o;
		if (k++, e = O, t = O, i.substr(O, 5) === h ? (n = h, O += 5) : (n = s, k === 0 && M(De)), n === s && (i.substr(O, 3) === g ? (n = g, O += 3) : (n = s, k === 0 && M(Oe)), n === s && (i.substr(O, 5) === ee ? (n = ee, O += 5) : (n = s, k === 0 && M(ke)), n === s && (i.substr(O, 3) === _ ? (n = _, O += 3) : (n = s, k === 0 && M(Ae)), n === s)))) if (n = O, r = i.charAt(O), oe.test(r) ? O++ : (r = s, k === 0 && M(C)), r !== s) {
			if (a = [], o = i.charAt(O), ue.test(o) ? O++ : (o = s, k === 0 && M(T)), o !== s) for (; o !== s;) a.push(o), o = i.charAt(O), ue.test(o) ? O++ : (o = s, k === 0 && M(T));
			else a = s;
			a === s ? (O = n, n = s) : (r = [r, a], n = r);
		} else O = n, n = s;
		return n === s ? (O = t, t = s) : (r = i.charAt(O), de.test(r) ? O++ : (r = s, k === 0 && M(je)), r === s && (r = null), n = [n, r], t = n), e = t === s ? t : i.substring(e, O), k--, e === s && (t = s, k === 0 && M(w)), e;
	}
	function Et() {
		var e, t, n;
		for (k++, e = O, t = [], n = i.charAt(O), fe.test(n) ? O++ : (n = s, k === 0 && M(Ne)); n !== s;) t.push(n), t.length >= 2 ? n = s : (n = i.charAt(O), fe.test(n) ? O++ : (n = s, k === 0 && M(Ne)));
		return t.length < 1 ? (O = e, e = s) : e = t, k--, e === s && (t = s, k === 0 && M(Me)), e;
	}
	function Dt() {
		var e, t, n, r, a;
		if (k++, e = O, Nt(), i.charCodeAt(O) === 36 ? (t = v, O++) : (t = s, k === 0 && M(Fe)), t !== s) {
			if (n = O, r = [], a = i.charAt(O), ce.test(a) ? O++ : (a = s, k === 0 && M(we)), a !== s) for (; a !== s;) r.push(a), a = i.charAt(O), ce.test(a) ? O++ : (a = s, k === 0 && M(we));
			else r = s;
			n = r === s ? r : i.substring(n, O), n === s ? (O = e, e = s) : e = at(n);
		} else O = e, e = s;
		return k--, e === s && k === 0 && M(Pe), e;
	}
	function Ot() {
		var e = kt();
		return e === s && (e = At()), e;
	}
	function kt() {
		var e, t, n, r, a;
		if (k++, e = O, i.charCodeAt(O) === 123 ? (t = y, O++) : (t = s, k === 0 && M(Le)), t !== s) {
			for (n = O, r = [], a = i.charAt(O), pe.test(a) ? O++ : (a = s, k === 0 && M(Re)); a !== s;) r.push(a), a = i.charAt(O), pe.test(a) ? O++ : (a = s, k === 0 && M(Re));
			n = i.substring(n, O), i.charCodeAt(O) === 125 ? (r = b, O++) : (r = s, k === 0 && M(ze)), r === s ? (O = e, e = s) : e = ot(n);
		} else O = e, e = s;
		return k--, e === s && (t = s, k === 0 && M(Ie)), e;
	}
	function At() {
		var e, t, n, r, a;
		if (k++, e = O, i.charCodeAt(O) === 59 ? (t = x, O++) : (t = s, k === 0 && M(Ve)), t !== s) {
			for (n = O, r = [], a = i.charAt(O), me.test(a) ? O++ : (a = s, k === 0 && M(He)); a !== s;) r.push(a), a = i.charAt(O), me.test(a) ? O++ : (a = s, k === 0 && M(He));
			n = i.substring(n, O), e = E(n);
		} else O = e, e = s;
		return k--, e === s && (t = s, k === 0 && M(Be)), e;
	}
	function jt() {
		var e, t, n, r;
		return k++, e = O, Nt(), i.charCodeAt(O) === 40 ? (t = te, O++) : (t = s, k === 0 && M(We)), t === s ? (O = e, e = s) : (n = N(), n === s ? (O = e, e = s) : (Nt(), i.charCodeAt(O) === 41 ? (r = ne, O++) : (r = s, k === 0 && M(Ge)), r === s ? (O = e, e = s) : e = D(n))), k--, e === s && k === 0 && M(Ue), e;
	}
	function Mt() {
		var e, t, n;
		return k++, e = O, i.substr(O, 3) === S ? (t = S, O += 3) : (t = s, k === 0 && M(qe)), t === s && (i.substr(O, 3) === re ? (t = re, O += 3) : (t = s, k === 0 && M(Je)), t === s && (i.substr(O, 7) === ie ? (t = ie, O += 7) : (t = s, k === 0 && M(Ye)), t === s && (i.charCodeAt(O) === 42 ? (t = ae, O++) : (t = s, k === 0 && M(Xe))))), t === s ? (O = e, e = s) : (Nt(), n = Ot(), n === s && (n = null), e = st(t, n)), k--, e === s && (t = s, k === 0 && M(Ke)), e;
	}
	function Nt() {
		var e, t;
		for (k++, e = [], t = i.charAt(O), he.test(t) ? O++ : (t = s, k === 0 && M(Qe)); t !== s;) e.push(t), t = i.charAt(O), he.test(t) ? O++ : (t = s, k === 0 && M(Qe));
		return k--, t = s, k === 0 && M(Ze), e;
	}
	if (dt = u(), o.peg$library) return {
		peg$result: dt,
		peg$currPos: O,
		peg$FAILED: s,
		peg$maxFailExpected: ut,
		peg$maxFailPos: lt
	};
	if (dt !== s && O === i.length) return dt;
	throw dt !== s && O < i.length && M(pt()), gt(ut, lt < i.length ? i.charAt(lt) : null, lt < i.length ? ht(lt, lt + 1) : ht(lt, lt));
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
var f = d(214711438343225530594246349426526445598n), p = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => f()))), m = Array.from({ length: 8 }, () => f()), h = Array.from({ length: 16 }, () => f()), g = f(), ee = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", _ = class {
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
		for (let e in b) b[e] & o && (this.flags += y[e]);
		s && (this.captured = s), c && (this.promotion = c, this.lan += c);
	}
	isCapture() {
		return this.flags.indexOf(y.CAPTURE) > -1;
	}
	isPromotion() {
		return this.flags.indexOf(y.PROMOTION) > -1;
	}
	isEnPassant() {
		return this.flags.indexOf(y.EP_CAPTURE) > -1;
	}
	isKingsideCastle() {
		return this.flags.indexOf(y.KSIDE_CASTLE) > -1;
	}
	isQueensideCastle() {
		return this.flags.indexOf(y.QSIDE_CASTLE) > -1;
	}
	isBigPawn() {
		return this.flags.indexOf(y.BIG_PAWN) > -1;
	}
}, v = -1, y = {
	NORMAL: "n",
	CAPTURE: "c",
	BIG_PAWN: "b",
	EP_CAPTURE: "e",
	PROMOTION: "p",
	KSIDE_CASTLE: "k",
	QSIDE_CASTLE: "q",
	NULL_MOVE: "-"
}, b = {
	NORMAL: 1,
	CAPTURE: 2,
	BIG_PAWN: 4,
	EP_CAPTURE: 8,
	PROMOTION: 16,
	KSIDE_CASTLE: 32,
	QSIDE_CASTLE: 64,
	NULL_MOVE: 128
}, x = {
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
	...x,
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
	k: b.KSIDE_CASTLE,
	q: b.QSIDE_CASTLE
}, he = {
	w: [{
		square: S.a1,
		flag: b.QSIDE_CASTLE
	}, {
		square: S.h1,
		flag: b.KSIDE_CASTLE
	}],
	b: [{
		square: S.a8,
		flag: b.QSIDE_CASTLE
	}, {
		square: S.h8,
		flag: b.KSIDE_CASTLE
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
function we(e, t, n, r, i, a = void 0, o = b.NORMAL) {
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
			flags: o | b.PROMOTION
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
		w: v,
		b: v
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
	constructor(e = ee, { skipValidation: t = !1 } = {}) {
		this.load(e, { skipValidation: t });
	}
	clear({ preserveHeaders: e = !1 } = {}) {
		this._board = Array(128), this._kings = {
			w: v,
			b: v
		}, this._turn = "w", this._castling = {
			w: 0,
			b: 0
		}, this._epSquare = v, this._halfMoves = 0, this._moveNumber = 1, this._history = [], this._comments = {}, this._header = e ? this._header : { ...ne }, this._hash = this._computeHash(), this._positionCount = /* @__PURE__ */ new Map(), this._header.SetUp = null, this._header.FEN = null;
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
		this._turn = r[1], r[2].indexOf("K") > -1 && (this._castling.w |= b.KSIDE_CASTLE), r[2].indexOf("Q") > -1 && (this._castling.w |= b.QSIDE_CASTLE), r[2].indexOf("k") > -1 && (this._castling.b |= b.KSIDE_CASTLE), r[2].indexOf("q") > -1 && (this._castling.b |= b.QSIDE_CASTLE), this._epSquare = r[3] === "-" ? v : S[r[3]], this._halfMoves = parseInt(r[4], 10), this._moveNumber = parseInt(r[5], 10), this._hash = this._computeHash(), this._updateSetup(e), this._incPositionCount();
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
		this._castling.w & b.KSIDE_CASTLE && (r += "K"), this._castling.w & b.QSIDE_CASTLE && (r += "Q"), this._castling.b & b.KSIDE_CASTLE && (r += "k"), this._castling.b & b.QSIDE_CASTLE && (r += "q"), r ||= "-";
		let i = "-";
		if (this._epSquare !== v) if (e) i = C(this._epSquare);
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
						flags: b.EP_CAPTURE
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
		return this._epSquare === v ? 0n : m[this._epSquare & 7];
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
		this.load(ee);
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
		if (e == "k" && !(this._kings[t] == v || this._kings[t] == r)) return !1;
		let i = this._board[r];
		return i && i.type === "k" && (this._kings[i.color] = v), this._set(r, {
			type: e,
			color: t
		}), e === "k" && (this._kings[t] = r), !0;
	}
	_clear(e) {
		this._hash ^= this._pieceKey(e), delete this._board[e];
	}
	remove(e) {
		let t = this.get(e);
		return this._clear(S[e]), t && t.type === "k" && (this._kings[t.color] = v), this._updateCastlingRights(), this._updateEnPassantSquare(), this._updateSetup(this.fen()), t;
	}
	_updateCastlingRights() {
		this._hash ^= this._castlingKey();
		let e = this._board[S.e1]?.type === "k" && this._board[S.e1]?.color === "w", t = this._board[S.e8]?.type === "k" && this._board[S.e8]?.color === "b";
		(!e || this._board[S.a1]?.type !== "r" || this._board[S.a1]?.color !== "w") && (this._castling.w &= -65), (!e || this._board[S.h1]?.type !== "r" || this._board[S.h1]?.color !== "w") && (this._castling.w &= -33), (!t || this._board[S.a8]?.type !== "r" || this._board[S.a8]?.color !== "b") && (this._castling.b &= -65), (!t || this._board[S.h8]?.type !== "r" || this._board[S.h8]?.color !== "b") && (this._castling.b &= -33), this._hash ^= this._castlingKey();
	}
	_updateEnPassantSquare() {
		if (this._epSquare === v) return;
		let e = this._epSquare + (this._turn === "w" ? -16 : 16), t = this._epSquare + (this._turn === "w" ? 16 : -16), n = [t + 1, t - 1];
		if (this._board[e] !== null || this._board[this._epSquare] !== null || this._board[t]?.color !== xe(this._turn) || this._board[t]?.type !== "p") {
			this._hash ^= this._epKey(), this._epSquare = v;
			return;
		}
		n.some((e) => !(e & 136) && this._board[e]?.color === this._turn && this._board[e]?.type === "p") || (this._hash ^= this._epKey(), this._epSquare = v);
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
		return e ? r.map((e) => new _(this, e)) : r.map((e) => this._moveToSan(e, r));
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
				n = e + re[o][0], this._board[n] || (we(a, o, e, n, "p"), n = e + re[o][1], ge[o] === ve(e) && !this._board[n] && we(a, o, e, n, "p", void 0, b.BIG_PAWN));
				for (let t = 2; t < 4; t++) n = e + re[o][t], !(n & 136) && (this._board[n]?.color === s ? we(a, o, e, n, "p", this._board[n].type, b.CAPTURE) : n === this._epSquare && we(a, o, e, n, "p", "p", b.EP_CAPTURE));
			} else {
				if (i && i !== t) continue;
				for (let r = 0, i = ie[t].length; r < i; r++) {
					let i = ie[t][r];
					for (n = e; n += i, !(n & 136);) {
						if (!this._board[n]) we(a, o, e, n, t);
						else {
							if (this._board[n].color === o) break;
							we(a, o, e, n, t, this._board[n].type, b.CAPTURE);
							break;
						}
						if (t === "n" || t === "k") break;
					}
				}
			}
		}
		if ((i === void 0 || i === "k") && (!u || l === this._kings[o])) {
			if (this._castling[o] & b.KSIDE_CASTLE) {
				let e = this._kings[o], t = e + 2;
				!this._board[e + 1] && !this._board[t] && !this._attacked(s, this._kings[o]) && !this._attacked(s, e + 1) && !this._attacked(s, t) && we(a, o, this._kings[o], t, "k", void 0, b.KSIDE_CASTLE);
			}
			if (this._castling[o] & b.QSIDE_CASTLE) {
				let e = this._kings[o], t = e - 2;
				!this._board[e - 1] && !this._board[e - 2] && !this._board[e - 3] && !this._attacked(s, this._kings[o]) && !this._attacked(s, e - 1) && !this._attacked(s, t) && we(a, o, this._kings[o], t, "k", void 0, b.QSIDE_CASTLE);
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
		if (this.isCheck() && n.flags & b.NULL_MOVE) throw Error("Null move not allowed when in check");
		let r = new _(this, n);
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
		if (this._push(e), e.flags & b.NULL_MOVE) {
			t === "b" && this._moveNumber++, this._halfMoves++, this._turn = n, this._epSquare = v;
			return;
		}
		if (this._hash ^= this._epKey(), this._hash ^= this._castlingKey(), e.captured && (this._hash ^= this._pieceKey(e.to)), this._movePiece(e.from, e.to), e.flags & b.EP_CAPTURE && (this._turn === "b" ? this._clear(e.to - 16) : this._clear(e.to + 16)), e.promotion && (this._clear(e.to), this._set(e.to, {
			type: e.promotion,
			color: t
		})), this._board[e.to].type === "k") {
			if (this._kings[t] = e.to, e.flags & b.KSIDE_CASTLE) {
				let t = e.to - 1, n = e.to + 1;
				this._movePiece(n, t);
			} else if (e.flags & b.QSIDE_CASTLE) {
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
		if (this._hash ^= this._castlingKey(), e.flags & b.BIG_PAWN) {
			let r;
			r = t === "b" ? e.to - 16 : e.to + 16, !(e.to - 1 & 136) && this._board[e.to - 1]?.type === "p" && this._board[e.to - 1]?.color === n || !(e.to + 1 & 136) && this._board[e.to + 1]?.type === "p" && this._board[e.to + 1]?.color === n ? (this._epSquare = r, this._hash ^= this._epKey()) : this._epSquare = v;
		} else this._epSquare = v;
		e.piece === "p" || e.flags & (b.CAPTURE | b.EP_CAPTURE) ? this._halfMoves = 0 : this._halfMoves++, t === "b" && this._moveNumber++, this._turn = n, this._hash ^= g;
	}
	undo() {
		let e = this._hash, t = this._undoMove();
		if (t) {
			let n = new _(this, t);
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
		if (t.flags & b.NULL_MOVE) return t;
		if (this._movePiece(t.to, t.from), t.piece && (this._clear(t.from), this._set(t.from, {
			type: t.piece,
			color: n
		})), t.captured) if (t.flags & b.EP_CAPTURE) {
			let e;
			e = n === "b" ? t.to - 16 : t.to + 16, this._set(e, {
				type: "p",
				color: r
			});
		} else this._set(t.to, {
			type: t.captured,
			color: r
		});
		if (t.flags & (b.KSIDE_CASTLE | b.QSIDE_CASTLE)) {
			let e, n;
			t.flags & b.KSIDE_CASTLE ? (e = t.to + 1, n = t.to - 1) : (e = t.to - 2, n = t.to + 1), this._movePiece(n, e);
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
		return this._header[e] = t ?? x[e] ?? null, this.getHeaders();
	}
	removeHeader(e) {
		return e in this._header ? (this._header[e] = x[e] || null, !0) : !1;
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
		if (e.flags & b.KSIDE_CASTLE) n = "O-O";
		else if (e.flags & b.QSIDE_CASTLE) n = "O-O-O";
		else if (e.flags & b.NULL_MOVE) return _e;
		else {
			if (e.piece !== "p") {
				let r = Ce(e, t);
				n += e.piece.toUpperCase() + r;
			}
			e.flags & (b.CAPTURE | b.EP_CAPTURE) && (e.piece === "p" && (n += C(e.from)[0]), n += "x"), n += C(e.to), e.promotion && (n += "=" + e.promotion.toUpperCase());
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
			flags: b.NULL_MOVE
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
			e ? n.push(new _(this, r)) : n.push(this._moveToSan(r, this._moves())), this._makeMove(r);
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
}, De = ".gr{--g:#81b64c;--t1:#fff;--t2:#c3c2c1;--t3:#989795;--card:#34312f;--line:#434243;z-index:200;color:var(--t1);-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;padding:env(safe-area-inset-top) env(safe-area-inset-right) 0 env(safe-area-inset-left);background:linear-gradient(#21201e,#262421 14%,#302e2b 62%,#312e2b);flex-direction:column;font:400 15px/1.2 -apple-system,BlinkMacSystemFont,SF Pro Text,Inter,system-ui,sans-serif;animation:.34s cubic-bezier(.2,.8,.2,1) grin;display:flex;position:fixed;inset:0;overflow:hidden}.gr.bye{animation:.24s ease-in forwards grout}@keyframes grin{0%{transform:translateY(100%)}}@keyframes grout{to{transform:translateY(100%)}}.gr *{box-sizing:border-box;letter-spacing:normal;margin:0}.gr button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;min-height:0;box-shadow:none;background:0 0;border:0;border-radius:0;padding:0}.gr button:disabled{cursor:default}.gr button:focus-visible{outline:2px solid var(--g);outline-offset:2px}.gr svg{display:block}.gr [hidden]{display:none!important}.gr{--fb:#2b2927}.gr .bub{--fb:#fff}.gr .fig{vertical-align:-.13em;width:1.02em;height:1.02em;margin-right:.02em;display:inline-block}.gr .mk{flex:none;width:24px;height:24px}.gr .hd{flex:none;grid-template-columns:104px 1fr 104px;align-items:center;height:44px;padding-top:0;display:grid;position:relative}.gr .hd h1{letter-spacing:.012em;text-align:center;white-space:nowrap;justify-content:center;align-items:center;gap:8px;font:800 23.3px/1 Figtree,sans-serif;display:flex}.gr .hd h1 svg{color:#9fb6c9;width:24px;height:24px}.gr .hd button{color:#91908f;place-items:center;width:48px;height:44px;display:grid}.gr .hd button svg{width:22px;height:22px}.gr .hd>button{margin-left:4px}.gr .hd h1{padding-top:3px}.gr .hd div{color:#b2b1b0;justify-content:flex-end;padding-right:15px;display:flex}.gr .hd div button{color:#b2b1b0;width:44px}.gr .hd div button svg{width:24px;height:24px}.gr .hd [data-a=lens] svg{width:27px;height:27px}.gr .chip32{color:#fff;background:#5a5754;border-radius:4px;align-self:center;padding:0 6px;font:700 11px/20px Figtree}.gr .ev{background:#403d39;border-radius:2.5px;flex:none;height:20px;margin:8px 12px 0;position:relative;overflow:hidden}.gr .ev i{transform-origin:0;background:#fff;transition:transform .5s cubic-bezier(.3,.7,.3,1);position:absolute;inset:0}.gr .ev b{color:#312e2b;letter-spacing:.02em;font:700 12.5px/20px -apple-system,SF Pro Text,Inter,sans-serif;position:absolute;top:0;left:4.5px}.gr .ev.blk b{color:#fff;left:auto;right:5px}.gr.flip .ev,.gr.flip .ev b{transform:scaleX(-1)}.gr .coach{z-index:3;pointer-events:none;flex:1 1 0;min-height:112px;transition:transform .25s;position:relative}.gr .face{pointer-events:auto;width:80px;position:absolute;bottom:16px;left:8px}.gr .face svg{width:80px;height:78px;overflow:visible}.gr .bub{color:#312e2b;pointer-events:auto;touch-action:none;background:#fff;border-radius:10px;flex-direction:column;justify-content:safe center;min-height:64px;padding:14px 16px;display:flex;position:absolute;bottom:16px;left:83px;right:16px;overflow:visible;box-shadow:0 2px 6px #0005}.gr .bub>.bt{scrollbar-width:none;flex:0 auto;min-height:36px;overflow-y:auto}.gr .bub>.bh,.gr .bub>.bl,.gr .bub>.bopen{flex:none}.gr .noface .bub{left:16px}.gr .noface .face,.gr .noface .bub:before{display:none}.gr .bub:before{content:\"\";width:15px;height:26px;clip-path:path(\"M15 0C14 11 8 16 0 18c4 6 9 7.500 15 7.500z\");background:#fff;position:absolute;bottom:22px;left:-14px}.gr .bub.pop{animation:.22s cubic-bezier(.2,.9,.3,1.15) pop}@keyframes pop{0%{opacity:.3;transform-origin:0 100%;transform:scale(.94)}}.gr .bh{align-items:center;gap:8px;margin:-4px 0 9px;font-size:15px;font-weight:600;line-height:20px;display:flex}.gr .bh span{flex:1;min-width:0}.gr .bh .fig{width:1.1em;height:1.1em}.gr .bh em{letter-spacing:.02em;color:#4b4847;background:#e7e6e5;border-radius:3px;flex:none;padding:0 8px;font:600 14.5px/25px -apple-system,SF Pro Text,Inter,sans-serif}.gr .bh em.blk{color:#fff;background:#312e2b}.gr .bt{letter-spacing:.003em;font-size:15px;line-height:18px}.gr .bt.ch{line-height:22px}.gr .bt .hi{cursor:pointer;-webkit-box-decoration-break:clone;box-decoration-break:clone;font-weight:inherit;background:#f1f1f1;border-radius:3px;margin:0 1px;padding:2px 4px;line-height:18px;display:inline;box-shadow:0 1.5px #aaa9a8}.gr .bt .hi.on{background:#ffe3a8;box-shadow:0 1.5px #d39b1d}.gr .bl{touch-action:pan-y;flex-wrap:wrap;align-items:baseline;gap:0 4px;max-height:92px;margin-top:12px;font-size:16.5px;line-height:28px;display:flex;overflow:auto}.gr .bl span{font-size:14.5px;font-weight:600}.gr .bl button{border-radius:3px;padding:0 1px;line-height:23px}.gr .bl button.on{background:#f1f1f1;box-shadow:0 1.5px #aaa9a8}.gr .bub.t1{padding:11px 14px}.gr .t1 .bh{margin:-1px 0 6px}.gr .t1 .bt.ch{line-height:20px}.gr .t1 .bt .hi{padding:1px 4px}.gr .t1 .bl{margin-top:7px;font-size:15.5px;line-height:24px}.gr .t1 .bopen{display:none}.gr .t2 .bt{font-size:14px;line-height:17px}.gr .t2 .bt.ch{line-height:18px}.gr .t2 .bt .hi{padding:0 3px;line-height:16px}.gr .t3 .bl~*{display:none}.gr .bub.t3:has(.bl) .bt{display:none}.gr .t4 .bt,.gr .t4 .bt.ch{font-size:13px;line-height:15.5px}.gr .bub.t4{padding:8px 12px}.gr .t4 .bh{margin:0 0 4px;font-size:14px}.gr .t4 .bh .mk{width:20px;height:20px}.gr .t4 .bh em{font-size:13px;line-height:21px}.gr .bopen{color:#666462;text-align:left;background:#f1f0ef;border-radius:5px;margin-top:10px;padding:8px 10px;font-size:13px;line-height:17px}.gr .bopen u{color:#312e2b;text-underline-offset:2px;font-weight:700;display:block}.gr .dots{gap:4px;padding:6px 0;display:inline-flex}.gr .dots i{background:#989795;border-radius:50%;width:7px;height:7px;animation:1s infinite dot}.gr .dots i:nth-child(2){animation-delay:.15s}.gr .dots i:nth-child(3){animation-delay:.3s}@keyframes dot{30%{transform:translateY(-4px)}60%{transform:none}}.gr .time{color:#8b8987;font-size:12.5px;font-weight:500}.gr .bdw{flex:none;justify-items:center;width:100%;display:grid}.gr .bd{width:min(100%,var(--bs,100vw));aspect-ratio:1;-webkit-user-select:none;user-select:none;position:relative;container-type:inline-size}.gr .grid{aspect-ratio:1;touch-action:none;grid-template-columns:repeat(8,minmax(0,1fr));display:grid;overflow:hidden}.gr .sq{background:var(--lt,#ebecd0);cursor:default;aspect-ratio:1;-webkit-tap-highlight-color:transparent;border:0;border-radius:0;place-items:center;margin:0;padding:0;display:grid;position:relative}.gr .sq.d{background:var(--dk,#739552)}.gr .sq.can,.gr .sq.dot,.gr .sq.hit{cursor:pointer}.gr .sq:focus-visible{outline:3px solid var(--acc,#d4442c);outline-offset:-3px;z-index:4}.gr .sq.last:after,.gr .sq.sel:after,.gr .sq.noted:after{content:\"\";z-index:1;background:#ffff3380;position:absolute;inset:0}.gr .sq.sel:after{background:#ffff339e}.gr .sq.noted:after{background:#eb6150cc}.gr .sq.chk{background:radial-gradient(circle,#ff6a48 0,#d4442c 38%,transparent 72%),var(--lt,#ebecd0)}.gr .sq.d.chk{background:radial-gradient(circle,#ff6a48 0,#d4442c 38%,transparent 72%),var(--dk,#739552)}.gr .sq.dot:before{content:\"\";z-index:3;background:#00000024;border-radius:50%;width:32%;height:32%;animation:.14s ease-out bpop;position:absolute}.gr .sq.hit:before{content:\"\";z-index:3;border:1.1cqi solid #00000024;border-radius:50%;animation:.14s ease-out bpop;position:absolute;inset:4%}.gr .sq>b{opacity:.6;z-index:1;position:absolute;inset:0}.gr .pc{z-index:2;pointer-events:none;background:50%/100% no-repeat;width:100%;height:100%;transition:transform .12s ease-out,filter .12s;display:block;position:relative}.gr .sq.sel .pc{filter:drop-shadow(0 .6cqi .5cqi #00000059);transform:translateY(-4%)scale(1.08)}.gr .pc.lift{opacity:.25}.gr .co{z-index:2;pointer-events:none;color:var(--dk,#739552);font:700 2.2cqi/1 Inter,sans-serif;position:absolute}.gr .sq.d .co{color:var(--lt,#ebecd0)}.gr .co.r{top:4%;left:5%}.gr .co.f{bottom:4%;right:6%}.gr .ghost{z-index:50;pointer-events:none;filter:drop-shadow(0 6px 8px #00000059);position:fixed;transform:translate(-50%,-50%)scale(1.12)}.gr .ghost[hidden],.gr .badge[hidden]{display:none}.gr .arrows{pointer-events:none;z-index:5;width:100%;height:100%;position:absolute;inset:0}.gr .badge{z-index:7;aspect-ratio:1;pointer-events:none;width:6.6%;position:absolute}.gr .badge svg{filter:drop-shadow(0 2px 3px #00000059);width:100%;height:100%;display:block}.gr .badge.anim{animation:.28s cubic-bezier(.3,1.6,.5,1) bpop}.gr .promo{z-index:8;background:#140c0680;place-items:center;display:none;position:absolute;inset:0}.gr .promo.on{animation:.15s ease-out fin;display:grid}.gr .promo div{background:#221d19;border-radius:12px;gap:8px;padding:10px;animation:.18s ease-out bzoom;display:flex;box-shadow:0 10px 30px #00000059}.gr .promo button{background:var(--lt,#ebecd0);border-radius:8px;place-items:center;width:16cqi;height:16cqi;display:grid}.gr .promo button .pc{width:13cqi;height:13cqi}@keyframes bpop{0%{opacity:0;transform:scale(.5)}}@keyframes bzoom{0%{opacity:0;transform:scale(.85)}}@keyframes fin{0%{opacity:0}}.gr .strip{flex:none;grid-template-columns:48px 1fr 48px;align-items:center;height:92px;display:grid}.gr .strip>button{color:#c3c2c1;place-items:center;height:56px;display:grid}.gr .strip>button svg{width:22px;height:22px}.gr .strip>button:disabled{opacity:.35}.gr .st{white-space:nowrap;touch-action:pan-y;height:40px;position:relative;overflow:hidden;-webkit-mask:linear-gradient(90deg,#0000,#000 14% 86%,#0000);mask:linear-gradient(90deg,#0000,#000 14% 86%,#0000)}.gr .st>div{will-change:transform;align-items:center;height:40px;transition:transform .25s ease-out;display:inline-flex}.gr .st span{color:#989795;margin:0 4px 0 18px;font-size:16px}.gr .st span:first-child{margin-left:0}.gr .mv{color:#fff;align-items:center;height:26px;font-size:16px;font-weight:600;display:inline-flex}.gr .mv .mk{width:16px;height:16px;margin:0 4px 0 9px}.gr .mv b{border-radius:3px;padding:2px 4px 3px;font-weight:600;line-height:20px}.gr .mv.on b{background:#383633;box-shadow:0 2px #9c9b99}.gr .st .mv.var b{font-style:italic}.gr .acts{padding:0 16px max(22px,calc(env(safe-area-inset-bottom) + 4px)) 8px;flex:none;grid-template-columns:repeat(3,1fr) 118px;align-items:center;min-height:80px;display:grid}.gr .ab{color:#c3c2c1;flex-direction:column;justify-content:center;align-items:center;gap:7px;height:56px;font-size:13px;font-weight:600;display:flex}.gr .ab svg{color:#979694;width:22px;height:22px}.gr .ab:disabled{color:#7d7b79}.gr .ab:disabled svg{color:#63615f}.gr .go{color:#fff;text-shadow:0 1px 1px #0005;background:linear-gradient(#81b64c,#5d9948);border-radius:9px;width:100%;height:56px;font:800 21.5px/54px Figtree,sans-serif;box-shadow:inset 0 1px 1px #a3d160,inset 0 -2px #45753c,0 1px 2px #0006}.gr button.go{color:#fff;background:linear-gradient(#81b64c,#5d9948);border-radius:9px;font:800 21.5px/54px Figtree,sans-serif;box-shadow:inset 0 1px 1px #a3d160,inset 0 -2px #45753c,0 1px 2px #0006}.gr .go:active{filter:brightness(.92);transform:translateY(1px)}@media (hover:hover){.gr .go:hover{filter:brightness(1.07)}}.gr button.sec{background:#454341;border-radius:7px;justify-content:center;align-items:center;gap:9px;width:100%;height:48px;font:700 16px/48px Figtree,sans-serif;display:flex;box-shadow:inset 0 -2px #2b2927,inset 0 1px #ffffff14}.gr button.sec svg{color:#b2b1b0;width:18px;height:18px}.gr .pane{-webkit-overflow-scrolling:touch;overscroll-behavior:contain;scrollbar-width:none;flex:1;min-height:0;padding:0 16px 18px;overflow-y:auto}.gr .pane::-webkit-scrollbar{display:none}.gr .pane .cr{min-height:78px;margin:4px -16px 16px;padding-top:21px;position:relative}.gr .pane .cr .face{bottom:0}.gr .pane .cr .bub{touch-action:auto;margin:0 16px 0 83px;position:relative;bottom:auto;left:auto;right:auto}.gr .graph{touch-action:none;cursor:pointer;background:#403d39;border-radius:4px;height:70px;position:relative;overflow:hidden}.gr .graph svg{width:100%;height:100%;overflow:visible}.gr .graph .gd{pointer-events:none;border-radius:50%;width:8px;height:8px;position:absolute;transform:translate(-50%,-50%)}.gr .graph .gl{pointer-events:none;background:#fff;width:2px;position:absolute;top:0;bottom:0;transform:translate(-50%)}.gr .graph.wipe{animation:.7s ease-out wipe}@keyframes wipe{0%{clip-path:inset(0 100% 0 0 round 4px)}to{clip-path:inset(0 round 4px)}}.gr .row{grid-template-columns:1fr 88px 31.5px 88px 15.5px;align-items:center;min-height:43px;font-size:14px;font-weight:600;display:grid}.gr .row>*{justify-self:center}.gr .row>:first-child{justify-self:start}.gr .row .n{font:800 21px/1 Figtree,sans-serif}.gr .row.cl{grid-template-columns:1fr 88px 31.5px 88px 15.5px}.gr .row.cl .mk{width:24px;height:24px}.gr .who{align-items:end;min-height:92px;padding-top:0}.gr .who>:first-child{padding-bottom:28px}.gr .who div{justify-items:center;gap:7px;max-width:112px;font-size:14px;display:grid}.gr .who div span{text-overflow:ellipsis;white-space:nowrap;max-width:112px;overflow:hidden}.gr .av{background:#dedcda;border-radius:7px;place-items:center;width:75px;height:75px;display:grid;overflow:hidden}.gr .av.me{border:3px solid var(--g)}.gr .av i{background-repeat:no-repeat;background-size:contain;width:58px;height:58px}.gr .pill{text-align:center;color:#000;background:#fff;border-radius:5px;width:88px;height:48px;font:800 21px/48px Figtree,sans-serif}.gr .pill.b{color:#fff;background:#34312f;box-shadow:inset 0 0 0 1px #ffffff08}.gr .hr{background:var(--line);height:1px;margin:16px 0 8px}.gr .chev{color:#989795;place-items:center;width:100%;height:36px;display:grid}.gr .chev svg{width:20px;height:20px;transition:transform .25s}.gr .chev.up svg{transform:rotate(180deg)}.gr .fold{grid-template-rows:0fr;transition:grid-template-rows .28s;display:grid}.gr .fold>div{min-height:0;overflow:hidden}.gr .fold.op{grid-template-rows:1fr}.gr .foot{padding:16px 16px max(32px,calc(env(safe-area-inset-bottom) + 14px));background:#21201e;flex:none;gap:10px;display:grid}.gr .pg{background:#403d39;border-radius:4px;height:8px;margin-top:14px;overflow:hidden}.gr .pg i{background:var(--g);transform-origin:0;border-radius:4px;width:100%;height:100%;transition:transform .3s;display:block}.gr .tk{gap:10px;margin-top:4px;display:grid}.gr .tc{text-align:left;background:#3a3734;border-radius:9px;width:100%;padding:14px}.gr .tc h3{align-items:center;gap:10px;font:800 17px/1.2 Figtree;display:flex}.gr .tc h3 em{color:#c3c2c1;margin-left:auto;font:800 15px/1 Figtree}.gr .tc p{color:#c3c2c1;margin:8px 0 0;font-size:14px;line-height:19px}.gr .tb{grid-auto-columns:1fr;grid-auto-flow:column;gap:8px;margin-top:12px;display:grid}.gr button.sm{background:#4b4847;border-radius:6px;height:38px;padding:0 10px;font:700 14px/38px Figtree;box-shadow:inset 0 -2px #2b2927}.gr button.sm.p{background:#81b64c;box-shadow:inset 0 -2px #45753c}.gr .ml{border-radius:7px;gap:1px;margin-top:10px;display:grid;overflow:hidden}.gr .ml button{text-align:left;background:#2b2927;align-items:center;gap:10px;width:100%;padding:11px 12px;font-size:14.5px;font-weight:600;display:flex}.gr .ml button span{color:#c3c2c1;flex:1;font-size:13.5px;font-weight:400;line-height:17px}.gr .ml .mk{width:20px;height:20px}.gr .ml svg:last-child:not(.mk){color:#7d7b79;width:13px;height:13px}.gr .seg{background:#21201e;border-radius:7px;margin:0 0 12px;padding:3px;display:flex}.gr .seg button{color:#989795;border-radius:5px;flex:1;height:34px;font:700 14px/1 Figtree}.gr .seg button.on{color:#fff;background:#454341}.gr .lines{flex:none;align-content:start;gap:6px;min-height:70px;padding:6px 8px 4px;display:grid}.gr .ln{white-space:nowrap;align-items:center;gap:8px;height:26px;font-size:15px;font-weight:500;display:flex;overflow:hidden}.gr .ln em{color:#312e2b;text-align:center;background:#fff;border-radius:3px;flex:none;min-width:56px;padding:0 6px;font:700 13px/25px -apple-system,Inter,sans-serif}.gr .ln em.blk{color:#fff;background:#403d39}.gr .ln div{scrollbar-width:none;color:#dddcdb;align-items:center;gap:5px;display:flex;overflow-x:auto}.gr .ln div::-webkit-scrollbar{display:none}.gr .ln span{color:#989795;margin-left:4px}.gr .oname{text-align:center;color:#c3c2c1;text-overflow:ellipsis;white-space:nowrap;flex:none;height:24px;padding:0 12px;font-size:13.5px;font-weight:600;line-height:22px;overflow:hidden}.gr .list{flex:1;min-height:70px;padding:0 8px;font-size:15px;font-weight:600;overflow-y:auto}.gr .lr{border-radius:4px;grid-template-columns:42px 1fr 1fr;align-items:center;min-height:35px;display:grid}.gr .lr.alt{background:#ffffff08}.gr .lr>span{color:#989795;padding-left:10px;font-weight:500}.gr .list .mv{font-size:15px}.gr .list .mv .mk{margin:0 5px 0 0}.gr .vr{color:#c3c2c1;border-left:1px solid #ffffff2e;flex-wrap:wrap;align-items:center;gap:3px 4px;margin-left:12px;padding:5px 8px 7px 14px;font-weight:500;display:flex}.gr .vr span{color:#989795;margin-left:4px;font-size:13px}.gr .vr .mv{color:#d5d4d3;font-size:14px;font-weight:500}.gr .tabs5{padding:8px 8px max(16px,calc(env(safe-area-inset-bottom) + 2px));background:#262421;flex:none;grid-template-columns:1fr 1fr 78px 1fr 1fr;align-items:center;gap:2px;display:grid}.gr .tabs5 .go{place-items:center;height:48px;display:grid}.gr .tabs5 .go svg{color:#fff;width:24px;height:24px}.gr .tabs5 .ab{font-size:12px}.gr .ex{text-align:left;border-radius:4px;grid-template-columns:64px 1fr 48px;align-items:center;gap:8px;width:100%;min-height:40px;padding:4px 10px;font-size:14.5px;font-weight:600;display:grid}.gr .ex:nth-child(odd){background:#ffffff08}.gr .ex span{color:#c3c2c1;font-size:13px;font-weight:400}.gr .ex em{color:#989795;text-align:right;font-size:13px;font-style:normal}.gr .shade{z-index:20;background:#000a;justify-content:center;align-items:flex-end;animation:.2s fin;display:flex;position:absolute;inset:0}.gr .sheet{width:100%;max-height:92%;padding:0 24px max(28px,env(safe-area-inset-bottom));overscroll-behavior:contain;background:#262421;border-radius:12px 12px 0 0;animation:.28s cubic-bezier(.2,.8,.2,1) shup;position:relative;overflow:auto}.gr .sheet,.gr .list,.gr .bl{scrollbar-width:none}.gr .sheet:focus,.gr:focus{outline:none}.gr .sheet.full{height:calc(100% - 24px);max-height:none}@keyframes shup{0%{transform:translateY(100%)}}.gr .sheet>h2{color:#e7e6e5;background:inherit;z-index:2;justify-content:space-between;align-items:center;height:64px;font-size:16px;font-weight:600;display:flex;position:sticky;top:0}.gr .sheet>h2.big{color:#fff;font:800 21px/1 Figtree}.gr .sheet>h2 button{color:#c3c2c1;place-items:center;width:44px;height:44px;margin-right:-12px;display:grid}.gr .sheet>h2 svg{width:18px;height:18px}.gr .set{color:#c3c2c1;text-align:left;justify-content:space-between;align-items:center;gap:12px;width:100%;min-height:56px;font-size:16px;font-weight:600;display:flex;position:relative}.gr .set select{opacity:0;cursor:pointer;width:100%;height:100%;font-size:16px;position:absolute;inset:0}.gr .set em{color:var(--g);text-align:right;align-items:center;gap:6px;font-style:normal;display:flex}.gr .set em svg{flex:none;width:16px;height:16px}.gr .set:focus-within em{text-decoration:underline}.gr .tg{background:#454341;border-radius:16px;flex:none;width:51px;height:31px;transition:background .2s;position:relative}.gr .tg:after{content:\"\";background:#fff;border-radius:50%;width:27px;height:27px;transition:transform .2s;position:absolute;top:2px;left:2px;box-shadow:0 2px 4px #0005}.gr [aria-checked=true] .tg{background:var(--g)}.gr [aria-checked=true] .tg:after{transform:translate(20px)}.gr .opt{color:#e7e6e5;text-align:left;align-items:center;gap:14px;width:100%;min-height:54px;font-size:16px;font-weight:600;display:flex}.gr .opt svg{color:#979694;flex:none;width:22px;height:22px}.gr .coaches{grid-template-columns:1fr 1fr;gap:12px;display:grid}.gr .cc{background:#34312f;border:3px solid #0000;border-radius:10px;justify-items:center;gap:6px;padding:14px 10px;font:700 16px/1 Figtree;display:grid}.gr .cc.on{border-color:var(--g)}.gr .cc svg{width:84px;height:82px}.gr .cc span{color:#989795;font:400 12.5px/1.2 Inter,sans-serif}.gr .fld{color:#fff;-webkit-user-select:text;user-select:text;background:#21201e;border:1px solid #4b4847;border-radius:7px;width:100%;padding:12px;font:400 16px/1.35 -apple-system,Inter,sans-serif}.gr .fld::placeholder{color:#8b8987}.gr textarea.fld{resize:none;height:112px}.gr label.lb{color:#c3c2c1;margin:18px 0 8px;font-size:14px;font-weight:600;display:block}.gr .err{color:#ff8f82;margin-top:10px;font-size:14px;line-height:19px}.gr .gm{text-align:left;border-bottom:1px solid #ffffff14;align-items:center;gap:10px;width:100%;padding:11px 4px;font-size:15px;font-weight:600;display:flex}.gr .gm span{flex:1;min-width:0;line-height:19px}.gr .gm small{color:#989795;font-size:13px;font-weight:400;display:block}.gr .gm i{background:#6b6967;border-radius:4px;place-items:center;width:22px;height:22px;font:800 14px/1 Figtree;display:grid}.gr .gm i.w{background:var(--g)}.gr .gm i.l{background:#fa412d}.gr .conf{z-index:40;pointer-events:none;width:9px;height:14px;position:absolute}.gr .toast{z-index:40;color:#312e2b;white-space:nowrap;background:#fff;border-radius:7px;padding:10px 16px;font-size:14px;font-weight:600;animation:.2s fin;position:absolute;bottom:150px;left:50%;transform:translate(-50%);box-shadow:0 4px 16px #0008}.gr .pb,.gr .nav,.gr .evv,.gr .deskg,.gr[data-v=sum] :is(.ev,.coach,.lines,.bdw,.strip,.oname,.list,.acts,.tabs5),.gr[data-v=rev] :is(.pane,.foot,.lines,.oname,.list,.tabs5),.gr[data-v=ana] :is(.pane,.foot,.coach,.strip,.acts),.gr[data-v=drill] :is(.pane,.foot,.lines,.oname,.list,.tabs5){display:none}.gr[data-v=ana] .ev{margin-top:0}@media (height<=700px) and (width<=899px){.gr{--bs:min(100vw,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 268px))}.gr .hd,.gr .hd button{height:40px}.gr .ev{margin-top:2px}.gr .strip,.gr .strip>button{height:42px}.gr .acts{min-height:54px;padding-bottom:max(6px,env(safe-area-inset-bottom))}.gr .go,.gr button.go{height:44px;line-height:42px}.gr .coach{min-height:106px}.gr .bub,.gr .face{bottom:8px}}@media (width>=900px),(orientation:landscape) and (height<=560px){.gr{--bs:min(calc(100dvh - 120px),calc(100vw - min(400px,42vw) - 90px));background:#302e2b;grid-template-rows:auto auto auto auto minmax(0,1fr) auto auto auto;grid-template-columns:minmax(0,1fr) min(400px,42vw);animation:.25s fin;display:grid}.gr>*{background:#262421;grid-column:2}.gr .hd{background:#21201e;grid-row:1;height:52px;padding:0}.gr .hd h1{font-size:18px}.gr .hd button svg,.gr .hd div button svg{width:19px;height:19px}.gr .bdw{grid-area:1/1/-1;grid-template-columns:28px var(--bs);background:0 0;place-content:center;align-self:center;column-gap:8px;padding:0 18px;display:grid!important}.gr .bd{width:var(--bs);border-radius:4px;grid-column:2}.gr .ev{display:none!important}.gr .evv{background:#403d39;border-radius:3px;grid-column:1;width:28px;display:block;position:relative;overflow:hidden}.gr .evv i{transform-origin:bottom;background:#fff;transition:transform .5s cubic-bezier(.3,.7,.3,1);position:absolute;inset:0}.gr .evv b{text-align:center;color:#312e2b;font:700 10px/1 Inter,sans-serif;position:absolute;bottom:5px;left:0;right:0}.gr .evv.blk b{color:#fff;top:5px;bottom:auto}.gr.flip .evv,.gr.flip .evv b{transform:scaleY(-1)}.gr .pb{grid-column:2;align-items:center;gap:10px;height:46px;font-size:14px;font-weight:600;display:flex}.gr .pb .av{border-radius:4px;width:34px;height:34px}.gr .pb .av i{width:27px;height:27px}.gr .pb small{color:#989795;font-weight:400}.gr .pb .cap{color:#989795;align-items:center;height:16px;margin-top:2px;font-size:14px;display:flex}.gr .pb .cap .fig{margin-right:-.32em}.gr .pb .cap small{margin-left:8px;font-size:12px}.gr .pb .ck{color:#b2b1b0;background:#262421;border-radius:4px;margin-left:auto;padding:0 12px;font:700 20px/34px Figtree}.gr .pb .ck.on{color:#262421;background:#fff}.gr .coach{flex:none;grid-row:2;align-items:flex-end;min-height:140px;padding:22px 16px 6px;display:flex}.gr .coach .face,.gr .coach .bub{position:relative;bottom:auto;left:auto;right:auto}.gr .coach .bub{touch-action:auto;flex:1;justify-content:flex-start;min-height:78px}.gr .acts{grid-row:3;grid-template-columns:repeat(4,1fr);gap:6px;min-height:0;padding:8px 16px}.gr .ab{background:#3a3734;border-radius:6px;flex-direction:row;height:40px;box-shadow:inset 0 -2px #1f1e1c}.gr .ab svg{width:17px;height:17px}.gr .acts .go{height:40px;font-size:16px;line-height:38px}.gr .strip{display:none!important}.gr[data-v=rev] .list{grid-row:5;padding:4px 16px;display:block}.gr[data-v=ana] .list{grid-row:5}.gr .lines{grid-row:2;padding:12px 16px}.gr .oname{grid-row:3}.gr .lr{min-height:29px}.gr .list,.gr .list .mv{font-size:14px}.gr[data-v=rev] .deskg{grid-row:6;padding:8px 16px;display:block}.gr[data-v=rev] .nav{background:#21201e;grid-row:7;grid-template-columns:repeat(5,1fr);gap:8px;padding:8px 16px 16px;display:grid}.gr .nav button{color:#dddcdb;background:#3a3734;border-radius:6px;place-items:center;height:42px;display:grid;box-shadow:inset 0 -2px #1a1918}.gr .nav button svg{width:18px;height:18px}.gr .nav button:disabled{color:#666462}.gr .pane{grid-row:2/-2;padding-top:4px}.gr .foot{grid-row:-2;padding:12px 16px 16px}.gr .tabs5{grid-row:7;padding:10px 12px}.gr .shade{background:#0009;grid-column:1/-1;align-items:center}.gr .sheet,.gr .sheet,.gr .list,.gr .bl{scrollbar-width:none}.gr .sheet:focus,.gr:focus{outline:none}.gr .sheet.full{border-radius:8px;width:460px;height:auto;max-height:82%;animation:.2s pop}.gr .toast,.gr .fly,.gr .conf{background:0 0}.gr .toast{background:#fff}}@media (orientation:landscape) and (height<=560px){.gr{--bs:min(calc(100dvh - 20px),50vw)}.gr .pb,.gr .deskg{display:none!important}.gr .coach{min-height:96px;padding:8px 10px 4px}.gr .hd,.gr .hd button{height:42px}.gr[data-v=rev] .nav{padding:4px 10px}.gr .nav button{height:34px}.gr .face,.gr .bub:before{display:none}}@media (prefers-reduced-motion:reduce){.gr,.gr *{transition-duration:10ms!important;animation-duration:10ms!important}}.gr .bt.more{padding-bottom:12px;-webkit-mask:linear-gradient(#000 calc(100% - 18px),#0000);mask:linear-gradient(#000 calc(100% - 18px),#0000)}@media (height<=700px) and (width<=899px){.gr[data-v=ana]{--bs:min(100vw,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 306px))}.gr .bub .bl{flex:0 auto;overflow-y:auto}}", Oe = [
	"move1",
	"move2",
	"move3",
	"capture",
	"check"
], ke = {
	move: ["move-self", "move"],
	reply: ["move-opponent"],
	capture: ["capture"],
	castle: ["castle", "castles"],
	promote: ["promote"],
	check: ["move-check", "check"],
	end: ["game-end", "checkmate"],
	right: ["puzzle-correct", "correct"],
	wrong: ["puzzle-wrong", "incorrect"]
}, Ae = {
	reply: "move",
	castle: "move",
	promote: "move",
	end: "check",
	capture: "move",
	check: "move"
}, T = null, je = 0, Me = null, Ne = /* @__PURE__ */ new Map(), Pe = /* @__PURE__ */ new Map();
function Fe(e, t) {
	return new Promise((n, r) => {
		let i = indexedDB.open("brilliancy-sounds", 1);
		i.onerror = () => r(i.error), i.onupgradeneeded = () => i.result.createObjectStore("pack"), i.onsuccess = () => {
			let a = i.result.transaction("pack", t), o = e(a.objectStore("pack"));
			a.oncomplete = () => {
				i.result.close(), n(o.result);
			}, a.onerror = a.onabort = () => {
				i.result.close(), r(a.error);
			};
		};
	});
}
var Ie = () => new OfflineAudioContext(1, 1, 44100);
async function Le(e) {
	let t = /* @__PURE__ */ new Map();
	for (let [n, r] of Object.entries(e)) try {
		t.set(n, await Ie().decodeAudioData(r.slice(0)));
	} catch {}
	return t;
}
function Re(e) {
	try {
		let t = navigator.audioSession;
		t && t.type !== e && (t.type = e);
	} catch {}
}
var ze = 1e4, Be = 0, Ve = 0, He = !1;
function Ue() {
	let e = T;
	T = null, He = !1, e && e.close().catch(() => {}), Re("playback"), T = new AudioContext(), Be = Ve = performance.now();
	let t = T.createBufferSource();
	t.buffer = T.createBuffer(1, 1, 22050), t.connect(T.destination), t.start(), T.state !== "running" && T.resume().catch(() => {});
}
document.addEventListener("visibilitychange", () => {
	He = !0;
});
function We() {
	Me ??= Promise.race([Fe((e) => e.get("pack"), "readonly").then(async (e) => {
		e && !Pe.size && (Pe = await Le(e));
	}).catch(() => {}), new Promise((e) => setTimeout(e, 1500))]);
	for (let e of Oe) if (!Ne.has(e)) {
		let t = fetch(`review/sounds/${e}.wav`).then((e) => e.arrayBuffer()).then((e) => Ie().decodeAudioData(e));
		Ne.set(e, t), t.catch(() => Ne.delete(e));
	}
}
function Ge() {
	try {
		We(), T && !He && performance.now() - Ve < 600 ? T.state !== "running" && T.resume().catch(() => {}) : (!T || He || T.state !== "running" || performance.now() - Be > ze) && Ue();
	} catch {}
}
function Ke() {
	let e = T;
	T = null, e && e.close().catch(() => {}), Re("auto");
}
var qe = (e) => new Promise((t) => setTimeout(t, e));
async function Je(e) {
	let t = performance.now();
	try {
		We(), await Me;
		let n;
		if (Pe.size) {
			let t = e;
			for (; t && !Pe.has(t);) t = Ae[t];
			n = t && Pe.get(t);
		} else e !== "right" && e !== "wrong" && (n = await Ne.get(e === "capture" ? e : e === "check" || e === "end" ? "check" : `move${je++ % 3 + 1}`));
		if (!n) return;
		for (let e = 0; e < 3 && performance.now() - t < 900; e++) {
			(!T || e) && Ue();
			let t = T;
			if (t.state !== "running" && await Promise.race([t.resume(), qe(150)]), t !== T) {
				if (e--, !T) return;
				continue;
			}
			let r = t.currentTime, i = t.createBufferSource();
			if (i.buffer = n, i.connect(t.destination), i.start(), Be = performance.now(), await qe(120), t.currentTime > r || t !== T) return;
			try {
				i.stop();
			} catch {}
		}
	} catch {}
}
var Ye = async () => (We(), await Me, Pe.size > 0);
async function Xe(e) {
	let t = new DataView(e), n = e.byteLength - 22;
	for (; n >= 0 && t.getUint32(n, !0) !== 101010256;) n--;
	if (n < 0) throw Error("zip");
	let r = [], i = t.getUint32(n + 16, !0);
	for (let a = t.getUint16(n + 10, !0); a > 0 && t.getUint32(i, !0) === 33639248; a--) {
		let n = t.getUint16(i + 10, !0), a = t.getUint32(i + 20, !0), o = t.getUint16(i + 28, !0), s = t.getUint32(i + 42, !0), c = new TextDecoder().decode(new Uint8Array(e, i + 46, o));
		r.push({
			name: c,
			data: async () => {
				let r = s + 30 + t.getUint16(s + 26, !0) + t.getUint16(s + 28, !0), i = e.slice(r, r + a);
				return n === 0 ? i : new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer();
			}
		}), i += 46 + o + t.getUint16(i + 30, !0) + t.getUint16(i + 32, !0);
	}
	return r;
}
async function Ze(e) {
	We();
	let t = [];
	for (let n of e) n.size > 2e7 || (/\.zip$/i.test(n.name) || /zip/.test(n.type) ? t.push(...await Xe(await n.arrayBuffer())) : t.push({
		name: n.name,
		data: () => n.arrayBuffer()
	}));
	let n = new Map(t.filter((e) => !/__MACOSX|\/\._|^\._/.test(e.name)).map((e) => [e.name.replace(/^.*\//, "").replace(/\.\w+$/, "").toLowerCase(), e])), r = {};
	for (let [e, t] of Object.entries(ke)) {
		let i = t.map((e) => n.get(e)).find(Boolean);
		i && (r[e] = await i.data());
	}
	let i = await Le(r);
	if (!i.has("move")) return 0;
	for (let e of Object.keys(r)) i.has(e) || delete r[e];
	return await Me, Pe = i, await Fe((e) => e.put(r, "pack"), "readwrite"), i.size;
}
async function Qe() {
	await Me, Pe = /* @__PURE__ */ new Map(), await Fe((e) => e.delete("pack"), "readwrite");
}
//#endregion
//#region src/app/pieces.ts
var $e = {
	wp: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"45\" height=\"45\"><path d=\"M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg>",
	wb: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"45\" height=\"45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g fill=\"#fff\" stroke-linecap=\"butt\"><path d=\"M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z\"/><path d=\"M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z\"/><path d=\"M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z\"/></g><path d=\"M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5\" stroke-linejoin=\"miter\"/></g></svg>",
	wn: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"45\" height=\"45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21\" fill=\"#fff\"/><path d=\"M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3\" fill=\"#fff\"/><path d=\"M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zm5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z\" fill=\"#000\"/></g></svg>",
	wr: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"45\" height=\"45\"><g fill=\"#fff\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 39h27v-3H9v3zm3-3v-4h21v4H12zm-1-22V9h4v2h5V9h5v2h5V9h4v5\" stroke-linecap=\"butt\"/><path d=\"M34 14l-3 3H14l-3-3\"/><path d=\"M31 17v12.5H14V17\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M31 29.5l1.5 2.5h-20l1.5-2.5\"/><path d=\"M11 14h23\" fill=\"none\" stroke-linejoin=\"miter\"/></g></svg>",
	wq: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"45\" height=\"45\"><g fill=\"#fff\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zm16.5-4.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z\"/><path d=\"M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z\" stroke-linecap=\"butt\"/><path d=\"M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z\" stroke-linecap=\"butt\"/><path d=\"M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0\" fill=\"none\"/></g></svg>",
	wk: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"45\" height=\"45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22.5 11.63V6M20 8h5\" stroke-linejoin=\"miter\"/><path d=\"M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5\" fill=\"#fff\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z\" fill=\"#fff\"/><path d=\"M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0\"/></g></svg>",
	bp: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"45\" height=\"45\"><path d=\"M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg>",
	bb: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"45\" height=\"45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g fill=\"#000\" stroke-linecap=\"butt\"><path d=\"M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z\"/><path d=\"M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z\"/><path d=\"M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z\"/></g><path d=\"M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5\" stroke=\"#ececec\" stroke-linejoin=\"miter\"/></g></svg>",
	bn: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"45\" height=\"45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21\" fill=\"#000\"/><path d=\"M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3\" fill=\"#000\"/><path d=\"M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zm5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z\" fill=\"#ececec\" stroke=\"#ececec\"/><path d=\"M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z\" fill=\"#ececec\" stroke=\"none\"/></g></svg>",
	br: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"45\" height=\"45\"><g fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 39h27v-3H9v3zm3.5-7l1.5-2.5h17l1.5 2.5h-20zm-.5 4v-4h21v4H12z\" stroke-linecap=\"butt\"/><path d=\"M14 29.5v-13h17v13H14z\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z\" stroke-linecap=\"butt\"/><path d=\"M12 35.5h21m-20-4h19m-18-2h17m-17-13h17M11 14h23\" fill=\"none\" stroke=\"#ececec\" stroke-width=\"1\" stroke-linejoin=\"miter\"/></g></svg>",
	bq: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"45\" height=\"45\"><g fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"none\"><circle cx=\"6\" cy=\"12\" r=\"2.75\"/><circle cx=\"14\" cy=\"9\" r=\"2.75\"/><circle cx=\"22.5\" cy=\"8\" r=\"2.75\"/><circle cx=\"31\" cy=\"9\" r=\"2.75\"/><circle cx=\"39\" cy=\"12\" r=\"2.75\"/></g><path d=\"M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z\" stroke-linecap=\"butt\"/><path d=\"M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z\" stroke-linecap=\"butt\"/><path d=\"M11 38.5a35 35 1 0 0 23 0\" fill=\"none\" stroke-linecap=\"butt\"/><path d=\"M11 29a35 35 1 0 1 23 0m-21.5 2.5h20m-21 3a35 35 1 0 0 22 0m-23 3a35 35 1 0 0 24 0\" fill=\"none\" stroke=\"#ececec\"/></g></svg>",
	bk: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"45\" height=\"45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22.5 11.63V6\" stroke-linejoin=\"miter\"/><path d=\"M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5\" fill=\"#000\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z\" fill=\"#000\"/><path d=\"M20 8h5\" stroke-linejoin=\"miter\"/><path d=\"M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5l.01 2.1-.01-2.1C20 18 9.906 14 6.997 19.85c-2.497 5.65 4.853 9 4.853 9\" stroke=\"#ececec\"/><path d=\"M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0\" stroke=\"#ececec\"/></g></svg>"
}, et = Object.fromEntries(Object.entries($e).map(([e, t]) => [e, `url("data:image/svg+xml,${encodeURIComponent(t)}")`])), tt = (e, t) => {
	let n = $e[(t ? "b" : "w") + e].replace(/ width="45" height="45"/, " class=\"fig\" viewBox=\"4 4.5 37 37\" aria-hidden=\"true\"").replace(/#ececec/g, "var(--fb)").replace(/#fff/g, "none").replace(/#000/g, "currentColor").replace(/stroke-width="1.5"/g, `stroke-width="${t ? 1.5 : 2.4}"`);
	return t ? n.replace("<svg ", "<svg fill=\"currentColor\" ") : n;
}, nt = {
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
}, rt = (e, t = 12.5, n = 13.6) => `<text x="9" y="${n}" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="900" font-size="${t}">${e}</text>`, it = {
	Brilliant: rt("!!", 12.6),
	Great: rt("!", 13),
	Tricky: rt("!?", 11.6, 13.2),
	Inaccuracy: rt("?!", 11.6, 13.2),
	Mistake: rt("?", 12.8),
	Blunder: rt("??", 11.4, 13.2),
	Best: "<path d=\"M9 3.2l1.75 3.75 4.1.5-3 2.85.76 4.05L9 12.35l-3.6 2 .75-4.05-3-2.85 4.1-.5z\"/>",
	Excellent: "<path d=\"M4 8.2h2.1v5.6H4zM6.9 8.1C8.3 7 8.6 5.6 8.7 4c1.5-.1 2 1 1.7 3h2.7c.9 0 1.3.7 1.1 1.4l-1.2 4.4c-.2.7-.7 1-1.4 1H8.2l-1.3-.6z\"/>",
	Good: "<path d=\"M7.6 13.6 3.7 9.8l1.6-1.6 2.3 2.2L12.7 5l1.6 1.6z\"/>",
	Book: "<path d=\"M3.4 5.1c2-.7 3.700-.5 5.100.5v7.500c-1.500-1-3.200-1.100-5.100-.5zM14.600 5.100c-2-.700-3.700-.500-5.100.500v7.500c1.500-1 3.200-1.100 5.100-.5z\"/>",
	Miss: "<path d=\"M5.700 4.200 9 7.500l3.300-3.300 1.500 1.500L10.500 9l3.300 3.300-1.500 1.500L9 10.500l-3.300 3.300-1.500-1.500L7.500 9 4.200 5.700z\"/>",
	Forced: "<path d=\"M4 7.500h5.200V4.600L14.300 9l-5.100 4.400v-2.900H4z\"/>",
	Right: "<path d=\"M7.600 13.600 3.700 9.800l1.600-1.600 2.300 2.200L12.700 5l1.600 1.600z\"/>",
	Wrong: "<path d=\"M5.700 4.200 9 7.500l3.300-3.300 1.500 1.500L10.500 9l3.300 3.300-1.500 1.500L9 10.500l-3.300 3.300-1.500-1.500L7.500 9 4.200 5.700z\"/>"
}, at = {
	Right: "#81b64c",
	Wrong: "#fa412d"
}, ot = (e, t = "") => `<svg class="mk ${t}" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="9" fill="${at[e] ?? nt[e]}"/><g opacity=".18" transform="translate(0 .7)">${it[e]}</g><g fill="#fff">${it[e]}</g></svg>`, E = (e, t = "0 0 24 24") => `<svg viewBox="${t}" fill="currentColor" aria-hidden="true">${e}</svg>`, D = {
	back: E("<path d=\"M10.600 4.200 3 12l7.600 7.800 2.300-2.300-3.800-3.900H21v-3.200H9.100l3.800-3.900z\"/>"),
	close: E("<path d=\"M5.600 3.600 12 10l6.400-6.400 2 2L14 12l6.400 6.400-2 2L12 14l-6.400 6.400-2-2L10 12 3.600 5.600z\"/>"),
	lens: E("<path fill-rule=\"evenodd\" d=\"M10.500 1.500a9 9 0 0 1 7.200 14.400l4.300 4.300-2 2-4.400-4.300a9 9 0 1 1-5.100-16.400zm0 2.700a6.300 6.300 0 1 0 0 12.600 6.300 6.300 0 0 0 0-12.600z\"/><path d=\"M10.500 6.200v4.300H6.200a4.300 4.300 0 0 1 4.300-4.300zM10.500 10.500h4.300a4.300 4.300 0 0 1-4.300 4.300z\"/>"),
	gear: E("<path fill-rule=\"evenodd\" d=\"M10 1.500h4l.7 3 2 .8 2.600-1.600 2.800 2.800-1.600 2.600.8 2 3 .7v4l-3 .700-.800 2 1.600 2.600-2.800 2.800-2.600-1.600-2 .800-.700 3h-4l-.700-3-2-.800-2.600 1.600-2.800-2.800 1.600-2.600-.800-2-3-.700v-4l3-.700.800-2L1.900 6.500l2.800-2.800 2.600 1.600 2-.800zM12 8.200a3.800 3.800 0 1 0 0 7.600 3.800 3.800 0 0 0 0-7.600z\" transform=\"translate(.4 .9) scale(.93)\"/>"),
	hand: E("<path d=\"M9.300 6.700 14 3.200c.7-.5 1.500-.7 2.400-.7H22v7.300h-3.400c-1 0-1.800.3-2.500.9l-1.700 1.400c-.5.400-1.100.6-1.800.5L8.800 12c-1.600-.3-1.500-2.300 0-2.400l3.500-.2-.9-1.100-4.600 3.200c-1.300.8-2.700-.8-1.600-1.900zM8.700 13.300a2.200 2.200 0 0 1 1 3.900c.2 1.500 1.400 2.200 1.900 3.400.2.500.2.900.2 1.400H4.200c0-.500 0-.900.200-1.400.5-1.200 1.700-1.900 1.900-3.400a2.200 2.200 0 0 1 .900-3.900z\"/>"),
	best: E("<path fill-rule=\"evenodd\" d=\"M12 1.500a10.500 10.500 0 1 1 0 21 10.500 10.500 0 0 1 0-21zM12 5l2.050 4.500 4.900.6-3.600 3.400.9 4.850L12 15.950l-4.250 2.400.9-4.850-3.600-3.400 4.900-.6z\"/>"),
	retry: E("<path d=\"M3 3.500 4.900 6.700A10 10 0 1 1 2.600 15l3-.7A7 7 0 1 0 7.500 8.500l3 1.900L2 12.200z\"/>"),
	hint: E("<path d=\"M12 6a5.600 5.600 0 0 1 3.300 10.100c-.4.300-.6.700-.6 1.200v.4H9.300v-.4c0-.5-.2-.9-.6-1.200A5.600 5.600 0 0 1 12 6zM9.300 18.800h5.400v1.300H9.300zM10 21.200h4c-.3 1-1 1.500-2 1.500s-1.700-.5-2-1.500zM11.300 1h1.400v3h-1.400zM4.800 3.900l1-1 2.100 2.100-1 1zM16.100 5l2.100-2.100 1 1L17.100 6zM2 10.300h3v1.400H2zM19 10.300h3v1.400h-3z\"/>"),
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
}, st = (e, t, n, r, i, a, o, s) => `<svg viewBox="0 0 80 78" aria-hidden="true">${i}<path fill="${n}" d="M0 78v-4c0-9 8-12 27-18h26c19 6 27 9 27 18v4z"/><path fill="${t}" d="M28 44h24v15c-4 7-20 7-24 0z"/><path fill="${t}" d="M21 29c-4-1-4 9 1 10zM59 29c4-1 4 9-1 10z"/><path fill="${e}" d="M22 20c0-13 36-13 36 0 1 16-1 33-18 33S21 36 22 20z"/><ellipse cx="33" cy="30" rx="3.300" ry="1.900" fill="#fff"/><ellipse cx="47" cy="30" rx="3.300" ry="1.900" fill="#fff"/><circle cx="33.300" cy="30" r="1.700" fill="#2d2622"/><circle cx="46.700" cy="30" r="1.700" fill="#2d2622"/><g stroke="${o}" stroke-width="1.900" stroke-linecap="round" fill="none"><path d="M28.500 25.500q4-2.200 8 0M43.500 25.500q4-2.200 8 0"/></g><path d="M38.500 36q1.500 1.200 3 0" stroke="${t}" stroke-width="1.600" fill="none" stroke-linecap="round"/>${a}${r}<path fill="${s}" d="M40 66a2.600 2.600 0 0 1 1.600 4.700c.2 1.700 1.900 2.300 2.200 4.300v3h-7.600v-3c.3-2 2-2.600 2.200-4.300A2.600 2.600 0 0 1 40 66z"/></svg>`, O = [
	{
		id: "theo",
		name: "Theo",
		note: "Calm and clear",
		svg: st("#f0b796", "#d99a78", "#33506b", "<path fill=\"#3f2d22\" d=\"M21 27C17 14 23 4 36 2c5-3 14-1 18 4 6 3 7 12 5 21-2-2-2-7-4-11-3-4-6-4-9-4-6 2-13 1-18 1-4 3-4 9-7 14z\"/>", "", "<path fill=\"#3f2d22\" opacity=\".2\" d=\"M22.500 34c2 7 5 8 9.500 5.500 5-2 11-2 16 0C52.500 42 56 41 57.500 34c0 11-5 19-17.500 19s-18-8-17.500-19z\"/><path d=\"M35 42q5 4 10 0\" stroke=\"#a8504a\" stroke-width=\"1.900\" fill=\"none\" stroke-linecap=\"round\"/>", "#3f2d22", "#81b64c")
	},
	{
		id: "maya",
		name: "Maya",
		note: "Warm and encouraging",
		svg: st("#c98d63", "#ab7049", "#7c3f58", "<path fill=\"#1f1a1c\" d=\"M20 32C14 6 32 2 41 3c17 0 23 11 19 29-3-6-4-11-9-15-10 5-22 4-27 6-2 3-3 6-4 9z\"/>", "<path fill=\"#1f1a1c\" d=\"M17 26c0-30 46-30 46 0 0 14 4 22 2 32-12 5-38 5-50 0-2-10 2-18 2-32z\"/>", "<path d=\"M34 41.500q6 5.500 12 0-6 1-12 0z\" fill=\"#fff\" stroke=\"#8c3a3a\" stroke-width=\"1.300\" stroke-linejoin=\"round\"/>", "#1f1a1c", "#f7c631")
	},
	{
		id: "anders",
		name: "Anders",
		note: "Direct and precise",
		svg: st("#f3c5a5", "#dca482", "#3d5a49", "<path fill=\"#c98a3c\" d=\"M20 24C18 5 32 2 43 3c14 0 19 9 17 21-3-4-3-7-7-9H29c-5 1-7 4-9 9z\"/>", "", "<path fill=\"#c98a3c\" d=\"M22 32c3 6 5 6 10 5 5-1.500 11-1.500 16 0 5 1 7 1 10-5 1 14-6 25-18 25S21 46 22 32z\"/><path d=\"M35 43q5 3.500 10 0\" stroke=\"#7a3f36\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><g fill=\"none\" stroke=\"#4a4340\" stroke-width=\"1.500\"><circle cx=\"33\" cy=\"30\" r=\"5.300\"/><circle cx=\"47\" cy=\"30\" r=\"5.300\"/><path d=\"M38.300 29.500h3.400\"/></g>", "#a56d2b", "#26c2a3")
	},
	{
		id: "iris",
		name: "Iris",
		note: "Playful and quick",
		svg: st("#8d5a3b", "#6f4329", "#d9a441", "<path fill=\"#2a1a16\" d=\"M21 27c-1-9 2-15 8-17 7-3 15-3 22 0 6 2 9 8 8 17-3-4-5-8-9-9H30c-4 1-6 5-9 9z\"/><circle cx=\"40\" cy=\"6\" r=\"8\" fill=\"#2a1a16\"/>", "", "<path d=\"M34 41.500q6 6 12 0-6 1.200-12 0z\" fill=\"#fff\" stroke=\"#5a2620\" stroke-width=\"1.300\" stroke-linejoin=\"round\"/>", "#2a1a16", "#749bbf")
	}
], ct = {
	green: "#7fb04a",
	red: "#eb6150",
	orange: "#ffaa00",
	blue: "#4d8fd6"
}, lt = "abcdefgh", ut = {
	p: "pawn",
	n: "knight",
	b: "bishop",
	r: "rook",
	q: "queen",
	k: "king"
}, k = (e) => `<i class="pc" style='background-image:${et[e]}'></i>`, dt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function A(e) {
	let t = /* @__PURE__ */ new Map();
	return e.split(" ")[0].split("/").forEach((e, n) => {
		let r = 0;
		for (let i of e) /\d/.test(i) ? r += +i : (t.set(lt[r] + (8 - n), (i === i.toUpperCase() ? "w" : "b") + i.toLowerCase()), r++);
	}), t;
}
function ft(e, t) {
	let n = [...e].filter(([e, n]) => t.get(e) !== n), r = [...t].filter(([t, n]) => e.get(t) !== n), i = [];
	for (let [e, t] of r) {
		let r = n.findIndex((e) => e[1] === t);
		r < 0 && (r = n.findIndex((n) => n[1][0] === t[0] && (n[1][1] === "p" && /[18]/.test(e) && /[27]/.test(n[0]) || t[1] === "p" && /[18]/.test(n[0]) && /[27]/.test(e)))), r >= 0 && i.push([n.splice(r, 1)[0][0], e]);
	}
	return i.length <= 2 && n.length <= 1 ? i : [];
}
var pt = class {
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
		return this.flipped ? lt[7 - n] + (t + 1) : lt[n] + (8 - t);
	}
	xy(e) {
		let t = lt.indexOf(e[0]), n = +e[1];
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
		this.view = e, this.pcs = A(e.fen), n && (this.sel = null, this.uArrows.clear(), this.marks.clear(), this.box.classList.remove("on"));
		try {
			this.legal = e.movable ? new w(e.fen).moves({ verbose: !0 }) : [];
		} catch {
			this.legal = [];
		}
		let i = e.fen.split(" ")[1];
		if (e.movable && e.movable !== "both" && e.movable !== i && (this.legal = []), this.draw(), n && r && !this.quiet && !dt()) for (let [e, n] of ft(t, this.pcs)) {
			let t = this.xy(e), r = this.xy(n);
			this.pic(n)?.animate([{
				transform: `translate(${(t[0] - r[0]) * 100}%,${(t[1] - r[1]) * 100}%) scale(1.06)`,
				zIndex: 6
			}, {
				transform: "none",
				zIndex: 6
			}], {
				duration: 200,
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
			i.k = f, i.el.dataset.s = o, i.el.setAttribute("aria-label", s ? `${s[0] === "w" ? "White" : "Black"} ${ut[s[1]]} on ${o}` : o);
			let p = i.el.querySelector(".pc"), m = p && p.dataset.t === s;
			i.el.innerHTML = (u && l === 0 ? `<span class="co r">${o[1]}</span>` : "") + (u && c === 7 ? `<span class="co f">${o[0]}</span>` : "") + (t.has(o) ? `<b style="background:${t.get(o)}"></b>` : "") + (s && !m ? k(s) : ""), s && (m ? i.el.append(p) : i.el.querySelector(".pc").dataset.t = s);
		}), this.arrows(e.arrows ?? []);
	}
	badge() {
		let e = this.view, t = this.bdg, n = e.mark && e.last ? e.mark + e.last.to + e.fen + this.flipped : "";
		if (t.dataset.k === n || (t.dataset.k = n, t.hidden = !n, !n)) return;
		let [r, i] = this.xy(e.last.to);
		t.style.left = `${Math.min((r + .5) * 12.5 - 3.2, 93.4)}%`, t.style.top = `${Math.max((i - .5) * 12.5 - 3.4, 0)}%`, t.innerHTML = ot(e.mark), t.classList.remove("anim"), t.offsetWidth, t.classList.add("anim");
	}
	arrow(e, t, n, r = .17, i = .85) {
		let a = this.xy(e), o = this.xy(t), s = o[0] - a[0], c = o[1] - a[1], l = [a];
		Math.abs(s) * Math.abs(c) === 2 && l.push(Math.abs(c) > Math.abs(s) ? [a[0], o[1]] : [o[0], a[1]]);
		let u = l[1] ?? o, d = Math.hypot(u[0] - a[0], u[1] - a[1]);
		l[0] = [a[0] + (u[0] - a[0]) / d * .3, a[1] + (u[1] - a[1]) / d * .3];
		let f = l[l.length - 1], p = Math.hypot(o[0] - f[0], o[1] - f[1]), m = (o[0] - f[0]) / p, h = (o[1] - f[1]) / p, g = [o[0] - m * .1, o[1] - h * .1], ee = Math.max(.3, r * 2), _ = Math.max(.2, r * 1.35), v = [g[0] - m * ee, g[1] - h * ee];
		return `<g opacity="${i}"><polyline points="${[...l, v].map((e) => e.map((e) => +e.toFixed(3)).join(",")).join(" ")}" fill="none" stroke="${n}" stroke-width="${r}"/><polygon points="${v[0] - h * _},${v[1] + m * _} ${g} ${v[0] + h * _},${v[1] - m * _}" fill="${n}"/></g>`;
	}
	arrows(e) {
		let t = /* @__PURE__ */ new Set(), n = "";
		for (let r of e) {
			let e = r.from + r.to;
			r.from === r.to || t.has(e) || (t.add(e), n += this.arrow(r.from, r.to, ct[r.tone]));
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
		].map((e) => `<button type="button" data-p="${e}" aria-label="Promote to ${ut[e]}">${k(n + e)}</button>`).join(""), this.box.classList.add("on"), this.box.onclick = (n) => {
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
			n.pointerId === e.pointerId && (!s && Math.hypot(n.clientX - r, n.clientY - i) > a && (s = !0, o.innerHTML = k(this.pcs.get(t)), o.hidden = !1, o.style.width = o.style.height = `${this.grid.clientWidth / 8}px`, this.pic(t)?.classList.add("lift")), s && (o.style.left = `${n.clientX}px`, o.style.top = `${n.clientY}px`));
		}, l = (r) => {
			if (r.pointerId === e.pointerId) if (removeEventListener("pointermove", c), removeEventListener("pointerup", l), removeEventListener("pointercancel", l), o.hidden = !0, this.pic(t)?.classList.remove("lift"), s) {
				let e = r.type === "pointerup" ? this.at(r) : null;
				e && e !== t && this.play(t, e, !0);
			} else n === "again" && (this.sel = null, this.draw());
		};
		addEventListener("pointermove", c), addEventListener("pointerup", l), addEventListener("pointercancel", l);
	}
}, j = {
	p: 1,
	n: 3,
	b: 3,
	r: 5,
	q: 9,
	k: 0
};
function mt(e, t) {
	let n;
	try {
		n = new w(e);
	} catch {
		return 0;
	}
	return ht(n, t);
}
function ht(e, t) {
	let n = e.get(t);
	if (!n || n.color === e.turn()) return 0;
	let r = e.attackers(t, e.turn()).map((t) => ({
		from: t,
		value: M(e.get(t)?.type ?? "k")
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
		let o = (j[n.type] ?? 0) - ht(e, t);
		return e.undo(), Math.max(0, o);
	}
	return 0;
}
function M(e) {
	return e === "k" ? 100 : j[e] ?? 0;
}
//#endregion
//#region src/lib/analysis/side.ts
function gt(e, t) {
	return t ? t === "w" : e % 2 == 0;
}
//#endregion
//#region src/lib/analysis/classify.ts
function _t(e) {
	let t = 103.1668 * Math.exp(-.09 * e) - 3.1669;
	return Math.min(100, Math.max(0, t));
}
var vt = .37, yt = 1;
function bt(e) {
	if (e.length === 0) return null;
	let t = e.reduce((e, t) => e + Math.max(t.accuracy, yt) ** vt, 0);
	return Math.min(100, Math.max(0, (t / e.length) ** (1 / vt)));
}
function xt(e, t) {
	return bt(e.filter((e) => gt(e.moveIndex, e.color) === (t === "white") && e.classification !== "Book" && e.classification !== "Forced"));
}
function St(e, t) {
	let n = (e) => gt(e.moveIndex, e.color) === (t === "white") && e.classification !== "Book" && e.classification !== "Forced", r = (t) => bt(e.filter((e) => n(e) && e.phase === t));
	return {
		opening: r("opening"),
		middlegame: r("middlegame"),
		endgame: r("endgame")
	};
}
function N(e) {
	return 50 + 50 * (2 / (1 + Math.exp(-.00368208 * e)) - 1);
}
function Ct(e) {
	return e.cp === null ? e.mate === null ? 0 : e.mate > 0 ? 1e4 : -1e4 : e.cp;
}
var wt = 80, Tt = 55, Et = 10, Dt = 45, Ot = 1, kt = 20, At = 20;
function jt(e) {
	let t = e.split(" ")[0], n = 0;
	for (let e of t) {
		let t = e.toLowerCase();
		(t === "n" || t === "b" || t === "r" || t === "q") && (n += j[t]);
	}
	return n;
}
function Mt(e, t, n) {
	let r = e.get(t);
	if (!r) return !1;
	let i = r.color === "w" ? "b" : "w", a = e.attackers(t, r.color), o = e.attackers(t, i).filter((t) => a.length === 0 || e.get(t)?.type !== "k").filter((r) => !n || Nt(e, r, t));
	if (o.length === 0) return !1;
	let s = j[r.type] ?? 0;
	return o.some((t) => (j[e.get(t)?.type ?? "k"] ?? 0) < s) ? !0 : o.length > a.length;
}
function Nt(e, t, n) {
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
function Pt(e) {
	if (!e.color || !e.before || !e.after || e.piece === "k" || e.piece === "p") return [];
	try {
		let t = new w(e.after), n = j[e.piece] ?? 0;
		if (e.captured && (j[e.captured] ?? 0) >= n || !Mt(t, e.to, !0)) return [];
		let r = new w(e.before);
		for (let i of r.board()) for (let a of i) if (!(!a || a.color !== e.color || a.square === e.from || a.type === "k" || a.type === "p") && !((j[a.type] ?? 0) < n) && Mt(r, a.square, !1) && !Mt(t, a.square, !0)) return [];
		return [e.to];
	} catch {
		return [];
	}
}
function Ft(e) {
	return Pt(e).length > 0;
}
function It(e, t) {
	if (!t?.before || !e.color || !e.before || !e.after || e.captured || e.piece === "k" || e.piece === "p") return [];
	try {
		let n = new w(e.after);
		if (n.isCheck()) return [];
		let r = new w(e.before), i = new w(t.before);
		return n.board().flat().filter((t) => t != null && t.color === e.color && t.square !== e.to && t.type !== "k" && t.type !== "p").map((e) => e.square).filter((t) => n.attackers(t, e.color).length === 0 && Mt(n, t, !0) && Mt(r, t, !1) && !Mt(i, t, !1));
	} catch {
		return [];
	}
}
function Lt(e, t) {
	let n = 0;
	for (let r of e.split(" ")[0]) {
		let e = j[r.toLowerCase()];
		e != null && (n += (r === r.toLowerCase() ? "b" : "w") === t ? e : -e);
	}
	return n;
}
function Rt(e, t, n) {
	if (!t || n.length === 0 || !e.color || !e.before || !e.after) return !1;
	try {
		let r = new w(e.after), [i, a, o] = t.split(" "), s = r.move(i);
		if (!s.captured || !n.includes(s.to) || (a && r.move(a), Lt(r.fen(), e.color) < Lt(e.before, e.color))) return !1;
		let c = o ? r.move(o).captured : void 0;
		return c == null || c === "p";
	} catch {
		return !1;
	}
}
function zt(e) {
	if (!e.after || !e.piece || !e.color) return !1;
	let t = j[e.piece] ?? 0;
	try {
		let n = new w(e.after), r = e.color === "w" ? "b" : "w";
		for (let i of n.board()) for (let a of i) if (!(!a || a.color !== e.color || a.square === e.to) && !((j[a.type] ?? 0) <= t) && n.isAttacked(a.square, r) && !n.isAttacked(a.square, e.color)) return !0;
		return !1;
	} catch {
		return !1;
	}
}
function Bt(e) {
	if (!e.before) return !1;
	try {
		return new w(e.before).moves().length === 1;
	} catch {
		return !1;
	}
}
var Vt = 1600, Ht = 2e3, Ut = {
	brilliantLossMax: 2,
	greatNearBestLossMax: 1.5,
	greatHeldLossMax: Infinity,
	greatRefutationGapMin: 15,
	greatRefutationWinPctMin: 0,
	greatOnlyMoveGapMin: 30,
	greatOnlyMoveWinPctMin: 0,
	greatOnlyMoveSecondMax: 50
}, Wt = {
	brilliantLossMax: 3,
	greatNearBestLossMax: 2.5,
	greatHeldLossMax: 2.5,
	greatRefutationGapMin: 5,
	greatRefutationWinPctMin: 40,
	greatOnlyMoveGapMin: 12,
	greatOnlyMoveWinPctMin: 55,
	greatOnlyMoveSecondMax: 100
}, Gt = {
	brilliantLossMax: 1,
	greatNearBestLossMax: 1,
	greatHeldLossMax: Infinity,
	greatRefutationGapMin: 15,
	greatRefutationWinPctMin: 0,
	greatOnlyMoveGapMin: 35,
	greatOnlyMoveWinPctMin: 0,
	greatOnlyMoveSecondMax: 50
};
function Kt(e) {
	return e == null ? Ut : e < Vt ? Wt : e > Ht ? Gt : Ut;
}
var qt = 50, Jt = 85, Yt = 5, Xt = 620;
function Zt(e, t, n, r, i, a, o, s, c, l = !1, u = !1, d = !1, f = !1, p = !1) {
	let m = r == null ? void 0 : r - e, h = Kt(c), g = !l && n != null && r != null && m != null && e <= h.brilliantLossMax && m >= 50 && !u && !n.promotion && (p || Ft(n)) && !zt(n), ee = !f && t && e <= h.greatHeldLossMax && i != null && r != null, _ = ee && d && N(i) >= Math.max(h.greatRefutationGapMin, h.greatRefutationWinPctMin), v = ee && r < Jt && N(i) >= Math.max(h.greatOnlyMoveGapMin, h.greatOnlyMoveWinPctMin), y = g || _ || v, b = (e) => ({
		classification: e,
		secondLineMatters: y
	});
	if (g && !(a != null && a >= Xt && a < 1e4)) return b("Brilliant");
	if (_ && a != null) {
		let e = N(i) - N(a);
		if (e >= h.greatRefutationGapMin && (r < 90 || e >= qt)) return b("Great");
	}
	if (v && a != null && N(i) - N(a) >= h.greatOnlyMoveGapMin && N(a) < h.greatOnlyMoveSecondMax) return b("Great");
	let x = e <= h.greatNearBestLossMax;
	return !f && x && r != null && s != null && (r < 50 && s >= 50 && s - r >= Yt || r <= 55 && s >= 75) ? b("Great") : b(t ? "Best" : r != null && m != null && r >= wt && m <= Tt && (o == null || o < wt) || d && e > Et && r != null && r >= Dt && o != null && o < wt && s != null && s > Ot ? "Miss" : e <= 2 ? "Excellent" : e <= 5 ? "Good" : e <= 10 ? "Inaccuracy" : e <= 20 ? "Mistake" : "Blunder");
}
function Qt(e, t, n = 0, r, i) {
	return en(e, t, n, r, i, null);
}
function $t(e, t, n, r) {
	let i = /* @__PURE__ */ new Set();
	return {
		analyses: en(e, t, 0, n, r, i),
		sensitivePlies: i
	};
}
function en(e, t, n, r, i, a) {
	let o = [], s = /* @__PURE__ */ new Map(), c = Math.max(n, kt), l = !1;
	for (let u = 0; u < e.length; u++) {
		!l && e[u].after && jt(e[u].after) <= At && (l = !0);
		let d = u < c ? "opening" : l ? "endgame" : "middlegame", f = u < n, p = e[u].color;
		if (!f && Bt(e[u])) {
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
		let g = gt(u, p), ee = g ? Ct(m) : -Ct(m), _ = g ? Ct(h) : -Ct(h), v = Math.max(0, N(ee) - N(_)), y = N(_), b = m.bestMoveSan !== null && e[u].san === m.bestMoveSan, x = m.secondBestCp === null ? null : g ? m.secondBestCp : -m.secondBestCp, te = u > 0 ? t[u - 1] : null, ne = te ? g ? Ct(te) : -Ct(te) : null, S = ne == null ? void 0 : N(ne), re = g ? r : i, ie = Pt(e[u]), ae = ie.length === 0 && b ? It(e[u], e[u - 1]) : [], oe = [...ie, ...ae], se = Rt(e[u], h.pv, oe), ce = Ct(m) * (g ? 1 : -1) >= 1e4 && Ct(h) * (g ? 1 : -1) < 1e4, le = s.get(u - 1), ue = le === "Mistake" || le === "Blunder" || le === "Miss", de = u > 0 ? e[u - 1] : void 0, fe = e[u].captured, pe = !!(de?.captured && fe && de.to === e[u].to && j[fe] <= j[de.captured]), { classification: me, secondLineMatters: he } = Zt(v, b, e[u], N(ee), ee, x, S, y, re, a == null && s.get(u - 2) === "Brilliant" || ce, se, ue, pe, ae.length > 0);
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
			lossInWinPct: v,
			classification: me,
			accuracy: _t(v),
			winPctAfterRaw: y,
			phase: d
		});
	}
	return o;
}
//#endregion
//#region src/app/coach.ts
var P = {
	p: "pawn",
	n: "knight",
	b: "bishop",
	r: "rook",
	q: "queen",
	k: "king"
}, tn = (e) => e.charCodeAt(0) - 97, nn = (e) => e[1] - 1, rn = (e, t) => e < 0 || e > 7 || t < 0 || t > 7 ? null : "abcdefgh"[e] + (t + 1), an = (e) => e === "w" ? "b" : "w", on = (e) => e === "k" ? 100 : j[e] ?? 0, sn = [
	"d4",
	"e4",
	"d5",
	"e5"
], cn = () => ({
	arrows: [],
	squares: []
}), ln = (e, t) => e[(t * 7919 >>> 3) % e.length], un = (e) => e.cp ?? (e.mate ? Math.sign(e.mate) * 1e4 : 0);
function dn(e, t) {
	let n = e.split(" ");
	return n[1] = t, n[3] = "-", n.join(" ");
}
var fn = (e) => {
	try {
		return new w(e);
	} catch {
		return null;
	}
};
function pn(e, t) {
	let n = [], r = e.color, i = an(r), a = e.promotion ?? e.piece, o = P[e.piece], s = e.to, c = e.from, l = fn(e.after), u = fn(e.before);
	if (!l || !u) return n;
	let d = (e, t, r, i, a, ...o) => n.push({
		kind: e,
		theme: t,
		weight: r,
		to: i,
		hint: {
			...cn(),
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
	let ee = l.board().flat().filter((e) => e && e.color === i && l.attackers(e.square, r).includes(s)), _ = mt(e.after, s) <= 0, v = ee.filter((e) => e.type === "k" || on(e.type) > on(a) || !l.attackers(e.square, i).length && e.type !== "p");
	if (_ && v.length >= 2) {
		let e = [...v].sort((e, t) => on(t.type) - on(e.type)).slice(0, 2).map((e) => P[e.type]), t = e[0] === e[1] ? `both ${e[0]}s` : `the ${e[0]} and ${e[1]}`, n = v.map((e) => f(s, e.square));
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
	if (e.promotion && d("promote", "endgame", 88, "promote the pawn", {}, [`The pawn makes it all the way and becomes a ${P[e.promotion]}!`], [`Promotion! A brand new ${P[e.promotion]} joins the board.`]), e.captured) {
		let n = t && t.captured && t.to === s, r = on(e.captured) - Math.max(0, mt(e.after, s)), i = P[e.captured];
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
			let a = rn(tn(s) + e * i, nn(s) + t * i);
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
				if ((o.type === "k" || o.type === "q" && on(n.t) < 9) && _) {
					let e = [f(s, a)];
					d("pin", "pin", 66, `pin the ${P[n.t]}`, { arrows: e }, [
						"This ",
						p("pins", e, [n.sq]),
						` the ${P[n.t]} to the ${P[o.type]}.`
					], [
						`The ${P[n.t]} is `,
						p("pinned", e, [n.sq]),
						`: moving it would expose the ${P[o.type]}.`
					]);
				}
				break;
			}
		}
	}
	for (let e of u.board().flat()) if (e && e.color === r && "brq".includes(e.type) && e.square !== c) {
		for (let t of l.board().flat()) if (t && t.color === i && (t.type === "k" || on(t.type) > on(e.type)) && l.attackers(t.square, r).includes(e.square) && !u.attackers(t.square, r).includes(e.square)) {
			let n = [f(e.square, t.square)];
			d("discover", "fork", 72, `uncover an attack on the ${P[t.type]}`, { arrows: n }, [
				`Moving the ${o} `,
				p("uncovers an attack", n, [e.square]),
				` on the ${P[t.type]}.`
			]);
			break;
		}
	}
	l.isCheck() && !n.some((e) => e.weight > 65) && d("check", "king", 50, "give check", {}, ["Check! The king has to respond right away."], ["Giving check keeps the initiative."], ["A check that forces the opponent's hand."]);
	let y = v.filter((e) => e.type !== "k").sort((e, t) => on(t.type) - on(e.type))[0];
	if (_ && v.length === 1 && y) {
		let e = [f(s, y.square)];
		d("attack", "position", 58, `attack the ${P[y.type]}`, { arrows: e }, [
			"This attacks the ",
			p(P[y.type], e, [y.square]),
			", which now has to move or be defended."
		], [
			"Going after the ",
			p(P[y.type], e, [y.square]),
			` on ${y.square}.`
		]);
	}
	if (!e.captured && mt(dn(e.before, i), c) >= 2 && _) d("escape", "position", 60, `move the ${o} to safety`, {}, [`The ${o} was under attack, so it steps to safety.`], [`Getting the ${o} out of danger.`]);
	else for (let t of l.board().flat()) if (t && t.color === r && t.square !== s && t.type !== "k" && mt(dn(e.before, i), t.square) >= 1 && mt(e.after, t.square) <= 0) {
		let e = l.attackers(t.square, r).includes(s) ? [f(s, t.square)] : [];
		d("defend", "position", 55, `protect the ${P[t.type]}`, { arrows: e }, [
			"This ",
			p("protects", e, [t.square]),
			` the ${P[t.type]} on ${t.square}.`
		], [
			`Good awareness! The ${P[t.type]} on ${t.square} needed `,
			p("defending", e, [t.square]),
			"."
		]);
		break;
	}
	if (/^O-O/.test(e.san) && d("castle", "king", 65, "castle and get the king safe", { squares: [{
		sq: s,
		tone: "orange"
	}] }, ["Castling tucks the king away and brings the rook into the game."], ["The king is safe, and the rook is ready to join in."], ["King safety first. Now the rook can help too."]), (e.piece === "n" || e.piece === "b") && c[1] === h && "bcfg".includes(c[0]) && s[1] !== h && !e.captured) {
		let t = sn.filter((e) => l.attackers(e, r).includes(s)), n = t.slice(0, 2).map((e) => f(s, e));
		if (e.piece === "b" && /^[bg][27]$/.test(s)) {
			let e = rn(s[0] === "b" ? 4 : 3, r === "w" ? 4 : 3);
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
		let t = tn(s), n = nn(s), a = r === "w" ? 1 : -1, o = !0;
		for (let e = n + a; e >= 0 && e < 8; e += a) for (let n of [
			t - 1,
			t,
			t + 1
		]) {
			let r = rn(n, e), a = r && l.get(r);
			a && a.type === "p" && (a.color === i || n === t) && (o = !1);
		}
		o && g > 30 && d("passed", "endgame", 57, "push the passed pawn", { arrows: [f(s, rn(t, r === "w" ? 7 : 0))] }, [
			"The ",
			p("passed pawn", [f(s, rn(t, r === "w" ? 7 : 0))], [s]),
			" marches forward. No enemy pawn can stop it."
		], ["Pushing the passed pawn makes the opponent keep an eye on it."]), sn.includes(s) && g < 30 && !e.captured && d("center", "opening", 46, "claim space in the center", { squares: [{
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
		]].some(([, e, t]) => tn(c) >= e && tn(c) <= t) && g < 24, m = r === "w" ? 0 : 7, h = null;
		for (let e of [2, 5]) {
			let t = rn(e, m), n = l.get(t);
			n?.type === "b" && n.color === r && Math.abs(tn(c) - e) === 1 && nn(c) === (r === "w" ? 1 : 6) && (h = t);
		}
		u && h && d("openb", "opening", 38, "prepare a bishop for development", {}, [
			"Opening the ",
			p("diagonal", [f(h, rn(tn(h) + (tn(c) - tn(h)) * 3, r === "w" ? 3 : 4))], [h]),
			" so the bishop can be developed."
		], ["The bishop can now get to an active square."]), (/^[ah][36]$/.test(s) || /^[gh][36]$/.test(s)) && d("luft", "position", 30, "make a useful pawn move", {}, [`A small pawn move that takes away ${/^[ah]/.test(s) ? s[0] === "a" ? "b" : "g" : "h"}${r === "w" ? 4 : 5} from the opponent's pieces.`]);
	}
	if (e.piece === "r") {
		let e = [...Array(8).keys()].some((e) => {
			let t = l.get(rn(tn(s), e));
			return t?.type === "p" && t.color === r;
		}), t = [...Array(8).keys()].some((e) => l.get(rn(tn(s), e))?.type === "p");
		nn(s) === (r === "w" ? 6 : 1) ? d("seventh", "position", 52, "bring the rook to the seventh rank", {}, [
			"A rook on the ",
			p("seventh rank", [], [s]),
			" ties the opponent down."
		]) : !e && tn(c) !== tn(s) && d("file", "position", 44, `put the rook on the ${t ? "half-open" : "open"} file`, { arrows: [f(s, rn(tn(s), r === "w" ? 6 : 1))] }, [
			"The rook takes over the ",
			p(t ? "half-open file" : "open file", [f(s, rn(tn(s), r === "w" ? 6 : 1))]),
			". Rooks love open lines."
		]);
	}
	if (e.piece === "k" && m) {
		let e = (e) => Math.max(Math.abs(tn(e) - 3.5), Math.abs(nn(e) - 3.5));
		e(s) < e(c) && d("king", "endgame", 42, "activate the king", {}, ["In the endgame the king is a fighting piece. Bring it to the center!"], ["The king heads toward the action."]);
	}
	return e.piece === "n" && !e.captured && c[1] !== h && "cdef".includes(s[0]) && "3456".includes(s[1]) && _ && d("outpost", "position", 34, "centralize the knight", {}, ["The knight is at its best near the center, where it reaches the most squares."]), d("improve", "position", 10, `bring the ${o} to ${s}`, {}, [`Finding a better square for the ${o}.`], [`The ${o} gets a little more active.`], ["A steady move that keeps everything under control."]), n.sort((e, t) => t.weight - e.weight);
}
var mn = (e, t) => {
	if (!t) return null;
	try {
		return new w(e).move(t);
	} catch {
		return null;
	}
}, hn = mn, gn = (e) => e?.pv?.split(" ").filter(Boolean) ?? [];
function _n(e, t) {
	let n = fn(e);
	if (!n) return 0;
	let r = n.turn(), i = () => n.board().flat().reduce((e, t) => e + (t && t.type !== "k" ? (t.color === r ? 1 : -1) * on(t.type) : 0), 0), a = i(), o = 0;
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
var vn = (e) => e >= 8 ? "the queen" : e >= 5 ? "a rook" : e >= 3 ? "a piece" : e >= 2 ? "two pawns" : "a pawn";
function yn(e) {
	let { m: t, cls: n, before: r, after: i, best: a, seed: o, you: s } = e, c = t.color, l = c === "w" ? 1 : -1, u = s === c, d = u ? "your" : "the", f = s ? u ? "your opponent" : "you" : c === "w" ? "Black" : "White", p = f[0].toUpperCase() + f.slice(1), m = pn(t, e.prev)[0], h = (e, t = cn(), n = "Show Moves", r = null) => ({
		toks: e,
		hint: t,
		show: n,
		theme: r
	}), g = (e, t = 0) => e.ing[(o + t) % e.ing.length], ee = (e) => e ? h(g(e), e.hint, e.kind === "fork" ? "Show Fork" : e.kind === "mate" ? "Show Checkmate" : "Show Idea", e.theme) : h([]);
	if (e.last && !e.tried) {
		let t = e.last.result, n = t === "1-0" ? "w" : t === "0-1" ? "b" : null;
		if (s && n === s) return h([ln([
			"A win is a win! What a way to bring it home.",
			"Victory! You saw this one through to the end.",
			"Nicely finished. Enjoy that one!"
		], o)]);
		if (s && n) return h([ln([
			"Tough one, but every loss teaches something. You know what to work on now.",
			"Not your day, but there is plenty here to learn from.",
			"That one got away. Next time you will be ready for it."
		], o)]);
		if (t === "1/2-1/2") return h(["A draw! Both sides held their ground."]);
		if (n) return h([`${n === "w" ? "White" : "Black"} takes the game.`]);
	}
	if (n === "Book") {
		let t = e.opening?.split(":")[0];
		return e.lastBook && e.opening ? h([ln([`This is the ${e.opening}. From here on, you're on your own.`, `That's the last book move: the ${e.opening}.`], o)], m?.hint) : t && e.ply > 1 ? h([ln([
			`The ${t} can branch in many directions from here.`,
			`A well-known move in the ${t}.`,
			`Still in theory: this is the ${t}.`
		], o)], m?.hint) : ee(m);
	}
	if (n === "Forced") return h([i && i.mate && Math.sign(i.mate) !== l ? "The only legal move, and it won't be enough." : "There was no choice here: this is the only legal move."]);
	let _ = a && a.san !== t.san ? pn(a, e.prev)[0] : null, v = _ && a ? [
		ln([
			" The better move was to ",
			" It was stronger to ",
			" Instead, the idea was to "
		], o + 1),
		{
			t: _.to,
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
	] : [], y = r ? N(l * un(r)) : 50, b = i ? N(l * un(i)) : 50, x = i ? mn(t.after, i.bestMoveSan) : null, te = x ? [{
		from: x.from,
		to: x.to,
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
			...v
		], {
			arrows: te,
			squares: []
		}, "Show Checkmate", "mate");
		let s = r ? _n(t.before, gn(r)) : 0;
		if ((n === "Miss" || y > 62) && s >= 1.5 && _ && a) {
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
					].includes(_.kind) ? _.to : `win ${vn(s)}`,
					h: e
				},
				"."
			], e, _.kind === "fork" ? "Show Fork" : "Show Miss", _.kind === "fork" ? "fork" : "material");
		}
		if (x) {
			let e = pn(x, t)[0], n = _n(t.after, gn(i)), r = {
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
				...v
			], r, "Show Fork", "fork");
			if (x.captured && x.to === t.to && !t.captured && mt(t.after, t.to) >= 2) return h([
				`This puts ${d} `,
				{
					t: P[t.promotion ?? t.piece],
					h: {
						arrows: te,
						squares: [{
							sq: t.to,
							tone: "red"
						}]
					}
				},
				" on a square where it can simply be taken.",
				...v
			], r, "Show Lost Piece", "hanging");
			if (x.captured && mt(t.after, x.to) >= 2) return h([
				`This leaves ${d} `,
				{
					t: `${P[x.captured]} on ${x.to}`,
					h: {
						arrows: te,
						squares: [{
							sq: x.to,
							tone: "red"
						}]
					}
				},
				mt(dn(t.before, an(c)), x.to) >= 2 ? " hanging. It was already under attack." : " without enough protection.",
				...v
			], r, "Show Lost Piece", "hanging");
			if (n >= 1.5) return h([
				`After this, ${f} can `,
				{
					t: `win ${vn(n)}`,
					h: r
				},
				".",
				...v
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
				...v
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
					t: `win ${vn(s)}`,
					h: e
				},
				" here."
			], e, "Show Miss", "material");
		}
		return t.piece === "q" && e.ply < 16 && !t.captured ? h(["The queen comes out early here, and she can be chased around while the other pieces wait.", ...v], cn(), "Show Moves", "opening") : t.piece === "k" && e.ply < 30 && !/^O-O/.test(t.san) && /[kq]/i.test(t.before.split(" ")[2]) ? h(["Moving the king gives up castling, so it stays in the middle where it is easier to attack.", ...v], cn(), "Show Moves", "king") : h([ln(y > 66 && b <= 60 ? [`This lets ${u ? "your" : "the"} advantage slip.`, "Most of the advantage is gone after this."] : b < 34 && y >= 40 ? [`This hands ${f} the better position.`, `Now ${f} can take over.`] : n === "Inaccuracy" ? [
			"Not a disaster, but there was something better.",
			"This is a little slow.",
			"Playable, though it misses the point of the position.",
			`The ${P[t.piece]} could do more elsewhere.`
		] : [
			"This lets the other side get comfortable.",
			"The position needed something more active here.",
			"This move spends time without solving the main problem.",
			`The ${P[t.piece]} has less to do on ${t.to}.`
		], o), ...v], _ && a ? {
			arrows: [{
				from: a.from,
				to: a.to,
				tone: "green"
			}],
			squares: []
		} : cn(), "Show Moves", e.ply < 20 ? "opening" : "position");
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
	if (n === "Brilliant") return h([ln([
		"Wow! Giving up material like this takes real vision. ",
		"What a find! ",
		"Outstanding! Few players would even consider this. "
	], o), ...m && m.kind !== "improve" ? g(m) : ["The sacrifice works because the attack is worth more."]], m?.hint, "Show Follow-Up", m?.theme ?? "material");
	if (n === "Great") return h([ln([
		"The only move that works here! ",
		"Great find! Everything else was worse. ",
		"Sharp eye! "
	], o), ...m && m.kind !== "improve" ? g(m) : []], m?.hint, "Show Follow-Up", m?.theme ?? null);
	if (n === "Tricky") return h([`Sneaky! ${p} now ${f === "you" ? "have" : "has"} only one good answer, and it isn't easy to spot. `, ...m && m.weight > 45 ? g(m) : []], m?.hint, "Show Idea", m?.theme ?? null);
	if (n === "Good" && _ && m?.kind === "improve") return h(["A reasonable move.", ...v], cn(), "Show Moves", "position");
	let S = ee(m);
	return {
		...S,
		toks: [...S.toks, ...ne]
	};
}
function bn(e, t) {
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
var xn = /chess\.com\/(?:[a-z]{2}\/)?(?:analysis\/)?game\/(?:(live|daily)\/)?(\d+)/i, Sn = /([\w-]{3,25})\s+\S+\s+([\w-]{3,25})\s+-\s+https?:\/\//;
function Cn(e) {
	return /^\[\w+\s+"/.test(e) || /\b1\.\s*[a-hNBRQKO]/.test(e);
}
function wn(e) {
	let t = e.trim();
	if (Cn(t)) return null;
	if (/^\d{6,}$/.test(t)) return {
		id: t,
		type: null,
		usernames: []
	};
	let n = t.match(xn);
	if (!n) return null;
	let r = t.match(Sn);
	return {
		id: n[2],
		type: n[1]?.toLowerCase() ?? null,
		usernames: r ? [r[1], r[2]] : []
	};
}
async function Tn(e, t) {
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
var En = class extends Error {};
async function Dn(e, { fresh: t = !1 } = {}) {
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
		let t = new En("Could not reach chess.com. Check your internet connection or try again in a few minutes.");
		if (o.length < a.length) throw t;
		if (o.every((e) => e === null)) {
			let n = await fetch(i).catch(() => {
				throw t;
			});
			if (n.status === 404) throw new En(`chess.com has no player named “${e}”.`);
			if (!n.ok) throw t;
		}
	}
	return s.filter((e) => typeof e.pgn == "string" && e.pgn.length > 10).sort((e, t) => t.end_time - e.end_time).slice(0, 20);
}
async function On(e, t) {
	let n = [...e.usernames, t ?? ""].map((e) => e.trim()).filter((e, t, n) => e && n.findIndex((t) => t.toLowerCase() === e.toLowerCase()) === t);
	for (let t of n) {
		let n = await Tn(e.id, t);
		if (n) return n;
	}
	return null;
}
//#endregion
//#region src/lib/pgn.ts
var kn = /(\[\s*\w+\s*"(?:\\.|[^"\\\r\n])*"\s*\])|\{[^}]*\}|;[^\r\n]*|^%[^\r\n]*/gm, An = "";
function jn(e) {
	let t = new w();
	t.loadPgn(Nn(e));
	for (let [e, n] of Object.entries(t.getHeaders())) n.includes(An) && t.setHeader(e, n.replaceAll(An, "\""));
	return t;
}
function Mn(e) {
	return e && e !== "?" ? e : void 0;
}
function Nn(e) {
	return e.trim().replace(kn, (e, t) => t?.replace(/\\(["\\])/g, (e, t) => t === "\"" ? An : t) ?? " ").replace(/\s+/g, " ").trim();
}
function Pn(e) {
	let t = Nn(e).replace(/\[\s*\w+\s*"[^"]*"\s*\]/g, "[]");
	return /(?:\d\s*\.|1-0|0-1|1\/2-1\/2|\*)[^[\]]*\[\]/.test(t) || /(?:1-0|0-1|1\/2-1\/2|\*)\s+\d+\s*\./.test(t);
}
var Fn = /^([pnbrqk1-8]+\/){7}[pnbrqk1-8]+(\s|$)/i;
function In(e, t) {
	let n = e.trim();
	if (Cn(n)) {
		if (Pn(n)) return "This PGN contains several games. Only one game can be loaded at a time.";
		let e = String(t).match(/Invalid move in PGN: (\S+)/)?.[1];
		return e ? `This PGN contains a move that is not possible: ${e}` : "This PGN could not be read. Check that it was copied completely.";
	}
	return /https?:\/\/|www\.|chess\.com\//i.test(n) ? "This link does not lead to a chess.com game. For games from other sites, paste the PGN." : Fn.test(n) ? "This is a single position (FEN). Paste the PGN of the whole game." : "This is not a PGN or a chess.com game link.";
}
//#endregion
//#region src/lib/analysis/clocks.ts
function Ln(e) {
	if (!e) return null;
	let t = e.match(/^(\d+)(?:\+(\d+))?$/);
	return t ? {
		initialSeconds: parseInt(t[1], 10),
		incrementSeconds: t[2] ? parseInt(t[2], 10) : 0
	} : null;
}
function Rn(e) {
	let t = e.split(":");
	return t.length === 0 || t.some((e) => e === "" || Number.isNaN(Number(e))) ? null : t.reduce((e, t) => e * 60 + Number(t), 0);
}
function zn(e) {
	let t = /\{[^}]*\[%clk\s+([\d:.]+)\][^}]*\}/g, n = [], r;
	for (; (r = t.exec(e)) !== null;) n.push(Rn(r[1]));
	return n;
}
function Bn(e, t) {
	return e.map((n, r) => {
		if (n === null) return null;
		let i = r >= 2 ? e[r - 2] : t?.initialSeconds ?? null;
		if (i === null) return null;
		let a = i - n + (t?.incrementSeconds ?? 0);
		return a >= 0 ? a : null;
	});
}
function Vn(e) {
	let t = Math.round(e);
	return `${Math.floor(t / 60)}:${(t % 60).toString().padStart(2, "0")}`;
}
function Hn(e) {
	let t = Math.max(0, Math.round(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
	return n > 0 ? `${n}:${r.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}` : `${r}:${i.toString().padStart(2, "0")}`;
}
//#endregion
//#region src/lib/analysis/puzzles.ts
var Un = /* @__PURE__ */ new Set([
	"Mistake",
	"Miss",
	"Blunder"
]);
//#endregion
//#region src/lib/analysis/candidates.ts
function Wn(e, t, n, r) {
	let { analyses: i, sensitivePlies: a } = $t(e, t, n, r);
	for (let e of i) Un.has(e.classification) && a.add(e.moveIndex);
	return [...a].sort((e, t) => e - t);
}
//#endregion
//#region src/lib/analysis/gameRating.ts
var Gn = [
	[200, 65.7],
	[600, 70.4],
	[1e3, 73.6],
	[1400, 76.8],
	[1800, 79.8],
	[2200, 83.2],
	[2600, 86],
	[3e3, 88]
], Kn = [
	[200, 18],
	[600, 15.1],
	[1e3, 12.3],
	[1400, 11.5],
	[1800, 11],
	[2200, 9.6],
	[2600, 7.5],
	[3e3, 7.4]
], qn = .008, Jn = 30, Yn = 725, Xn = 105, Zn = 900, Qn = [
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
function $n(e, t) {
	if (t <= e[0][0]) return e[0][1];
	for (let n = 0; n < e.length - 1; n++) {
		let [r, i] = e[n], [a, o] = e[n + 1];
		if (t <= a) return i + (t - r) / (a - r) * (o - i);
	}
	return e[e.length - 1][1];
}
function er(e) {
	return $n(Gn, e);
}
function tr(e, t) {
	let n = $n(Kn, e) * Math.sqrt(Jn / Math.max(1, t)), r = Yn ** 2;
	return r * qn / (r * qn ** 2 + n ** 2);
}
var nr = {
	Blunder: -40,
	Miss: -30,
	Mistake: -20,
	Brilliant: 30,
	Great: 15
}, rr = 100, ir = 4e3, ar = 50;
function or(e) {
	let { analyses: t, player: n, accuracy: r, playerElo: i, opponentElo: a } = e;
	if (r == null) return null;
	let o = t.filter((e) => gt(e.moveIndex, e.color) === (n === "white") && e.classification !== "Book" && e.classification !== "Forced"), s = i ?? a, c;
	if (s != null) {
		let e = tr(s, o.length) * (r - er(s));
		c = s + Xn + Zn * Math.tanh(e / Zn);
	} else {
		let e = 0;
		if (o.length > 0) {
			let t = 0;
			for (let e of o) t += nr[e.classification] ?? 0;
			e = t / o.length;
		}
		c = $n(Qn, r) + e;
	}
	return c = Math.min(ir, Math.max(rr, c)), Math.round(c / ar) * ar;
}
//#endregion
//#region src/lib/analysis/summary.ts
var sr = [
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
function cr(e, t) {
	let n = Object.fromEntries(sr.map((e) => [e, 0])), r = (e) => gt(e.moveIndex, e.color) === (t === "white");
	for (let t of e) r(t) && n[t.classification]++;
	return n;
}
var lr = 95, ur = 90, dr = 75, fr = 60, pr = 45;
function mr(e) {
	return e == null ? null : e >= lr ? "Great" : e >= ur ? "Excellent" : e >= dr ? "Good" : e >= fr ? "Inaccuracy" : e >= pr ? "Mistake" : "Blunder";
}
function hr(e, t, n = {}) {
	let r = xt(e, t), i = St(e, t), a = or({
		analyses: e,
		player: t,
		accuracy: r,
		...n
	});
	return {
		accuracy: r,
		phaseAccuracy: i,
		phaseGrades: {
			opening: mr(i.opening),
			middlegame: mr(i.middlegame),
			endgame: mr(i.endgame)
		},
		classificationCounts: cr(e, t),
		gameRating: a
	};
}
//#endregion
//#region src/lib/engine/uci.ts
function gr(e, t) {
	if (!e.startsWith("info") || !e.includes(" score ")) return null;
	let n = e.match(/multipv (\d+)/), r = n ? parseInt(n[1], 10) : 1, i = e.match(/score cp (-?\d+)/), a = e.match(/score mate (-?\d+)/), o = i ? parseInt(i[1], 10) : null, s = a ? parseInt(a[1], 10) : null, c = o === null ? s === null ? null : (t ? -1 : 1) * (s > 0 ? 1e4 : -1e4) : t ? -o : o, l = s !== null && s !== 0 ? t ? -s : s : null, u = e.match(/ pv (.+)$/);
	return {
		multipvIdx: r,
		cp: c,
		mate: l,
		pvUci: u ? u[1].trim().split(" ") : []
	};
}
function _r(e, t) {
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
function vr(e, t) {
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
function yr(e) {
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
function br(e, t) {
	let n = gr(t, e.fen.split(" ")[1] === "b");
	n && (n.multipvIdx === 1 ? (e.cp = n.cp, e.mate = n.mate, n.pvUci.length > 0 && (e.pv = n.pvUci.slice(0, 10))) : n.multipvIdx === 2 && n.cp !== null ? (e.secondCp = n.cp, n.pvUci.length > 0 && (e.secondUci = n.pvUci[0])) : n.multipvIdx === 3 && n.cp !== null && (e.thirdCp = n.cp, n.pvUci.length > 0 && (e.thirdUci = n.pvUci[0])));
}
function xr(e, t) {
	let n = t.split(" ")[1];
	return {
		cp: e.cp,
		mate: e.mate,
		bestMoveSan: _r(e.fen, n),
		pv: e.pv.length > 0 ? vr(e.fen, e.pv) : null,
		secondBestCp: e.secondCp,
		secondBestMoveSan: _r(e.fen, e.secondUci),
		thirdBestCp: e.thirdCp,
		thirdBestMoveSan: _r(e.fen, e.thirdUci)
	};
}
var Sr = ["setoption name MultiPV value 1", "setoption name Hash value 8"], Cr = {
	12: 7e3,
	15: 1e4,
	18: 2e4
};
function wr(e) {
	return Cr[e] ?? 1e4;
}
function Tr(e, t, n, r) {
	let i = r && r.length > 0 ? ` searchmoves ${r.join(" ")}` : "";
	return [
		"ucinewgame",
		`position fen ${e}`,
		`go depth ${t} movetime ${n}${i}`
	];
}
function Er(e, t) {
	if (!t) return [];
	try {
		return new w(e).moves({ verbose: !0 }).filter((e) => e.san !== t).map((e) => e.lan);
	} catch {
		return [];
	}
}
var Dr = 1e4;
function Or(e, t, n) {
	return t === null || Math.abs(n) >= Dr ? n : e.split(" ")[1] === "b" ? Math.max(n, t) : Math.min(n, t);
}
function kr(e, t, n) {
	return !n || n.cp === null || n.bestMoveSan === null ? t : {
		...t,
		secondBestCp: Or(e, t.cp, n.cp),
		secondBestMoveSan: n.bestMoveSan
	};
}
//#endregion
//#region src/lib/engine/enginePool.ts
var Ar = 2e3, jr = 15e3, Mr = 4, Nr = 8;
function Pr(e = navigator.hardwareConcurrency ?? 4) {
	return e <= 8 ? Math.min(Mr, Math.max(1, e - 1)) : Math.min(Nr, Math.floor(e / 2));
}
var Fr = [], Ir = null, Lr = 0;
function Rr(e) {
	e.alive = !1, e.search = null, e.worker.terminate();
}
function zr(e) {
	e.stopTimer !== null && clearTimeout(e.stopTimer), e.graceTimer !== null && clearTimeout(e.graceTimer), e.stopTimer = null, e.graceTimer = null;
}
function Br(e) {
	e.settled || (e.settled = !0, Ir === e && (Ir = null), e.resolve(e.results));
}
function Vr(e) {
	let t = Ir;
	if (!t || t.aborted || !e.alive || e.search !== null || e.outstanding > 0 || t.cursor >= t.jobs.length) return;
	let n = t.cursor++, r = t.jobs[n], i = {
		batch: t,
		idx: n,
		acc: yr(r.fen),
		stopTimer: null,
		graceTimer: null
	};
	e.search = i;
	for (let n of Tr(r.fen, t.depth, t.movetime, r.searchMoves)) e.worker.postMessage(n);
	e.outstanding++, i.stopTimer = setTimeout(() => {
		i.stopTimer = null, e.worker.postMessage("stop"), i.graceTimer = setTimeout(() => {
			i.graceTimer = null;
			let t = i.batch;
			Rr(e), t === Ir && !t.aborted && (t.remaining--, t.onProgress(t.done, t.jobs.length), (t.remaining === 0 || !Fr.some((e) => e.alive)) && Br(t));
		}, Ar);
	}, t.movetime + Ar);
}
function Hr(e, t) {
	let n = e.search;
	if (t.startsWith("info")) {
		n && br(n.acc, t);
		return;
	}
	if (t.startsWith("bestmove")) {
		if (e.outstanding = Math.max(0, e.outstanding - 1), e.outstanding > 0) return;
		if (e.search = null, n) {
			zr(n);
			let e = n.batch;
			if (e === Ir && !e.aborted && !e.settled && (e.results[n.idx] = xr(n.acc, t), e.done++, e.remaining--, e.onProgress(e.done, e.jobs.length), e.remaining === 0)) {
				Br(e);
				return;
			}
		}
		Vr(e);
	}
}
function Ur() {
	let e = new Worker("stockfish-19-lite-single.js"), t = {
		worker: e,
		ready: Promise.resolve(),
		alive: !0,
		outstanding: 0,
		search: null
	};
	return t.ready = new Promise((n, r) => {
		let i = setTimeout(() => {
			Rr(t), r(/* @__PURE__ */ Error("engine pool: init timeout"));
		}, jr), a = "uci";
		e.onmessage = (r) => {
			let o = String(r.data).trim();
			if (a === "uci" && o === "uciok") {
				a = "isready", e.postMessage("isready");
				return;
			}
			if (a === "isready" && o === "readyok") {
				clearTimeout(i);
				for (let t of Sr) e.postMessage(t);
				e.onmessage = (e) => Hr(t, String(e.data).trim()), n();
			}
		}, e.onerror = () => {
			clearTimeout(i), Rr(t), r(/* @__PURE__ */ Error("engine pool: worker error"));
		}, e.postMessage("uci");
	}), t;
}
function Wr() {
	Lr++;
	let e = Ir;
	if (e) {
		e.aborted = !0, Ir = null;
		for (let e of Fr) e.alive && e.search !== null && e.worker.postMessage("stop");
		Br(e);
	}
}
function Gr() {
	Fr = Fr.filter((e) => e.alive);
	let e = Pr();
	for (; Fr.length < e;) {
		let e = Ur();
		e.ready.catch(() => {}), Fr.push(e);
	}
}
async function Kr(e, t, n) {
	Wr();
	let r = ++Lr;
	if (e.length === 0) return [];
	if (Gr(), await Promise.allSettled(Fr.map((e) => e.ready)), Fr = Fr.filter((e) => e.alive), Lr !== r) return Array(e.length).fill(null);
	if (Fr.length === 0) throw Error("engine pool: no worker initialized");
	return new Promise((r) => {
		Ir = {
			jobs: e,
			depth: t,
			movetime: wr(t),
			results: Array(e.length).fill(null),
			cursor: 0,
			remaining: e.length,
			done: 0,
			aborted: !1,
			settled: !1,
			onProgress: n,
			resolve: r
		};
		for (let e of Fr) Vr(e);
	});
}
//#endregion
//#region src/lib/engine/analysisCache.ts
var qr = "chess-review-analysis", Jr = "evals", Yr = "sf18-lite-single|2pass|hash8|newgame|v2", Xr = 5e4, Zr = 45e3;
function Qr(e, t) {
	return `${Yr}|d${t}|${e}`;
}
var $r = null;
function ei() {
	return $r ||= new Promise((e) => {
		try {
			let t = indexedDB.open(qr, 1);
			t.onupgradeneeded = () => {
				t.result.createObjectStore(Jr, { keyPath: "key" }).createIndex("ts", "ts");
			}, t.onsuccess = () => e(t.result), t.onerror = () => e(null), t.onblocked = () => e(null);
		} catch {
			e(null);
		}
	}), $r;
}
async function ti(e, t) {
	let n = () => Array(e.length).fill(null), r = await ei();
	return r ? new Promise((i) => {
		try {
			let a = n(), o = r.transaction(Jr, "readonly"), s = o.objectStore(Jr);
			e.forEach((e, n) => {
				let r = s.get(Qr(e, t));
				r.onsuccess = () => {
					a[n] = r.result?.result ?? null;
				};
			}), o.oncomplete = () => i(a), o.onerror = () => i(n()), o.onabort = () => i(n());
		} catch {
			i(n());
		}
	}) : n();
}
async function ni(e, t, n) {
	let r = await ei();
	if (r) try {
		let i = r.transaction(Jr, "readwrite").objectStore(Jr), a = Date.now();
		e.forEach((e, r) => {
			let o = n[r];
			o && i.put({
				key: Qr(e, t),
				result: o,
				ts: a
			});
		});
		let o = i.count();
		o.onsuccess = () => {
			let e = o.result - Zr;
			if (o.result <= Xr || e <= 0) return;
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
var ri = .3;
async function ii(e) {
	let { fens: t, known: n, selectCandidates: r, runBatch: i, isCancelled: a, onProgress: o } = e, s = [...n], c = /* @__PURE__ */ new Set(), l = 0, u = (e, t) => {
		let n = t > 0 ? Math.min(1, e / t) : 1;
		n > l && (l = n, o?.(n));
	}, d = [];
	if (s.forEach((e, t) => {
		e ?? d.push(t);
	}), d.length > 0) {
		let e = d.length + Math.round(ri * d.length), n = await i(d.map((e) => ({ fen: t[e] })), (t) => u(t, e));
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
		let r = Er(t[e], n.bestMoveSan);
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
			let a = kr(t[e], i, n[r] ?? null);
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
var ai = null, oi = () => ai ??= import("./openings.js"), si = (e) => {
	let t = Number(e);
	return Number.isFinite(t) && t > 0 ? t : void 0;
};
function ci(e, t, n) {
	let r = jn(e), i = r.history({ verbose: !0 });
	if (!i.length) throw Error("This game has no moves yet.");
	let a = r.getHeaders(), o = Mn(a.White) ?? "White", s = Mn(a.Black) ?? "Black", c = n?.trim().toLowerCase();
	!t && c && (t = o.toLowerCase() === c ? "w" : s.toLowerCase() === c ? "b" : null);
	let l = zn(e);
	return {
		pgn: e,
		moves: i,
		fens: [i[0].before, ...i.map((e) => e.after)],
		white: o,
		black: s,
		wElo: si(a.WhiteElo),
		bElo: si(a.BlackElo),
		result: a.Result ?? "*",
		clocks: l,
		times: Bn(l, Ln(a.TimeControl)),
		you: t,
		id: (a.Link ?? "") + (a.Date ?? "") + i.map((e) => e.lan).join("")
	};
}
var li = 0;
async function ui(e, t, n) {
	let r = ++li, i = () => r !== li, a = await oi(), o = a.detectOpening(e.fens), s = o?.fenPly ?? 0, c = await ti(e.fens, t);
	if (i()) return null;
	let l = c.filter(Boolean).length / e.fens.length;
	n(l);
	let u = await ii({
		fens: e.fens,
		known: c,
		selectCandidates: (t) => Wn(e.moves, t, e.wElo, e.bElo),
		runBatch: (e, n) => Kr(e, t, n),
		isCancelled: i,
		onProgress: (e) => n(l + e * (1 - l))
	});
	return !u || i() ? null : (ni(u.changed.map((t) => e.fens[t]), t, u.changed.map((e) => u.results[e])), pi(e, u.results, s, o?.opening.name ?? null, e.fens.map((e) => a.detectOpening([e])?.opening.name ?? null)));
}
function di() {
	li++, Wr();
}
function fi(e, t, n) {
	let r = t[n + 1], i = e.moves[n];
	if (!r || r.cp == null || r.secondBestCp == null || r.mate) return !1;
	let a = i.color === "w" ? 1 : -1, o = r.bestMoveSan ?? "";
	return /[+#]/.test(i.san) || RegExp("x" + i.to).test(o) ? !1 : a * (r.secondBestCp - r.cp) >= 160 && a * r.cp > -120 && a * r.secondBestCp >= 80;
}
function pi(e, t, n, r, i) {
	let a = Qt(e.moves, t, n, e.wElo, e.bElo), o = new Map(a.map((e) => [e.moveIndex, e])), s = e.moves.map((n, r) => {
		let i = o.get(r) ?? null, a = i?.classification ?? "Good";
		return (a === "Excellent" || a === "Good" || a === "Inaccuracy") && fi(e, t, r) && (a = "Tricky"), {
			cls: a,
			a: i
		};
	}), c = (t) => hr(a, t, t === "white" ? {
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
var mi = new class {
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
			let n = gr(e, t.fen.split(" ")[1] === "b");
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
			san: vr(e.fen, t.uci).split(" ").filter(Boolean)
		}));
		return t && e.skill < 20 && t !== "(none)" && n[0]?.uci[0] !== t ? [{
			cp: n[0]?.cp ?? 0,
			mate: null,
			uci: [t],
			san: vr(e.fen, [t]).split(" ")
		}] : n;
	}
}(), hi = (e) => e[0] ? {
	cp: e[0].cp,
	mate: e[0].mate,
	bestMoveSan: e[0].san[0] ?? null,
	pv: e[0].san.join(" "),
	secondBestCp: e[1]?.cp ?? null,
	secondBestMoveSan: e[1]?.san[0] ?? null,
	thirdBestCp: e[2]?.cp ?? null,
	thirdBestMoveSan: e[2]?.san[0] ?? null
} : null, gi = "chess-username";
function _i(e) {
	try {
		return localStorage.getItem(e);
	} catch {
		return null;
	}
}
function vi(e, t) {
	try {
		localStorage.setItem(e, t);
	} catch {}
}
//#endregion
//#region src/app/ui.ts
var yi = {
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
}, bi = "brilliancy.review", F = { ...yi };
try {
	let e = JSON.parse(localStorage.getItem(bi) ?? "{}");
	for (let t of Object.keys(yi)) typeof e[t] == typeof yi[t] && (F[t] = e[t]);
} catch {}
var xi = () => vi(bi, JSON.stringify(F)), Si = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]), Ci = (e) => e ? e.cp ?? (e.mate ? Math.sign(e.mate) * 1e4 : 0) : 0, wi = (e) => {
	if (!e) return .5;
	if (e.mate) return +(e.mate > 0);
	let t = Ci(e);
	return Math.abs(t) >= 9999 ? +(t > 0) : Math.min(.95, Math.max(.05, .5 + t / 800));
}, Ti = (e, t) => {
	if (t) return t;
	if (!e) return "…";
	if (e.mate) return `${e.mate > 0 ? "+" : "-"}M${Math.abs(e.mate)}`;
	let n = Ci(e) / 100;
	return Math.abs(n) >= 99 ? n > 0 ? "1-0" : "0-1" : (n >= 0 ? "+" : "") + n.toFixed(2);
}, Ei = (e) => wi(e) < .5, I = (e, t = !1) => {
	let n = e.san, r = n[0], i = e.color;
	return "KQRBN".includes(r) ? tt(r.toLowerCase(), t ? i === "b" : i === "w") + Si(n.slice(1)) : Si(n);
}, Di = [
	"Brilliant",
	"Great",
	"Tricky",
	"Mistake",
	"Miss",
	"Blunder"
], Oi = [
	"Inaccuracy",
	"Mistake",
	"Miss",
	"Blunder"
], ki = (e) => {
	let t = new w(e);
	return t.isCheckmate() ? t.turn() === "w" ? "0-1" : "1-0" : t.isDraw() || t.isStalemate() ? "½-½" : null;
}, Ai = (e) => {
	let t = ki(e);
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
}, ji = (e) => {
	F.sound && Je(e);
}, L = (e) => {
	let t = (V === "drill" ? J?.you : sa()) ?? "w";
	ji(e.san.includes("#") ? "end" : e.san.includes("+") ? "check" : e.promotion ? "promote" : e.captured ? "capture" : e.san.startsWith("O-O") ? "castle" : e.color === t ? "move" : "reply");
}, Mi = async () => {
	let e = await Ye();
	Mo("Sound Pack", `<p style="line-height:21px;color:#c3c2c1;margin-bottom:16px">${e ? "Your own sounds are on." : "Use your own sounds: pick a .zip or the sound files themselves."} They stay on this device.</p><label class="go" style="display:grid;place-items:center;position:relative">${e ? "Choose Different Sounds" : "Choose File"}<input type="file" data-pack multiple accept=".zip,application/zip,audio/*" style="position:absolute;inset:0;opacity:0;width:100%;height:100%"></label>${e ? "<button class=\"sec\" style=\"margin-top:10px\" data-a=\"packoff\">Use Built-in Sounds</button>" : ""}`, { id: "pack" + e });
}, Ni, R = null, Pi, z = null, B = null, Fi, V = "load", H = 0, U = "idle", W = null, G = [], K = -1, q = 0, Ii = 0, Li = [], Ri = 0, zi = null, Bi = 0, Vi = 0, Hi = !1, Ui = 0, Wi = !1, Gi = "", Ki = !1, qi = !1, Ji = 0, Yi = "w", Xi = null, Zi = "", Qi = !1, J = null, $i, Y, ea = 0, ta = [], na = !1, ra = "rev", ia = null, aa = null, oa = null, X = (e) => R.querySelector(e), sa = () => z?.you ?? null, ca = (e, t, n, r = !1, i = "") => `<button class="ab ${i}" data-a="${e}" ${r ? "disabled" : ""}>${t}<span>${n}</span></button>`;
function la() {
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
var ua = (e) => hn(e.m.before, e.before?.bestMoveSan);
function da(e) {
	let t = z.moves.length;
	return yn({
		m: e.m,
		prev: e.prev,
		cls: e.cls ?? "Good",
		before: e.before,
		after: e.after,
		best: ua(e),
		ply: e.ply,
		seed: e.ply + z.id.length % 13,
		you: sa(),
		opening: e.main ? B.names.slice(0, e.ply + 1).filter(Boolean).pop() ?? B.opening : B.opening,
		lastBook: e.main && e.ply === B.bookPly,
		last: e.main && e.ply === t && z.result !== "*" ? { result: z.result } : null,
		tried: !e.main
	});
}
function fa(e) {
	let t = ua(e);
	return yn({
		m: t,
		prev: e.prev,
		cls: "Best",
		before: e.before,
		after: null,
		best: t,
		ply: e.ply,
		seed: e.ply,
		you: sa()
	});
}
var pa = () => {
	if (V === "ana") return Y.fen;
	if (V === "drill") return J.fen;
	if (!z) return new w().fen();
	let e = la();
	return W === "show" && Li[Ri] ? Li[Ri].fen : W === "best" && e ? ua(e).after : U === "explore" ? K >= 0 ? G[K].m.after : z.fens[q] : z.fens[H];
};
function ma() {
	R = document.createElement("div"), R.className = "gr", R.id = "gr", R.setAttribute("role", "dialog"), R.setAttribute("aria-label", "Game Review"), R.innerHTML = "<header class=\"hd\"></header><div class=\"ev\"><i></i><b></b></div><div class=\"coach\" aria-live=\"polite\"></div><div class=\"lines\"></div>\n<div class=\"bdw\"><div class=\"pb\" data-p=\"t\"></div><div class=\"evv\"><i></i><b></b></div><div class=\"bd\"></div><div class=\"pb\" data-p=\"b\"></div></div>\n<div class=\"strip\"></div><div class=\"oname\"></div><div class=\"list\"></div><div class=\"deskg\"></div><div class=\"acts\"></div><div class=\"nav\"></div><div class=\"tabs5\"></div><div class=\"pane\"></div><div class=\"foot\"></div>", Ni = document.createElement("div"), Ni.id = "review";
	let e = Ni.attachShadow({ mode: "open" }), t = document.createElement("style");
	t.textContent = De, e.append(t, R), document.body.append(Ni), Pi = new pt(X(".bd")), Pi.onMove = co, R.addEventListener("click", Vo), addEventListener("keydown", Wo, !0), Go(X(".strip")), Ko(X(".coach"));
}
var ha = {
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
	R.dataset.v = V === "busy" || V === "load" || V === "take" ? "sum" : V, R.classList.toggle("flip", Pi.flipped);
	let e = V === "ana" || V === "load" || V === "busy", t = V === "drill" && J ? {
		tactics: "Puzzles",
		strategy: "Strategy",
		opening: "Opening",
		endgame: "Endgame"
	}[J.kind] : ha[V];
	Q(".hd", `<button data-a="back" aria-label="${V === "sum" || V === "load" || V === "busy" ? "Close" : "Back"}">${V === "sum" || V === "load" || V === "busy" ? D.close : D.back}</button><h1>${V === "ana" ? D.lens : ""}${t}</h1><div>${e ? "" : `<button data-a="lens" aria-label="Analysis">${D.lens}</button>`}<button data-a="gear" aria-label="Settings">${D.gear}</button></div>`), V === "rev" ? Ca() : V === "ana" ? So() : V === "drill" ? Oo() : La();
}
var ga = /* @__PURE__ */ new Map();
function Q(e, t) {
	return ga.get(e) === t && X(e).firstChild ? !1 : (ga.set(e, t), X(e).innerHTML = t, !0);
}
function _a(e, t) {
	if (!e && !t) return;
	let n = t === "½-½" ? .5 : t ? +(t === "1-0") : wi(e), r = Ti(e, t), i = t ?? (e?.mate ? "M" + Math.abs(e.mate) : Math.abs(Ci(e) / 100).toFixed(1));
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
var va = (e, t) => e.map((e, n) => typeof e == "string" ? ya(e) : t ? `<span role="button" tabindex="0" class="hi ${zi === e.h ? "on" : ""}" data-hi="${n}">${Si(e.t)}</span>` : Si(e.t)).join(""), ya = (e) => Si(e);
function ba(e) {
	let t = `${F.face ? `<button class="face" data-a="coaches" aria-label="Choose your coach">${(O.find((e) => e.id === F.coach) ?? O[0]).svg}</button>` : ""}<div class="bub">${e.head ? `<div class="bh">${e.mk ? ot(e.mk) : ""}<span>${e.head}</span>${e.ev ? `<em class="${e.blk ? "blk" : ""}">${e.ev}</em>` : ""}</div>` : ""}${e.body}</div>`, n = X(".coach");
	n.classList.toggle("noface", !F.face);
	let r = () => {
		let e = X(".bub"), t = n.getBoundingClientRect().bottom - X(".ev").getBoundingClientRect().bottom - parseFloat(getComputedStyle(e).bottom) - 8, r = e.querySelector(".bt");
		e.style.maxHeight = "", e.classList.remove("t1", "t2", "t3", "t4"), r?.classList.remove("more");
		for (let n of [
			"t1",
			"t2",
			"t3",
			"t4"
		]) {
			if (e.offsetHeight <= t) break;
			e.classList.add(n);
		}
		e.style.maxHeight = `${Math.max(56, t)}px`, r?.classList.toggle("more", r.scrollHeight > r.clientHeight + 4);
	};
	Q(".coach", t) && Gi !== e.key && (X(".bub").classList.add("pop"), Ki = !1, n.style.transform = "", Gi = e.key, F.voice && !e.dots && xa(X(".bub"))), matchMedia("(min-width:900px)").matches || r();
}
function xa(e) {
	try {
		speechSynthesis.cancel();
		let t = e.cloneNode(!0);
		t.querySelectorAll("em,.bl,.bopen,.time").forEach((e) => e.remove());
		let n = la(), r = t.textContent ?? "";
		n && t.querySelector(".bh span") && (r = `${Sa(W === "best" ? ua(n) : n.m)} ${r.replace(/^\S+\s/, "")}`);
		let i = new SpeechSynthesisUtterance(r);
		i.rate = 1.05, i.lang = "en-US", speechSynthesis.speak(i);
	} catch {}
}
var Sa = (e) => e.san.startsWith("O-O-O") ? "Castling queenside" : e.san.startsWith("O-O") ? "Castling" : `${e.piece === "p" && !e.captured ? "" : P[e.piece] + " "}${e.captured ? "takes " : e.piece === "p" ? "" : "to "}${e.to}`;
function Ca() {
	if (!z || !B) return;
	let e = la(), t = e ? ua(e) : null, n = !!(e && t && t.san === e.m.san), r = U === "retry", i = U === "explore", a = F.time && e?.main && z.times[e.ply - 1] != null ? ` <span class="time">${Vn(z.times[e.ply - 1])}</span>` : "", o = e ? e.after : B.evals[0], s = {
		arrows: [],
		squares: []
	}, c = null, l = e ? e.m : null, u = ki(pa()) ?? (e?.main && e.ply === z.moves.length && !W && z.result !== "*" ? z.result.replace("1/2-1/2", "½-½") : null);
	if (!e) ba({
		body: `<div class="bt">${r ? "What would you have played instead?" : i ? "Your move! Try anything and I'll tell you what I think." : "Here we go! Use Next to visit the key moments, or move a piece to try your own ideas."}</div>`,
		key: "start" + U
	});
	else if (e.cls == null) ba({
		head: `${I(e.m, !0)}`,
		body: "<div class=\"bt\"><span class=\"dots\"><i></i><i></i><i></i></span></div>",
		key: "wait" + e.ply + e.m.san,
		dots: !0
	});
	else {
		let d = W === "best" || W === "show" && Ta === "best", f = d ? fa(e) : da(e), p = d ? t : e.m, m = d ? e.before : e.after;
		wa = f, c = d || n && (e.cls === "Excellent" || e.cls === "Good") ? "Best" : e.cls;
		let h = `${I(p, !0)} ${d ? "is best" : bn(e.cls, n)}${a}`, g = `<div class="bt ${f.toks.some((e) => typeof e != "string") ? "ch" : ""}">${va(f.toks, !0)}</div>`;
		if (e.main && e.ply === B.bookPly && B.opening && !W && !r && (g = g.slice(0, -6) + `<button class="bopen" data-a="opening"><u>${Si(B.opening)}</u>${ka()}</button></div>`), W === "show" ? g += `<div class="bl">${Li.map((e, t) => `${e.m.color === "w" || t === 0 ? `<span>${new w(e.m.before).moveNumber()}${e.m.color === "w" ? "." : "..."}</span>` : ""}<button data-step="${t}" class="${t === Ri ? "on" : ""}">${I(e.m, !0)}</button>`).join("")}</div>` : i && !W && e.after?.pv && !u && (g += `<div class="bl"><span>Best line:</span>${Oa(e.m.after, e.after.pv, 4).map((e, t) => `<button data-pv="${t}">${I(e, !0)}</button>`).join("")}</div>`), ba({
			head: h,
			mk: c,
			ev: Ti(m, d ? null : u && !W ? u : null),
			blk: u === "0-1" || Ei(m),
			body: g,
			key: [
				e.ply,
				p.san,
				W,
				U,
				K
			].join()
		}), W === "show" ? (o = Ri === Li.length - 1 ? e.after ?? e.before : Ri === 0 && Ta !== "best" ? e.after : Ta === "best" ? e.before : e.after, l = Li[Ri].m, c = null) : (o = m, W === "best" && (l = t), s = zi ?? (/coach|both/.test(F.arrows) ? f.hint : s)), !W && /best|both/.test(F.arrows) && !zi) if (i && e.after) {
			let t = hn(e.m.after, e.after.bestMoveSan);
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
	if (r && Bi && Da()) {
		let e = Da();
		s = {
			arrows: Bi > 1 ? [{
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
		fen: pa(),
		last: l,
		mark: F.badges && !r ? c : null,
		arrows: s.arrows,
		tints: s.squares.map(Ea),
		movable: u && !B ? null : "both"
	};
	Pi.set(d), _a(o, u), Aa(e), Ma(), Pa();
	let f = e && e.main ? H : 0, p = !!t && !n && !!e && e.cls != null && e.cls !== "Book" && e.cls !== "Forced", m = !!e && e.cls != null && e.cls !== "Book" && !ki(e.m.after) && !!(e.after?.pv || e.before?.pv), h = ca("show", D.hand, W === "show" ? "Hide" : "Show", !m), g = ca("best", D.best, "Best", !p || W === "best"), ee = r ? ca("hint", D.hint, "Hint", !Da()) : i && Ii !== q + 1 ? ca("undo", D.undo, "Undo", K < 0) : ca("retry", D.retry, "Retry", i ? !1 : !p), _ = W === "best" || W === "show" || i && Ii !== q + 1 ? "Resume" : f >= z.moves.length && !r && !i ? "Finish" : "Next";
	Q(".acts", h + g + ee + `<button class="go" data-a="next">${_}</button>`), Q(".nav", `<button data-a="first" aria-label="First move" ${H ? "" : "disabled"}>${D.first}</button><button data-a="prev" aria-label="Previous move">${D.left}</button><button data-a="auto" aria-label="${Hi ? "Pause" : "Play"}">${Hi ? D.pause : D.play}</button><button data-a="fwd" aria-label="Next move">${D.right}</button><button data-a="last" aria-label="Last move" ${H < z.moves.length ? "" : "disabled"}>${D.last}</button>`), Fa(".deskg");
}
var wa = null, Ta = "move", Ea = (e) => ({
	sq: e.sq,
	color: {
		green: "#96be46",
		red: "#eb6150",
		orange: "#f5a623",
		blue: "#48c1f9"
	}[e.tone]
}), Da = () => hn(z.fens[H], B.evals[H]?.bestMoveSan), Oa = (e, t, n) => {
	let r = new w(e), i = [];
	for (let e of t.split(" ").slice(0, n)) try {
		i.push(r.move(e));
	} catch {
		break;
	}
	return i;
};
function ka() {
	let e = Math.ceil(B.bookPly / 2), t = z.moves[B.bookPly];
	return t ? `Book until move ${e}. ${t.color === sa() ? "You" : sa() ? "Your opponent" : t.color === "w" ? "White" : "Black"} left theory with ${t.san}.` : `Book until move ${e}.`;
}
function Aa(e) {
	let t = U === "explore" ? q : H, n = "", r = (e, t, n, r, i, a = "") => {
		let o = r && (Di.includes(r) || r === "Book" && t === B.bookPly - 1), s = o || r === "Inaccuracy" ? nt[r] : "";
		return `<button class="mv ${n ? "on" : ""} ${a}" ${i} ${s ? `style="color:${s}"` : ""}>${o ? ot(r) : ""}<b>${I(e)}</b></button>`;
	}, i = (e, t = ".") => `<span>${e}${t}</span>`;
	U === "explore" && G.length ? G.forEach((e, t) => {
		n += (e.m.color === "w" || !t ? i(new w(e.m.before).moveNumber(), e.m.color === "w" ? "." : "...") : "") + r(e.m, -1, t === K, e.cls, `data-n="${t}"`, "var");
	}) : z.moves.forEach((e, a) => {
		n += (e.color === "w" || !a ? i(new w(e.before).moveNumber(), e.color === "w" ? "." : "...") : "") + r(e, a, a === t - 1, B.rows[a].cls, `data-ply="${a + 1}"`);
	});
	let a = `<button data-a="prev" aria-label="Previous move" ${t || U === "explore" ? "" : "disabled"}>${D.left}</button><div class="st"><div>${n}</div></div><button data-a="fwd" aria-label="Next move" ${t < z.moves.length || U === "explore" ? "" : "disabled"}>${D.right}</button>`, o = R.querySelector(".st>div")?.style.transform, s = Q(".strip", a), c = X(".st>div");
	s && o && (c.style.transform = o);
	let l = c.querySelector(".on"), u = X(".st").clientWidth, d = c.querySelector(".mv");
	if (u) {
		let e = l ?? d;
		s && o && c.offsetWidth, e && (c.style.transform = `translateX(${(l ? u / 2 : u / 4) - e.offsetLeft - e.offsetWidth / 2}px)`);
	}
}
function ja(e, t, n, r, i = -1) {
	let a = t && (Di.includes(t) || t === "Book" && i === B.bookPly - 1), o = a || t === "Inaccuracy" ? nt[t] : "";
	return `<div><button class="mv ${n ? "on" : ""}" ${r} ${o ? `style="color:${o}"` : ""}>${a ? ot(t) : ""}<b>${I(e)}</b></button></div>`;
}
function Ma() {
	if (V !== "rev" || getComputedStyle(X(".list")).display === "none") return;
	let e = U === "explore" ? q : H, t = "", n = 0, r = () => U === "explore" && G.length ? `<div class="vr">${G.map((e, t) => `${e.m.color === "w" || !t ? `<span>${new w(e.m.before).moveNumber()}${e.m.color === "w" ? "." : "..."}</span>` : ""}<button class="mv ${t === K ? "on" : ""}" data-n="${t}"><b>${I(e.m)}</b></button>`).join("")}</div>` : W === "show" ? `<div class="vr">${Li.map((e, t) => `${e.m.color === "w" || !t ? `<span>${new w(e.m.before).moveNumber()}${e.m.color === "w" ? "." : "..."}</span>` : ""}<button class="mv ${t === Ri ? "on" : ""}" data-step="${t}"><b>${I(e.m)}</b></button>`).join("")}</div>` : "";
	for (let i = 0; i < z.moves.length;) {
		let a = z.moves[i], o = new w(a.before).moveNumber(), s = `<div class="lr ${n++ % 2 ? "" : "alt"}"><span>${o}.</span>`, c = i;
		a.color === "w" ? (s += ja(a, B.rows[i].cls, i === e - 1 && U !== "explore", `data-ply="${i + 1}"`, i), i++) : s += "<div></div>", z.moves[i]?.color === "b" && (s += ja(z.moves[i], B.rows[i].cls, i === e - 1 && U !== "explore", `data-ply="${i + 1}"`, i), i++), t += s + "</div>", e - 1 >= c && e - 1 < i && (t += r());
	}
	Q(".list", t) && Na(".list .on");
}
function Na(e) {
	let t = R.querySelector(e), n = X(".list");
	if (!t) return;
	let r = t.getBoundingClientRect(), i = n.getBoundingClientRect();
	(r.top < i.top + 30 || r.bottom > i.bottom - 30) && (n.scrollTop += r.top - i.top - i.height / 2);
}
function Pa() {
	if (!z || getComputedStyle(X(".pb")).display === "none") return;
	let e = pa(), t = {};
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
		return `<div class="av"><i style='background-image:${et[t + "p"]}'></i></div><div>${Si(t === "w" ? z.white : z.black)} ${c ? `<small>(${c})</small>` : ""}<div class="cap">${i(n).map((e) => tt(e, n === "w")).join("")}${r > 0 ? `<small>+${r}</small>` : ""}</div></div>${s == null ? "" : `<div class="ck ${e.split(" ")[1] === t ? "on" : ""}">${Hn(s)}</div>`}`;
	};
	Q(".pb[data-p=t]", s(Pi.flipped ? "w" : "b")), Q(".pb[data-p=b]", s(Pi.flipped ? "b" : "w"));
}
function Fa(e) {
	let t = X(e);
	if (!z || !B || getComputedStyle(t).display === "none" && e === ".deskg") return;
	let n = z.moves.length, r = 1e3, i = B.evals.map((e, t) => {
		let i = t === n ? ki(z.fens[n]) : null;
		return [n ? t / n * r : 0, 100 - (i === "1-0" ? 1 : i === "0-1" ? 0 : wi(e)) * 100];
	}), a = `M0 100L${i[0].join(" ")}`;
	for (let e = 1; e < i.length; e++) {
		let [t, n] = [i[e - 1], i[e]], r = (t[0] + n[0]) / 2;
		a += `C${r.toFixed(1)} ${t[1].toFixed(1)} ${r.toFixed(1)} ${n[1].toFixed(1)} ${n[0].toFixed(1)} ${n[1].toFixed(1)}`;
	}
	let o = B.rows.map((e, t) => Di.includes(e.cls) || t === B.bookPly - 1 ? `<div class="gd" style="left:${(t + 1) / n * 100}%;top:${Math.min(94, Math.max(6, i[t + 1][1]))}%;background:${nt[e.cls]}"></div>` : "").join(""), s = H && B.rows[H - 1] ? nt[B.rows[H - 1].cls] : "#fff", c = `<div class="graph ${e === ".pane" ? "wipe" : ""}" data-graph><svg viewBox="0 0 ${r} 100" preserveAspectRatio="none"><path d="${a}L${r} 100Z" fill="#fff"/><path d="M0 50H${r}" stroke="#8e8e93" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>${o}${V === "rev" ? `<div class="gl" style="left:${H / n * 100}%;background:${s}"></div>` : ""}</div>`;
	return e === ".deskg" && Q(e, c), c;
}
var Ia = (e) => `<div class="cr ${F.face ? "" : "noface"}">${F.face ? `<button class="face" data-a="coaches" aria-label="Choose your coach">${(O.find((e) => e.id === F.coach) ?? O[0]).svg}</button>` : ""}<div class="bub pop">${e}</div></div>`;
function La() {
	let e = X(".foot");
	if (e.hidden = !1, V === "busy") {
		e.hidden = !0, Q(".pane", Ia(`<div class="bt">${[
			"Let me take a look at your game…",
			"Checking every move with Stockfish…",
			"Almost there. Looking for the key moments…"
		][Math.min(2, Math.floor(Ji * 3))]}</div><div class="pg" role="progressbar" aria-valuenow="${Math.round(Ji * 100)}"><i style="transform:scaleX(${Ji})"></i></div>`)), za();
		return;
	}
	if (V === "load") {
		qa(), za();
		return;
	}
	if (V === "take") {
		Ka();
		return;
	}
	if (!z || !B) return;
	let t = B.w, n = B.b, r = (e) => `<div><span>${Si(e === "w" ? z.white : z.black)}</span><div class="av ${sa() === e ? "me" : ""}"><i style='background-image:${et[e + "p"]}'></i></div></div>`, i = (e, t) => `<div class="pill ${t}">${e}</div>`, a = (e, t, n) => `<div class="row"><span>${e}</span>${t}<i></i>${n}</div>`, o = (e, t) => B.rows.filter((n, r) => n.cls === t && z.moves[r].color === e).length, s = (e) => `<div class="row cl"><span>${e}</span><span class="n" style="color:${nt[e]}">${o("w", e)}</span>${ot(e)}<span class="n" style="color:${nt[e]}">${o("b", e)}</span></div>`, c = [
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
	], u = (e) => e == null ? "–" : e.toFixed(1), d = (e, r) => a(r, t.phaseGrades[e] ? ot(t.phaseGrades[e]) : "<span>–</span>", n.phaseGrades[e] ? ot(n.phaseGrades[e]) : "<span>–</span>"), f = Ia(`<div class="bt">${Si(Ba())}</div>`) + Fa(".pane") + `<div class="row who" style="margin-top:16px"><span>Players</span>${r("w")}<i></i>${r("b")}</div><div class="row" style="margin-top:14px"><span>Accuracy</span>${i(u(t.accuracy), "w")}<i></i>${i(u(n.accuracy), "b")}</div><div class="hr"></div>` + l.map((e) => c.includes(e) ? s(e) : `<div class="fold ${Wi ? "op" : ""}"><div>${s(e)}</div></div>`).join("") + `<button class="chev ${Wi ? "up" : ""}" data-a="chev" aria-label="${Wi ? "Show fewer" : "Show all"} move types">${D.down}</button><div class="hr" style="margin-top:4px"></div><div class="row" style="margin:14px 0 8px"><span>Game Rating</span>${i(String(t.gameRating ?? "–"), "w")}<i></i>${i(String(n.gameRating ?? "–"), "b")}</div>` + d("opening", "Opening") + d("middlegame", "Middlegame") + d("endgame", "Endgame") + "<div class=\"hr\"></div><button class=\"sec\" data-a=\"take\">" + D.target + "Takeaways and practice</button>", p = X(".pane").scrollTop;
	Q(".pane", f) && (X(".pane").scrollTop = p, qi ? X(".graph").classList.remove("wipe") : (qi = !0, Ra())), Q(".foot", "<button class=\"go\" data-a=\"start\">Start Review</button>"), za();
}
function Ra() {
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
function za() {
	if (!z) {
		Pi.set({ fen: new w().fen() });
		return;
	}
	Pi.set({
		fen: z.fens[V === "busy" ? 0 : H],
		last: H ? z.moves[H - 1] : null
	}), _a(B?.evals[H] ?? null), Pa();
}
function Ba() {
	let e = sa(), t = e === "b" ? B.b : B.w, n = z.result === "1-0" ? "w" : z.result === "0-1" ? "b" : null, r = t.classificationCounts, i = (e) => e[z.id.length % e.length];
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
function Va() {
	let e = z, t = B, n = Yi === "w" ? t.w : t.b, r = sa() === Yi ? "You" : Yi === "w" ? "White" : "Black", i = t.rows.map((e, t) => t).filter((t) => e.moves[t].color === Yi), a = (e) => Ha(e).theme, o = [
		"mate",
		"fork",
		"pin",
		"hanging",
		"material"
	], s = (e) => e == null ? null : e >= 95 ? "Great" : e >= 90 ? "Excellent" : e >= 75 ? "Good" : e >= 60 ? "Inaccuracy" : e >= 45 ? "Mistake" : "Blunder", c = (e) => e == null ? "" : e.toFixed(0) + "%", l = (e) => Oi.includes(t.rows[e].cls), u = (e) => t.rows[e].a?.phase, d = i.filter((e) => l(e) && o.includes(a(e) ?? "") || ["Brilliant", "Great"].includes(t.rows[e].cls)), f = d.filter((e) => !l(e)).length, p = d.length - f, m = Ua("tactics").length, h = i.filter((e) => l(e) && !d.includes(e) && u(e) !== "opening"), g = i.filter((e) => u(e) === "opening" && (l(e) || e === t.bookPly - 1 || e === t.bookPly - 2)), ee = i.filter((e) => u(e) === "endgame" && (l(e) || Di.includes(t.rows[e].cls))), _ = e.moves[t.bookPly], v = t.rows.findIndex((e) => e.a?.phase === "endgame"), y = Ua("strategy").length, b = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`;
	return [
		{
			id: "opening",
			name: "Opening",
			grade: s(n.phaseAccuracy.opening),
			score: c(n.phaseAccuracy.opening),
			text: `${t.opening ? `${t.opening}. ` : ""}${_ && t.bookPly ? `${_.color === Yi ? r : r === "You" ? "Your opponent" : "The other side"} left theory on move ${Math.ceil((t.bookPly + 1) / 2)} with ${_.san}.` : ""} ${g.some(l) ? `${b(g.filter(l).length, "move")} here could be better.` : "No slips in this phase."}`,
			list: g,
			practice: t.bookPly ? "Practice opening" : null,
			n: 1
		},
		{
			id: "tactics",
			name: "Tactics",
			grade: d.length ? p === 0 ? "Great" : p <= f ? "Good" : p <= 2 ? "Inaccuracy" : "Mistake" : null,
			score: d.length ? `${f}/${d.length}` : "",
			text: d.length ? `${r} found ${f} of ${b(d.length, "tactical chance")}.${p ? " The missed ones make good practice." : " Nothing was missed!"}` : "No big tactical moments came up in this game.",
			list: d,
			practice: m ? `Practice ${b(m, "puzzle")}` : null,
			n: m
		},
		{
			id: "strategy",
			name: "Strategy",
			grade: s(n.phaseAccuracy.middlegame),
			score: c(n.phaseAccuracy.middlegame),
			text: h.length ? `${b(h.length, "quiet move")} let the position drift. Look at what each piece was doing.` : n.phaseAccuracy.middlegame == null ? "The game ended before a real middlegame." : "Solid plans all the way through the middlegame.",
			list: h,
			practice: y ? `Practice ${b(y, "position")}` : null,
			n: y
		},
		{
			id: "endgame",
			name: "Endgame",
			grade: s(n.phaseAccuracy.endgame),
			score: c(n.phaseAccuracy.endgame),
			text: v < 0 ? "This game was decided before the endgame. You can still play its final position out." : ee.some(l) ? `The endgame began on move ${Math.floor(v / 2) + 1}. ${b(ee.filter(l).length, "move")} could be better.` : `The endgame began on move ${Math.floor(v / 2) + 1} and was handled well.`,
			list: ee,
			practice: Wa() == null ? null : v < 0 ? "Play it out" : "Practice endgame",
			n: 1
		}
	];
}
var Ha = (e) => (z.moves.length, yn({
	m: z.moves[e],
	prev: z.moves[e - 1],
	cls: B.rows[e].cls,
	before: B.evals[e],
	after: B.evals[e + 1],
	best: hn(z.fens[e], B.evals[e]?.bestMoveSan),
	ply: e + 1,
	seed: e + 1,
	you: sa(),
	last: (e + 1, null)
}));
function Ua(e) {
	let t = (e) => [
		"mate",
		"fork",
		"pin",
		"hanging",
		"material"
	].includes(Ha(e).theme ?? "");
	return B.rows.flatMap((n, r) => z.moves[r].color === Yi && Oi.includes(n.cls) && r >= B.bookPly && B.evals[r]?.bestMoveSan && t(r) === (e === "tactics") ? [{
		fen: z.fens[r],
		best: B.evals[r].bestMoveSan,
		played: z.moves[r].san,
		ply: r,
		cls: n.cls
	}] : []).slice(0, 10);
}
function Wa() {
	let e = B.rows.findIndex((e) => e.a?.phase === "endgame"), t = e < 0 ? z.moves.length : e;
	for (; t > 0 && ki(z.fens[t]);) t -= 2;
	return t > 0 ? t : null;
}
var Ga = null;
function Ka() {
	let e = Va(), t = e.filter((e) => e.grade && [
		"Inaccuracy",
		"Mistake",
		"Blunder"
	].includes(e.grade)).map((e) => e.name.toLowerCase()), n = [...e].filter((e) => e.grade && [
		"Great",
		"Excellent",
		"Good"
	].includes(e.grade))[0], r = sa() === Yi ? "Your" : Yi === "w" ? "White's" : "Black's";
	Q(".pane", Ia(`<div class="bt">${t.length ? `${n ? `${r} ${n.name.toLowerCase()} was a strength. ` : ""}The ${t.slice(0, 2).join(" and ")} ${t.length > 1 ? "are" : "is"} worth some practice.` : "Great job overall! Here is how each part of the game went."}</div>`) + (sa() ? "" : `<div class="seg"><button data-side="w" class="${Yi === "w" ? "on" : ""}">${Si(z.white)}</button><button data-side="b" class="${Yi === "b" ? "on" : ""}">${Si(z.black)}</button></div>`) + `<div class="tk">${e.map((e) => `<div class="tc"><h3>${e.grade ? ot(e.grade) : ""}${e.name}<em>${e.score}</em></h3><p>${Si(e.text)}</p>${Ga === e.id && e.list.length ? `<div class="ml">${e.list.map((e) => {
		let t = Ha(e);
		return `<button data-go="${e + 1}">${ot(B.rows[e].cls)}<b>${new w(z.fens[e]).moveNumber()}${Yi === "w" ? "." : "..."} ${I(z.moves[e])}</b><span>${va(t.toks, !1).split(". ")[0].replace(/\.$/, "")}</span>${D.right}</button>`;
	}).join("")}</div>` : ""}<div class="tb">${e.list.length ? `<button class="sm" data-topic="${e.id}">${Ga === e.id ? "Hide moves" : `Review ${e.name.toLowerCase()}`}</button>` : ""}${e.practice ? `<button class="sm p" data-drill="${e.id}">${e.practice}</button>` : ""}</div></div>`).join("")}</div>`), X(".foot").hidden = !1, Q(".foot", "<button class=\"go\" data-a=\"done\">Done</button><button class=\"sec\" data-a=\"new\">" + D.plus + "Review another game</button>"), za();
}
function qa() {
	let e = _i("chess-username") ?? "", t = X(".pane").scrollTop, n = R.querySelector("#gru")?.value ?? e, r = R.querySelector("#grp")?.value ?? "", i = (t) => {
		let n = (t.white.username.toLowerCase() === e.toLowerCase() ? t.white : t.black).result;
		return n === "win" ? "w" : /agreed|repetition|stalemate|insufficient|50move|timevsinsufficient/.test(n) ? "d" : "l";
	};
	Q(".pane", Ia("<div class=\"bt\">Which game should we look at?</div>") + `<label class="lb" for="gru">Chess.com username</label><div style="display:grid;grid-template-columns:1fr 92px;gap:8px"><input class="fld" id="gru" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Username"><button class="sec" data-a="recent" ${Qi ? "disabled" : ""}>${Qi ? "…" : "Find"}</button></div>${Zi ? `<div class="err" role="alert">${Si(Zi)}</div>` : ""}${Xi ? Xi.map((e, t) => `<button class="gm" data-gm="${t}"><i class="${i(e)}">${{
		w: "+",
		d: "=",
		l: "–"
	}[i(e)]}</i><span>${Si(e.white.username)} vs ${Si(e.black.username)}<small>${e.time_class[0].toUpperCase() + e.time_class.slice(1)} · ${(/* @__PURE__ */ new Date(e.end_time * 1e3)).toLocaleDateString(void 0, {
		month: "short",
		day: "numeric"
	})}</small></span></button>`).join("") || "<div class=\"err\" style=\"color:#989795\">No games in the last two months.</div>" : ""}<label class="lb" for="grp">Or paste a PGN or Chess.com link</label><textarea class="fld" id="grp" placeholder="1. e4 e5 2. Nf3 …"></textarea>`), X("#gru").value = n, X("#grp").value = r, X(".pane").scrollTop = t, Q(".foot", "<button class=\"go\" data-a=\"load\">Review Game</button>");
}
async function Ja() {
	let e = X("#gru").value.trim();
	if (e) {
		vi(gi, e), Qi = !0, Zi = "", Xi = null, Z();
		try {
			Xi = await Dn(e, { fresh: !0 });
		} catch (e) {
			Zi = e instanceof Error ? e.message : "Could not load games.";
		}
		Qi = !1, V === "load" && Z();
	}
}
async function Ya() {
	let e = X("#grp").value.trim();
	if (!e) {
		Zi = "Pick a game above or paste one.", Z();
		return;
	}
	let t = wn(e), n = e;
	if (Zi = "", t && !/\d\.\s*\S/.test(e.replace(/https?:\S+/g, "")) && (Qi = !0, Z(), n = await On(t, _i(gi)).catch(() => null), Qi = !1, !n)) {
		Zi = "Could not find that game. Enter your username first, then try the link again.", Z();
		return;
	}
	Xa(n, null);
}
async function Xa(e, t) {
	let n;
	try {
		n = ci(e, t, _i(gi));
	} catch (t) {
		Zi = In(e, t), V = "load", Z();
		return;
	}
	$(), mi.stop(), z = n, B = null, H = 0, U = "idle", W = null, G = [], zi = null, Wi = !1, qi = !1, Ga = null, Gi = "", J = null, ga.clear(), Ji = 0, V = "busy", Yi = n.you ?? "w", Pi.flip(n.you === "b"), Z();
	let r = ++Ui;
	oa = await oi(), fetch("book.json").then((e) => e.json()).then((e) => aa = e, () => {});
	let i = null;
	try {
		i = await ui(n, F.depth, (e) => {
			if (r === Ui && V === "busy") {
				Ji = Math.max(Ji, e);
				let t = R?.querySelector(".pg i");
				t && (t.style.transform = `scaleX(${Ji})`);
				let n = Math.floor(Ji * 3);
				n !== Za && (Za = n, Z());
			}
		});
	} catch {
		r === Ui && (Zi = "Stockfish could not start. Close other tabs or apps, then try again.", V = "load", z = null, Z());
		return;
	}
	if (!i || r !== Ui || !R) return;
	B = i;
	let a = n.fens.length - 1;
	B.evals[a] || (B.evals[a] = Ai(n.fens[a])), V = "sum", Z();
}
var Za = 0, $ = () => {
	clearTimeout(Vi), Hi = !1;
};
function Qa() {
	U = "idle", W = null, G = [], K = -1, zi = null, Bi = 0, ia = null, mi.stop();
}
function $a(e, t = !1) {
	e = Math.max(0, Math.min(z.moves.length, e)), Qa();
	let n = H;
	H = e, e && e !== n && !t && L(z.moves[e - 1]), V !== "rev" && (V = "rev"), Z();
}
function eo() {
	if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
	let e = R.clientWidth, t = R.clientHeight;
	for (let n = 0; n < 46; n++) {
		let r = document.createElement("div");
		r.className = "conf", r.style.background = Object.values(nt)[n % 9], R.append(r);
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
function to(e) {
	R.querySelector(".toast")?.remove();
	let t = document.createElement("div");
	t.className = "toast", t.setAttribute("role", "status"), t.textContent = e, R.append(t), setTimeout(() => t.remove(), 2200);
}
var no = (e) => {
	let t = B.rows[e], n = z.moves[e].color;
	return e === z.moves.length - 1 ? !0 : e === B.bookPly - 1 ? F.stops.includes("Book") : F.as !== "both" && n !== (F.as === "me" ? sa() ?? "w" : F.as) ? !1 : t.cls !== "Book" && F.stops.includes(t.cls);
};
function ro() {
	$();
	let e = H + 1;
	for (; e < z.moves.length && !no(e - 1);) e++;
	if (H >= z.moves.length) {
		V = "take", Ga = null, Qa(), Z();
		return;
	}
	let t = Math.max(90, Math.min(210, 1200 / (e - H))), n = () => {
		if (!(!R || V !== "rev")) {
			if (H + 1 >= e) {
				$a(e);
				return;
			}
			H++, Pi.set({
				fen: z.fens[H],
				last: z.moves[H - 1]
			}), _a(B.evals[H]), t >= 200 && L(z.moves[H - 1]), Vi = window.setTimeout(n, t);
		}
	};
	Qa(), n();
}
function io() {
	if (Hi) {
		$(), Z();
		return;
	}
	Hi = !0;
	let e = () => {
		if (!(!Hi || !R)) {
			if (H >= z.moves.length || V !== "rev") {
				$(), Z();
				return;
			}
			$a(H + 1), Hi = !0, Z(), Vi = window.setTimeout(e, 1500);
		}
	};
	e();
}
function ao(e) {
	if ($(), W === "show") {
		let t = Ri + e;
		if (t < 0) {
			W = Ta === "best" ? "best" : null, Z();
			return;
		}
		t < Li.length && (Ri = t, L(Li[Ri].m), Z());
		return;
	}
	if (W === "best") {
		W = null, Z();
		return;
	}
	if (U === "explore") {
		let t = K + e;
		t < -1 ? $a(q) : t < G.length && (K = t, t >= 0 && L(G[t].m), t < 0 ? $a(q, !0) : Z());
		return;
	}
	if (U === "retry") {
		$a(Ii + (e > 0 ? 0 : -1));
		return;
	}
	$a(H + e);
}
function oo() {
	if ($(), W === "show") {
		W = Ta === "best" ? "best" : null, Z();
		return;
	}
	let e = la();
	if (!e) return;
	Ta = W === "best" ? "best" : "move";
	let t = Ta === "best" ? ua(e) : e.m, n = Ta === "best" ? (e.before?.pv ?? "").split(" ").slice(1).join(" ") : e.after?.pv ?? "", r = Ta === "move" && e.cls === "Miss" && ua(e), i = r || t, a = r ? (e.before?.pv ?? "").split(" ").slice(1).join(" ") : n;
	if (Li = [{
		m: i,
		fen: i.after
	}, ...Oa(i.after, a, 8).map((e) => ({
		m: e,
		fen: e.after
	}))], Ri = 0, W = "show", zi = null, Z(), F.autoShow) {
		let e = () => {
			W !== "show" || !R || Ri >= Li.length - 1 || (Ri++, L(Li[Ri].m), Z(), Vi = window.setTimeout(e, F.delay * 1e3));
		};
		Vi = window.setTimeout(e, F.delay * 800);
	}
}
function so() {
	if ($(), U === "explore" && Ii === q + 1) {
		H = q, U = "retry", W = null, G = [], K = -1, zi = null, Bi = 0, Z();
		return;
	}
	let e = H;
	Qa(), Ii = e, H = e - 1, U = "retry", ji("move"), Z();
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
	let r = pa(), i;
	try {
		i = new w(r).move({
			from: e,
			to: t,
			promotion: n ?? "q"
		});
	} catch {
		return;
	}
	if (L(i), U === "idle" && !W && z.moves[H]?.san === i.san) {
		$a(H + 1, !0);
		return;
	}
	let a = la();
	if (U === "retry") q = H, G = [], K = -1, U = "explore";
	else if (U === "idle") {
		q = W ? H - 1 : H, Ii = H, W && (Ii = -1);
		let e = H;
		G = [], K = -1, W === "best" && a && (G = [{
			m: ua(a),
			before: a.before,
			after: null,
			cls: "Best"
		}]), W === "show" && (G = Li.slice(0, Ri + 1).map((e) => ({
			m: e.m,
			before: null,
			after: null,
			cls: "Good"
		}))), K = G.length - 1, U = "explore", lo = e;
	} else W === "best" && a ? (G = G.slice(0, K), G.push({
		m: ua(a),
		before: a.before,
		after: null,
		cls: "Best"
	}), K = G.length - 1) : W === "show" ? (G = G.slice(0, K), Li.slice(0, Ri + 1).forEach((e) => G.push({
		m: e.m,
		before: null,
		after: null,
		cls: "Good"
	})), K = G.length - 1) : G = G.slice(0, K + 1);
	W = null, zi = null, G.push({
		m: i,
		before: null,
		after: null,
		cls: null
	}), K = G.length - 1, Z(), fo(K);
}
var lo = 0;
async function uo(e, t) {
	return Ai(e) || hi(await mi.ask(e, {
		depth: 17,
		pv: 3,
		ms: 1100,
		info: t ? (e) => {
			let n = hi(e);
			n && t(n);
		} : void 0
	}));
}
async function fo(e) {
	let t = G[e], n = t, r = t.m.before;
	if (t.before = (e ? G[e - 1].after : q <= z.moves.length ? B.evals[q] : null) ?? await uo(r), G[e] !== n) return;
	e && !G[e - 1].after && (G[e - 1].after = t.before);
	let i = await uo(t.m.after, (t) => {
		G[e] === n && K === e && !n.cls && _a(t);
	});
	if (G[e] === n) {
		if (!i) {
			n.cls || (n.cls = "Good", Z());
			return;
		}
		t.after = i, t.cls = po(t.m, t.before, i, q + e < B.bookPly + 1), G[e] === n && V === "rev" && Z();
	}
}
function po(e, t, n, r) {
	if (r && oa?.detectOpening([e.after])) return "Book";
	if (e.san.endsWith("#")) return "Best";
	let i = (t ? Qt([e], [t, n], 0)[0] : null)?.classification ?? "Good";
	return t?.bestMoveSan === e.san && ![
		"Brilliant",
		"Great",
		"Forced"
	].includes(i) ? "Best" : i;
}
function mo() {
	$a(Ii > 0 && Ii === q + 1 ? Ii : U === "explore" ? Math.max(lo, q) : H, !0);
}
function ho() {
	ra = V === "ana" ? ra : V, ea = 0;
	let e = (e, t, n) => {
		let r = {
			id: ea++,
			m: e,
			fen: n,
			up: t,
			kids: [],
			ev: null,
			ply: t ? t.ply + 1 : 0
		};
		return t?.kids.push(r), r;
	};
	$i = e(null, null, z?.fens[0] ?? new w().fen()), Y = $i;
	let t = $i, n = U === "explore" ? q : H;
	if (B && ($i.ev = B.evals[0]), z?.moves.forEach((r, i) => {
		t = e(r, t, r.after), t.ev = B?.evals[i + 1] ?? null, i + 1 === n && (Y = t);
	}), U === "explore" && G.length) {
		let t = Y;
		G.forEach((n, r) => {
			t = t.kids.find((e) => e.m?.san === n.m.san) ?? e(n.m, t, n.m.after), r === K && (Y = t);
		});
	}
	$(), mi.stop(), na = !1, ia = null, V = "ana", ta = [], yo(), Z();
}
function go(e, t, n) {
	let r;
	try {
		r = new w(Y.fen).move({
			from: e,
			to: t,
			promotion: n ?? "q"
		});
	} catch {
		return;
	}
	L(r), _o(r), ia && new w(Y.fen).turn() === ia && vo();
}
function _o(e) {
	let t = Y.kids.find((t) => t.m.san === e.san);
	if (t) Y = t;
	else {
		let t = {
			id: ea++,
			m: e,
			fen: e.after,
			up: Y,
			kids: [],
			ev: null,
			ply: Y.ply + 1
		};
		Y.kids.push(t), Y = t;
	}
	ta = [], yo(), Z();
}
async function vo() {
	let e = Y;
	if (await new Promise((e) => setTimeout(e, 450)), Y !== e || V !== "ana" || ki(e.fen)) return;
	let t = await mi.ask(e.fen, {
		depth: 12,
		ms: 500
	});
	if (Y !== e || !t[0]?.san[0]) return;
	let n = new w(e.fen).move(t[0].san[0]);
	L(n), _o(n);
}
function yo() {
	let e = Y, t = Ai(e.fen);
	if (t) {
		e.ev = t, ta = [], mi.stop();
		return;
	}
	mi.ask(e.fen, {
		depth: 22,
		pv: 3,
		ms: 4e3,
		info: (t) => {
			Y === e && V === "ana" && (ta = t, e.ev = hi(t), xo());
		}
	}).then((t) => {
		t.length && Y === e && V === "ana" && (ta = t, e.ev = hi(t), xo());
	});
}
var bo = (e) => {
	e && (e.m && e !== Y && L(e.m), Y = e, ta = [], yo(), Z());
};
function xo() {
	let e = ki(Y.fen), t = new w(Y.fen).moveNumber(), n = Y.fen.split(" ")[1] === "w";
	_a(Y.ev, e), Q(".lines", e ? `<div class="ln"><em>${e}</em><div>${e === "½-½" ? "Draw" : "Checkmate"}</div></div>` : [0, 1].map((e) => {
		let r = ta[e];
		if (!r) return "<div class=\"ln\"><em>…</em><div></div></div>";
		let i = hi([r]);
		return `<div class="ln"><em class="${Ei(i) ? "blk" : ""}">${Ti(i)}</em><div>${r.san.map((r, i) => `${(i + +!n) % 2 == 0 || !i ? `<span>${t + Math.floor((i + +!n) / 2)}${(i + +!n) % 2 ? "..." : "."}</span>` : ""}<button data-line="${e},${i}">${I({
			san: r,
			color: i % 2 == 0 === n ? "w" : "b"
		})}</button>`).join("")}</div></div>`;
	}).join(""));
	let r = ta[0]?.uci[0], i = r && F.arrows !== "off" && !ia ? [{
		from: r.slice(0, 2),
		to: r.slice(2, 4),
		tone: "blue"
	}] : [];
	Pi.set({
		fen: Y.fen,
		last: Y.m,
		arrows: i,
		movable: ia ? ia === "w" ? "b" : "w" : "both"
	});
}
function So() {
	xo(), Pa();
	let e = "";
	for (let t = Y; t && !e; t = t.up) e = oa?.detectOpening([t.fen])?.opening.name ?? "";
	if (Q(".oname", Si(e || "Starting Position")), na) Co();
	else {
		let e = (e) => B && e.ply <= z.moves.length && z.moves[e.ply - 1] === e.m ? B.rows[e.ply - 1].cls : null, t = (t) => {
			let n = e(t), r = n ? t.ply - 1 : -1;
			return ja(t.m, n, t === Y, `data-t="${t.id}"`, r);
		}, n = (e) => {
			let t = "", r = e, i = !0;
			for (; r;) {
				let e = r.m;
				t += `${e.color === "w" || i ? `<span>${new w(e.before).moveNumber()}${e.color === "w" ? "." : "..."}</span>` : ""}<button class="mv ${r === Y ? "on" : ""}" data-t="${r.id}"><b>${I(e)}</b></button>`, i = !1;
				let [a, ...o] = r.kids;
				o.forEach((e) => {
					t += `(${n(e)})`;
				}), r = a;
			}
			return t;
		}, r = "", i = $i.kids[0], a = 0, o = (e) => e.kids.slice(1).map((e) => `<div class="vr">${n(e)}</div>`).join("");
		for (; i;) {
			let e = i.m, n = `<div class="lr ${a++ % 2 ? "" : "alt"}"><span>${new w(e.before).moveNumber()}.</span>`, s = o(i.up);
			if (e.color === "w") {
				n += t(i);
				let e = i.kids[0];
				e ? (n += t(e), s += o(i), i = e.kids[0]) : i = void 0;
			} else n += "<div></div>" + t(i), i = i.kids[0];
			r += n + "</div>" + s;
		}
		Q(".list", r || "<div class=\"oname\" style=\"padding-top:18px;height:auto\">Move a piece to begin.</div>") && Na(".list .on");
	}
	Q(".tabs5", ca("options", D.menu, "Options") + ca("explore", D.compass, "Explore", !1, na ? "gold" : "") + `<button class="go" data-a="toreview" aria-label="Back to review">${D.best}</button>` + ca("tback", D.left, "Back", !Y.up) + ca("tfwd", D.right, "Forward", !Y.kids.length));
}
function Co() {
	let e = new w(Y.fen), t = Y.fen.split(" ").slice(0, 4).join(" "), n = Y.fen.split(" ").slice(0, 3).join(" ") + " -", r = aa?.[t]?.[2] ?? aa?.[n]?.[2] ?? {}, i = Object.values(r).reduce((e, t) => e + t, 0), a = e.moves({ verbose: !0 }).map((e) => ({
		m: e,
		n: r[e.san] ?? 0,
		nm: oa?.detectOpening([e.after])?.opening.name ?? ""
	})).filter((e) => e.n || e.nm).sort((e, t) => t.n - e.n);
	Q(".list", a.length ? a.map((e) => `<button class="ex" data-ex="${Si(e.m.san)}"><b>${I(e.m)}</b><span>${Si(e.nm)}</span><em>${i && e.n ? Math.max(1, Math.round(e.n / i * 100)) + "%" : ""}</em></button>`).join("") : "<div class=\"oname\" style=\"padding-top:18px;height:auto\">No known openings from this position.</div>");
}
function wo(e) {
	$(), mi.stop();
	let t = Yi;
	Pi.flip(t === "b");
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
		let e = Wa();
		J = n({
			fen: z.fens[e],
			start: z.fens[e],
			ev: B.evals[e],
			prev: z.moves[e - 1] ?? null,
			say: [To(B.evals[e], t)]
		});
	} else J = n({ list: Ua(e) }), Eo(0);
	V = "drill", Gi = "", Z(), (J.kind === "opening" || J.kind === "endgame") && Ao();
}
var To = (e, t) => {
	let n = Ci(e) * (t === "w" ? 1 : -1);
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
	let e = J, t = e.kind === "tactics" || e.kind === "strategy", n = ki(e.fen), r = e.list.length;
	ba({
		head: e.head || void 0,
		mk: e.mk,
		body: `<div class="bt">${va(e.say, !1)}</div>`,
		key: `d${e.i}${e.state}${e.head}${e.line.length}`
	});
	let i = t ? hn(e.fen, e.list[e.i].best) : null, a = e.arrows ?? [], o = e.hint && i ? [Ea({
		sq: i.from,
		tone: "green"
	})] : [];
	Pi.set({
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
	}), _a(e.ev, n), Pa(), Q(".strip", `<span></span><div style="text-align:center;color:#c3c2c1;font-weight:600">${t ? `${e.i + 1} of ${r}<div style="display:flex;gap:6px;justify-content:center;margin-top:9px">${e.list.map((t, n) => `<i style="width:${n === e.i ? 20 : 8}px;height:8px;border-radius:4px;background:${n < e.i || n === e.i && e.state === "right" ? "#81b64c" : n === e.i ? "#fff" : "#4b4847"};transition:.25s"></i>`).join("")}</div>` : `${e.you === "w" ? "You are White" : "You are Black"}${e.line.length ? ` · ${Math.ceil(e.line.length / 2)} move${e.line.length > 2 ? "s" : ""}` : ""}`}</div><span></span>`);
	let s = e.i === r - 1;
	Q(".acts", t ? ca("dhint", D.hint, "Hint", e.state !== "ask" || e.hint > 1) + ca("dsolve", D.hand, "Solution", e.state === "right" || e.state === "shown") + ca("dagain", D.retry, "Retry", e.state === "ask") + `<button class="go" data-a="dnext">${s ? "Finish" : "Next"}</button>` : ca("dhint2", D.hint, "Hint", e.state !== "ask") + ca("dundo", D.undo, "Undo", e.line.length < 2 || e.state === "wait") + ca("drestart", D.retry, "Restart") + "<button class=\"go\" data-a=\"dend\">Finish</button>");
}
function ko(e, t, n) {
	let r = J, i;
	try {
		i = new w(r.fen).move({
			from: e,
			to: t,
			promotion: n ?? "q"
		});
	} catch {
		return;
	}
	if (L(i), r.arrows = [], r.kind === "opening") {
		let e = oa?.detectOpening([i.after])?.opening.name, t = oa && new w(r.fen).moves({ verbose: !0 }).filter((e) => oa.detectOpening([e.after]));
		if (!e) {
			r.state = "wrong";
			let e = t?.[0];
			r.prev = i, r.fen = i.after, r.head = `${I(i, !0)} leaves the book`, r.mk = "Wrong", r.say = [e ? `Theory continues with ${t.slice(0, 3).map((e) => e.san).join(" or ")}. Try again!` : "That's the end of the line here. Well done!"], Z(), setTimeout(() => {
				J === r && r.state === "wrong" && (r.fen = i.before, r.prev = r.line[r.line.length - 1] ?? null, r.state = "ask", r.head = "", r.mk = null, Z());
			}, 1900);
			return;
		}
		r.fen = i.after, r.prev = i, r.line.push(i), r.head = `${I(i, !0)} is a book move`, r.mk = "Book", r.say = [`${e}.`], r.state = "wait", Z(), Ao();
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
		r.state = "right", r.hint < 2 && r.solved++, r.head = `${I(i, !0)} is ${t ? "correct!" : "good too!"}`, r.mk = "Right", r.say = e, ji("right"), Z();
	};
	if (o) {
		let e = pn(i, z.moves[a.ply - 1])[0];
		s(e && e.kind !== "improve" ? e.ing[0] : ["That's the move Stockfish likes most. Nicely spotted!"], !0);
		return;
	}
	r.state = "wait", r.head = `${I(i, !0)}`, r.say = ["Let me check that…"], Z(), uo(i.after).then((e) => {
		if (J !== r || r.state !== "wait") return;
		r.ev = e ?? r.ev;
		let t = r.you === "w" ? 1 : -1, n = N(t * Ci(B.evals[a.ply])) - N(t * Ci(e));
		if (e && n <= 2) {
			s([`Stockfish slightly prefers ${a.best}, but this works just as well.`], !1);
			return;
		}
		r.state = "wrong", r.head = `${I(i, !0)} isn't it`, r.mk = "Wrong", ji("wrong");
		let o = e && hn(i.after, e.bestMoveSan);
		r.arrows = o ? [{
			from: o.from,
			to: o.to,
			tone: "red"
		}] : [], r.say = [i.san === a.played ? "That's what happened in the game. Look for something stronger!" : o ? `The reply ${o.san} is a problem. Give it another try!` : "Give it another try!"], Z();
	});
}
function Ao() {
	let e = J;
	if (new w(e.fen).turn() === e.you) return;
	if (e.kind === "endgame") {
		e.state = "wait", Z(), jo(null, e.ev);
		return;
	}
	e.state = "wait";
	let t = e.fen;
	setTimeout(() => {
		if (J !== e || e.fen !== t || !oa) return;
		let n = z.moves[e.line.length], r = new w(t).moves({ verbose: !0 }).filter((e) => oa.detectOpening([e.after])), i = e.line.every((e, t) => e.san === z.moves[t]?.san) && n && r.some((e) => e.san === n.san) ? r.find((e) => e.san === n.san) : r[Math.floor(Math.random() * r.length)];
		if (!i) {
			e.state = "done", e.head = "Well done!", e.mk = "Right", e.say = [`You know ${Math.ceil(e.line.length / 2)} moves of theory here. That's where the book ends.`], Z();
			return;
		}
		L(i), e.fen = i.after, e.prev = i, e.line.push(i), new w(e.fen).moves({ verbose: !0 }).some((e) => oa.detectOpening([e.after])) ? (e.state = "ask", e.head = `${I(i, !0)} is a book move`, e.mk = "Book", e.say = [`${oa.detectOpening([i.after]).opening.name}. Your turn!`]) : (e.state = "done", e.head = "Well done!", e.mk = "Right", e.say = [`That's all of the known theory in the ${oa.detectOpening([i.after]).opening.name}.`]), Z();
	}, 650);
}
async function jo(e, t) {
	let n = J, r = n.fen, i = () => {
		let e = ki(n.fen);
		if (!e) return !1;
		n.state = "done";
		let t = e === (n.you === "w" ? "1-0" : "0-1");
		return n.head = e === "½-½" ? "Draw" : t ? "You won!" : "Checkmate", n.mk = t ? "Right" : null, n.say = [t ? "Excellent technique. You turned it into a full point!" : e === "½-½" ? "A draw. Sometimes that's a great result!" : "I got you this time. Press Restart to try again."], t && eo(), Z(), !0;
	};
	if (i()) return;
	let a = await mi.ask(r, {
		depth: 16,
		pv: 1,
		ms: 900
	});
	if (J !== n || n.fen !== r || !a[0]?.san[0]) return;
	let o = hi(a), s = ["Your turn."], c = null;
	e && t && o && (c = po(e, t, o, !1), s = yn({
		m: e,
		cls: c,
		before: t,
		after: o,
		best: hn(e.before, t.bestMoveSan),
		ply: 60 + n.line.length,
		seed: n.line.length,
		you: n.you,
		tried: !0
	}).toks);
	let l = new w(r).move(a[0].san[0]);
	L(l), n.fen = l.after, n.prev = l, n.line.push(l), n.ev = o, !i() && (n.head = e && c ? `${I(e, !0)} ${bn(c, c === "Best")}` : "", n.mk = c, n.say = s, n.state = "ask", Z(), uo(n.fen).then((e) => {
		e && J === n && n.fen === l.after && (n.ev = e, _a(e));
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
	Mo("Settings", e("voice", "Voice") + e("face", "Show Coach Avatar") + t("arrows", "Arrows", [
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
	]) + e("time", "Show Time Spent On Move") + e("sound", "Sound") + `<button class="set" data-a="pack">Sound Pack<em>${D.right}</em></button><button class="set" data-a="stops">Pause On<em>${F.stops.length} types${D.right}</em></button><button class="set" data-a="coaches">Coach<em>${O.find((e) => e.id === F.coach)?.name}${D.right}</em></button>`, {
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
], Io = () => Mo("Pause On", Fo.map((e) => `<button class="set" role="switch" aria-checked="${F.stops.includes(e)}" data-stop="${e}"><span style="display:flex;gap:12px;align-items:center;flex:1">${ot(e)}${e === "Book" ? "Last Book Move" : e}</span><span class="tg"></span></button>`).join(""), {
	full: !0,
	id: "stops"
}), Lo = () => Mo("Choose Your Coach", `<div class="coaches">${O.map((e) => `<button class="cc ${e.id === F.coach ? "on" : ""}" data-coach="${e.id}">${e.svg}${e.name}<span>${e.note}</span></button>`).join("")}</div>`, { id: "coach" }), Ro = () => Mo("Options", `<button class="opt" data-a="flip">${D.flip}Flip board</button><button class="opt" data-a="reset">${D.retry}Reset analysis</button><button class="opt" data-a="bot">${D.bot}${ia ? "Stop playing Stockfish" : "Finish vs Stockfish"}</button><button class="opt" data-a="share">${D.share}Share game</button><button class="opt" data-a="new">${D.plus}Load another game</button>`, { id: "opt" });
async function zo() {
	let e = z.pgn;
	No();
	try {
		navigator.share && matchMedia("(pointer:coarse)").matches ? await navigator.share({
			title: `${z.white} vs ${z.black}`,
			text: e
		}) : (await navigator.clipboard.writeText(e), to("Game copied"));
	} catch {}
}
var Bo = {
	pack: () => void Mi(),
	packoff: () => void Qe().then(() => (to("Built-in sounds are back"), Mi())),
	back: () => {
		V === "sum" || V === "load" || V === "busy" ? V === "load" && z && B ? (V = "sum", Z()) : Yo() : V === "rev" ? U !== "idle" || W ? mo() : ($(), Qa(), V = "sum", Z()) : V === "ana" ? (mi.stop(), Qa(), V = ra === "drill" ? "take" : ra, Z()) : V === "drill" ? (mi.stop(), J = null, Pi.flip(sa() === "b"), V = "take", Z()) : (V = "sum", Z());
	},
	lens: ho,
	gear: Po,
	start: () => {
		Qa(), H = 0, V = "rev", Z(), F.auto ? io() : Vi = window.setTimeout(() => {
			V === "rev" && H === 0 && U === "idle" && ro();
		}, 350);
	},
	chev: () => {
		Wi = !Wi;
		let e = X(".pane").scrollTop;
		R.querySelectorAll(".fold").forEach((e) => e.classList.toggle("op", Wi)), X(".chev").classList.toggle("up", Wi), X(".chev").setAttribute("aria-label", Wi ? "Show fewer move types" : "Show all move types"), X(".pane").scrollTop = e, ga.delete(".pane");
	},
	take: () => {
		V = "take", Z(), X(".pane").scrollTop = 0;
	},
	done: () => Yo(),
	new: () => {
		No(), $(), mi.stop(), V = "load", Zi = "", Z();
	},
	next: () => {
		if (W || U === "explore" && Ii !== q + 1) U === "explore" && W ? (W = null, Z()) : mo();
		else if (U === "retry" || U === "explore") {
			let e = Ii;
			Qa(), H = e, ro();
		} else ro();
	},
	show: oo,
	best: () => {
		$(), W = "best", zi = null;
		let e = la();
		e && L(ua(e)), Z();
	},
	retry: so,
	hint: () => {
		Bi = Math.min(2, Bi + 1), Z();
	},
	undo: () => {
		G = G.slice(0, K), K--, mi.stop(), ji("move"), K < 0 ? $a(lo, !0) : Z();
	},
	prev: () => ao(-1),
	fwd: () => ao(1),
	first: () => {
		$(), $a(0);
	},
	last: () => {
		$(), $a(z.moves.length);
	},
	auto: io,
	opening: () => {
		ho(), na = !0, Z();
	},
	coaches: Lo,
	stops: Io,
	x: () => {
		No(), Z();
	},
	options: Ro,
	flip: () => {
		Pi.flip(), No(), ga.delete(".pb[data-p=t]"), Z();
	},
	reset: () => {
		No(), U = "idle", G = [];
		let e = Y.ply;
		ho();
		let t = $i;
		for (; t.kids[0] && t.ply < e;) t = t.kids[0];
		bo(t);
	},
	share: () => void zo(),
	bot: () => {
		No(), ia = ia ? null : new w(Y.fen).turn() === "w" ? "b" : "w", to(ia ? `You play ${ia === "w" ? "Black" : "White"} from here` : "Free analysis"), Z();
	},
	explore: () => {
		na = !na, Z();
	},
	toreview: () => {
		let e = Math.min(Y.ply, z?.moves.length ?? 0), t = Y;
		for (; t.up && z?.moves[t.ply - 1] !== t.m;) t = t.up;
		mi.stop(), B && (Qa(), $a(t.up || !e ? t.ply : 0, !0));
	},
	tback: () => bo(Y.up),
	tfwd: () => bo(Y.kids[0]),
	recent: () => void Ja(),
	load: () => void Ya(),
	dhint: () => {
		J.hint++, Z();
	},
	dsolve: () => {
		let e = J, t = e.list[e.i], n = hn(t.fen, t.best);
		Object.assign(e, {
			fen: n.after,
			prev: n,
			state: "shown",
			head: `${I(n, !0)} is best`,
			mk: "Best",
			say: pn(n, z.moves[t.ply - 1])[0].ing[0],
			hint: 0,
			arrows: []
		}), L(n), Z();
	},
	dagain: () => {
		Eo(J.i), Z();
	},
	dnext: () => {
		let e = J;
		if (e.i < e.list.length - 1) Eo(e.i + 1), Z();
		else {
			let t = e.solved;
			t === e.list.length && eo(), to(`${t} of ${e.list.length} solved`), Bo.back();
		}
	},
	dhint2: () => {
		let e = J;
		if (e.kind === "opening") {
			e.arrows = new w(e.fen).moves({ verbose: !0 }).filter((e) => oa.detectOpening([e.after])).slice(0, 3).map((e) => ({
				from: e.from,
				to: e.to,
				tone: "green"
			})), Z();
			return;
		}
		let t = e.fen;
		uo(t).then((n) => {
			let r = n && hn(t, n.bestMoveSan);
			r && J === e && e.fen === t && (e.arrows = [{
				from: r.from,
				to: r.to,
				tone: "green"
			}], Z());
		});
	},
	dundo: () => {
		let e = J, t = new w(e.fen).turn() === e.you ? 2 : 1;
		e.line.splice(-t);
		let n = e.line[e.line.length - 1];
		e.fen = n?.after ?? e.start, e.prev = n ?? null, Object.assign(e, {
			state: "ask",
			head: "",
			mk: null,
			say: ["Take another try from here."],
			arrows: []
		}), mi.stop(), Z(), new w(e.fen).turn() !== e.you && Ao();
	},
	drestart: () => {
		mi.stop(), wo(J.kind);
	},
	dend: () => Bo.back()
};
function Vo(e) {
	let t = e.target;
	if (t.classList.contains("shade")) {
		No(), Z();
		return;
	}
	let n = t.closest("[data-graph]");
	if (n && z && B) {
		let t = n.getBoundingClientRect();
		$(), $a(Math.round(Math.min(1, Math.max(0, (e.clientX - t.left) / t.width)) * z.moves.length));
		return;
	}
	let r = t.closest("button,[data-hi]");
	if (!r || r.disabled) return;
	let i = r.dataset;
	if (i.a) /^(gear|coaches|options)$/.test(i.a) && $(), Bo[i.a]?.();
	else if (i.ply) $(), $a(+i.ply);
	else if (i.n) K = +i.n, L(G[K].m), W = null, Z();
	else if (i.step) $(), Ri = +i.step, L(Li[Ri].m), Z();
	else if (i.pv) {
		let e = la(), t = Oa(e.m.after, e.after.pv, +i.pv + 1);
		G = G.slice(0, K + 1), t.forEach((e) => G.push({
			m: e,
			before: null,
			after: null,
			cls: null
		}));
		let n = K + 1;
		K = G.length - 1, L(t[t.length - 1]);
		for (let e = n; e < K; e++) G[e].cls = "Best";
		Z(), fo(K);
	} else if (i.hi) {
		let e = wa?.toks[+i.hi];
		e && typeof e != "string" && (zi = zi === e.h ? null : e.h, Z());
	} else if (i.side) Yi = i.side, Ga = null, Z();
	else if (i.topic) Ga = Ga === i.topic ? null : i.topic, Z();
	else if (i.go) $a(+i.go);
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
		bo(e($i));
	} else if (i.line) {
		let [e, t] = i.line.split(",").map(Number), n = ta[e].san.slice(0, t + 1);
		for (let e of n) {
			let t = new w(Y.fen).move(e), n = Y.kids.find((e) => e.m.san === t.san);
			if (n) Y = n;
			else {
				let e = {
					id: ea++,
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
		L(Y.m), ta = [], yo(), Z();
	} else if (i.ex) {
		let e = new w(Y.fen).move(i.ex);
		L(e), _o(e);
	} else if (i.gm) {
		let e = Xi[+i.gm], t = (_i("chess-username") ?? "").toLowerCase();
		Xa(e.pgn, e.white.username.toLowerCase() === t ? "w" : "b");
	} else if (i.tg) {
		let e = i.tg;
		if (F[e] = !F[e], xi(), i.tg === "sound" && !F.sound && Ke(), e === "voice" && !F.voice) try {
			speechSynthesis.cancel();
		} catch {}
		Po(), Ho();
	} else i.stop ? (F.stops = F.stops.includes(i.stop) ? F.stops.filter((e) => e !== i.stop) : [...F.stops, i.stop], xi(), Io()) : i.coach && (F.coach = i.coach, xi(), ga.delete(".coach"), ga.delete(".pane"), No(), Z());
}
function Ho() {
	X(".ev").style.visibility = F.bar === "off" ? "hidden" : "", z && B && Z();
}
function Uo(e) {
	let t = e.target;
	if (t.dataset?.pack != null) {
		let e = [...t.files ?? []];
		t.value = "", e.length && Ze(e).catch(() => 0).then((e) => {
			if (R) return to(e ? `${e} sounds loaded` : "No chess sounds found in that file"), e && (F.sound = !0, xi(), ji("move")), Mi();
		});
		return;
	}
	let n = e.target, r = n.dataset?.sel;
	if (r) {
		if (F[r] = typeof yi[r] == "number" ? +n.value : n.value, xi(), r === "depth" && z) {
			No(), Xa(z.pgn, z.you);
			return;
		}
		Po(), Ho();
	}
}
function Wo(e) {
	if (!R || e.metaKey || e.ctrlKey || e.altKey) return;
	let t = e.composedPath()[0];
	if (/INPUT|TEXTAREA|SELECT/.test(t.tagName) && e.key !== "Escape") return;
	let n = R.querySelector(".shade");
	if (e.key === "Escape") {
		e.preventDefault(), e.stopPropagation(), n ? (No(), Z()) : Bo.back();
		return;
	}
	if (n) return;
	let r = e.key;
	if (e.stopPropagation(), V === "rev") {
		if (r === "ArrowLeft") ao(-1);
		else if (r === "ArrowRight") ao(1);
		else if (r === "ArrowUp") Bo.first();
		else if (r === "ArrowDown") Bo.last();
		else if (r === " " && t.tagName !== "BUTTON") Bo.next();
		else return;
		e.preventDefault();
	} else if (V === "ana") {
		if (r === "ArrowLeft") bo(Y.up);
		else if (r === "ArrowRight") bo(Y.kids[0]);
		else return;
		e.preventDefault();
	}
}
function Go(e) {
	let t = 0, n = 0, r = !1, i = !1;
	e.addEventListener("pointerdown", (e) => {
		V === "rev" && (r = !0, i = !1, t = e.clientX, n = 0);
	}), addEventListener("pointermove", (e) => {
		if (!(!r || !R)) for (n += e.clientX - t, t = e.clientX; Math.abs(n) > 46;) i = !0, ao(n > 0 ? -1 : 1), n -= Math.sign(n) * 46;
	}), addEventListener("pointerup", () => {
		r = !1;
	}), addEventListener("pointercancel", () => {
		r = !1;
	}), e.addEventListener("click", (e) => {
		i &&= (e.stopPropagation(), !1);
	}, !0);
}
function Ko(e) {
	let t = 0, n = !1, r = 0;
	e.addEventListener("pointerdown", (i) => {
		!i.target.closest(".bub") || matchMedia("(min-width:900px)").matches || (n = !0, t = i.clientY, r = 0, e.style.transition = "none");
	}), addEventListener("pointermove", (i) => {
		if (!n || !R) return;
		r = i.clientY - t;
		let a = X(".bub").offsetHeight - 24;
		e.style.transform = `translateY(${Math.max(0, Math.min(a, (Ki ? a : 0) + r))}px)`;
	});
	let i = () => {
		!n || !R || (n = !1, e.style.transition = "", Math.abs(r) > 24 ? Ki = r > 0 : Ki && Math.abs(r) < 5 && (Ki = !1), e.style.transform = Ki ? `translateY(${X(".bub").offsetHeight - 24}px)` : "");
	};
	addEventListener("pointerup", i), addEventListener("pointercancel", i);
}
function qo(e = {}) {
	if (!R) {
		Fi = e.onClose, ga.clear(), Gi = "", ma(), Pi.dots = e.dots ?? !0, Pi.coords = e.coords ?? !0;
		{
			let e = () => {
				F.sound && Ge();
			};
			for (let t of [
				"pointerup",
				"click",
				"keydown"
			]) R.addEventListener(t, e, !0);
		}
		R.addEventListener("change", Uo), addEventListener("resize", Jo), X(".ev").style.visibility = F.bar === "off" ? "hidden" : "", Gr(), e.pgn ? Xa(e.pgn, e.you ?? null) : (z = null, B = null, V = "load", Zi = "", Z()), R.tabIndex = -1, R.focus({ preventScroll: !0 });
	}
}
var Jo = () => {
	R && (ga.delete(".strip"), Z());
};
function Yo() {
	if (!R) return;
	$(), Ui++, di(), mi.kill();
	try {
		speechSynthesis.cancel();
	} catch {}
	let e = R, t = Ni;
	R = null, Ke(), removeEventListener("keydown", Wo, !0), removeEventListener("resize", Jo), e.classList.add("bye"), setTimeout(() => t.remove(), 240), Fi?.();
}
var Xo = () => !!R;
//#endregion
export { Yo as close, Xo as isOpen, qo as open };
