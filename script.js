(function () {
  'use strict';

  var e = /^\s*\{\{\s*([\w.$]+)\s*\}\}\s*$/;
  var f = /\{\{\s*([\w.$]+)\s*\}\}/g;
  function g(h, i) {
    if (h === 'true') return true;
    if (h === 'false') return false;
    var j = i;
    var k = h.split('.');
    for (var m = 0; m < k.length; m += 1) {
      if (j == null) return undefined;
      j = j[k[m]];
    }
    return j;
  }
  function n(p, q) {
    return p.replace(f, function (r, s) {
      var t = g(s, q);
      return t == null ? '' : String(t);
    });
  }
  function u(v, w) {
    var x = e.exec(v);
    return x ? g(x[1], w) : n(v, w);
  }
  function y(z, num, max) {
    if (z.nodeType === 3) {
      max.push({
        text: n(z.nodeValue, num)
      });
      return;
    }
    if (z.nodeType !== 1) return;
    var min = z.localName;
    var temp;
    if (min === 'sc-for') {
      var tmp = u(z.getAttribute('list') || '', num) || [];
      var data = z.getAttribute('as') || 'item';
      for (temp = 0; temp < tmp.length; temp += 1) {
        var arr = Object.create(num);
        arr[data] = tmp[temp];
        arr.$index = temp;
        sum(z, arr, max);
      }
      return;
    }
    if (min === 'sc-if') {
      if (u(z.getAttribute('value') || '', num)) sum(z, num, max);
      return;
    }
    var list = {
      tag: min,
      u: z.namespaceURI,
      v: {},
      on: {},
      children: []
    };
    for (temp = 0; temp < z.attributes.length; temp += 1) {
      var val = z.attributes[temp];
      if (val.name.indexOf('hint-') === 0) continue;
      var res = u(val.value, num);
      if (val.name.indexOf('on') === 0 && typeof res === 'function') list.on[val.name] = res;else list.v[val.name] = res;
    }
    sum(z, num, list.children);
    max.push(list);
  }
  function sum(cnt, total, obj) {
    for (var item = cnt.firstChild; item; item = item.nextSibling) y(item, total, obj);
  }
  var str = {
    onclick: 'click',
    onchange: 'input',
    oninput: 'input'
  };
  function flag(idx, aa, bb) {
    var xx;
    for (xx in aa.v) {
      var yy = aa.v[xx];
      if (bb && bb.v[xx] === yy) continue;
      if (xx === 'value') {
        if (idx.value !== String(yy)) idx.value = yy;
        idx.setAttribute('value', yy);
      } else if (xx === 'checked') {
        idx.checked = !!yy;
      } else if (yy === false && xx.indexOf('aria-') !== 0) {
        idx.removeAttribute(xx);
      } else if (yy == null) {
        idx.removeAttribute(xx);
      } else {
        idx.setAttribute(xx, String(yy));
      }
    }
    if (bb) for (xx in bb.v) if (!(xx in aa.v)) idx.removeAttribute(xx);
    idx.temp = aa.on;
    idx.tmp = idx.tmp || {};
    for (xx in aa.on) {
      if (idx.tmp[xx] || !str[xx]) continue;
      idx.tmp[xx] = true;
      idx.addEventListener(str[xx], function (thing) {
        return function (stuff) {
          if (idx.temp[thing]) idx.temp[thing](stuff);
        };
      }(xx));
    }
  }
  function foo(test) {
    if (test.tag === undefined) {
      test.arr = document.createTextNode(test.text);
      return test.arr;
    }
    var a2 = document.createElementNS(test.u, test.tag);
    test.arr = a2;
    flag(a2, test, null);
    for (var b2 = 0; b2 < test.children.length; b2 += 1) a2.appendChild(foo(test.children[b2]));
    return a2;
  }
  function c2(d2, e2, f2) {
    var g2;
    for (g2 = 0; g2 < f2.length; g2 += 1) {
      var h2 = e2[g2],
        i2 = f2[g2];
      if (!h2) {
        d2.appendChild(foo(i2));
      } else if (h2.tag !== i2.tag || h2.u !== i2.u) {
        d2.replaceChild(foo(i2), h2.arr);
      } else if (i2.tag === undefined) {
        i2.arr = h2.arr;
        if (h2.text !== i2.text) i2.arr.nodeValue = i2.text;
      } else {
        i2.arr = h2.arr;
        flag(i2.arr, i2, h2);
        c2(i2.arr, h2.children, i2.children);
      }
    }
    for (g2 = e2.length - 1; g2 >= f2.length; g2 -= 1) d2.removeChild(e2[g2].arr);
  }
  function j2() {
    this.val = {};
  }
  j2.prototype.res = function (k2) {
    var m2 = typeof k2 === 'function' ? k2(this.state) : k2;
    for (var n2 in m2) this.state[n2] = m2[n2];
    this.cnt();
  };
  j2.prototype.cnt = function () {
    var p2 = this;
    if (p2.obj) return;
    p2.obj = true;
    requestAnimationFrame(function () {
      p2.obj = false;
      if (p2.flag) p2.flag();
    });
  };
  function q2(r2, s2, t2) {
    var u2 = new r2();
    var v2 = [];
    u2.flag = function () {
      var w2 = [];
      sum(s2.content, u2.idx(), w2);
      c2(t2, v2, w2);
      v2 = w2;
    };
    u2.flag();
    return u2;
  }
  window.DC = {
    func: j2,
    doIt: q2
  };
})();
var a = DC.func;
var b = [[0, 0], [0, 0]];
RECORDS.forEach(e => {
  b[e[4]][e[5]] += 1;
});
var c = {
  B: {
    label: 'Constant + past injury',
    stuff: ['b', 'w'],
    start: [3, -3],
    thing: [['h0', 'No past injury, healthy', b[0][0]], ['i0', 'No past injury, injured', b[0][1]], ['h1', 'Past injury, healthy', b[1][0]], ['i1', 'Past injury, injured', b[1][1]]],
    make: 'Two weights. The chance of injury is σ(b) without a past injury and σ(b + w) with one. The four counts are those of the ' + RECORDS.length + ' records of this site; change them to try another table.',
    a2: e => [{
      n: e.h0 + e.i0,
      y: e.i0,
      x: [1, 0]
    }, {
      n: e.h1 + e.i1,
      y: e.i1,
      x: [1, 1]
    }]
  },
  A: {
    label: 'Constant only',
    stuff: ['b'],
    start: [3],
    thing: [['h0', 'Healthy records', b[0][0] + b[1][0]], ['i0', 'Injured records', b[0][1] + b[1][1]]],
    make: 'One weight. Every record looks the same, so the chance of injury is σ(b) for everyone. The two counts are those of the ' + RECORDS.length + ' records of this site.',
    a2: e => [{
      n: e.h0 + e.i0,
      y: e.i0,
      x: [1]
    }]
  },
  C: {
    label: 'One weight, one extreme record',
    stuff: ['w'],
    start: [-9],
    thing: [['h0', 'Records with x = 1, healthy', 55], ['i0', 'Records with x = 1, injured', 124], ['K', 'Factor value x of the one extra healthy record', 16]],
    make: 'One weight and no constant: the chance of injury is σ(w·x). Every record has x = 1 except one healthy record whose x can be chosen. These 180 records are made up; they are not from the data.',
    a2: e => [{
      n: e.h0 + e.i0,
      y: e.i0,
      x: [1]
    }, {
      n: 1,
      y: 0,
      x: [e.K]
    }]
  }
};
class d extends a {
  state = {
    b2: 'B',
    c2: 90,
    d2: Object.fromEntries(Object.keys(c).map(e => [e, Object.fromEntries(c[e].thing.map(f => [f[0], f[2]]))])),
    e2: Object.fromEntries(Object.keys(c).map(e => [e, c[e].start])),
    f2: null,
    g2: null,
    load: 1,
    hard: 18,
    str: 1,
    alt: 0,
    n2: false,
    axis: 'load',
    scR: 10,
    ratK: 3,
    q2: 'day',
    gdK: 10,
    r2: null,
    th: 30,
    regK: 20,
    s2: 0,
    t2: false,
    cfT: 10,
    u2: 'raw',
    v2: 0,
    num2: false,
    max2: RECORDS.length,
    min2: 0,
    temp2: false,
    exH: 4,
    exLam: 0,
    exN: 8,
    src: 'train',
    tmp2: 'train',
    data2: 'a',
    arr2: 0,
    list2: false,
    val2: 1,
    res2: 'in',
    stW: -6,
    vnK: 5,
    j1D: 60,
    j2W: -16,
    j3A: 10,
    j3B: 5,
    j3C: -10,
    sum2: 0,
    j4A: 5,
    j4B: 5,
    j4C: -3,
    j5K: 6
  };
 cnt2() {
  return {
   b: -2.4,
   total2: [{
    id: 'load',
    name: 'Mileage load',
    obj2: 'Mileage load',
    unit: '× usual',
    item2: '0.1',
    str2: 0.1,
    flag2: 2,
    w: 0.8,
    min: 0,
    max: 3
   }, {
    id: 'hard',
    name: 'Hard mileage',
    obj2: 'Hard mileage',
    unit: '%',
    item2: '1 point',
    str2: 1,
    flag2: 0,
    w: 0.02,
    min: 0,
    max: 60
   }, {
    id: 'str',
    name: 'Strength sessions',
    obj2: 'Strength',
    unit: 'per week',
    item2: '1 session',
    str2: 1,
    flag2: 1,
    w: -0.1,
    min: 0,
    max: 4
   }, {
    id: 'alt',
    name: 'Cross training',
    obj2: 'Cross training',
    unit: 'hours',
    item2: '1 hour',
    str2: 1,
    flag2: 1,
    w: -0.05,
    min: 0,
    max: 8
   }],
   idx2: 0.8
  };
 }
	func2(e) {
		return e >= 8 ? RECORDS.length : e * 100;
	}
  calc2(e) {
    return 1 / (1 + Math.exp(-e));
  }
    doIt2(e) {
        var f = [e.b, e.idx2].concat(e.total2.map(g => g.w)).join('|');
        if (this.stuff2 && this.stuff2.key === f) return this.stuff2.out;
        const h = RECORDS.map(i => {
            let j = e.b + e.idx2 * i[4];
            e.total2.forEach((k, m) => {
                j += k.w * i[m];
            });
            return {
                thing2: (1 / (1 + Math.exp(-j))),
                y: i[5]
            };
        });
        this.stuff2 = {
            key: f,
            out: h
        };
        return h;
    }
  doIt2_old(e) {
    var f = [e.b, e.idx2].concat(e.total2.map(g => g.w)).join('|');
    if (this.stuff2 && this.stuff2.key === f) return this.stuff2.out;
    const h = RECORDS.map(i => {
      let j = e.b + e.idx2 * i[4];
      e.total2.forEach((k, m) => {
        j += k.w * i[m];
      });
      return {
        thing2: (1 / (1 + Math.exp(-j))),
        y: i[5]
      };
    });
    this.stuff2 = {
      key: f,
      out: h
    };
    return h;
  }
    test2() {
        if (this.get2) return this.get2;
        var e = 20261225;
        const f = () => {
            e = (e * 1664525 + 1013904223) % 4294967296;
            return e / 4294967296;
        };
        const g = RECORDS.map(h => h.slice(0, 5)),
            i = RECORDS.map(j => j[5]);
        var k = [0, 1, 2, 3, 4].map(m => g.reduce((n, p) => n + p[m], 0) / g.length);
        var q = [0, 1, 2, 3, 4].map(r => Math.sqrt(g.reduce((s, t) => s + (t[r] - k[r]) ** 2, 0) / g.length));
        const u = g.map(v => v.map((w, x) => (w - k[x]) / q[x]));
        this.get2 = {
            make2: g,
            run2: u,
            y: i,
            check2: k,
            a3: q,
            b3: g.map(() => f())
        };
        return this.get2;
    }
c3() {
if (this.d3) return this.d3;
const e = this.test2(),
f = e.y.length;
let g = [0, 0, 0, 0, 0],
h = 0;
var i = () => {
var j = 0,
k = 0;
for (let m = 0; m < f; m += 1) {
let n = h;
for (let p = 0; p < 5; p += 1) n += g[p] * e.run2[m][p];
const q = (1 / (1 + Math.exp(-n)));
j -= e.y[m] ? Math.log(q) : Math.log(1 - q);
if (q >= 0.5 === (e.y[m] === 1)) k += 1;
}
return {
w: g.slice(),
b: h,
loss: j / f,
e3: k / f
};
};
var r = [i()];
for (let s = 1; s <= 300; s += 1) {
const t = [0, 0, 0, 0, 0];
let u = 0;
for (let v = 0; v < f; v += 1) {
let w = h;
for (let x = 0; x < 5; x += 1) w += g[x] * e.run2[v][x];
const y = (1 / (1 + Math.exp(-w))) - e.y[v];
for (let z = 0; z < 5; z += 1) t[z] += y * e.run2[v][z];
u += y;
}
g = g.map((num, max) => num - 0.15 * t[max] / f);
h -= 0.15 * u / f;
r.push(i());
}
this.d3 = r;
return r;
}
 f3() {
  if (this.state.t2) return;
  if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) {
   this.res({
    s2: 300,
    t2: false,
    src: 'train'
   });
   return;
  }
  this.res({
   s2: 0,
   t2: true,
   src: 'train'
  });
  clearInterval(this.g3);
  this.g3 = setInterval(() => {
   const e = Math.min(300, this.state.s2 + (this.state.s2 < 40 ? 1 : 3));
   if (e >= 300) clearInterval(this.g3);
   this.res({
    s2: e,
    t2: e < 300
   });
  }, 45);
 }
h3() {
clearInterval(this.g3);
clearInterval(this.m3);
clearInterval(this.n3);
clearInterval(this.q3);
}
 r3() {
  return [0.01, 0.02, 0.05, 0.1, 0.15, 0.3, 0.6, 1, 2, 4, 6, 7, 8, 12, 16];
 }
 s3(e, f, g, h) {
  var i = this.test2();
  let j = 0;
  for (let k = 0; k < g; k += 1) {
   let m = f;
   for (let n = 0; n < 5; n += 1) m += e[n] * i.run2[k][n];
   const p = i.y[k] ? -m : m;
   j += p > 30 ? p : Math.log(1 + Math.exp(p));
  }
  let q = 0;
  for (let r = 0; r < 5; r += 1) q += e[r] * e[r];
  return j / g + h / 2 * q;
 }
t3(e) {
const f = e.length,
g = e.map(h => h.slice());
for (let i = 0; i < 80; i += 1) {
let j = 0;
for (let k = 0; k < f; k += 1) for (let m = k + 1; m < f; m += 1) j += g[k][m] * g[k][m];
if (j < 1e-24) break;
for (let n = 0; n < f - 1; n += 1) for (let p = n + 1; p < f; p += 1) {
if (Math.abs(g[n][p]) < 1e-300) continue;
const q = (g[p][p] - g[n][n]) / (2 * g[n][p]);
const r = (q >= 0 ? 1 : -1) / (Math.abs(q) + Math.sqrt(q * q + 1));
const s = 1 / Math.sqrt(r * r + 1),
t = r * s;
for (let u = 0; u < f; u += 1) {
const v = g[u][n],
w = g[u][p];
g[u][n] = s * v - t * w;
g[u][p] = t * v + s * w;
}
for (let x = 0; x < f; x += 1) {
const y = g[n][x],
z = g[p][x];
g[n][x] = s * y - t * z;
g[p][x] = t * y + s * z;
}
}
}
return g.map((num, max) => num[max]).sort((min, temp) => min - temp);
}
    u3(e, f) {
        var g = f.length,
            h = e.map((i, j) => i.concat([f[j]]));
        for (let k = 0; k < g; k += 1) {
            let m = k;
            for (let n = k + 1; n < g; n += 1) if (Math.abs(h[n][k]) > Math.abs(h[m][k])) m = n;
            const p = h[k];
            h[k] = h[m];
            h[m] = p;
            for (let q = k + 1; q < g; q += 1) {
                const r = h[q][k] / h[k][k];
                for (let s = k; s <= g; s += 1) h[q][s] -= r * h[k][s];
            }
        }
        var t = new Array(g).fill(0);
        for (let u = g - 1; u >= 0; u -= 1) {
            let v = h[u][g];
            for (let w = u + 1; w < g; w += 1) v -= h[u][w] * t[w];
            t[u] = v / h[u][u];
        }
        return t;
    }
  theory(e, f) {
    if (!this.v3) this.v3 = {};
    var g = e + '/' + f;
    if (this.v3[g]) return this.v3[g];
    var h = this.test2(),
      i = e / 50;
    const j = k => h.run2[k].concat([1]);
    const m = () => [0, 1, 2, 3, 4, 5].map(() => [0, 0, 0, 0, 0, 0]);
    var n = m();
    for (let p = 0; p < f; p += 1) {
      const q = j(p);
      for (let r = 0; r < 6; r += 1) for (let s = 0; s < 6; s += 1) n[r][s] += q[r] * q[s] / f;
    }
    var t = n.map((u, v) => u.map((w, x) => w / 4 + (v === x && v < 5 ? i : 0)));
    const y = this.t3(t)[5];
    var z = [0, 0, 0, 0, 0, 0],
      num = m();
    var max = [];
    for (let min = 0; min < 30; min += 1) {
      const temp = [0, 0, 0, 0, 0, 0];
      num = m();
      for (let tmp = 0; tmp < f; tmp += 1) {
        const data = j(tmp);
        let arr = 0;
        for (let list = 0; list < 6; list += 1) arr += z[list] * data[list];
        const val = (1 / (1 + Math.exp(-arr))),
          res = val - h.y[tmp],
          sum = val * (1 - val);
        for (let cnt = 0; cnt < 6; cnt += 1) {
          temp[cnt] += res * data[cnt] / f;
          for (let total = 0; total < 6; total += 1) num[cnt][total] += sum * data[cnt] * data[total] / f;
        }
      }
      for (let obj = 0; obj < 5; obj += 1) {
        temp[obj] += i * z[obj];
        num[obj][obj] += i;
      }
      max.push(this.s3(z.slice(0, 5), z[5], f, i));
      if (Math.sqrt(temp.reduce((item, str) => item + str * str, 0)) < 1e-13) break;
      const flag = this.u3(num, temp);
      z = z.map((idx, aa) => idx - flag[aa]);
    }
    const bb = this.t3(num);
    var xx = Math.min(...max);
    this.v3[g] = {
      x3: t,
      y3: this.t3(n)[0],
      num3: z,
      max3: num,
      min3: xx,
      L: y,
      temp3: [bb[0], bb[5]],
      tmp3: max.map(yy => yy - xx)
    };
    return this.v3[g];
  }
  data3(e, f, g) {
    if (!this.arr3) this.arr3 = {};
    var h = e + '/' + f + '/' + g;
    if (this.arr3[h]) return this.arr3[h];
    var i = this.test2(),
      j = this.func2(g),
      k = this.r3()[e],
      m = f / 50;
    var n = [0, 0, 0, 0, 0],
      p = 0;
    var q = [n.slice()];
    var r = [this.s3(n, p, j, m)];
    for (let s = 1; s <= 300; s += 1) {
      const t = [0, 0, 0, 0, 0];
      let u = 0;
      for (let v = 0; v < j; v += 1) {
        const w = i.run2[v];
        let x = p;
        for (let y = 0; y < 5; y += 1) x += n[y] * w[y];
        const z = (1 / (1 + Math.exp(-x))) - i.y[v];
        for (let num = 0; num < 5; num += 1) t[num] += z * w[num];
        u += z;
      }
      n = n.map((max, min) => Math.max(-50, Math.min(50, max - k * (t[min] / j + m * max))));
      p = Math.max(-50, Math.min(50, p - k * u / j));
      q.push(n.slice());
      r.push(this.s3(n, p, j, m));
    }
    var temp = 0,
      tmp = 0;
    for (let data = 0; data < j; data += 1) {
      let arr = p;
      for (let list = 0; list < 5; list += 1) arr += n[list] * i.run2[data][list];
      const val = Math.min(1 - 1e-12, Math.max(1e-12, (1 / (1 + Math.exp(-arr)))));
      temp -= i.y[data] ? Math.log(val) : Math.log(1 - val);
      if (val >= 0.5 === (i.y[data] === 1)) tmp += 1;
    }
    var res = Object.keys(this.arr3);
    if (res.length > 400) delete this.arr3[res[0]];
    this.arr3[h] = {
      list3: q,
      val3: r,
      b: p,
      loss: temp / j,
      e3: tmp / j,
      res3: k,
      sum3: m,
      n: j
    };
    return this.arr3[h];
  }
    cnt3(e) {
        var f = c[e.b2],
            g = e.d2[e.b2],
            h = e.b2 + '|' + f.thing.map(i => g[i[0]]).join(',');
        if (this.total3 && this.total3.key === h) return this.total3;
        var j = f.a2(g),
            k = f.stuff.length,
            m = j.reduce((n, p) => n + p.n, 0);
        const q = (r, s) => {
            var t = 0;
            for (let u = 0; u < k; u += 1) t += r[u] * s[u];
            return t;
        };
        var v = w => {
            const x = new Array(k).fill(0);
            for (const y of j) {
                const z = (y.n * (1 / (1 + Math.exp(-q(w, y.x)))) - y.y) / m;
                for (let num = 0; num < k; num += 1) x[num] += z * y.x[num];
            }
            return x;
        };
        const max = min => min > 30 ? min : Math.log(1 + Math.exp(min));
        const temp = tmp => j.reduce((data, arr) => {
            var list = q(tmp, arr.x);
            return data + (arr.n * max(list) - arr.y * list) / m;
        }, 0);
        var val = (res, sum) => {
            var cnt = 0,
                total = 0,
                obj = 0;
            for (const item of j) {
                const str = (1 / (1 + Math.exp(-q(res, item.x)))),
                    flag = item.n * (sum ? 0.25 : str * (1 - str)) / m;
                cnt += flag * item.x[0] * item.x[0];
                if (k === 2) {
                    total += flag * item.x[0] * item.x[1];
                    obj += flag * item.x[1] * item.x[1];
                }
            }
            return [cnt, total, obj];
        };
        const idx = aa => k === 1 ? aa[0] : (aa[0] + aa[2] + Math.sqrt((aa[0] - aa[2]) ** 2 + 4 * aa[1] * aa[1])) / 2;
        var bb = f.thing.every(xx => Number.isFinite(g[xx[0]]));
        const yy = e.b2 === 'C' ? g.h0 > 0 && g.i0 > 0 : j.every(thing => thing.y > 0 && thing.y < thing.n);
        let stuff = null;
        if (bb && yy) {
            var foo = new Array(k).fill(0);
            for (let test = 0; test < 500 && !stuff; test += 1) {
                const a2 = v(foo),
                    b2 = val(foo, false);
                let c2;
                if (k === 1) c2 = [a2[0] / b2[0]];else {
                    const d2 = b2[0] * b2[2] - b2[1] * b2[1];
                    c2 = [(b2[2] * a2[0] - b2[1] * a2[1]) / d2, (b2[0] * a2[1] - b2[1] * a2[0]) / d2];
                }
                const e2 = Math.hypot(...c2);
                if (!Number.isFinite(e2)) break;
                if (e2 > 1) c2 = c2.map(f2 => f2 / e2);
                foo = foo.map((g2, h2) => g2 - c2[h2]);
                if (e2 < 1e-13) stuff = foo;
            }
        }
        this.total3 = {
            key: h,
            M: f,
            d: k,
            a2: j,
            obj3: m,
            item3: q,
            grad: v,
            loss: temp,
            min: stuff,
            str3: stuff ? idx(val(stuff, false)) : 0,
            L: stuff ? idx(val(stuff, true)) : 0
        };
        return this.total3;
    }
  flag3(e, f, g, h) {
    var i = g.slice(),
      j = 0,
      k = false;
    var m = h ? [i.slice()] : null,
      n = h ? [e.loss(i)] : null;
    for (; j < 200000; j += 1) {
      const p = e.grad(i);
      if (Math.hypot(...p) < 1e-10) {
        k = true;
        break;
      }
      i = i.map((q, r) => q - f * p[r]);
      if (!Number.isFinite(i[0])) break;
      if (h && j < 4000) {
        m.push(i.slice());
        n.push(e.loss(i));
      }
    }
    var s = 0;
    var t = [i.slice()];
    if (!k && Number.isFinite(i[0])) {
      const u = i.slice();
      for (let v = 1; v <= 64; v += 1) {
        const w = e.grad(i);
        i = i.map((x, y) => x - f * w[y]);
        if (i.reduce((z, num, max) => z + Math.abs(num - u[max]), 0) < 1e-8) {
          s = v;
          break;
        }
        t.push(i.slice());
      }
    }
    return {
      idx3: k,
      func3: j,
      calc3: s,
      doIt3: t,
      stuff3: m,
      thing3: n
    };
  }
	test3(e, f) {
		return this.cnt3(e).key + '|' + e.c2 + (f ? '|' + e.e2[e.b2].join(',') : '');
	}
get3(e) {
const f = this.state,
g = this.cnt3(f);
if (!g.min) return;
var h = e ? {
...f.e2,
[f.b2]: e
} : f.e2,
i = {
...f,
e2: h
};
var j = this.flag3(g, f.c2 / 100 * (2 / g.str3), h[f.b2].slice(0, g.d), true);
var k = 0;
for (let m = 1; m < j.thing3.length; m += 1) if (j.thing3[m] > j.thing3[m - 1] + 1e-14) k += 1;
this.res({
e2: h,
f2: {
...j,
make3: k,
key: this.test3(i, true)
}
});
}
    run3() {
        var e = this.state,
            f = this.cnt3(e);
        if (!f.min) return;
        const g = e.c2 / 100 * (2 / f.str3),
            h = {};
        var i = 20261227,
            j = 0,
            k = 0,
            m = null;
        var n = () => {
            i = (i * 1664525 + 1013904223) % 4294967296;
            return i / 4294967296;
        };
        for (let p = 0; p < 400; p += 1) {
            const q = f.min.map(r => r - 12 + 24 * n()),
                s = this.flag3(f, g, q, false);
            if (s.idx3) {
                j += 1;
                k = Math.max(k, s.func3);
            } else {
                const t = s.calc3 > 1 ? s.calc3 : 0;
                h[t] = (h[t] || 0) + 1;
                if (!m) m = q;
            }
        }
        this.res({
            g2: {
                key: this.test3(e, false),
                idx3: j,
                check3: k,
                item2: h,
                ex: m,
                a4: g
            }
        });
    }
  run3_backup() {
    var e = this.state,
      f = this.cnt3(e);
    if (!f.min) return;
    const g = e.c2 / 100 * (2 / f.str3),
      h = {};
    var i = 20261227,
      j = 0,
      k = 0,
      m = null;
    var n = () => {
      i = (i * 1664525 + 1013904223) % 4294967296;
      return i / 4294967296;
    };
    for (let p = 0; p < 400; p += 1) {
      const q = f.min.map(r => r - 12 + 24 * n()),
        s = this.flag3(f, g, q, false);
      if (s.idx3) {
        j += 1;
        k = Math.max(k, s.func3);
      } else {
        const t = s.calc3 > 1 ? s.calc3 : 0;
        h[t] = (h[t] || 0) + 1;
        if (!m) m = q;
      }
    }
    this.res({
      g2: {
        key: this.test3(e, false),
        idx3: j,
        check3: k,
        item2: h,
        ex: m,
        a4: g
      }
    });
  }
    b4(e) {
        const f = this.cnt3(e),
            g = f.M,
            h = e.d2[e.b2],
            i = f.d,
            j = (k, m) => (Math.abs(k) < 5e-7 ? 0 : k).toFixed(m === undefined ? 4 : m);
        const n = p => q => {
            var r = Number(q.target.value);
            if (q.target.value === '' || !Number.isFinite(r)) return;
            this.res({
                d2: {
                    ...e.d2,
                    [e.b2]: {
                        ...h,
                        [p]: p === 'K' ? r : Math.max(0, Math.round(r))
                    }
                }
            });
        };
        const s = t => u => {
            var v = Number(u.target.value);
            if (u.target.value === '' || !Number.isFinite(v)) return;
            var w = e.e2[e.b2].slice();
            w[t] = v;
            this.res({
                e2: {
                    ...e.e2,
                    [e.b2]: w
                }
            });
        };
        var x = e.e2[e.b2].slice(0, i);
        const y = {
            c4: ['B', 'A', 'C'].map(z => {
                var num = e.b2 === z;
                return {
                    label: c[z].label,
                    on: num,
                    d4: () => this.res({
                        b2: z
                    }),
                    e4: num ? '#FFFFFF' : '#DDDDDD',
                    f4: num ? '#000000' : '#999999',
                    g4: num ? 'underline' : 'none',
                    h4: num ? 700 : 400
                };
            }),
            make: g.make,
            thing: g.thing.map(max => ({
                id: 'in-wn-' + max[0],
                label: max[1],
                value: h[max[0]],
                set: n(max[0])
            })),
            m4: () => this.res({
                d2: {
                    ...e.d2,
                    [e.b2]: Object.fromEntries(g.thing.map(min => [min[0], min[2]]))
                }
            }),
            n4: e.c2,
            q4: temp => this.res({
                c2: Number(temp.target.value)
            }),
            r4: e.c2.toFixed(1) + '% of the failure point',
            s4: g.stuff.map((tmp, data) => ({
                id: 'in-wn-s' + data,
                label: 'Start ' + tmp,
                value: x[data],
                set: s(data)
            })),
            run: () => this.get3(),
            t4: () => this.run3(),
            ok: !!f.min,
            u4: !f.min,
            v4: i === 2 && !!f.min,
            line: i === 1 && !!f.min,
            w4: i === 2 ? 'Path in the (b, w) plane' : 'Value of ' + g.stuff[0] + ', step by step',
            x4: i === 2 ? 'Square: the start. Circle with a ring: the minimum. Click in the picture to run from that point.' : 'The dashed line is the minimum. The first 300 steps are shown.',
            y4: [],
            z4: 'No run yet for these settings.',
            num4: '#666666',
            max4: false,
            min4: [],
            temp4: ['Press "Try 400 random starts".'],
            tmp4: '',
            data4: [],
            arr4: [],
            list4: [],
            val4: {
                x: 0,
                y: 0
            },
            res4: {
                x: 0,
                y: 0
            },
            sum4: 0,
            d4: () => {},
            cnt4: '',
            total4: [],
            obj4: [],
            item4: [],
            str4: '',
            flag4: 'No run yet.',
            idx4: 'No run yet.'
        };
        if (!f.min) {
            y.y4 = [{
                name: 'No minimum',
                text: 'With these counts some group is all healthy or all injured, so the loss has no minimum. Change the numbers.'
            }];
            return y;
        }
        const arr = 2 / f.L,
            list = 2 / f.str3,
            val = e.c2 / 100 * list;
        y.y4 = [{
            name: 'Minimum',
            text: g.stuff.map((res, sum) => res + '* = ' + j(f.min[sum])).join(', ')
        }, {
            name: 'Descent limit, 2/L',
            text: j(arr, 3) + ' (Result 0 of the Training tab holds below this)'
        }, {
            name: 'Failure point, 2/μ_max',
            text: j(list, 3) + ' (the minimum repels above this)'
        }, {
            name: 'Step size h now',
            text: j(val, 3) + ' · ' + (val < arr ? 'inside the guaranteed range' : val < list ? 'in the window: past the guarantee, below the failure point' : 'above the failure point')
        }];
        var cnt = e.f2 && e.f2.key === this.test3(e, true) ? e.f2 : null,
            total = f.loss(f.min);
        if (cnt) {
            y.max4 = true;
            if (cnt.idx3) {
                y.z4 = 'Settled at the minimum after ' + cnt.func3 + ' steps. The loss went up on ' + cnt.make3 + ' of the first ' + (cnt.thing3.length - 1) + ' steps.';
                y.num4 = '#008000';
            } else if (cnt.calc3 > 1) {
                y.z4 = 'Did not settle in ' + 200000 + ' steps. The sequence now repeats every ' + cnt.calc3 + ' steps.';
                y.num4 = '#CC0000';
            } else {
                y.z4 = 'Did not settle in ' + 200000 + ' steps, and no repeating pattern of length 64 or less was found. It may be very slow, or doing something else.';
                y.num4 = '#CC0000';
            }
            y.min4 = cnt.doIt3.slice(0, 8).map((obj, item) => ({
                step: cnt.idx3 ? 'end' : 'end + ' + item,
                at: g.stuff.map((str, flag) => str + ' = ' + j(obj[flag], 5)).join(', '),
                gap: (f.loss(obj) - total).toExponential(2)
            }));
        }
        var idx = e.g2 && e.g2.key === this.test3(e, false) ? e.g2 : null;
        if (idx) {
            y.temp4 = ['400 starts, each within 12 of the minimum in every direction, with h = ' + j(idx.a4, 3) + ' (' + e.c2.toFixed(1) + '% of the failure point).', idx.idx3 + ' of 400 settled at the minimum' + (idx.idx3 ? ' (slowest: ' + idx.check3 + ' steps).' : '.')].concat(Object.keys(idx.item2).map(aa => idx.item2[aa] + ' did not settle: ' + (aa === '0' ? 'no short repeating pattern found.' : 'repeating every ' + aa + ' steps.'))).concat(idx.ex ? ['One start that did not settle: (' + idx.ex.map(bb => j(bb, 3)).join(', ') + ')'] : []);
        }
        var xx = [0, 1, 2, 3, 4];
        var yy = cnt ? cnt.stuff3.concat(cnt.idx3 ? [] : cnt.doIt3) : [x];
        if (i === 2) {
            const thing = yy.map(stuff => stuff[0]).concat([f.min[0]]),
                foo = yy.map(test => test[1]).concat([f.min[1]]);
            var a2 = Math.min(...thing),
                b2 = Math.max(...thing),
                c2 = Math.min(...foo),
                d2 = Math.max(...foo);
            var e2 = Math.max(1, (b2 - a2) * 0.15),
                f2 = Math.max(1, (d2 - c2) * 0.15);
            a2 -= e2;
            b2 += e2;
            c2 -= f2;
            d2 += f2;
            var g2 = h2 => 56 + (h2 - a2) / (b2 - a2) * (620 - 56),
                i2 = j2 => 324 - (j2 - c2) / (d2 - c2) * (324 - 20);
            y.tmp4 = yy.map((k2, m2) => (m2 ? 'L' : 'M') + g2(k2[0]).toFixed(1) + ' ' + i2(k2[1]).toFixed(1)).join(' ');
            y.data4 = yy.slice(0, 300).map(n2 => ({
                x: g2(n2[0]).toFixed(1),
                y: i2(n2[1]).toFixed(1)
            }));
            y.arr4 = xx.map(p2 => {
                var q2 = a2 + (b2 - a2) * p2 / 4;
                return {
                    x: g2(q2).toFixed(1),
                    label: q2.toFixed(1)
                };
            });
            y.list4 = xx.map(r2 => {
                var s2 = c2 + (d2 - c2) * r2 / 4;
                return {
                    y: i2(s2).toFixed(1),
                    func4: (i2(s2) + 4).toFixed(1),
                    label: s2.toFixed(1)
                };
            });
            y.val4 = {
                x: g2(f.min[0]).toFixed(1),
                y: i2(f.min[1]).toFixed(1)
            };
            y.res4 = {
                x: (g2(yy[0][0]) - 6).toFixed(1),
                y: (i2(yy[0][1]) - 6).toFixed(1)
            };
            y.d4 = t2 => {
                var u2 = t2.currentTarget;
                if (!u2 || !u2.getBoundingClientRect) return;
                var v2 = u2.getBoundingClientRect(),
                    w2 = (t2.clientX - v2.left) / v2.width * 640,
                    x2 = (t2.clientY - v2.top) / v2.height * 360;
                if (w2 < 56 || w2 > 620 || x2 < 20 || x2 > 324) return;
                this.get3([Number((a2 + (w2 - 56) / (620 - 56) * (b2 - a2)).toFixed(2)), Number((c2 + (324 - x2) / (324 - 20) * (d2 - c2)).toFixed(2))]);
            };
            y.flag4 = 'Path of (b, w) from the start (' + x.map(y2 => j(y2, 2)).join(', ') + '). ' + y.z4;
        } else {
            var z2 = yy.slice(0, 301),
                num2 = z2.map(max2 => max2[0]).concat([f.min[0]]);
            var min2 = Math.min(...num2),
                temp2 = Math.max(...num2);
            const tmp2 = Math.max(0.5, (temp2 - min2) * 0.12);
            min2 -= tmp2;
            temp2 += tmp2;
            var data2 = Math.max(10, z2.length - 1),
                arr2 = list2 => 56 + list2 / data2 * (620 - 56),
                val2 = res2 => 324 - (res2 - min2) / (temp2 - min2) * (324 - 20);
            y.tmp4 = z2.map((sum2, cnt2) => (cnt2 ? 'L' : 'M') + arr2(cnt2).toFixed(1) + ' ' + val2(sum2[0]).toFixed(1)).join(' ');
            y.data4 = z2.map((total2, obj2) => ({
                x: arr2(obj2).toFixed(1),
                y: val2(total2[0]).toFixed(1)
            }));
            y.arr4 = xx.map(item2 => ({
                x: arr2(data2 * item2 / 4).toFixed(1),
                label: String(Math.round(data2 * item2 / 4))
            }));
            y.list4 = xx.map(str2 => {
                const flag2 = min2 + (temp2 - min2) * str2 / 4;
                return {
                    y: val2(flag2).toFixed(1),
                    func4: (val2(flag2) + 4).toFixed(1),
                    label: flag2.toFixed(2)
                };
            });
            y.sum4 = val2(f.min[0]).toFixed(1);
            y.flag4 = 'Value of ' + g.stuff[0] + ' against the number of steps, from the start ' + j(x[0], 2) + '. ' + y.z4;
        }
        if (cnt) {
            var idx2 = cnt.thing3.slice(0, 601).map(aa2 => Math.log10(Math.max(aa2 - total, 1e-16)));
            var bb2 = Math.floor(Math.min(...idx2));
            var xx2 = Math.max(Math.ceil(Math.max(...idx2)), bb2 + 1),
                yy2 = Math.ceil((xx2 - bb2) / 4);
            bb2 = xx2 - 4 * yy2;
            var thing2 = Math.max(10, idx2.length - 1),
                stuff2 = foo2 => 56 + foo2 / thing2 * (620 - 56),
                test2 = a3 => 204 - (a3 - bb2) / (xx2 - bb2) * (204 - 20);
            y.cnt4 = idx2.map((b3, c3) => (c3 ? 'L' : 'M') + stuff2(c3).toFixed(1) + ' ' + test2(b3).toFixed(1)).join(' ');
            for (let d3 = 1; d3 < idx2.length && y.total4.length < 300; d3 += 1) if (cnt.thing3[d3] > cnt.thing3[d3 - 1] + 1e-14) y.total4.push({
                x: stuff2(d3).toFixed(1),
                y: test2(idx2[d3]).toFixed(1)
            });
            y.obj4 = xx.map(e3 => ({
                x: stuff2(thing2 * e3 / 4).toFixed(1),
                label: String(Math.round(thing2 * e3 / 4))
            }));
            y.item4 = xx.map(f3 => {
                const g3 = bb2 + (xx2 - bb2) * f3 / 4;
                return {
                    y: test2(g3).toFixed(1),
                    func4: (test2(g3) + 4).toFixed(1),
                    label: '10^' + (Math.round(g3) || 0)
                };
            });
            y.str4 = 'First ' + (idx2.length - 1) + ' steps. A red dot marks a step where the loss went up' + (cnt.make3 ? ' (' + cnt.make3 + ' such steps in the first ' + (cnt.thing3.length - 1) + ').' : '; there was none.');
            y.idx4 = 'Loss above its minimum against the number of steps, on a logarithmic scale. ' + y.str4;
        }
        return y;
    }
  calc4(e, f) {
    this.res({
      tmp2: e
    });
    if (typeof document === 'undefined') return;
    setTimeout(() => {
      const g = document.getElementById(f || 'tabs');
      if (g && g.scrollIntoView) g.scrollIntoView({
        doIt4: 'start'
      });
    }, 60);
  }
    stuff4() {
        return [[0, 0, 0], [1, 0, 1], [0, 1, 1], [1, 1, 0]];
    }
 thing4(e, f) {
  const g = e[0] * f[0] + e[1] * f[1] + e[2],
   h = e[3] * f[0] + e[4] * f[1] + e[5];
  var i = (1 / (1 + Math.exp(-g))),
   j = (1 / (1 + Math.exp(-h))),
   k = e[6] * i + e[7] * j + e[8];
  return {
   test4: g,
   get4: h,
   y1: i,
   y2: j,
   make4: k,
   out: (1 / (1 + Math.exp(-k)))
  };
 }
	run4(e) {
		var f = 0;
		this.stuff4().forEach(g => {
			var h = Math.min(1 - 1e-12, Math.max(1e-12, this.thing4(e, g).out));
			f -= g[2] ? Math.log(h) : Math.log(1 - h);
		});
		return f / 4;
	}
    check4(e) {
        var f = [0, 0, 0, 0, 0, 0, 0, 0, 0];
        this.stuff4().forEach(g => {
            const h = this.thing4(e, g);
            var i = h.out - g[2];
            var j = i * e[6] * h.y1 * (1 - h.y1),
                k = i * e[7] * h.y2 * (1 - h.y2);
            f[6] += i * h.y1;
            f[7] += i * h.y2;
            f[8] += i;
            f[0] += j * g[0];
            f[1] += j * g[1];
            f[2] += j;
            f[3] += k * g[0];
            f[4] += k * g[1];
            f[5] += k;
        });
        return f.map(m => m / 4);
    }
a5(e) {
if (e === 'eq') return [0.5, 0.5, 0, 0.5, 0.5, 0, 0.5, 0.5, 0];
let f = {
a: 1,
b: 2,
c: 3
}[e];
var g = () => {
f = (f * 1664525 + 1013904223) % 4294967296;
return f / 4294967296;
};
return [0, 0, 0, 0, 0, 0, 0, 0, 0].map(() => (g() * 2 - 1) * 1.5);
}
    b5(e) {
        if (!this.c5) this.c5 = {};
        if (this.c5[e]) return this.c5[e];
        let f = this.a5(e);
        const g = [{
            d5: f.slice(),
            loss: this.run4(f)
        }];
        for (let h = 1; h <= 1200; h += 1) {
            const i = this.check4(f);
            f = f.map((j, k) => j - 2 * i[k]);
            if (h % 8 === 0) g.push({
                d5: f.slice(),
                loss: this.run4(f)
            });
        }
        this.c5[e] = g;
        return g;
    }
  e5(e) {
    if (!this.f5) this.f5 = {};
    if (this.f5[e]) return this.f5[e];
    var f = this.a5(e);
    var g = null;
    for (let h = 1; h <= 100000; h += 1) {
      const i = this.check4(f);
      f = f.map((j, k) => j - 2 * i[k]);
      if (h === 1200) g = {
        g5: this.run4(f),
        size: Math.hypot(...f)
      };
    }
    this.f5[e] = {
      h5: g,
      g5: this.run4(f),
      slope: Math.hypot(...this.check4(f)),
      size: Math.hypot(...f),
      k5: this.stuff4().map(m => this.thing4(f, m).out)
    };
    return this.f5[e];
  }
m5() {
if (this.state.list2) return;
var e = this.b5(this.state.data2).length - 1;
if (this.n5()) {
this.res({
arr2: e,
list2: false
});
return;
}
this.res({
arr2: 0,
list2: true
});
clearInterval(this.q3);
this.q3 = setInterval(() => {
const f = Math.min(e, this.state.arr2 + 1);
if (f >= e) clearInterval(this.q3);
this.res({
arr2: f,
list2: f < e
});
}, 40);
}
    n5() {
        return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
	p5(e, f, g, h, i, j, k) {
		var m = [];
		if (Math.abs(f) > 1e-12) [h, i].forEach(n => {
			var p = -(e * n + g) / f;
			if (p >= j && p <= k) m.push([n, p]);
		});
		if (Math.abs(e) > 1e-12) [j, k].forEach(q => {
			var r = -(f * q + g) / e;
			if (r > h && r < i) m.push([r, q]);
		});
		return m.length >= 2 ? [m[0], m[1]] : null;
	}
 q5() {
  if (this.r5) return this.r5;
  var e = (f, g, h) => {
   var i = [[0, 0]];
   let j = 0,
    k = 0,
    m = -1;
   var n = Math.hypot(h[0], h[1]);
   for (let p = 1; p <= 260; p += 1) {
    const q = g(j, k, f);
    j = q[0];
    k = q[1];
    i.push([j, k]);
    if (m < 0 && Math.hypot(j - h[0], k - h[1]) <= 0.01 * n) m = p;
   }
   return {
    stuff3: i,
    n: m,
    a4: f
   };
  };
  this.r5 = {
   raw: e(2 / 8.5, (r, s, t) => [r - t * (7.5 * r + 2.5 * s - 17.5), s - t * (2.5 * r + s - 6)], [2, 1]),
   cen: e(2 / 2.25, (u, v, w) => [u - w * (1.25 * u - 2.5), v - w * (v - 6)], [2, 6])
  };
  return this.r5;
 }
    s5() {
        if (this.state.num2) return;
        const e = this.state.u2,
            f = this.q5()[e].n;
        if (this.n5()) {
            this.res({
                v2: f,
                num2: false
            });
            return;
        }
        this.res({
            v2: 0,
            num2: true
        });
        clearInterval(this.m3);
        this.m3 = setInterval(() => {
            const g = this.state.v2;
            var h = Math.min(f, g + (e === 'cen' || g < 8 ? 1 : 5));
            if (h >= f) clearInterval(this.m3);
            this.res({
                v2: h,
                num2: h < f
            });
        }, e === 'cen' ? 420 : 45);
    }
  t5(e) {
    var f = this.test2(),
      g = e.length;
    let h = [0, 0, 0, 0, 0],
      i = 0;
    for (let j = 0; j < 120; j += 1) {
      const k = [0, 0, 0, 0, 0];
      let m = 0;
      for (let n = 0; n < g; n += 1) {
        const p = f.run2[e[n]];
        let q = i;
        for (let r = 0; r < 5; r += 1) q += h[r] * p[r];
        const s = (1 / (1 + Math.exp(-q))) - f.y[e[n]];
        for (let t = 0; t < 5; t += 1) k[t] += s * p[t];
        m += s;
      }
      h = h.map((u, v) => u - 0.6 * k[v] / g);
      i -= 0.6 * m / g;
    }
    var w = h.map((x, y) => x / f.a3[y]);
    return {
      w: w,
      b: i - w.reduce((z, num, max) => z + num * f.check2[max], 0)
    };
  }
    u5(e) {
        if (!this.v5) this.v5 = {};
        if (this.v5[e]) return this.v5[e];
        var f = new Map();
        for (let g = 0; g < e; g += 1) {
            const h = RECORDS[g][6];
            if (!f.has(h)) f.set(h, []);
            f.get(h).push(g);
        }
        this.v5[e] = [...f.values()];
        return this.v5[e];
    }
  w5(e, f) {
    if (!this.x5) this.x5 = {};
    const g = e + ':' + f;
    if (!this.x5[g]) this.x5[g] = {
      c4: [],
      seed: 97 + e + (f === 'run' ? 1000 : 0)
    };
    var h = this.x5[g];
    var i = () => {
      h.seed = (h.seed * 1664525 + 1013904223) % 4294967296;
      return h.seed / 4294967296;
    };
    const j = [];
    if (f === 'run') {
      const k = this.u5(e);
      for (let m = 0; m < k.length; m += 1) j.push(...k[Math.floor(i() * k.length)]);
    } else for (let n = 0; n < e; n += 1) j.push(Math.floor(i() * e));
    h.c4.push(this.t5(j));
    return h.c4.length;
  }
 y5() {
  if (this.state.temp2) return;
  var e = this.state.max2,
   f = this.state.q2,
   g = e + ':' + f;
  if (!this.x5) this.x5 = {};
  this.x5[g] = {
   c4: [],
   seed: 97 + e + (f === 'run' ? 1000 : 0)
  };
  if (this.n5()) {
   for (let h = 0; h < 50; h += 1) this.w5(e, f);
   this.res({
    min2: 50,
    temp2: false
   });
   return;
  }
  this.res({
   min2: 0,
   temp2: true
  });
  clearInterval(this.n3);
  this.n3 = setInterval(() => {
   var i = this.w5(e, f);
   if (i >= 50) clearInterval(this.n3);
   this.res({
    min2: i,
    temp2: i < 50
   });
  }, 70);
 }
z5(e) {
var f = this.test2(),
g = e.length;
var h = e.map(i => [0, 1, 2, 3, 4].map(j => (i[j] - f.check2[j]) / f.a3[j]).concat([1]));
var k = [0, 0, 0, 0, 0, 0];
for (let m = 0; m < 30; m += 1) {
const n = [0, 0, 0, 0, 0, 0],
p = [0, 1, 2, 3, 4, 5].map(() => [0, 0, 0, 0, 0, 0]);
for (let q = 0; q < g; q += 1) {
const r = h[q];
let s = 0;
for (let t = 0; t < 6; t += 1) s += k[t] * r[t];
const u = (1 / (1 + Math.exp(-s))),
v = u - e[q][5],
w = u * (1 - u);
for (let x = 0; x < 6; x += 1) {
n[x] += v * r[x] / g;
for (let y = 0; y < 6; y += 1) p[x][y] += w * r[x] * r[y] / g;
}
}
if (Math.sqrt(n.reduce((z, num) => z + num * num, 0)) < 1e-12) break;
const max = this.u3(p, n);
k = k.map((min, temp) => min - max[temp]);
}
var tmp = [0, 1, 2, 3, 4, 5].map(() => [0, 0, 0, 0, 0, 0]);
for (let data = 0; data < g; data += 1) {
const arr = h[data];
let list = 0;
for (let val = 0; val < 6; val += 1) list += k[val] * arr[val];
const res = (1 / (1 + Math.exp(-list))),
sum = res * (1 - res);
for (let cnt = 0; cnt < 6; cnt += 1) for (let total = 0; total < 6; total += 1) tmp[cnt][total] += sum * arr[cnt] * arr[total] / g;
}
var obj = [0, 1, 2, 3, 4, 5].map(item => Math.sqrt(this.u3(tmp.map(str => str.slice()), [0, 1, 2, 3, 4, 5].map(flag => flag === item ? 1 : 0))[item] / g));
var idx = [0, 1, 2, 3, 4, 5].map(aa => this.u3(tmp.map(bb => bb.slice()), [0, 1, 2, 3, 4, 5].map(xx => xx === aa ? 1 : 0)));
var yy = [0, 1, 2, 3, 4].map(thing => [0, 1, 2, 3, 4].map(stuff => idx[stuff][thing] / g));
return {
w: k.slice(0, 5),
b: k[5],
num5: obj,
max5: yy
};
}
    min5() {
        if (this.temp5) return this.temp5;
        var e = this.test2(),
            f = this.u5(RECORDS.length),
            g = new Array(RECORDS.length);
        for (let h = 0; h < 5; h += 1) {
            const i = [],
                j = [];
            f.forEach((k, m) => {
                (m % 5 === h ? i : j).push(...k);
            });
            const n = this.z5(j.map(p => RECORDS[p]));
            i.forEach(q => {
                var r = n.b;
                for (let s = 0; s < 5; s += 1) r += n.w[s] * e.run2[q][s];
                g[q] = {
                    thing2: (1 / (1 + Math.exp(-r))),
                    y: RECORDS[q][5]
                };
            });
        }
        this.temp5 = g;
        return g;
    }
  tmp5() {
    if (this.data5) return this.data5;
    var e = RECORDS.filter(f => f[5] === 1),
      g = RECORDS.filter(h => h[5] === 0).concat(EXTRA);
    this.data5 = [];
    for (let i = 1; i <= 10; i += 1) this.data5.push(this.z5(e.concat(g.slice(0, i * e.length))));
    return this.data5;
  }
    arr5(e) {
        var f = 0,
            g = 12;
        for (let h = 0; h < 50; h += 1) {
            const i = (f + g) / 2;
            if (e * i - 4 / (1 + Math.exp(i)) > 0) g = i;else f = i;
        }
        return (f + g) / 2;
    }
list5(e, f) {
return (e < 0 ? '−' : '+') + Math.abs(e).toFixed(f);
}
val5(e, f) {
return (e < 0 ? '−' : '') + Math.abs(e).toFixed(f);
}
 idx() {
  var n = this.state,
   p = this.cnt2();
  var q = n.src === 'exp';
  var r = q || n.s2 > 0;
  if (r) {
   var s = this.test2(),
    t = q ? this.data3(n.exH, n.exLam, n.exN) : null;
   var u = q ? {
    w: t.list3[300],
    b: t.b
   } : this.c3()[n.s2];
   const v = u.w.map((w, x) => w / s.a3[x]);
   p.b = u.b - v.reduce((y, z, num) => y + z * s.check2[num], 0);
   p.total2.forEach((max, min) => {
    max.w = v[min];
   });
   p.idx2 = v[4];
  }
  var temp = n.n2 ? 1 : 0;
  let tmp = p.b + p.idx2 * temp;
  p.total2.forEach(data => {
   tmp += data.w * n[data.id];
  });
  const arr = Math.min(1 - 1e-9, Math.max(1e-9, (1 / (1 + Math.exp(-tmp)))));
  const list = p.total2.find(val => val.id === n.axis);
  var res = (sum, cnt) => this.val5(sum, Number.isInteger(sum) ? 0 : Math.max(1, cnt.flag2));
  const total = tmp - list.w * n[list.id];
  const obj = item => 56 + (item - list.min) / (list.max - list.min) * (704 - 56);
  const str = flag => 308 - flag * (308 - 20);
  let idx = '';
  for (let aa = 0; aa <= 96; aa += 1) {
   const bb = list.min + (list.max - list.min) * aa / 96;
   idx += (aa ? ' L' : 'M') + obj(bb).toFixed(1) + ' ' + str((1 / (1 + Math.exp(-(total + list.w * bb))))).toFixed(1);
  }
  var xx = idx + ' L' + 704 + ' ' + 308 + ' L' + 56 + ' ' + 308 + ' L' + 56 + ' ' + str((1 / (1 + Math.exp(-(total + list.w * list.min))))).toFixed(1);
  var yy = obj(n[list.id]),
   thing = str(arr);
  const stuff = list.w > 0 ? yy > 130 : yy > 600;
  const foo = {
   x: yy.toFixed(1),
   y: thing.toFixed(1),
   res5: (yy + (stuff ? -16 : 16)).toFixed(1),
   func4: (thing < 44 ? thing + 26 : thing - 14).toFixed(1),
   anchor: stuff ? 'end' : 'start',
   label: (arr * 100).toFixed(1) + '%'
  };
  var test = -total / list.w;
  var a2 = test >= list.min && test <= list.max;
  var b2 = a2 ? obj(test) : 56;
  var c2 = b2 > 540;
  const d2 = {
   show: a2,
   x: b2.toFixed(1),
   res5: (b2 + (c2 ? -10 : 10)).toFixed(1),
   anchor: c2 ? 'end' : 'start',
   label: test.toFixed(Math.max(1, list.flag2)) + ' ' + list.unit
  };
  var e2 = [0, 0.25, 0.5, 0.75, 1].map(f2 => ({
   y: str(f2).toFixed(1),
   func4: (str(f2) + 4).toFixed(1),
   label: f2 * 100 + '%'
  }));
  var g2 = [0, 1, 2, 3, 4].map(h2 => {
   const i2 = list.min + (list.max - list.min) * h2 / 4;
   return {
    x: obj(i2).toFixed(1),
    label: res(i2, list)
   };
  });
  var j2 = p.total2.map(k2 => ({
   name: k2.name,
   w: k2.w,
   x: n[k2.id],
   unit: k2.unit,
   c: k2.w * n[k2.id]
  }));
  j2.push({
   name: 'Past injury',
   w: p.idx2,
   x: temp,
   unit: '',
   c: p.idx2 * temp
  });
  j2.push({
   name: 'Base value b',
   w: null,
   x: null,
   unit: '',
   c: p.b
  });
  const m2 = Math.max(4, ...j2.map(n2 => Math.abs(n2.c)));
  const p2 = j2.map(q2 => {
   const r2 = Math.abs(q2.c) / m2 * 50;
   return {
    name: q2.name,
    detail: q2.w === null ? 'constant' : 'w = ' + this.list5(q2.w, 3) + ' · x = ' + q2.x + (q2.unit ? ' ' + q2.unit : ''),
    value: this.list5(q2.c, 2),
    left: (q2.c < 0 ? 50 - r2 : 50).toFixed(2) + '%',
    width: r2.toFixed(2) + '%',
    color: q2.c < 0 ? '#0000CC' : '#CC0000'
   };
  });
  const s2 = arr >= 0.5 ? {
   label: 'HIGH',
   e4: '#990000',
   sum5: '#FFFFFF'
  } : arr >= 0.25 ? {
   label: 'ABOVE AVERAGE',
   e4: '#FFFF00',
   sum5: '#000000'
  } : {
   label: 'BELOW AVERAGE',
   e4: '#CCE5FF',
   sum5: '#000080'
  };
  var t2 = u2 => 52 + (u2 - list.min) / (list.max - list.min) * (504 - 52);
  var v2 = [0, 1, 2, 3, 4].map(w2 => {
   var x2 = list.min + (list.max - list.min) * w2 / 4;
   return {
    x: t2(x2).toFixed(1),
    label: res(x2, list)
   };
  });
  var y2 = t2(n[list.id]);
  var z2 = total + list.w * list.min,
   num2 = total + list.w * list.max;
  const max2 = Math.min(z2, num2, 0) - 0.5,
   min2 = Math.max(z2, num2, 0) + 0.5;
  var temp2 = tmp2 => 232 - (tmp2 - max2) / (min2 - max2) * (232 - 20);
  var data2 = [0, 1, 2, 3, 4].map(arr2 => {
   const list2 = max2 + (min2 - max2) * arr2 / 4;
   return {
    y: temp2(list2).toFixed(1),
    func4: (temp2(list2) + 4).toFixed(1),
    label: this.val5(list2, 1)
   };
  });
  var val2 = y2 > 400;
  var res2 = {
   x: y2.toFixed(1),
   y: temp2(tmp).toFixed(1),
   res5: (y2 + (val2 ? -14 : 14)).toFixed(1),
   func4: (temp2(tmp) + (list.w > 0 ? 22 : -12)).toFixed(1),
   anchor: val2 ? 'end' : 'start',
   label: 'z = ' + this.val5(tmp, 2)
  };
  const sum2 = Math.abs(list.w) * list.str2,
   cnt2 = sum2 / 4;
  var total2 = obj2 => 232 - obj2 / cnt2 * (232 - 20 - 12);
  let item2 = '';
  for (let str2 = 0; str2 <= 64; str2 += 1) {
   const flag2 = list.min + (list.max - list.min) * str2 / 64;
   const idx2 = (1 / (1 + Math.exp(-(total + list.w * flag2))));
   item2 += (str2 ? ' L' : 'M') + t2(flag2).toFixed(1) + ' ' + total2(sum2 * idx2 * (1 - idx2)).toFixed(1);
  }
  const aa2 = item2 + ' L' + 504 + ' ' + 232 + ' L' + 52 + ' ' + 232 + ' Z';
  const bb2 = sum2 * arr * (1 - arr);
  const xx2 = [0, 0.5, 1].map(yy2 => ({
   y: total2(cnt2 * yy2).toFixed(1),
   func4: (total2(cnt2 * yy2) + 4).toFixed(1),
   label: (cnt2 * yy2 * 100).toFixed(2)
  }));
  const thing2 = {
   x: y2.toFixed(1),
   y: total2(bb2).toFixed(1)
  };
  var stuff2 = p.total2.find(foo2 => foo2.id === n.r2 && foo2.id !== list.id);
  var test2 = stuff2 || p.total2[(p.total2.indexOf(list) + 1) % p.total2.length];
  const a3 = total - test2.w * n[test2.id];
  const b3 = c3 => 232 - (c3 - test2.min) / (test2.max - test2.min) * (232 - 20);
  var d3 = e3 => Math.round(e3).toString(16).padStart(2, '0');
  const f3 = (g3, h3, i3) => '#' + [0, 1, 2].map(j3 => d3(g3[j3] + (h3[j3] - g3[j3]) * i3)).join('');
  var k3 = [0, 0, 204],
   m3 = [255, 255, 255],
   n3 = [204, 0, 0];
  var p3 = (504 - 52) / 24,
   q3 = (232 - 20) / 12;
  var r3 = [];
  for (let s3 = 0; s3 < 12; s3 += 1) {
   for (let t3 = 0; t3 < 24; t3 += 1) {
    const u3 = list.min + (list.max - list.min) * (t3 + 0.5) / 24;
    const v3 = test2.max - (test2.max - test2.min) * (s3 + 0.5) / 12;
    const w3 = (1 / (1 + Math.exp(-(a3 + list.w * u3 + test2.w * v3))));
    r3.push({
     x: (52 + t3 * p3).toFixed(1),
     y: (20 + s3 * q3).toFixed(1),
     w: (p3 + 0.6).toFixed(1),
     a4: (q3 + 0.6).toFixed(1),
     fill: w3 < 0.5 ? f3(k3, m3, w3 * 2) : f3(m3, n3, (w3 - 0.5) * 2)
    });
   }
  }
  const x3 = [];
  [list.min, list.max].forEach(y3 => {
   const z3 = -(a3 + list.w * y3) / test2.w;
   if (z3 >= test2.min && z3 <= test2.max) x3.push([y3, z3]);
  });
  [test2.min, test2.max].forEach(num3 => {
   const max3 = -(a3 + test2.w * num3) / list.w;
   if (max3 > list.min && max3 < list.max) x3.push([max3, num3]);
  });
  var min3 = x3.length >= 2 ? {
   show: true,
   x1: t2(x3[0][0]).toFixed(1),
   y1: b3(x3[0][1]).toFixed(1),
   x2: t2(x3[1][0]).toFixed(1),
   y2: b3(x3[1][1]).toFixed(1)
  } : {
   show: false,
   x1: 0,
   y1: 0,
   x2: 0,
   y2: 0
  };
  const temp3 = [0, 1, 2, 3].map(tmp3 => {
   var data3 = test2.min + (test2.max - test2.min) * tmp3 / 3;
   return {
    func4: (b3(data3) + 4).toFixed(1),
    label: res(data3, test2)
   };
  });
  var arr3 = {
   x: y2.toFixed(1),
   y: b3(n[test2.id]).toFixed(1)
  };
  const list3 = n.gdK,
   val3 = 1 - list3 / 20;
  var res3 = sum3 => 52 + sum3 / 16 * (504 - 52);
  var cnt3 = total3 => 232 - (Math.max(-2, Math.min(6, total3)) + 2) / 8 * (232 - 20);
  var obj3 = [];
  var item3 = '';
  for (let str3 = 0; str3 <= 16; str3 += 1) {
   const flag3 = 2 - 2 * Math.pow(val3, str3);
   obj3.push({
    x: res3(str3).toFixed(1),
    y: cnt3(flag3).toFixed(1)
   });
   item3 += (str3 ? ' L' : 'M') + res3(str3).toFixed(1) + ' ' + cnt3(flag3).toFixed(1);
  }
  const idx3 = list3 === 20 ? 'It reaches the target in one step.' : list3 < 20 ? 'It closes in from one side and converges.' : list3 < 40 ? 'It jumps over the target back and forth but still converges.' : list3 === 40 ? 'It bounces between 0 and 4 forever and never converges.' : 'It moves farther away every step and diverges.';
  var aa3 = bb3 => 232 - bb3 * (232 - 20);
  const xx3 = [0, 0.25, 0.5, 0.75, 1].map(yy3 => ({
   y: aa3(yy3).toFixed(1),
   func4: (aa3(yy3) + 4).toFixed(1),
   label: yy3 * 100 + '%'
  }));
  var thing3 = p.total2[0],
   stuff3 = 1 + n.scR / 100;
  var foo3 = test3 => test3 <= 0 ? 1 : Math.pow(stuff3, test3);
  var a4 = b4 => {
   let c4 = 0;
   for (let d4 = 1; d4 <= 11; d4 += 1) c4 += foo3(b4 - d4);
   return foo3(b4) / (c4 / 11);
  };
  var e4 = n.scR === 0 ? 1 : 11 * (stuff3 - 1) / (1 - Math.pow(stuff3, -11));
  const f4 = tmp - thing3.w * n.load;
  var g4 = h4 => 52 + h4 / 20 * (504 - 52);
  var i4 = [];
  var j4 = '',
   k4 = arr;
  for (let m4 = 0; m4 <= 20; m4 += 1) {
   const n4 = (1 / (1 + Math.exp(-(f4 + thing3.w * Math.min(thing3.max, a4(m4))))));
   i4.push({
    x: g4(m4).toFixed(1),
    y: aa3(n4).toFixed(1),
    fill: n4 >= 0.5 ? '#CC0000' : '#0000CC'
   });
   j4 += (m4 ? ' L' : 'M') + g4(m4).toFixed(1) + ' ' + aa3(n4).toFixed(1);
   k4 = n4;
  }
  var p4 = j4 + ' L' + 504 + ' ' + 232 + ' L' + 52 + ' ' + 232 + ' Z';
  var q4 = {
   x: (504 - 10).toFixed(1),
   y: (aa3(k4) + (k4 > 0.85 ? 24 : -12)).toFixed(1),
   label: (k4 * 100).toFixed(1) + '%'
  };
  var r4 = (1 / (1 + Math.exp(-(f4 + thing3.w))));
  var s4 = n.scR === 0 ? 'With no increase the load stays at 1.00 and the probability stays at ' + (r4 * 100).toFixed(1) + '%.' : 'Adding ' + n.scR + '% every week, the load climbs for 11 weeks and then stays at ' + e4.toFixed(2) + ' for good. The probability goes from ' + (r4 * 100).toFixed(1) + '% to ' + (k4 * 100).toFixed(1) + '% and stops there, even though the miles are ' + Math.pow(stuff3, 20).toFixed(1) + ' times the starting miles by week ' + 20 + '.';
  var t4 = (n.scR === 0 ? 'r = 0: the formula reads 0/0, and its limit as r → 0 is 1, which is the load of a flat history' : '11r / (1 − (1 + r)^(−11)) with r = ' + (n.scR / 100).toFixed(2) + ' gives ' + e4.toFixed(3)) + ' · load in week 11: ' + a4(11).toFixed(3) + ' · in week 20: ' + a4(20).toFixed(3);
  var u4 = v4 => 52 + v4 * (504 - 52);
  var w4 = x4 => 232 - Math.min(x4, 5) / 5 * (232 - 20);
  var y4 = '',
   z4 = '';
  for (let num4 = 0; num4 <= 80; num4 += 1) {
   const max4 = 0.004 + 0.992 * num4 / 80;
   y4 += (num4 ? ' L' : 'M') + u4(max4).toFixed(1) + ' ' + w4(-Math.log(max4)).toFixed(1);
   z4 += (num4 ? ' L' : 'M') + u4(max4).toFixed(1) + ' ' + w4(-Math.log(1 - max4)).toFixed(1);
  }
  var min4 = -Math.log(arr),
   temp4 = -Math.log(1 - arr);
  var tmp4 = {
   x: u4(arr).toFixed(1),
   y1: w4(min4).toFixed(1),
   cnt5: w4(temp4).toFixed(1)
  };
  var data4 = this.doIt2(p);
  var arr4 = list4 => {
   let val4 = 0,
    res4 = 0,
    sum4 = 0,
    cnt4 = 0;
   data4.forEach(total4 => {
    if (total4.thing2 >= list4) {
     if (total4.y) val4 += 1;else res4 += 1;
    } else if (total4.y) cnt4 += 1;else sum4 += 1;
   });
   return {
    total5: val4,
    obj5: res4,
    item5: sum4,
    str5: cnt4
   };
  };
  const obj4 = item4 => [52 + item4.obj5 / Math.max(1, item4.obj5 + item4.item5) * (504 - 52), 232 - item4.total5 / Math.max(1, item4.total5 + item4.str5) * (232 - 20)];
  var str4 = '';
  for (let flag4 = 0; flag4 <= 100; flag4 += 1) {
   const idx4 = obj4(arr4(flag4 / 100));
   str4 += (flag4 ? ' L' : 'M') + idx4[0].toFixed(1) + ' ' + idx4[1].toFixed(1);
  }
  const aa4 = arr4(n.th / 100);
  const bb4 = obj4(aa4);
  const xx4 = data4.filter(yy4 => yy4.y),
   thing4 = data4.filter(stuff4 => !stuff4.y);
  var foo4 = 0;
  xx4.forEach(test4 => thing4.forEach(a5 => {
   foo4 += test4.thing2 > a5.thing2 ? 1 : test4.thing2 === a5.thing2 ? 0.5 : 0;
  }));
  var b5 = foo4 / Math.max(1, xx4.length * thing4.length);
  var c5 = (d5, e5) => e5 ? (d5 / e5 * 100).toFixed(0) + '%' : 'n/a';
  var f5 = n.regK / 20;
  var g5 = h5 => 52 + h5 / 3 * (504 - 52);
  const i5 = j5 => 232 - Math.min(j5, 4) / 4 * (232 - 20);
  var k5 = '';
  for (let m5 = 1; m5 <= 60; m5 += 1) k5 += (m5 > 1 ? ' L' : 'M') + g5(m5 / 20).toFixed(1) + ' ' + i5(this.arr5(m5 / 20)).toFixed(1);
  var n5 = this.arr5(f5);
  const p5 = this.test2(),
   q5 = this.c3(),
   r5 = q5[n.s2];
  var s5 = Math.floor((q5[300].loss - 0.02) * 20) / 20;
  var t5 = u5 => 52 + u5 / 300 * (504 - 52);
  const v5 = w5 => 232 - (w5 - s5) / (0.7 - s5) * (232 - 20);
  let x5 = '';
  for (let y5 = 0; y5 <= n.s2; y5 += 1) x5 += (y5 ? ' L' : 'M') + t5(y5).toFixed(1) + ' ' + v5(q5[y5].loss).toFixed(1);
  var z5 = num5 => 52 + num5 / 3 * (504 - 52);
  var max5 = '';
  for (let min5 = 0; min5 <= 60; min5 += 1) {
   const temp5 = 3 * min5 / 60;
   max5 += (min5 ? ' L' : 'M') + z5(temp5).toFixed(1) + ' ' + aa3((1 / (1 + Math.exp(-(r5.b + r5.w[0] * (temp5 - p5.check2[0]) / p5.a3[0]))))).toFixed(1);
  }
  const tmp5 = p5.make2.map((data5, arr5) => ({
   x: z5(data5[0]).toFixed(1),
   y: (p5.y[arr5] ? 20 + 4 + p5.b3[arr5] * 26 : 232 - 4 - p5.b3[arr5] * 26).toFixed(1),
   fill: p5.y[arr5] ? '#CC0000' : '#0000CC'
  }));
  const list5 = this.theory(0, RECORDS.length).num3;
  var val5 = ['Mileage load', 'Hard mileage', 'Strength sessions', 'Cross training', 'Past injury'];
  var res5 = val5.map((sum5, cnt5) => ({
   name: sum5,
   text: this.list5(r5.w[cnt5], 3) + ' / ' + this.list5(list5[cnt5], 3),
   width: (Math.max(0, Math.min(1.5, r5.w[cnt5] / list5[cnt5])) / 1.5 * 100).toFixed(1) + '%'
  }));
  const total5 = n.s2 >= 300;
  var obj5 = n.cfT / 100,
   item5 = Math.log(obj5 / (1 - obj5));
  const str5 = p.total2.map((flag5, idx5) => p5.a3[idx5]);
  var aa5 = p.total2.reduce((bb5, xx5, yy5) => bb5 + (xx5.w * str5[yy5]) ** 2, 0);
  var thing5 = item5 - tmp;
  const stuff5 = foo5 => p.total2.map((test5, a6) => Math.max(test5.min, Math.min(test5.max, n[test5.id] + foo5 * test5.w * str5[a6] ** 2)));
  var b6 = c6 => stuff5(c6).reduce((d6, e6, f6) => d6 + p.total2[f6].w * (e6 - n[p.total2[f6].id]), 0);
  var g6 = -1e4,
   h6 = 1e4;
  for (let i6 = 0; i6 < 200; i6 += 1) {
   const j6 = (g6 + h6) / 2;
   if (b6(j6) < thing5) g6 = j6;else h6 = j6;
  }
  const k6 = stuff5((g6 + h6) / 2);
  const m6 = p.total2.filter((n6, p6) => Math.abs(k6[p6] - (n[n6.id] + thing5 * n6.w * str5[p6] ** 2 / aa5)) > 1e-9 && (k6[p6] <= n6.min + 1e-9 || k6[p6] >= n6.max - 1e-9)).map(q6 => q6.name.toLowerCase());
  const r6 = p.total2.map((s6, t6) => ({
   f: s6,
   to: k6[t6],
   d: k6[t6] - n[s6.id]
  }));
  var u6 = (1 / (1 + Math.exp(-(tmp + r6.reduce((e, f) => e + f.f.w * f.d, 0)))));
  var v6 = p.total2.indexOf(list),
   w6 = p.total2.indexOf(test2);
  var x6 = y6 => 52 + (y6 - -3.3) * 63,
   z6 = num6 => 392 - (num6 - -2.7) * 63;
  var max6 = min6 => (min6 - p5.check2[v6]) / p5.a3[v6],
   temp6 = tmp6 => (tmp6 - p5.check2[w6]) / p5.a3[w6];
  var data6 = list.w * p5.a3[v6],
   arr6 = test2.w * p5.a3[w6];
  var list6 = a3 + list.w * p5.check2[v6] + test2.w * p5.check2[w6];
  var val6 = max6(n[list.id]),
   res6 = temp6(n[test2.id]);
  var sum6 = [-3.3, -3.3 + 452 / 63, -2.7, -2.7 + 372 / 63];
  const cnt6 = total6 => {
   var obj6 = this.p5(data6, arr6, total6, sum6[0], sum6[1], sum6[2], sum6[3]);
   return obj6 ? {
    show: true,
    x1: x6(obj6[0][0]).toFixed(1),
    y1: z6(obj6[0][1]).toFixed(1),
    x2: x6(obj6[1][0]).toFixed(1),
    y2: z6(obj6[1][1]).toFixed(1)
   } : {
    show: false,
    x1: 0,
    y1: 0,
    x2: 0,
    y2: 0
   };
  };
  let item6 = thing5 / (data6 * data6 + arr6 * arr6);
  let str6 = val6 + item6 * data6,
   flag6 = res6 + item6 * arr6;
  const idx6 = Math.min(1, ...[[str6, val6, sum6[0], sum6[1]], [flag6, res6, sum6[2], sum6[3]]].map(([aa6, bb6, xx6, yy6]) => aa6 > yy6 ? (yy6 - bb6) / (aa6 - bb6) : aa6 < xx6 ? (xx6 - bb6) / (aa6 - bb6) : 1));
  str6 = val6 + (str6 - val6) * idx6;
  flag6 = res6 + (flag6 - res6) * idx6;
  const thing6 = [x6(val6), z6(res6)],
   stuff6 = [x6(str6), z6(flag6)];
  var foo6 = Math.hypot(stuff6[0] - thing6[0], stuff6[1] - thing6[1]) || 1;
  const test6 = [(stuff6[0] - thing6[0]) / foo6, (stuff6[1] - thing6[1]) / foo6],
   a7 = [-test6[1], test6[0]];
  var b7 = (c7, d7) => c7.toFixed(1) + ' ' + d7.toFixed(1);
  var e7 = foo6 > 26 && idx6 === 1;
  var f7 = Math.abs(thing5) / Math.sqrt(data6 * data6 + arr6 * arr6);
  var g7 = thing5 * list.w * p5.a3[v6] ** 2 / (data6 * data6 + arr6 * arr6),
   h7 = thing5 * test2.w * p5.a3[w6] ** 2 / (data6 * data6 + arr6 * arr6);
  const i7 = (j7, k7) => this.val5(j7, k7.flag2) + ' ' + k7.unit;
  var m7 = {
   flag5: n.cfT + '%',
   alt: 'Shortest path from the current record to the line where the probability is ' + n.cfT + ' percent.',
   idx5: [0, 1, 2, 3, 4].map(n7 => {
    var p7 = list.min + (list.max - list.min) * n7 / 4;
    return {
     x: x6(max6(p7)).toFixed(1),
     label: res(p7, list)
    };
   }),
   func5: [0, 1, 2, 3].map(q7 => {
    const r7 = test2.min + (test2.max - test2.min) * q7 / 3;
    return {
     y: z6(temp6(r7)).toFixed(1),
     func4: (z6(temp6(r7)) + 4).toFixed(1),
     label: res(r7, test2)
    };
   }),
   calc5: cnt6(list6),
   doIt5: cnt6(list6 - item5),
   stuff5: {
    x: thing6[0].toFixed(1),
    y: thing6[1].toFixed(1)
   },
   thing5: {
    x: stuff6[0].toFixed(1),
    y: stuff6[1].toFixed(1)
   },
   head: e7 ? 'M' + b7(stuff6[0] - test6[0] * 7, stuff6[1] - test6[1] * 7) + ' L' + b7(stuff6[0] - test6[0] * 21 + a7[0] * 6, stuff6[1] - test6[1] * 21 + a7[1] * 6) + ' L' + b7(stuff6[0] - test6[0] * 21 - a7[0] * 6, stuff6[1] - test6[1] * 21 - a7[1] * 6) + ' Z' : 'M0 0',
   test5: e7 ? 'M' + b7(stuff6[0] + a7[0] * 11, stuff6[1] + a7[1] * 11) + ' L' + b7(stuff6[0] + a7[0] * 11 - test6[0] * 11, stuff6[1] + a7[1] * 11 - test6[1] * 11) + ' L' + b7(stuff6[0] - test6[0] * 11, stuff6[1] - test6[1] * 11) : 'M0 0',
   get5: '= |' + this.val5(tmp, 2) + ' − (' + this.val5(item5, 2) + ')| / ' + Math.sqrt(data6 * data6 + arr6 * arr6).toFixed(3) + ' = ' + f7.toFixed(2) + ' (in standard deviations)',
   make5: 'If only the two factors in the picture change: ' + list.name + ' ' + this.list5(g7, Math.max(1, list.flag2)) + ' ' + list.unit + ', ' + test2.name + ' ' + this.list5(h7, Math.max(1, test2.flag2)) + ' ' + test2.unit + (idx6 < 1 ? ' (the target line is outside the picture, so the arrow is drawn shorter)' : ''),
   rows: r6.map(s7 => ({
    name: s7.f.name,
    text: i7(n[s7.f.id], s7.f) + ' → ' + i7(s7.to, s7.f) + ' (' + this.list5(s7.d, Math.max(1, s7.f.flag2)) + ')'
   })),
   make: (arr <= obj5 ? 'You are already below the target. The values above show how much room is left before the target line. ' : '') + 'With these changes the injury probability goes from ' + (arr * 100).toFixed(1) + '% to ' + (u6 * 100).toFixed(1) + '%.' + (m6.length ? ' Held at the edge of the allowed range: ' + m6.join(', ') + '. The other factors move a little more to make up for it.' : '') + (Math.abs(u6 - obj5) > 0.0005 ? ' Inside the allowed ranges the target cannot be reached.' : '')
  };
  var t7 = this.q5(),
   u7 = t7[n.u2],
   v7 = n.u2 === 'raw';
  const w7 = v7 ? [7.5, 2.5, 1] : [1.25, 0, 1],
   x7 = v7 ? [2, 1] : [2, 6];
  var y7 = v7 ? [-0.4, 2.8, -0.6, 1.8] : [-0.4, 2.8, -0.8, 7.2];
  const z7 = num7 => 52 + (num7 - y7[0]) / (y7[1] - y7[0]) * (504 - 52),
   max7 = min7 => 232 - (min7 - y7[2]) / (y7[3] - y7[2]) * (232 - 20);
  var temp7 = (tmp7, data7) => 0.5 * (w7[0] * (tmp7 - x7[0]) ** 2 + 2 * w7[1] * (tmp7 - x7[0]) * (data7 - x7[1]) + w7[2] * (data7 - x7[1]) ** 2);
  var arr7 = [];
  for (let list7 = 0; list7 < 12; list7 += 1) for (let val7 = 0; val7 < 24; val7 += 1) arr7.push(temp7(y7[0] + (y7[1] - y7[0]) * (val7 + 0.5) / 24, y7[3] - (y7[3] - y7[2]) * (list7 + 0.5) / 12));
  const res7 = Math.max(...arr7),
   sum7 = cnt7 => Math.log(cnt7 + 0.02);
  const total7 = arr7.map((obj7, item7) => ({
   x: (52 + item7 % 24 * p3).toFixed(1),
   y: (20 + Math.floor(item7 / 24) * q3).toFixed(1),
   w: (p3 + 0.6).toFixed(1),
   a4: (q3 + 0.6).toFixed(1),
   fill: f3([255, 255, 255], [0, 0, 128], Math.pow((sum7(obj7) - sum7(0)) / (sum7(res7) - sum7(0)), 1.3))
  }));
  var str7 = w7[0] + w7[2],
   flag7 = Math.sqrt(str7 * str7 - 4 * (w7[0] * w7[2] - w7[1] * w7[1]));
  const idx7 = (str7 + flag7) / 2,
   aa7 = (str7 - flag7) / 2,
   bb7 = u7.a4,
   xx7 = idx7 / aa7,
   yy7 = (xx7 - 1) / (xx7 + 1);
  const thing7 = stuff7 => Math.log(0.01) / Math.log((stuff7 - 1) / (stuff7 + 1));
  const foo7 = v7 ? [[w7[1], aa7 - w7[0], '7 5'], [w7[1], idx7 - w7[0], '2 4']] : [[0, 1, '7 5'], [1, 0, '2 4']];
  var test7 = foo7.map(a8 => {
   const b8 = this.p5(a8[1], -a8[0], -a8[1] * x7[0] + a8[0] * x7[1], y7[0], y7[1], y7[2], y7[3]);
   return b8 ? {
    x1: z7(b8[0][0]).toFixed(1),
    y1: max7(b8[0][1]).toFixed(1),
    x2: z7(b8[1][0]).toFixed(1),
    y2: max7(b8[1][1]).toFixed(1),
    run5: a8[2]
   } : {
    x1: 0,
    y1: 0,
    x2: 0,
    y2: 0,
    run5: a8[2]
   };
  });
  var c8 = Math.min(n.v2, u7.n);
  let d8 = '';
  for (let e8 = 0; e8 <= c8; e8 += 1) d8 += (e8 ? ' L' : 'M') + z7(u7.stuff3[e8][0]).toFixed(1) + ' ' + max7(u7.stuff3[e8][1]).toFixed(1);
  const f8 = u7.stuff3[c8],
   g8 = Math.hypot(f8[0] - x7[0], f8[1] - x7[1]);
  const h8 = (i8, j8) => {
   const k8 = n.u2 === i8;
   return {
    label: j8,
    on: k8,
    d4: () => {
     clearInterval(this.m3);
     this.res({
      u2: i8,
      v2: 0,
      num2: false
     });
    },
    e4: k8 ? '#FFFFFF' : '#DDDDDD',
    sum5: '#000000',
    f4: k8 ? '#000000' : '#999999',
    g4: k8 ? 'underline' : 'none',
    h4: k8 ? 700 : 400
   };
  };
  const m8 = {
   check5: [h8('raw', 'Week x as it is'), h8('cen', 'Centered t = x − 2.5')],
   a6: n.num2 ? 'Rolling…' : c8 >= u7.n ? 'Roll again' : 'Roll the ball',
   cells: total7,
   axes: test7,
   b6: d8,
   doIt5: {
    x: z7(x7[0]).toFixed(1),
    y: max7(x7[1]).toFixed(1)
   },
   now: {
    x: z7(f8[0]).toFixed(1),
    y: max7(f8[1]).toFixed(1)
   },
   idx5: [0, 1, 2, 3, 4].map(n8 => {
    var p8 = y7[0] + (y7[1] - y7[0]) * n8 / 4;
    return {
     x: z7(p8).toFixed(1),
     label: this.val5(p8, 1)
    };
   }),
   func5: [0, 1, 2, 3].map(q8 => {
    var r8 = y7[2] + (y7[3] - y7[2]) * q8 / 3;
    return {
     func4: (max7(r8) + 4).toFixed(1),
     label: this.val5(r8, 1)
    };
   }),
   c6: v7 ? 'b (intercept of the line)' : 'c (height at the middle week)',
   alt: 'Path of the ball rolling to the lowest point of the loss surface.',
   log: 'step ' + String(c8).padStart(3, '0') + ' · distance to target ' + g8.toFixed(3) + (c8 >= u7.n ? ' · arrived (within 1% of the starting distance)' : n.num2 ? '' : ' · waiting'),
   d6: 'μ₁ = ' + idx7.toFixed(2) + ', μ₂ = ' + aa7.toFixed(2) + ' · ratio κ = μ₁/μ₂ = ' + xx7.toFixed(v7 ? 1 : 2),
   e6: 'best fixed step h = 2/(μ₁ + μ₂) = ' + bb7.toFixed(3) + ' · factors |1 − hμ₁| = ' + Math.abs(1 - bb7 * idx7).toFixed(3) + ', |1 − hμ₂| = ' + Math.abs(1 - bb7 * aa7).toFixed(3) + ' · (κ − 1)/(κ + 1) = ' + yy7.toFixed(3),
   make: 'With week x as it is (κ = 55.8): ' + t7.raw.n + ' steps, against ln 0.01 / ln((κ − 1)/(κ + 1)) = ' + thing7((8.5 + Math.sqrt(67.25)) / (8.5 - Math.sqrt(67.25))).toFixed(1) + ' predicted. Centered (κ = 1.25): ' + t7.cen.n + ' steps, against ' + thing7(1.25).toFixed(1) + ' predicted. Each run uses the best fixed step for its own coordinates (h = ' + t7.raw.a4.toFixed(3) + ' and h = ' + t7.cen.a4.toFixed(3) + ') and stops when the distance is 1% of where it started, so the shape of the surface is the only thing compared. The count grows roughly in proportion to κ: for large κ, ln((κ + 1)/(κ − 1)) ≈ 2/κ.'
  };
  const s8 = this.x5 || {},
   t8 = (u8, v8) => u8 + ':' + (v8 || n.q2),
   w8 = (s8[t8(n.max2)] || {
    c4: []
   }).c4;
  const x8 = p.total2.map(y8 => n[y8.id]).concat([temp]);
  var z8 = (num8, max8) => num8.b + num8.w.reduce((min8, temp8, tmp8) => min8 + temp8 * (tmp8 === v6 ? max8 : x8[tmp8]), 0);
  var data8 = arr8 => {
   var list8 = '';
   for (let val8 = 0; val8 <= 32; val8 += 1) {
    const res8 = list.min + (list.max - list.min) * val8 / 32;
    list8 += (val8 ? ' L' : 'M') + t2(res8).toFixed(1) + ' ' + aa3((1 / (1 + Math.exp(-z8(arr8, res8))))).toFixed(1);
   }
   return list8;
  };
  const sum8 = q5[300],
   cnt8 = sum8.w.map((total8, obj8) => total8 / p5.a3[obj8]);
  const item8 = {
   w: cnt8,
   b: sum8.b - cnt8.reduce((str8, flag8, idx8) => str8 + flag8 * p5.check2[idx8], 0)
  };
  const aa8 = (1 / (1 + Math.exp(-z8(item8, n[list.id]))));
  var bb8 = xx8 => {
   const yy8 = xx8.map(thing8 => (1 / (1 + Math.exp(-z8(thing8, n[list.id]))))).sort((stuff8, foo8) => stuff8 - foo8);
   return [yy8[Math.floor(0.05 * (yy8.length - 1))], yy8[Math.ceil(0.95 * (yy8.length - 1))]];
  };
  var test8 = w8.length >= 10,
   a9 = test8 ? bb8(w8) : [aa8, aa8];
  var b9 = c9 => {
   const d9 = n.max2 === c9;
   return {
    label: String(c9),
    on: d9,
    d4: () => {
     clearInterval(this.n3);
     this.res({
      max2: c9,
      temp2: false,
      min2: ((this.x5 || {})[t8(c9)] || {
       c4: []
      }).c4.length
     });
    },
    e4: d9 ? '#FFFFFF' : '#DDDDDD',
    sum5: '#000000',
    f4: d9 ? '#000000' : '#999999',
    g4: d9 ? 'underline' : 'none',
    h4: d9 ? 700 : 400
   };
  };
  var e9 = [100, 200, RECORDS.length].filter(f9 => s8[t8(f9)] && s8[t8(f9)].c4.length >= 50);
  var g9 = (h9, i9) => {
   const j9 = n.q2 === h9;
   return {
    label: i9,
    on: j9,
    d4: () => {
     clearInterval(this.n3);
     this.res({
      q2: h9,
      temp2: false,
      min2: ((this.x5 || {})[t8(n.max2, h9)] || {
       c4: []
      }).c4.length
     });
    },
    e4: j9 ? '#FFFFFF' : '#DDDDDD',
    sum5: '#000000',
    f4: j9 ? '#000000' : '#999999',
    g4: j9 ? 'underline' : 'none',
    h4: j9 ? 700 : 400
   };
  };
  const k9 = n.q2 === 'run' ? 'whole runners' : 'single days';
  const m9 = {
   sizes: [100, 200, RECORDS.length].map(b9),
   check5: [g9('day', 'Draw single days'), g9('run', 'Draw whole runners')],
   a2: this.u5(n.max2).length + ' runners in these ' + n.max2 + ' records, ' + (n.max2 / this.u5(n.max2).length).toFixed(1) + ' records each on average',
   a6: n.temp2 ? 'Retraining…' : w8.length >= 50 ? 'Resample and train 50 more' : 'Retrain 50 times',
   f6: w8.map(n9 => ({
    d: data8(n9)
   })),
   g6: data8(item8),
   h6: {
    show: test8,
    x: y2.toFixed(1),
    y1: aa3(a9[0]).toFixed(1),
    y2: aa3(a9[1]).toFixed(1)
   },
   pt: {
    x: y2.toFixed(1),
    y: aa3(aa8).toFixed(1)
   },
   alt: w8.length + ' curves trained on resampled records, and the curve trained on all records.',
   log: 'retrained ' + String(w8.length).padStart(2, '0') + ' / 50 · ' + n.max2 + ' records · drawing ' + k9 + (w8.length >= 50 ? ' · done' : n.temp2 ? '' : ' · waiting'),
   range: test8 ? '90% interval: ' + (a9[0] * 100).toFixed(1) + '% to ' + (a9[1] * 100).toFixed(1) + '% (width ' + ((a9[1] - a9[0]) * 100).toFixed(1) + ' points)' : '90% interval: appears after 10 or more retrainings',
   k6: e9.length ? e9.map(p9 => {
    var q9 = bb8(s8[t8(p9)].c4);
    return 'n = ' + p9 + ': width ' + ((q9[1] - q9[0]) * 100).toFixed(1) + ' points';
   }).join(' · ') : 'Width for each sample size: nothing trained yet',
   make: test8 ? 'The model after 300 training steps says ' + (aa8 * 100).toFixed(1) + '%, but with different records the answer could have been anything from ' + (a9[0] * 100).toFixed(1) + '% to ' + (a9[1] * 100).toFixed(1) + '%.' : 'Press the button to resample the records and start training. The model after 300 training steps says ' + (aa8 * 100).toFixed(1) + '%.'
  };
  var r9 = this.data3(n.exH, n.exLam, n.exN),
   s9 = this.data3(4, 0, 8);
  const t9 = u9 => 52 + u9 / 300 * 468,
   v9 = w9 => 272 - (Math.max(-1.5, Math.min(1.5, w9)) + 1.5) / 3 * 252;
  const x9 = [['#0000CC', 'none', 'Load'], ['#CC0000', 'none', 'Hard %'], ['#008000', '9 4', 'Strength'], ['#800080', '2 4', 'Cross'], ['#555555', '11 3 2 3', 'Injury']];
  const y9 = r9.list3[300],
   z9 = s9.list3[300];
  const num9 = x9.map((max9, min9) => {
   var temp9 = '';
   for (let tmp9 = 0; tmp9 <= 300; tmp9 += 1) temp9 += (tmp9 ? ' L' : 'M') + t9(tmp9).toFixed(1) + ' ' + v9(r9.list3[tmp9][min9]).toFixed(1);
   return {
    d: temp9,
    color: max9[0],
    run5: max9[1],
    label: max9[2],
    m6: v9(y9[min9]),
    n6: v9(y9[min9]) + 4
   };
  });
  num9.slice().sort((data9, arr9) => data9.n6 - arr9.n6).forEach((list9, val9, res9) => {
   if (val9 && list9.n6 < res9[val9 - 1].n6 + 15) list9.n6 = res9[val9 - 1].n6 + 15;
  });
  num9.forEach(sum9 => {
   sum9.m6 = sum9.m6.toFixed(1);
   sum9.n6 = sum9.n6.toFixed(1);
  });
  let cnt9 = 0,
   total9 = 0,
   obj9 = 300;
  for (let item9 = 0; item9 < 5; item9 += 1) {
   total9 = Math.max(total9, Math.abs(y9[item9] - r9.list3[270][item9]));
   let str9 = 0;
   for (let flag9 = 282; flag9 < 300; flag9 += 1) {
    const idx9 = r9.list3[flag9][item9] - r9.list3[flag9 - 1][item9],
     aa9 = r9.list3[flag9 + 1][item9] - r9.list3[flag9][item9];
    if (idx9 * aa9 < 0 && Math.abs(idx9) > 1e-4) str9 += 1;
   }
   cnt9 = Math.max(cnt9, str9);
  }
  for (let bb9 = 300; bb9 >= 0; bb9 -= 1) {
   if (Math.max(...[0, 1, 2, 3, 4].map(xx9 => Math.abs(r9.list3[bb9][xx9] - y9[xx9]))) > 0.01) {
    obj9 = bb9 + 1;
    break;
   }
   if (bb9 === 0) obj9 = 0;
  }
  var yy9 = thing9 => Math.sqrt(thing9.reduce((stuff9, foo9) => stuff9 + foo9 * foo9, 0));
  const test9 = Math.max(...[0, 1, 2, 3, 4].map(a10 => Math.abs(y9[a10] - z9[a10])));
  const b10 = {
   p6: 'h = ' + r9.res3,
   q6: 'λ = ' + r9.sum3.toFixed(2),
   r6: r9.n + ' records',
   log: 'final loss ' + r9.loss.toFixed(4) + ' · accuracy ' + (r9.e3 * 100).toFixed(1) + '%' + (r9.n === RECORDS.length ? ' (answering "healthy" every time: 75.0%)' : ''),
   alt: 'How the five weights change with the number of steps.',
   func5: [-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map(c10 => ({
    y: v9(c10).toFixed(1),
    func4: (v9(c10) + 4).toFixed(1),
    label: this.val5(c10, 1),
    stroke: c10 === 0 ? '#666666' : '#CCCCCC'
   })),
   idx5: [0, 100, 200, 300].map(d10 => ({
    x: t9(d10).toFixed(1),
    label: String(d10)
   })),
   s6: num9,
   z4: cnt9 >= 6 ? 'The weights are still bouncing up and down at the end. h is too big, so every step jumps over the target.' : total9 > 0.01 ? 'After 300 steps the weights are still moving. h is too small to get there.' : 'The weights are within 0.01 of their values at step 300 from about step ' + obj9 + ' on.',
   t6: x9.map((e10, f10) => {
    var g10 = y9[f10],
     h10 = Math.min(1.5, Math.abs(g10)) / 1.5 * 50;
    return {
     name: val5[f10],
     color: e10[0],
     left: (g10 < 0 ? 50 - h10 : 50).toFixed(2) + '%',
     width: h10.toFixed(2) + '%',
     u6: (50 + Math.max(-1.5, Math.min(1.5, z9[f10])) / 1.5 * 50).toFixed(2) + '%',
     text: this.list5(g10, 3) + ' (base ' + this.list5(z9[f10], 3) + ')'
    };
   }),
   link: (() => {
    var i10 = y9.map((j10, k10) => j10 / p5.a3[k10]);
    const m10 = r9.b - i10.reduce((n10, p10, q10) => n10 + p10 * p5.check2[q10], 0) + i10.reduce((r10, s10, t10) => r10 + s10 * (t10 < 4 ? n[p.total2[t10].id] : temp), 0);
    return 'Injury probability for my record with these weights: ' + ((1 / (1 + Math.exp(-m10))) * 100).toFixed(1) + '%' + (q ? ' · used in the prediction' : ' · move a slider to connect it to the prediction');
   })(),
   v6: 'size of the weights |w| = ' + yy9(y9).toFixed(3) + ' (' + (yy9(y9) / yy9(z9) * 100).toFixed(0) + '% of the base ' + yy9(z9).toFixed(3) + ') · biggest gap from the base ' + test9.toFixed(3)
  };
  var u10 = [[10, 0], [20, 0], [25, 0], [30, 1], [35, 0], [40, 0], [45, 1], [50, 0], [55, 1], [60, 1], [n.j1D, 1]];
  const v10 = u10.length,
   w10 = u10.reduce((x10, y10) => x10 + y10[0], 0) / v10,
   z10 = u10.reduce((num10, max10) => num10 + max10[1], 0) / v10;
  var min10 = u10.reduce((temp10, tmp10) => temp10 + (tmp10[0] - w10) * (tmp10[1] - z10), 0) / u10.reduce((data10, arr10) => data10 + (arr10[0] - w10) ** 2, 0),
   list10 = z10 - min10 * w10;
  let val10 = 0,
   res10 = 0;
  for (let sum10 = 0; sum10 < 40; sum10 += 1) {
   let cnt10 = 0,
    total10 = 0,
    obj10 = 1e-6,
    item10 = 0,
    str10 = 1e-6;
   u10.forEach(flag10 => {
    var idx10 = flag10[0] / 50,
     aa10 = (1 / (1 + Math.exp(-(res10 + val10 * idx10)))),
     bb10 = aa10 - flag10[1],
     xx10 = aa10 * (1 - aa10);
    cnt10 += bb10;
    total10 += bb10 * idx10;
    obj10 += xx10;
    item10 += xx10 * idx10;
    str10 += xx10 * idx10 * idx10;
   });
   const yy10 = obj10 * str10 - item10 * item10;
   res10 -= (str10 * cnt10 - item10 * total10) / yy10;
   val10 -= (obj10 * total10 - item10 * cnt10) / yy10;
  }
  var thing10 = stuff10 => 52 + stuff10 / 170 * (504 - 52),
   foo10 = test10 => 232 - (test10 + 0.4) / 2 * (232 - 20);
  var a11 = this.p5(min10, -1, list10, 0, 170, -0.4, 1.6) || [[0, 0], [0, 0]];
  var b11 = '';
  for (let c11 = 0; c11 <= 68; c11 += 1) {
   const d11 = 170 * c11 / 68;
   b11 += (c11 ? ' L' : 'M') + thing10(d11).toFixed(1) + ' ' + foo10((1 / (1 + Math.exp(-(res10 + val10 * d11 / 50))))).toFixed(1);
  }
  var e11 = (0.5 - list10) / min10,
   f11 = -res10 / val10 * 50;
  var g11 = u10.filter(h11 => min10 * h11[0] + list10 >= 0.5 !== (h11[1] === 1)).length,
   i11 = u10.filter(j11 => j11[0] >= f11 !== (j11[1] === 1)).length;
  const k11 = u10.map(m11 => min10 * m11[0] + list10);
  const n11 = {
   get5: n.j1D + ' mi',
   alt: 'Injury (1 or 0) fitted with a straight line and with an S-curve.',
   func5: [0, 0.5, 1].map(p11 => ({
    y: foo10(p11).toFixed(1),
    func4: (foo10(p11) + 4).toFixed(1),
    label: String(p11),
    stroke: p11 === 0.5 ? '#666666' : '#CCCCCC'
   })),
   idx5: [0, 40, 80, 120, 160].map(q11 => ({
    x: thing10(q11).toFixed(1),
    label: String(q11)
   })),
   curve: b11,
   line: {
    x1: thing10(a11[0][0]).toFixed(1),
    y1: foo10(a11[0][1]).toFixed(1),
    x2: thing10(a11[1][0]).toFixed(1),
    y2: foo10(a11[1][1]).toFixed(1)
   },
   w6: thing10(Math.max(0, Math.min(170, e11))).toFixed(1),
   x6: thing10(Math.max(0, Math.min(170, f11))).toFixed(1),
   y6: foo10(0.5).toFixed(1),
   stuff3: u10.map((r11, s11) => ({
    x: thing10(r11[0]).toFixed(1),
    y: foo10(r11[1]).toFixed(1),
    r: s11 === v10 - 1 ? 8 : 5.5,
    fill: r11[1] ? '#000000' : '#FFFFFF'
   })),
   log: 'crosses 0.5 at · line ' + e11.toFixed(1) + ' mi · curve ' + f11.toFixed(1) + ' mi',
   make: 'The line gets ' + g11 + ' of 11 runners wrong and the curve gets ' + i11 + ' wrong. Move the runner from 60 miles to 160 miles: the 0.5 point of the line is pushed far away, but the 0.5 point of the curve barely moves.',
   range: 'Values of the line right now: ' + this.val5(Math.min(...k11), 2) + ' to ' + this.val5(Math.max(...k11), 2)
  };
  const t11 = n.j2W / 2;
  var u11 = v11 => 52 + (v11 + 8) / 16 * (504 - 52),
   w11 = x11 => 232 - Math.min(4, x11) / 4 * (232 - 20);
  var y11 = '',
   z11 = '';
  for (let num11 = 0; num11 <= 80; num11 += 1) {
   const max11 = -8 + 16 * num11 / 80,
    min11 = (1 / (1 + Math.exp(-max11)));
   y11 += (num11 ? ' L' : 'M') + u11(max11).toFixed(1) + ' ' + w11(-Math.log(min11)).toFixed(1);
   z11 += (num11 ? ' L' : 'M') + u11(max11).toFixed(1) + ' ' + w11((min11 - 1) ** 2).toFixed(1);
  }
  var temp11 = t11,
   tmp11 = t11;
  for (let data11 = 0; data11 < 100; data11 += 1) {
   const arr11 = (1 / (1 + Math.exp(-temp11)));
   temp11 += 2 * arr11 * (1 - arr11) * (1 - arr11);
   tmp11 += 1 - (1 / (1 + Math.exp(-tmp11)));
  }
  var list11 = (1 / (1 + Math.exp(-t11))),
   val11 = 2 * list11 * (1 - list11) * (1 - list11),
   res11 = 1 - list11;
  var sum11 = cnt11 => Math.max(-8, Math.min(8, cnt11));
  var total11 = {
   z6: 'w = ' + this.val5(t11, 1),
   alt: 'Curves of the two losses against the weight.',
   func5: [0, 1, 2, 3, 4].map(obj11 => ({
    y: w11(obj11).toFixed(1),
    func4: (w11(obj11) + 4).toFixed(1),
    label: String(obj11),
    stroke: '#CCCCCC'
   })),
   idx5: [-8, -4, 0, 4, 8].map(item11 => ({
    x: u11(item11).toFixed(1),
    label: this.val5(item11, 0)
   })),
   num6: y11,
   max6: z11,
   min6: u11(t11).toFixed(1),
   temp6: {
    x: u11(sum11(temp11)).toFixed(1),
    y: w11(((1 / (1 + Math.exp(-temp11))) - 1) ** 2).toFixed(1)
   },
   tmp6: {
    x: u11(sum11(tmp11)).toFixed(1),
    y: w11(-Math.log((1 / (1 + Math.exp(-tmp11))))).toFixed(1)
   },
   log: 'after 100 steps · squared loss w = ' + this.val5(temp11, 2) + ' · log loss w = ' + this.val5(tmp11, 2),
   make: temp11 - t11 < 0.5 ? 'With the squared loss, 100 steps moved w by only ' + (temp11 - t11).toFixed(3) + '. Training stalled exactly where the prediction was most wrong.' : 'From this start both losses move. Move the start farther left and only the squared loss stalls.',
   data6: 'slope size at the start · squared ' + val11.toExponential(2) + ' · log ' + res11.toFixed(4)
  };
  const str11 = [n.j3A, n.j3B, n.j3C].map(flag11 => flag11 / 10 + n.sum2);
  var idx11 = str11.map(aa11 => (1 / (1 + Math.exp(-aa11)))),
   bb11 = str11.map(xx11 => Math.exp(xx11)),
   yy11 = bb11.reduce((thing11, stuff11) => thing11 + stuff11, 0),
   foo11 = bb11.map(test11 => test11 / yy11);
  var a12 = ['No injury', 'Minor injury', 'Serious injury'];
  const b12 = (c12, d12) => c12.map((e12, f12) => ({
   name: a12[f12],
   color: d12,
   width: (e12 * 100).toFixed(1) + '%',
   text: e12.toFixed(3)
  }));
  const g12 = idx11.reduce((h12, i12) => h12 + i12, 0);
  const j12 = {
   test4: this.val5(str11[0], 1),
   get4: this.val5(str11[1], 1),
   make4: this.val5(str11[2], 1),
   arr6: n.sum2 ? 'Take the 1 back' : 'Add 1 to every z',
   calc2: b12(idx11, '#CC0000'),
   list6: b12(foo11, '#0000CC'),
   val6: 'sum = ' + g12.toFixed(3),
   res6: 'sum = ' + foo11.reduce((k12, m12) => k12 + m12, 0).toFixed(3),
   make: (n.sum2 ? 'After adding 1 to every z, the separate values all changed but Softmax stayed the same. ' : '') + 'The three separate probabilities add up to ' + g12.toFixed(3) + '. That is ' + Math.abs(g12 - 1).toFixed(3) + ' away from 1.'
  };
  var n12 = [[0, 0, 0], [1, 0, 1], [0, 1, 1], [1, 1, 0]];
  var p12 = q12 => 30 + (q12 + 0.4) / 1.8 * 220,
   r12 = s12 => 230 - (s12 + 0.4) / 1.8 * 220;
  const t12 = n12.map(u12 => (n.j4A * u12[0] + n.j4B * u12[1] + n.j4C >= 0 ? 1 : 0) === u12[2]);
  var v12 = this.p5(n.j4A, n.j4B, n.j4C, -0.4, 1.4, -0.4, 1.4);
  var w12 = n12.map(x12 => {
   var y12 = (1 / (1 + Math.exp(-(5 * x12[0] + 5 * x12[1] - 8)))),
    z12 = (1 / (1 + Math.exp(-(-7 * x12[0] - 7 * x12[1] + 3))));
   return [y12, z12, (1 / (1 + Math.exp(-(-11 * y12 - 11 * z12 + 6))))];
  });
  const num12 = this.p5(-11, -11, 6, -0.4, 1.4, -0.4, 1.4);
  const max12 = t12.filter(Boolean).length;
  var min12 = {
   sum6: this.val5(n.j4A, 0),
   cnt6: this.val5(n.j4B, 0),
   b: this.val5(n.j4C, 0),
   alt: 'Four cases of training and rest, and one straight line.',
   line: v12 ? {
    show: true,
    x1: p12(v12[0][0]).toFixed(1),
    y1: r12(v12[0][1]).toFixed(1),
    x2: p12(v12[1][0]).toFixed(1),
    y2: r12(v12[1][1]).toFixed(1)
   } : {
    show: false,
    x1: 0,
    y1: 0,
    x2: 0,
    y2: 0
   },
   stuff3: n12.map((temp12, tmp12) => ({
    x: p12(temp12[0]).toFixed(1),
    y: r12(temp12[1]).toFixed(1),
    func4: (r12(temp12[1]) + 4).toFixed(1),
    fill: temp12[2] ? '#CC0000' : '#FFFFFF',
    total6: t12[tmp12] ? '#006400' : '#800080',
    mark: t12[tmp12] ? '' : '×'
   })),
   log: max12 + ' of the 4 cases are correct',
   obj6: {
    x1: p12(num12[0][0]).toFixed(1),
    y1: r12(num12[0][1]).toFixed(1),
    x2: p12(num12[1][0]).toFixed(1),
    y2: r12(num12[1][1]).toFixed(1)
   },
   item6: n12.map((data12, arr12) => ({
    x: p12(w12[arr12][0]).toFixed(1),
    y: r12(w12[arr12][1]).toFixed(1),
    fill: data12[2] ? '#CC0000' : '#FFFFFF'
   })),
   rows: n12.map((list12, val12) => ({
    text: '(' + list12[0] + ', ' + list12[1] + ') → y = (' + w12[val12][0].toFixed(2) + ', ' + w12[val12][1].toFixed(2) + ') → ' + w12[val12][2].toFixed(3) + ' · ' + (list12[2] ? 'risky' : 'safe')
   })),
   make: max12 === 3 ? 'You can get 3 right, but 4 is impossible. On the right, the same four points are split by one straight line.' : 'Move the sliders and see how many you can get right. You cannot get more than 3.'
  };
  if (!this.str6) {
   var res12 = sum12 => -3 * Math.log((1 / (1 + Math.exp(-sum12)))) - Math.log(1 - (1 / (1 + Math.exp(-sum12)))),
    cnt12 = 4 * (1 / (1 + Math.exp(-0.5))) - 3;
   this.str6 = [];
   for (let total12 = 2; total12 <= 30; total12 += 1) {
    const obj12 = Math.pow(10, -total12 / 2);
    this.str6.push({
     flag6: total12,
     f: Math.abs((res12(0.5 + obj12) - res12(0.5)) / obj12 - cnt12),
     c: Math.abs((res12(0.5 + obj12) - res12(0.5 - obj12)) / (2 * obj12) - cnt12)
    });
   }
  }
  const item12 = str12 => Math.max(-14, Math.min(0, Math.log10(str12 || 1e-17)));
  var flag12 = idx12 => 52 + (30 - idx12) / 28 * (504 - 52),
   aa12 = bb12 => 232 - (item12(bb12) + 14) / 14 * (232 - 20);
  var xx12 = this.str6[n.j5K - 2],
   yy12 = this.str6.reduce((thing12, stuff12) => stuff12.c < thing12.c ? stuff12 : thing12);
  var foo12 = test12 => '10^(' + this.val5(-test12 / 2, 1) + ')';
  const a13 = {
   idx6: 'ε = ' + foo12(n.j5K),
   alt: 'Error of the numerical derivative against the step size.',
   func5: [0, -4, -8, -12].map(b13 => ({
    y: (232 - (b13 + 14) / 14 * (232 - 20)).toFixed(1),
    func4: (232 - (b13 + 14) / 14 * (232 - 20) + 4).toFixed(1),
    label: b13 === 0 ? '1' : '10^' + this.val5(b13, 0),
    stroke: '#CCCCCC'
   })),
   idx5: [30, 24, 16, 8, 2].map(c13 => ({
    x: flag12(c13).toFixed(1),
    label: '10^' + this.val5(-c13 / 2, 0)
   })),
   func6: this.str6.map((d13, e13) => (e13 ? ' L' : 'M') + flag12(d13.flag6).toFixed(1) + ' ' + aa12(d13.f).toFixed(1)).join(''),
   cen: this.str6.map((f13, g13) => (g13 ? ' L' : 'M') + flag12(f13.flag6).toFixed(1) + ' ' + aa12(f13.c).toFixed(1)).join(''),
   x: flag12(n.j5K).toFixed(1),
   calc6: aa12(xx12.f).toFixed(1),
   doIt6: aa12(xx12.c).toFixed(1),
   log: 'error · one-sided ' + xx12.f.toExponential(1) + ' · two-sided ' + xx12.c.toExponential(1),
   make: 'The two-sided difference is most accurate at ε = ' + foo12(yy12.flag6) + ', where the error is ' + yy12.c.toExponential(1) + '. Making ε smaller than that makes it worse.'
  };
  var h13 = p.total2.map((i13, j13) => (n[i13.id] - p5.check2[j13]) / p5.a3[j13]).concat([(temp - p5.check2[4]) / p5.a3[4], 1]);
  var k13 = m13 => {
   const n13 = this.theory(0, m13);
   var p13 = n13.num3.reduce((q13, r13, s13) => q13 + r13 * h13[s13], 0);
   const t13 = this.u3(n13.max3.map(u13 => u13.map(v13 => v13 * m13)), h13);
   const w13 = Math.sqrt(h13.reduce((x13, y13, z13) => x13 + y13 * t13[z13], 0));
   var num13 = this.test2(),
    max13 = [0, 1, 2, 3, 4, 5].map(() => [0, 0, 0, 0, 0, 0]);
   this.u5(m13).forEach(min13 => {
    const temp13 = [0, 0, 0, 0, 0, 0];
    min13.forEach(tmp13 => {
     var data13 = num13.run2[tmp13].concat([1]);
     let arr13 = 0;
     for (let list13 = 0; list13 < 6; list13 += 1) arr13 += n13.num3[list13] * data13[list13];
     const val13 = (1 / (1 + Math.exp(-arr13))) - num13.y[tmp13];
     for (let res13 = 0; res13 < 6; res13 += 1) temp13[res13] += val13 * data13[res13];
    });
    for (let sum13 = 0; sum13 < 6; sum13 += 1) for (let cnt13 = 0; cnt13 < 6; cnt13 += 1) max13[sum13][cnt13] += temp13[sum13] * temp13[cnt13] / m13;
   });
   var total13 = obj13 => obj13.reduce((item13, str13, flag13) => item13 + str13 * max13[flag13].reduce((idx13, aa13, bb13) => idx13 + aa13 * obj13[bb13], 0), 0);
   var xx13 = this.u3(n13.max3.map(yy13 => yy13.slice()), h13);
   const thing13 = Math.sqrt(total13(xx13) / m13);
   var stuff13 = [0, 1, 2, 3, 4].map(foo13 => {
    var test13 = this.u3(n13.max3.map(a14 => a14.slice()), [0, 1, 2, 3, 4, 5].map(b14 => b14 === foo13 ? 1 : 0));
    return {
     cnt2: Math.sqrt(test13[foo13] / m13),
     stuff6: Math.sqrt(total13(test13) / m13)
    };
   });
   var c14 = 0;
   for (let d14 = 0; d14 < m13; d14 += 1) c14 += num13.y[d14];
   var e14 = Math.sqrt(Math.max(0, w13 * w13 - (1 / c14 + 1 / (m13 - c14))));
   return {
    thing6: c14,
    test6: e14,
    get6: (1 / (1 + Math.exp(-(p13 - 1.645 * e14)))),
    make6: (1 / (1 + Math.exp(-(p13 + 1.645 * e14)))),
    n: m13,
    z: p13,
    sd: w13,
    lo: (1 / (1 + Math.exp(-(p13 - 1.645 * w13)))),
    hi: (1 / (1 + Math.exp(-(p13 + 1.645 * w13)))),
    run6: thing13,
    check6: (1 / (1 + Math.exp(-(p13 - 1.645 * thing13)))),
    a7: (1 / (1 + Math.exp(-(p13 + 1.645 * thing13)))),
    b7: stuff13
   };
  };
  const f14 = g14 => (g14 * 100).toFixed(1) + '%';
  const h14 = k13(n.max2);
  var i14 = {
   h6: {
    x: (y2 + 9).toFixed(1),
    y1: aa3(h14.lo).toFixed(1),
    y2: aa3(h14.hi).toFixed(1)
   },
   c7: 'z = ' + this.val5(h14.z, 2) + ' ± 1.645 × ' + h14.sd.toFixed(3),
   d7: 'formula, days independent: ' + f14(h14.lo) + ' to ' + f14(h14.hi) + ' (width ' + ((h14.hi - h14.lo) * 100).toFixed(1) + ' points)',
   e7: 'with the number of injury days fixed (' + h14.thing6 + ' of ' + h14.n + '): variance of z smaller by 1/' + h14.thing6 + ' + 1/' + (h14.n - h14.thing6) + ', so z = ' + this.val5(h14.z, 2) + ' ± 1.645 × ' + h14.test6.toFixed(3) + ' · ' + f14(h14.get6) + ' to ' + f14(h14.make6) + ' (width ' + ((h14.make6 - h14.get6) * 100).toFixed(1) + ' points)',
   f7: 'the "days independent" interval moved to the scale of all usable days (add ln f to z; the uncertainty of f itself is left out): ' + ((1 / (1 + Math.exp(-(h14.z - 1.645 * h14.sd + Math.log(STUDY.sample.healthy / STUDY.sample.healthyAll))))) * 100).toFixed(2) + '% to ' + ((1 / (1 + Math.exp(-(h14.z + 1.645 * h14.sd + Math.log(STUDY.sample.healthy / STUDY.sample.healthyAll))))) * 100).toFixed(2) + '%',
   g7: 'formula, runners independent: z = ' + this.val5(h14.z, 2) + ' ± 1.645 × ' + h14.run6.toFixed(3) + ' · ' + f14(h14.check6) + ' to ' + f14(h14.a7) + ' (width ' + ((h14.a7 - h14.check6) * 100).toFixed(1) + ' points)',
   num5: h14.b7.map((j14, k14) => ({
    name: val5[k14],
    text: 'days independent ' + j14.cnt2.toFixed(3) + ' · runners independent ' + j14.stuff6.toFixed(3) + ' · ratio ' + (j14.stuff6 / j14.cnt2).toFixed(2)
   })),
   rows: [100, 200, RECORDS.length].map(m14 => {
    var n14 = k13(m14),
     p14 = q14 => {
      var r14 = s8[t8(m14, q14)];
      if (!r14 || r14.c4.length < 50) return 'not run';
      const s14 = bb8(r14.c4);
      return ((s14[1] - s14[0]) * 100).toFixed(1);
     };
    return {
     n: 'n = ' + m14,
     h7: ((n14.hi - n14.lo) * 100).toFixed(1),
     stuff6: ((n14.a7 - n14.check6) * 100).toFixed(1),
     k7: p14('day'),
     m7: p14('run'),
     n7: (n14.sd * Math.sqrt(m14)).toFixed(2)
    };
   })
  };
  var t14 = this.theory(n.exLam, this.func2(n.exN));
  var u14 = r9.res3,
   v14 = 1 / t14.L,
   w14 = 2 / t14.L,
   x14 = 2 / t14.temp3[1];
  if (!this.p7) {
   const y14 = this.theory(0, RECORDS.length),
    z14 = this.test2(),
    num14 = RECORDS.length,
    max14 = 2 / y14.L,
    min14 = 2 / y14.temp3[1];
   var temp14 = tmp14 => {
    let data14 = [0, 0, 0, 0, 0],
     arr14 = 0,
     list14 = this.s3(data14, arr14, num14, 0),
     val14 = 0,
     res14 = list14 - y14.min3,
     sum14 = Infinity,
     cnt14 = 0,
     total14 = 0;
    for (let obj14 = 0; obj14 < 1500; obj14 += 1) {
     const item14 = [0, 0, 0, 0, 0];
     let str14 = 0;
     for (let flag14 = 0; flag14 < num14; flag14 += 1) {
      const idx14 = z14.run2[flag14];
      let aa14 = arr14;
      for (let bb14 = 0; bb14 < 5; bb14 += 1) aa14 += data14[bb14] * idx14[bb14];
      const xx14 = (1 / (1 + Math.exp(-aa14))) - z14.y[flag14];
      for (let yy14 = 0; yy14 < 5; yy14 += 1) item14[yy14] += xx14 * idx14[yy14];
      str14 += xx14;
     }
     {
      const thing14 = item14.map(stuff14 => stuff14 / num14).concat([str14 / num14]);
      const foo14 = thing14.reduce((test14, a15) => test14 + a15 * a15, 0),
       b15 = thing14.reduce((c15, d15, e15) => c15 + d15 * y14.x3[e15].reduce((f15, g15, h15) => f15 + g15 * thing14[h15], 0), 0);
      const i15 = 2 * foo14 / b15;
      if (obj14 === 0) cnt14 = i15;
      if (res14 > 1e-10) {
       sum14 = Math.min(sum14, i15);
       total14 += 1;
      }
     }
     data14 = data14.map((j15, k15) => j15 - tmp14 * item14[k15] / num14);
     arr14 -= tmp14 * str14 / num14;
     const m15 = this.s3(data14, arr14, num14, 0);
     res14 = m15 - y14.min3;
     if (m15 > list14 && res14 > 1e-10) val14 += 1;
     list14 = m15;
    }
    return {
     a4: tmp14,
     q7: val14,
     ok: res14 < 1e-9,
     r7: sum14,
     s7: cnt14,
     t7: total14
    };
   };
   var n15 = [1, 2, 3, 4, 5, 6].map(p15 => temp14(max14 + (min14 - max14) * p15 / 7)),
    q15 = temp14(min14 * 1.01),
    r15 = temp14(min14 * 0.99);
   const s15 = z14.run2.map(t15 => t15.concat([1]));
   const u15 = [0, 0, 0, 0, 0, 0];
   let v15 = 1;
   s15.forEach((w15, x15) => {
    let y15 = 0;
    for (let z15 = 0; z15 < 6; z15 += 1) y15 += y14.num3[z15] * w15[z15];
    const num15 = (1 / (1 + Math.exp(-y15))) - z14.y[x15];
    for (let max15 = 0; max15 < 6; max15 += 1) u15[max15] += num15 * w15[max15] / num14;
    var min15 = (1 / (1 + Math.exp(- -(Math.abs(y15) + Math.hypot(...w15)))));
    v15 = Math.min(v15, min15 * (1 - min15));
   });
   var temp15 = [1, 1, 1, 1, 1, 1];
   for (let tmp15 = 0; tmp15 < 500; tmp15 += 1) {
    const data15 = y14.max3.map(arr15 => arr15.reduce((list15, val15, res15) => list15 + val15 * temp15[res15], 0));
    const sum15 = Math.hypot(...data15);
    temp15 = data15.map(cnt15 => cnt15 / sum15);
   }
   var total15 = 2 / temp15.reduce((obj15, item15, str15) => obj15 + item15 * y14.x3[str15].reduce((flag15, idx15, aa15) => flag15 + idx15 * temp15[aa15], 0), 0);
   const bb15 = Math.hypot(...y14.num3);
   let xx15 = 1;
   s15.forEach(yy15 => {
    var thing15 = 0;
    for (let stuff15 = 0; stuff15 < 6; stuff15 += 1) thing15 += y14.num3[stuff15] * yy15[stuff15];
    const foo15 = (1 / (1 + Math.exp(- -(Math.abs(thing15) + bb15 * Math.hypot(...yy15)))));
    xx15 = Math.min(xx15, foo15 * (1 - foo15));
   });
   this.p7 = {
    lo: max14,
    hi: min14,
    u7: n15,
    v7: q15,
    w7: r15,
    x7: Math.hypot(...u15),
    y7: v15,
    z7: v15 * y14.y3,
    num7: bb15,
    max7: xx15 * y14.y3,
    min7: y14.L,
    temp7: total15
   };
  }
  const test15 = this.p7;
  var a16 = r9.val3.map(b16 => Math.max(b16 - t14.min3, 0));
  const c16 = t14.num3.reduce((d16, e16) => d16 + e16 * e16, 0);
  const f16 = g16 => Math.max(-14, Math.min(0.5, Math.log10(g16 > 0 ? g16 : 1e-17)));
  var h16 = i16 => 52 + i16 / 300 * 468,
   j16 = k16 => 272 - (f16(k16) + 14) / 14.5 * 252;
  var m16 = '',
   n16 = '';
  for (let p16 = 0; p16 <= 300; p16 += 1) m16 += (p16 ? ' L' : 'M') + h16(p16).toFixed(1) + ' ' + j16(a16[p16]).toFixed(1);
  const q16 = u14 <= v14 * (1 + 1e-9);
  var r16 = 0;
  for (let s16 = 1; s16 <= 300; s16 += 1) if (r9.val3[s16] > r9.val3[s16 - 1] && a16[s16] > 1e-10) r16 += 1;
  var t16 = true;
  if (q16) for (let u16 = 1; u16 <= 300; u16 += 1) {
   const v16 = c16 / (2 * u14 * u16);
   n16 += (u16 > 1 ? ' L' : 'M') + h16(u16).toFixed(1) + ' ' + j16(v16).toFixed(1);
   if (a16[u16] > v16 * (1 + 1e-9)) t16 = false;
  }
  const w16 = u14 >= x14;
  var x16 = a16[300] > 1e-8 && a16[300] >= a16[280] * 0.999;
  var y16 = Math.max(Math.abs(1 - u14 * t14.temp3[0]), Math.abs(1 - u14 * t14.temp3[1]));
  let z16 = -1;
  for (let num16 = 300; num16 >= 30; num16 -= 1) if (a16[num16] > 1e-11) {
   z16 = num16;
   break;
  }
  var max16 = z16 - 20;
  var min16 = z16 > 30 && a16[max16] > 0 && !x16 ? Math.pow(a16[z16] / a16[max16], 1 / 20) : null;
  var temp16 = tmp16 => tmp16 < 1e-15 ? 'below 1e-15' : tmp16.toExponential(1);
  const data16 = {
   L: t14.L.toFixed(3),
   tmp7: v14.toFixed(2),
   temp3: t14.temp3[0].toFixed(3) + ' and ' + t14.temp3[1].toFixed(3),
   data7: x14.toFixed(2),
   arr7: String(u14),
   list7: w14.toFixed(2),
   y3: this.theory(0, RECORDS.length).y3.toFixed(3),
   s7: test15.u7[0].s7.toFixed(2),
   val7: String(test15.u7[0].t7),
   res7: test15.u7[0].r7.toFixed(2),
   h0: test15.u7[0].a4.toFixed(2),
   temp7: test15.temp7.toFixed(2),
   sum7: 'smallest eigenvalue of X̃ᵀX̃/n for the records chosen with the slider: ' + t14.y3.toFixed(3) + (t14.y3 > 1e-6 ? ' (above 0, so the columns are independent and a minimum, if there is one, is unique)' : ' (0: the columns are not independent)'),
   cnt7: 'r = |w₀ − w*| = ' + test15.num7.toFixed(2) + ' · lower bound for the curvature on that ball, m = ' + test15.max7.toExponential(1) + ' · with h = 1/L each step multiplies the gap by at most 1 − m/L = 1 − ' + (test15.max7 / test15.min7).toExponential(1) + ' · measured factor near the end with h = 0.15: about 0.971',
   total7: 'squared distance from the start to the minimum, |w₀ − w*|² = ' + c16.toFixed(3),
   obj7: 'R = 1 · smallest p(1 − p) any record can have inside the ball: ' + test15.y7.toExponential(2) + ' · m = that × ' + this.theory(0, RECORDS.length).y3.toFixed(3) + ' = ' + test15.z7.toExponential(2) + ' · mR/2 = ' + (test15.z7 / 2).toExponential(2) + ' · slope at the Newton point δ = ' + test15.x7.toExponential(1),
   item7: q16 ? 'h is at most 1/L. Results 0 and 1 apply: the loss goes down at every step, and Result 1 bounds how far it still has to go.' : u14 < w14 ? 'h is between 1/L and 2/L. The bound of Result 1 is not available, but Result 0 still forces the loss down at every step.' : w16 ? 'h is above 2/μ_max. Result 2 says the weights cannot settle at the answer.' : 'h is between 2/L and 2/μ_max. Neither Result 0 nor Result 1 covers this window; Result 2 only says that convergence is possible once the weights are close.',
   str7: 'Steps at which the loss went up (while still more than 1e-10 above the minimum): ' + r16 + ' of 300.' + (u14 < w14 && r16 > 0 ? ' Result 0 says this cannot happen, so this would mean a mistake.' : ''),
   window: 'Base settings (λ = 0, all records). The window runs from 2/L = ' + test15.lo.toFixed(2) + ' to 2/μ_max = ' + test15.hi.toFixed(2) + '. Six step sizes inside it, each for 1500 steps from w = 0. "Converged" means the loss is within 1e-9 of its minimum at the end. The other numbers are counted only while the loss is still more than 1e-10 above the minimum, because after that every difference is rounding noise. For each: did it converge, how many steps that took, at how many of them the loss went up, and the smallest value of 2|g|²/(gᵀH(0)g) among them. ' + test15.u7.map(arr16 => 'h = ' + arr16.a4.toFixed(2) + ': ' + (arr16.ok ? 'converged' : 'did not converge') + ', ' + arr16.t7 + ' steps, ' + arr16.q7 + ', ' + arr16.r7.toFixed(2)).join(' · ') + '. At the start that value is ' + test15.u7[0].s7.toFixed(2) + '. Just below the end, h = ' + test15.w7.a4.toFixed(2) + ': ' + (test15.w7.ok ? 'converged' : 'not within 1e-9 after 1500 steps') + '. Just above, h = ' + test15.v7.a4.toFixed(2) + ': ' + (test15.v7.ok ? 'converged' : 'did not converge') + '.',
   flag7: x16 ? 'In the experiment the loss stopped going down before reaching the minimum.' : a16[300] < 1e-9 ? 'In the experiment the loss reached the minimum (remaining gap ' + temp16(a16[300]) + ').' : 'In the experiment the loss is still going down after 300 steps (gap ' + temp16(a16[300]) + ').',
   idx7: w16 === x16 ? 'Theory and experiment agree.' : 'Theory and experiment disagree here. Result 2 only describes what happens close to the answer, so this is a case where that is not enough.',
   func7: m16,
   bound: n16,
   calc7: q16,
   tmp3: t14.tmp3.map((list16, val16) => ({
    x: h16(val16).toFixed(1),
    y: j16(list16).toFixed(1)
   })),
   func5: [0, -4, -8, -12].map(res16 => ({
    y: j16(Math.pow(10, res16)).toFixed(1),
    func4: (j16(Math.pow(10, res16)) + 4).toFixed(1),
    label: res16 === 0 ? '1' : '10^' + this.val5(res16, 0)
   })),
   idx5: [0, 100, 200, 300].map(sum16 => ({
    x: h16(sum16).toFixed(1),
    label: String(sum16)
   })),
   alt: 'Gap between the loss and its minimum against the number of steps, on a logarithmic scale.',
   doIt7: q16 ? t16 ? 'The loss stays under the bound of Result 1 at all 300 steps.' : 'The loss goes above the bound of Result 1 at some step. This should not happen and would mean a mistake.' : 'The bound of Result 1 is not drawn because h is larger than 1/L.',
   rate: min16 === null ? x16 ? 'Factor per step near the end: none, because the loss is not going down.' : 'Factor per step near the end: it reached rounding error too quickly to measure.' : 'Factor per step near the end · measured ' + min16.toFixed(4) + ' · predicted max|1 − hμ|² = ' + (y16 * y16).toFixed(4),
   stuff7: 'Gap at the start and after each step of the second method: ' + t14.tmp3.map(temp16).join(', ') + ' (the gap is measured from the smallest value Newton reaches, so the last entries are 0 by definition)'
  };
  var {
   thing7: cnt16,
   test7: total16,
   get7: obj16
  } = (() => {
   const item16 = this.stuff4(),
    str16 = this.b5(n.data2),
    flag16 = str16.length - 1;
   var idx16 = str16[Math.min(n.arr2, flag16)],
    aa16 = idx16.d5;
   var bb16 = item16.map(xx16 => this.thing4(aa16, xx16));
   var yy16 = item16.map((thing16, stuff16) => bb16[stuff16].out >= 0.5 === (thing16[2] === 1));
   var foo16 = yy16.filter(Boolean).length;
   const test16 = a17 => 52 + a17 / flag16 * (504 - 52),
    b17 = c17 => 232 - Math.min(0.8, c17) / 0.8 * (232 - 20);
   let d17 = '';
   for (let e17 = 0; e17 <= Math.min(n.arr2, flag16); e17 += 1) d17 += (e17 ? ' L' : 'M') + test16(e17).toFixed(1) + ' ' + b17(str16[e17].loss).toFixed(1);
   const f17 = this.p5(aa16[6], aa16[7], aa16[8], -0.4, 1.4, -0.4, 1.4);
   const g17 = h17 => this.val5(h17, 3),
    i17 = j17 => this.val5(j17, 2);
   var k17 = item16[n.val2],
    m17 = bb16[n.val2];
   var n17 = m17.out - k17[2],
    p17 = n17 * aa16[6],
    q17 = p17 * m17.y1 * (1 - m17.y1);
   var r17 = this.check4(aa16);
   let s17 = 0;
   for (let t17 = 0; t17 < 9; t17 += 1) {
    const u17 = aa16.slice(),
     v17 = aa16.slice();
    u17[t17] += 1e-5;
    v17[t17] -= 1e-5;
    s17 = Math.max(s17, Math.abs((this.run4(u17) - this.run4(v17)) / 2e-5 - r17[t17]));
   }
   var w17 = n.data2 === 'eq',
    x17 = n.arr2 >= flag16;
   var y17 = (z17, num17) => {
    const max17 = n.data2 === z17;
    return {
     label: num17,
     on: max17,
     d4: () => {
      clearInterval(this.q3);
      this.res({
       data2: z17,
       arr2: 0,
       list2: false
      });
     },
     e4: max17 ? '#FFFFFF' : '#DDDDDD',
     sum5: '#000000',
     f4: max17 ? '#000000' : '#999999',
     g4: max17 ? 'underline' : 'none',
     h4: max17 ? 700 : 400
    };
   };
   var min17 = temp17 => {
    const tmp17 = n.val2 === temp17;
    return {
     label: '(' + item16[temp17][0] + ', ' + item16[temp17][1] + ')',
     on: tmp17,
     d4: () => this.res({
      val2: temp17
     }),
     e4: tmp17 ? '#FFFFFF' : '#DDDDDD',
     sum5: '#000000',
     f4: tmp17 ? '#000000' : '#999999',
     g4: tmp17 ? 'underline' : 'none',
     h4: tmp17 ? 700 : 400
    };
   };
   var data17 = this.b5('a')[this.b5('a').length - 1].d5;
   var arr17 = [data17[3], data17[4], data17[5], data17[0], data17[1], data17[2], data17[7], data17[6], data17[8]];
   const list17 = data17.map((val17, res17) => (val17 + arr17[res17]) / 2);
   var sum17 = {
    check5: [y17('a', 'Start A'), y17('b', 'Start B'), y17('c', 'Start C'), y17('eq', 'All weights equal')],
    a6: n.list2 ? 'Training…' : x17 ? 'Train again' : 'Train the network',
    log: 'step ' + String(Math.min(n.arr2, flag16) * 8).padStart(4, '0') + ' / 1200 · loss ' + idx16.loss.toFixed(4) + ' · ' + foo16 + ' of 4 correct' + (x17 ? ' · done' : n.list2 ? '' : ' · waiting'),
    make7: d17,
    run7: {
     x: test16(Math.min(n.arr2, flag16)).toFixed(1),
     y: b17(idx16.loss).toFixed(1)
    },
    func5: [0, 0.2, 0.4, 0.6, 0.8].map(cnt17 => ({
     y: b17(cnt17).toFixed(1),
     func4: (b17(cnt17) + 4).toFixed(1),
     label: cnt17.toFixed(1),
     stroke: '#CCCCCC'
    })),
    idx5: [0, 50, 100, 150].map(total17 => ({
     x: test16(total17).toFixed(1),
     label: String(total17 * 8)
    })),
    line: f17 ? {
     show: true,
     x1: p12(f17[0][0]).toFixed(1),
     y1: r12(f17[0][1]).toFixed(1),
     x2: p12(f17[1][0]).toFixed(1),
     y2: r12(f17[1][1]).toFixed(1)
    } : {
     show: false,
     x1: 0,
     y1: 0,
     x2: 0,
     y2: 0
    },
    stuff3: item16.map((obj17, item17) => ({
     x: p12(bb16[item17].y1).toFixed(1),
     y: r12(bb16[item17].y2).toFixed(1),
     fill: obj17[2] ? '#CC0000' : '#FFFFFF',
     total6: yy16[item17] ? '#006400' : '#800080'
    })),
    rows: item16.map((str17, flag17) => ({
     text: '(' + str17[0] + ', ' + str17[1] + ') → y = (' + bb16[flag17].y1.toFixed(2) + ', ' + bb16[flag17].y2.toFixed(2) + ') → out ' + bb16[flag17].out.toFixed(3) + ' · ' + (str17[2] ? 'risky' : 'safe') + (yy16[flag17] ? '' : ' · wrong')
    })),
    sum6: 'hidden 1: (w₁, w₂, b₁) = (' + [aa16[0], aa16[1], aa16[2]].map(i17).join(', ') + ')',
    cnt6: 'hidden 2: (w₃, w₄, b₂) = (' + [aa16[3], aa16[4], aa16[5]].map(i17).join(', ') + ')',
    check7: 'output:   (w₅, w₆, b₃) = (' + [aa16[6], aa16[7], aa16[8]].map(i17).join(', ') + ')',
    z4: !x17 && n.arr2 === 0 ? 'Nobody gave this network the new coordinates. Press the button and it has to find them from the four cases alone.' : foo16 === 4 ? 'All four cases are right. The network found its own change of coordinates: the two risky cases sit on one side of the line and the two safe cases on the other.' : w17 ? 'The two hidden units are still identical: y₁ = y₂ for every case, at every step. The network behaves like a network with one hidden unit and cannot get past 3 of 4.' : x17 ? 'After 1200 steps the loss is ' + idx16.loss.toFixed(2) + ' and hardly changing, with ' + (4 - foo16) + ' of 4 cases wrong. The table in Step 5 follows this start for 100000 steps to see where it is heading.' : 'Still training.',
    a8: 'largest |y₁ − y₂| over the four cases: ' + Math.max(...bb16.map(idx17 => Math.abs(idx17.y1 - idx17.y2))).toExponential(1),
    b8: [0, 1, 2, 3].map(min17),
    c8: 'z₁ = w₁x₁ + w₂x₂ + b₁ = ' + g17(m17.test4) + '   y₁ = σ(z₁) = ' + m17.y1.toFixed(3),
    d8: 'z₂ = w₃x₁ + w₄x₂ + b₂ = ' + g17(m17.get4) + '   y₂ = σ(z₂) = ' + m17.y2.toFixed(3),
    e8: 'z₃ = w₅y₁ + w₆y₂ + b₃ = ' + g17(m17.make4) + '   out = σ(z₃) = ' + m17.out.toFixed(3) + '   target t = ' + k17[2],
    f8: '∂ℓ/∂z₃ = out − t = ' + g17(n17),
    g8: '∂ℓ/∂w₅ = (∂ℓ/∂z₃) · y₁ = ' + g17(n17) + ' × ' + m17.y1.toFixed(3) + ' = ' + g17(n17 * m17.y1),
    h8: '∂ℓ/∂y₁ = (∂ℓ/∂z₃) · w₅ = ' + g17(n17) + ' × ' + g17(aa16[6]) + ' = ' + g17(p17),
    k8: '∂ℓ/∂z₁ = (∂ℓ/∂y₁) · y₁(1 − y₁) = ' + g17(p17) + ' × ' + (m17.y1 * (1 - m17.y1)).toFixed(3) + ' = ' + g17(q17),
    m8: '∂ℓ/∂w₁ = (∂ℓ/∂z₁) · x₁ = ' + g17(q17) + ' × ' + k17[0] + ' = ' + g17(q17 * k17[0]),
    long: (n.tmp2 === 'network' ? [['a', 'Start A', 0, '0'], ['b', 'Start B', 0, '0'], ['c', 'Start C', Math.log(2) / 2, '(ln 2)/2 = 0.3466'], ['eq', 'All weights equal', (3 * Math.log(3) - 2 * Math.log(2)) / 4, '(3 ln 3 − 2 ln 2)/4 = 0.4774']] : []).map(aa17 => {
     const bb17 = this.e5(aa17[0]);
     return {
      text: aa17[1] + ' · J after 1200 steps ' + bb17.h5.g5.toFixed(4) + ' · after 100000 steps ' + bb17.g5.toFixed(5) + ' · heading for ' + aa17[3] + ' · slope size ' + bb17.slope.toExponential(1) + ' · size of the weights ' + bb17.h5.size.toFixed(1) + ' → ' + bb17.size.toFixed(1) + ' · outputs ' + bb17.k5.map(xx17 => xx17.toFixed(3)).join(', ')
     };
    }),
    check: 'all 9 slopes, chain rule against (J(θ + ε) − J(θ − ε)) / 2ε, where θ is one of the nine weights with ε = 10⁻⁵: largest difference ' + s17.toExponential(1),
    conv: 'J(P) = ' + this.run4(data17).toFixed(4) + '   J(Q) = ' + this.run4(arr17).toFixed(4) + '   J(halfway) = ' + this.run4(list17).toFixed(4),
    n8: this.run4(list17) > (this.run4(data17) + this.run4(arr17)) / 2 ? 'The loss halfway between is higher than the average of the two ends, which a convex function never allows. So this loss is not convex.' : 'Here the halfway point is not higher, so this pair does not show it.'
   };
   const yy17 = n.stW / 2;
   var thing17 = stuff17 => 52 + (stuff17 + 6) / 12 * (504 - 52),
    foo17 = test17 => 232 - Math.min(3, test17) / 3 * (232 - 20);
   var a18 = '';
   for (let b18 = 0; b18 <= 72; b18 += 1) {
    const c18 = -6 + 12 * b18 / 72;
    a18 += (b18 ? ' L' : 'M') + thing17(c18).toFixed(1) + ' ' + foo17(-Math.log((1 / (1 + Math.exp(-c18))))).toFixed(1);
   }
   var d18 = {
    z6: 'w = ' + this.val5(yy17, 1),
    calc2: a18,
    step: 'M' + thing17(-6).toFixed(1) + ' ' + foo17(1).toFixed(1) + ' L' + thing17(0).toFixed(1) + ' ' + foo17(1).toFixed(1) + ' M' + thing17(0).toFixed(1) + ' ' + foo17(0).toFixed(1) + ' L' + thing17(6).toFixed(1) + ' ' + foo17(0).toFixed(1),
    x: thing17(yy17).toFixed(1),
    p8: foo17(-Math.log((1 / (1 + Math.exp(-yy17))))).toFixed(1),
    q8: foo17(yy17 < 0 ? 1 : 0).toFixed(1),
    func5: [0, 1, 2, 3].map(e18 => ({
     y: foo17(e18).toFixed(1),
     func4: (foo17(e18) + 4).toFixed(1),
     label: String(e18),
     stroke: '#CCCCCC'
    })),
    idx5: [-6, -3, 0, 3, 6].map(f18 => ({
     x: thing17(f18).toFixed(1),
     label: this.val5(f18, 0)
    })),
    log: 'slope of the loss at this w · step unit: 0 · S-curve unit: ' + this.val5(-(1 - (1 / (1 + Math.exp(-yy17)))), 3),
    make: yy17 < 0 ? 'The step unit is wrong here (it outputs 0, the target is 1), but its slope is 0, so the update w − h·0 does not move. The S-curve unit has a slope and moves right.' : 'Here both units are right. To the left of 0 the step unit is wrong and still has slope 0.'
   };
   const g18 = n.vnK;
   var h18 = i18 => 52 + (i18 - 1) / 11 * (504 - 52),
    j18 = k18 => 232 - (k18 + 8) / 8 * (232 - 20);
   var m18 = {
    r8: g18 + (g18 === 1 ? ' layer' : ' layers'),
    b6: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n18, p18) => (p18 ? ' L' : 'M') + h18(n18).toFixed(1) + ' ' + j18(Math.max(-8, n18 * Math.log10(0.25))).toFixed(1)).join(''),
    flat: 'M' + h18(1).toFixed(1) + ' ' + j18(0).toFixed(1) + ' L' + h18(12).toFixed(1) + ' ' + j18(0).toFixed(1),
    x: h18(g18).toFixed(1),
    y: j18(Math.max(-8, g18 * Math.log10(0.25))).toFixed(1),
    cnt5: j18(0).toFixed(1),
    func5: [0, -2, -4, -6, -8].map(q18 => ({
     y: j18(q18).toFixed(1),
     func4: (j18(q18) + 4).toFixed(1),
     label: q18 === 0 ? '1' : '10^' + this.val5(q18, 0),
     stroke: '#CCCCCC'
    })),
    idx5: [1, 4, 8, 12].map(r18 => ({
     x: h18(r18).toFixed(1),
     label: String(r18)
    })),
    log: 'after ' + g18 + (g18 === 1 ? ' layer' : ' layers') + ' with |w| = 1 · S-curve: at most (1/4)^' + g18 + ' = ' + Math.pow(0.25, g18).toExponential(1) + ' · ReLU on its active side: 1'
   };
   return {
    thing7: sum17,
    test7: d18,
    get7: m18
   };
  })();
  const s18 = STUDY.sample,
   t18 = s18.healthy / s18.healthyAll,
   u18 = Math.log(t18);
  var v18 = p.b + p.idx2 * p5.check2[4] + p.total2.reduce((w18, x18, y18) => w18 + x18.w * p5.check2[y18], 0);
  const z18 = (1 / (1 + Math.exp(-(tmp + u18)))),
   num18 = (1 / (1 + Math.exp(-(v18 + u18))));
  var max18 = {
   sample: s18.injuries + ' injury days + ' + s18.healthy + ' healthy days = ' + s18.n + ' records (' + (s18.injuries / s18.n * 100).toFixed(0) + '% injuries)',
   s8: s18.injuries + ' injury days + ' + s18.healthyAll + ' healthy days (' + (s18.injuries / (s18.injuries + s18.healthyAll) * 100).toFixed(2) + '% injuries)',
   shift: 'f = ' + s18.healthy + ' / ' + s18.healthyAll + ' = ' + t18.toFixed(4) + ' · ln f = ' + this.val5(u18, 3),
   c7: 'z in the full data = ' + this.val5(tmp, 2) + ' + (' + this.val5(u18, 3) + ') = ' + this.val5(tmp + u18, 2),
   d7: 'probability among all usable days = σ(' + this.val5(tmp + u18, 2) + ') = ' + (z18 * 100).toFixed(2) + '% (every factor at its average in the training sample, which is not a possible day because past injury is 0 or 1: ' + (num18 * 100).toFixed(2) + '%)',
   t8: 'odds against that average = e^(' + this.val5(tmp - v18, 2) + ') = ' + Math.exp(tmp - v18).toFixed(2) + ' times · the same in the sample and in the full data',
   obj2: 'In the training sample, where 1 record in 4 is an injury day. Among all ' + STUDY.events + ' usable days: ' + (z18 * 100).toFixed(2) + '%.'
  };
  var min18 = {
   load: 'one of the three that matter most',
   hard: 'riskier when the load is high',
   str: 'I did not make one',
   alt: 'I did not make one',
   prev: 'one of the three that matter most'
  };
  const temp18 = {
   load: 'Mileage load',
   hard: 'Hard mileage',
   str: 'Strength sessions',
   alt: 'Cross training',
   prev: 'Past injury'
  };
  var tmp18 = data18 => data18.lo > 0.005 || data18.hi < -0.005;
  var arr18 = list18 => !tmp18(list18) && (Math.abs(list18.lo) <= 0.005 || Math.abs(list18.hi) <= 0.005);
  var val18 = {
   head: STUDY.events + ' days of ' + STUDY.athletes + ' runners, ' + STUDY.injuries + ' injury days',
   rows: STUDY.factors.map((res18, sum18) => ({
    name: temp18[res18.name],
    u8: min18[res18.name],
    w: this.list5(res18.w, 3),
    t8: '× ' + Math.exp(res18.w).toFixed(2),
    range: this.val5(res18.lo, 2) + ' to ' + this.val5(res18.hi, 2),
    v8: STUDY.aucAlone[sum18].toFixed(2),
    w8: this.list5(list5[sum18], 3),
    x8: this.list5(res18.w / res18.sd * p5.a3[sum18], 3),
    z4: tmp18(res18) ? res18.w > 0 ? 'goes with higher risk' : 'goes with lower risk' : arr18(res18) ? 'borderline: the interval ends at 0.00' : 'not clear: the interval contains 0',
    e4: tmp18(res18) ? '#FFFFFF' : '#EEEEEE'
   })),
   product: 'weight ' + this.list5(STUDY.product.w, 3) + ' · interval ' + this.val5(STUDY.product.lo, 2) + ' to ' + this.val5(STUDY.product.hi, 2) + ' · area under the curve ' + STUDY.auc.toFixed(3) + ' without it, ' + STUDY.aucProduct.toFixed(3) + ' with it',
   y8: 'both on the same ' + STUDY.loadShort.events + ' days (' + STUDY.loadShort.injuries + ' injury days) · 11 weeks: weight ' + this.list5(STUDY.loadShort.long.w, 3) + ' (interval ' + this.val5(STUDY.loadShort.long.lo, 2) + ' to ' + this.val5(STUDY.loadShort.long.hi, 2) + '), area ' + STUDY.loadShort.long.auc.toFixed(2) + ' · 2 weeks: weight ' + this.list5(STUDY.loadShort.w, 3) + ' (interval ' + this.val5(STUDY.loadShort.lo, 2) + ' to ' + this.val5(STUDY.loadShort.hi, 2) + '), area ' + STUDY.loadShort.auc.toFixed(2),
   z8: 'e^' + (list5[4] / p5.a3[4]).toFixed(2) + ' = ' + Math.exp(list5[4] / p5.a3[4]).toFixed(1),
   num8: Math.max(...STUDY.factors.map((cnt18, total18) => Math.abs(cnt18.w / cnt18.sd * p5.a3[total18] - list5[total18]))).toFixed(3),
   max8: STUDY.aucLo.toFixed(2) + ' to ' + STUDY.aucHi.toFixed(2),
   paired: 'difference 11 weeks − 2 weeks, the same runners redrawn for both (200 draws) · weight: ' + this.list5(STUDY.paired.w, 3) + ', 90% interval ' + this.val5(STUDY.paired.wLo, 2) + ' to ' + this.val5(STUDY.paired.wHi, 2) + ' · area of the factor on its own, no model fitted: ' + this.list5(STUDY.paired.area, 3) + ', 90% interval ' + this.val5(STUDY.paired.areaLo, 3) + ' to ' + this.val5(STUDY.paired.areaHi, 3),
   min8: (() => {
    const obj18 = STUDY.keepTable,
     item18 = str18 => obj18[str18][0] / obj18[str18][1],
     flag18 = (idx18, aa18) => idx18 + ' ' + obj18[aa18][0] + ' of ' + obj18[aa18][1] + ' = ' + item18(aa18).toFixed(2);
    const bb18 = item18('10') / item18('00'),
     xx18 = item18('11') / item18('01');
    return {
     rows: [{
      text: flag18('injury day, no past injury: kept', '10')
     }, {
      text: flag18('injury day, past injury: kept', '11')
     }, {
      text: flag18('healthy day, no past injury: kept', '00')
     }, {
      text: flag18('healthy day, past injury: kept', '01')
     }],
     temp8: 's₁/s₀ without past injury = ' + bb18.toFixed(2) + ' · with past injury = ' + xx18.toFixed(2) + ' · shift of the past-injury weight caused by the rule: ln(' + xx18.toFixed(2) + '/' + bb18.toFixed(2) + ') = ' + this.val5(Math.log(xx18 / bb18), 2) + ' · its standard error, days treated as independent: √((1/43 − 1/76) + (1/152 − 1/499) + (1/10570 − 1/15468) + (1/11278 − 1/26755)) = ' + Math.sqrt(1 / obj18['10'][0] - 1 / obj18['10'][1] + 1 / obj18['11'][0] - 1 / obj18['11'][1] + 1 / obj18['00'][0] - 1 / obj18['00'][1] + 1 / obj18['01'][0] - 1 / obj18['01'][1]).toFixed(2) + ' · the fitted weight per unit is ' + (list5[4] / p5.a3[4]).toFixed(2)
    };
   })(),
   tmp8: STUDY.auc.toFixed(2),
   right: (STUDY.top10.right * 100).toFixed(1) + '%',
   found: (STUDY.top10.found * 100).toFixed(0) + '%'
  };
  const yy18 = 'These are the ' + data4.length + ' records the weights were trained on, scored with the weights in use right now. Scored on runners a model never saw (models fitted on all ' + STUDY.events + ' days with whole runners held out in turn, not the 780-record model of this page), the area under the curve is ' + STUDY.auc.toFixed(2) + ' (90% interval ' + STUDY.aucLo.toFixed(2) + ' to ' + STUDY.aucHi.toFixed(2) + ', from drawing whole runners again with the held-out scores kept as they are; the models are not refitted, so this covers the choice of test runners only). The area under the curve is the chance that a randomly chosen injury day gets a higher prediction than a randomly chosen healthy day, ties counting half: 0.5 is guessing and 1 is perfect. Sampling leaves it alone for two reasons: it depends only on the order of the predictions, which the shift of b does not change, and it looks at injury days and healthy days separately, and dropping healthy days at random does not change which kinds of healthy day there are. That is true on average; any one sample differs by noise.';
  const thing18 = this.tmp5(),
   stuff18 = s18.injuries;
  const foo18 = test18 => 52 + (test18 - 1) / 9 * (504 - 52);
  const a19 = b19 => 232 - (Math.max(-0.4, Math.min(1.2, b19)) + 0.4) / 1.6 * (232 - 20);
  const c19 = d19 => thing18[2].b + Math.log(3 / d19);
  const e19 = Math.floor(Math.min(...thing18.map(f19 => f19.b)) - 0.3),
   g19 = Math.ceil(Math.max(...thing18.map(h19 => h19.b)) + 0.3);
  const i19 = j19 => 232 - (j19 - e19) / (g19 - e19) * (232 - 20);
  var k19 = m19 => m19 * stuff18 / s18.healthyAll;
  var n19 = p.total2.map((p19, q19) => (n[p19.id] - p5.check2[q19]) / p5.a3[q19]).concat([(temp - p5.check2[4]) / p5.a3[4]]);
  var r19 = thing18.map((s19, t19) => (1 / (1 + Math.exp(-(s19.b + s19.w.reduce((g, h, i) => g + h * n19[i], 0) + Math.log(k19(t19 + 1)))))));
  const u19 = thing18.map(v19 => (1 / (1 + Math.exp(-(v19.b + v19.w.reduce((j, k, m) => j + k * n19[m], 0))))));
  var w19 = n.ratK,
   x19 = thing18[w19 - 1];
  const y19 = Math.max(...[0, 1, 2, 3, 4].map(z19 => Math.max(...thing18.map(num19 => num19.w[z19])) - Math.min(...thing18.map(max19 => max19.w[z19]))));
  const min19 = [0, 1, 2, 3, 4].map(temp19 => ({
   move: thing18[9].w[temp19] - thing18[0].w[temp19],
   data8: thing18[0].num5[temp19],
   arr8: thing18[9].num5[temp19]
  }));
  var tmp19 = [0, 1, 2, 3, 4].map(data19 => thing18[9].w[data19] - thing18[0].w[data19]),
   arr19 = thing18[0].max5.map((list19, val19) => list19.map((res19, sum19) => res19 - thing18[9].max5[val19][sum19]));
  var cnt19 = (() => {
   const total19 = this.u3(arr19.map(obj19 => obj19.slice()), tmp19);
   return tmp19.reduce((item19, str19, flag19) => item19 + str19 * total19[flag19], 0);
  })();
  const idx19 = min19.map(aa19 => aa19.move / Math.sqrt(Math.max(1e-12, aa19.data8 * aa19.data8 - aa19.arr8 * aa19.arr8)));
  const bb19 = {
   r8: w19 + (w19 === 1 ? ' healthy day' : ' healthy days') + ' per injury day',
   s6: x9.map((xx19, yy19) => ({
    d: thing18.map((thing19, stuff19) => (stuff19 ? ' L' : 'M') + foo18(stuff19 + 1).toFixed(1) + ' ' + a19(thing19.w[yy19]).toFixed(1)).join(''),
    color: xx19[0],
    run5: xx19[1],
    label: xx19[2],
    n6: (a19(thing18[9].w[yy19]) + 4).toFixed(1)
   })),
   list8: [-0.4, 0, 0.4, 0.8, 1.2].map(foo19 => ({
    y: a19(foo19).toFixed(1),
    func4: (a19(foo19) + 4).toFixed(1),
    label: this.val5(foo19, 1),
    stroke: foo19 === 0 ? '#666666' : '#CCCCCC'
   })),
   idx5: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(test19 => ({
    x: foo18(test19).toFixed(1),
    label: String(test19)
   })),
   x: foo18(w19).toFixed(1),
   val8: thing18.map((a20, b20) => ({
    x: foo18(b20 + 1).toFixed(1),
    y: i19(a20.b).toFixed(1)
   })),
   res8: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((c20, d20) => (d20 ? ' L' : 'M') + foo18(c20).toFixed(1) + ' ' + i19(c19(c20)).toFixed(1)).join(''),
   sum8: (() => {
    const e20 = [];
    for (let f20 = e19; f20 <= g19; f20 += 1) e20.push({
     y: i19(f20).toFixed(1),
     func4: (i19(f20) + 4).toFixed(1),
     label: this.val5(f20, 0)
    });
    return e20;
   })(),
   now: 'k = ' + w19 + ' · ' + stuff18 * (w19 + 1) + ' records · b = ' + this.val5(x19.b, 3) + ' · predicted b₃ + ln(3/' + w19 + ') = ' + this.val5(c19(w19), 3),
   cnt8: 'weights per standard deviation: ' + x19.w.map(g20 => this.list5(g20, 3)).join('  '),
   total8: 'my record · in this sample ' + (u19[w19 - 1] * 100).toFixed(1) + '% · moved back to the full data ' + (r19[w19 - 1] * 100).toFixed(2) + '%',
   summary: 'From k = 1 to k = 10 the constant b moves by ' + Math.abs(thing18[9].b - thing18[0].b).toFixed(2) + ' (ln 10 = ' + Math.log(10).toFixed(2) + '), while the largest spread of any weight over the ten fits (largest minus smallest) is ' + y19.toFixed(2) + '. The probability of my record inside the sample runs from ' + (Math.min(...u19) * 100).toFixed(1) + '% to ' + (Math.max(...u19) * 100).toFixed(1) + '%, but moved back to the full data it stays between ' + (Math.min(...r19) * 100).toFixed(2) + '% and ' + (Math.max(...r19) * 100).toFixed(2) + '%.',
   obj8: 'change of each weight from k = 1 to k = 10: ' + min19.map(h20 => this.list5(h20.move, 2)).join('  ') + ' · standard error of each weight at k = 1: ' + min19.map(i20 => i20.data8.toFixed(2)).join('  ') + ' · at k = 10: ' + min19.map(j20 => j20.arr8.toFixed(2)).join('  ') + ' · each change divided by √(se₁² − se₁₀²), the standard error of a difference between a fit and a larger fit that contains it: ' + idx19.map(k20 => this.list5(k20, 1)).join('  ') + ' · all five together, allowing for the way the weights depend on each other: dᵀ(V₁ − V₁₀)⁻¹d = ' + cnt19.toFixed(1) + ', where d is the list of the five changes and V the tables of variances and covariances (noise alone gives about 5 on average and more than 11.1 only one time in twenty)',
   gap: 'largest gap between b and the prediction: ' + Math.max(...thing18.map((m20, n20) => Math.abs(m20.b - c19(n20 + 1)))).toFixed(3),
   alt: 'Weights and the constant b when the model is trained with 1 to 10 healthy days per injury day.'
  };
  const p20 = n.res2 === 'out',
   q20 = p20 ? this.min5() : data4;
  var r20 = q20.slice().sort((s20, t20) => s20.thing2 - t20.thing2);
  const u20 = [];
  for (let v20 = 0; v20 < 8; v20 += 1) {
   const w20 = r20.slice(Math.floor(v20 * r20.length / 8), Math.floor((v20 + 1) * r20.length / 8));
   const x20 = w20.reduce((y20, z20) => y20 + z20.thing2, 0) / w20.length,
    num20 = w20.reduce((max20, min20) => max20 + min20.y, 0) / w20.length;
   const temp20 = Math.sqrt(w20.reduce((tmp20, data20) => tmp20 + data20.thing2 * (1 - data20.thing2), 0)) / w20.length;
   u20.push({
    n: w20.length,
    item8: x20,
    fr: num20,
    lo: Math.max(0, x20 - 1.645 * temp20),
    hi: Math.min(1, x20 + 1.645 * temp20)
   });
  }
  var arr20 = Math.min(1, Math.ceil(Math.max(...u20.map(list20 => Math.max(list20.hi, list20.fr))) * 10) / 10 + 0.1);
  var val20 = res20 => 52 + res20 / arr20 * (504 - 52),
   sum20 = cnt20 => 232 - cnt20 / arr20 * (232 - 20);
  var total20 = q20.reduce((obj20, item20) => obj20 + item20.thing2, 0) / q20.length,
   str20 = q20.reduce((flag20, idx20) => flag20 + idx20.y, 0) / q20.length;
  var aa20 = [0, 1, 2, 3, 4].map(bb20 => Math.abs(RECORDS.reduce((xx20, yy20, thing20) => xx20 + (q20[thing20].thing2 - yy20[5]) * ((yy20[bb20] - p5.check2[bb20]) / p5.a3[bb20]), 0) / q20.length));
  const stuff20 = (foo20, test20) => {
   const a21 = n.res2 === foo20;
   return {
    label: test20,
    on: a21,
    d4: () => this.res({
     res2: foo20
    }),
    e4: a21 ? '#FFFFFF' : '#DDDDDD',
    sum5: '#000000',
    f4: a21 ? '#000000' : '#999999',
    g4: a21 ? 'underline' : 'none',
    h4: a21 ? 700 : 400
   };
  };
  var b21 = u20.filter(c21 => c21.fr >= c21.lo && c21.fr <= c21.hi).length;
  var d21 = (() => {
   if (this.str8) return this.str8;
   var e21 = this.min5();
   var f21 = 0,
    g21 = 1,
    h21 = null;
   for (let i21 = 0; i21 < 25; i21 += 1) {
    let j21 = 0,
     k21 = 0,
     m21 = 0,
     n21 = 0,
     p21 = 0;
    e21.forEach(q21 => {
     var r21 = Math.log(q21.thing2 / (1 - q21.thing2)),
      s21 = (1 / (1 + Math.exp(-(f21 + g21 * r21)))),
      t21 = s21 - q21.y,
      u21 = s21 * (1 - s21);
     j21 += t21;
     k21 += t21 * r21;
     m21 += u21;
     n21 += u21 * r21;
     p21 += u21 * r21 * r21;
    });
    const v21 = m21 * p21 - n21 * n21;
    f21 -= (p21 * j21 - n21 * k21) / v21;
    g21 -= (m21 * k21 - n21 * j21) / v21;
    h21 = [m21, n21, p21, v21];
   }
   this.str8 = {
    a: f21,
    s: g21,
    num5: Math.sqrt(h21[0] / h21[3])
   };
   return this.str8;
  })();
  var w21 = {
   slope: p20 ? 'Slope of the outcome against the held-out prediction (fit y against a + s·z, where z is the held-out log-odds): s = ' + d21.s.toFixed(2) + ' with standard error ' + d21.num5.toFixed(2) + ' (days treated as independent), a = ' + this.val5(d21.a, 2) + '. s = 1 would mean the sizes are right; s below 1 means the model is too sure of itself.' : 'The slope test (fit y against a + s·z by the same log loss, where z is the predicted log-odds) is shown for held-out runners. On the training records, at the exact minimum with no penalty, it gives a = 0 and s = 1 automatically: the two equations of that fit are Σ(p − y) = 0 and Σ(p − y)z = 0, and both hold at the minimum because z is a combination of the columns.',
   check5: [stuff20('in', 'Records the weights were trained on'), stuff20('out', 'Runners the model did not see')],
   src: p20 ? 'Held out: the 70 runners are dealt into 5 groups. Each record is scored by a model trained to its exact minimum on the other 4 groups, so no model ever scores a runner it was trained on.' : 'In sample: the 780 training records, scored with the weights in use right now.',
   stuff3: u20.map(x21 => ({
    x: val20(x21.item8).toFixed(1),
    y: sum20(x21.fr).toFixed(1),
    y1: sum20(x21.lo).toFixed(1),
    y2: sum20(x21.hi).toFixed(1),
    fill: x21.fr >= x21.lo && x21.fr <= x21.hi ? '#0000CC' : '#CC0000'
   })),
   flag8: [0, 1, 2, 3, 4].map(y21 => {
    const z21 = arr20 * y21 / 4;
    return {
     x: val20(z21).toFixed(1),
     y: sum20(z21).toFixed(1),
     func4: (sum20(z21) + 4).toFixed(1),
     label: (z21 * 100).toFixed(0) + '%'
    };
   }),
   idx8: 'M' + val20(0).toFixed(1) + ' ' + sum20(0).toFixed(1) + ' L' + val20(arr20).toFixed(1) + ' ' + sum20(arr20).toFixed(1),
   rows: u20.map((num21, max21) => ({
    text: 'group ' + (max21 + 1) + ' · ' + num21.n + ' records · predicted ' + (num21.item8 * 100).toFixed(1) + '% · injured ' + (num21.fr * 100).toFixed(1) + '% · expected range ' + (num21.lo * 100).toFixed(1) + ' to ' + (num21.hi * 100).toFixed(1) + '%'
   })),
   check2: 'average prediction ' + (total20 * 100).toFixed(3) + '% · share of injury days ' + (str20 * 100).toFixed(3) + '% · difference ' + this.val5((total20 - str20) * 100, 3) + ' points',
   func8: 'largest |average of (p − y)·x| over the five factors: ' + Math.max(...aa20).toExponential(1),
   z4: b21 + ' of the ' + 8 + ' groups fall inside the range. ' + (p20 ? 'With 90% ranges about ' + (8 * 0.1).toFixed(1) + ' of ' + 8 + ' groups would fall outside even for exactly right predictions, so ' + (8 - b21) + ' outside is too few to conclude anything. Nothing forces the averages to agree here, so their difference is a real test.' : 'On the records the weights were fitted to this is close to automatic: the fit itself pulls each group toward the diagonal, so the ranges are too generous here. ' + (Math.abs(total20 - str20) < 0.002 ? 'The averages agree, as the formula says they must at the minimum of the loss.' : 'The averages do not agree, so these weights are not at the minimum of the loss for these records. The weights from training in tab 1 are.')),
   alt: 'Share of injury days in each group of records against the average predicted probability of that group.'
  };
  const min21 = {
   calc8: STUDY.events + ' days of ' + STUDY.athletes + ' runners, ' + STUDY.injuries + ' of them injury days',
   sample: s18.injuries + ' injury days + ' + s18.healthy + ' of the ' + s18.healthyAll + ' healthy days = ' + s18.n + ' records',
   stats: p.total2.map((temp21, tmp21) => ({
    name: temp21.name,
    text: 'mean ' + p5.check2[tmp21].toFixed(2) + ' · standard deviation ' + p5.a3[tmp21].toFixed(2) + ' ' + temp21.unit
   })).concat([{
    name: 'Past injury',
    text: (p5.check2[4] * 100).toFixed(0) + '% of the records are 1'
   }])
  };
  const data21 = arr21 => list21 => this.res({
   [arr21]: Number(list21.target.value)
  });
  var val21 = res21 => sum21 => this.res({
   [res21]: Number(sum21.target.value),
   src: 'exp'
  });
  const cnt21 = this.b4(n);
  return {
   load: n.load,
   hard: n.hard,
   str: n.str,
   alt: n.alt,
   n2: n.n2,
   doIt8: n.load.toFixed(2) + ' × usual',
   stuff8: n.hard + ' % of miles',
   thing8: n.str + ' per week',
   test8: n.alt.toFixed(1) + ' hours',
   get8: data21('load'),
   make8: data21('hard'),
   run8: data21('str'),
   check8: data21('alt'),
   a9: () => this.res({
    n2: !n.n2
   }),
   reset: () => this.res({
    load: 1,
    hard: 18,
    str: 1,
    alt: 0,
    n2: false
   }),
   conv: max18,
   study: val18,
   b9: yy18,
   c9: min21,
   d9: bb19,
   ratK: n.ratK,
   e9: data21('ratK'),
   cal: w21,
   scR: n.scR,
   f9: data21('scR'),
   g9: '+' + n.scR + '% per week',
   h9: t4,
   k9: (arr * 100).toFixed(1) + '%',
   m9: s2,
   axes: p.total2.map(total21 => {
    var obj21 = total21.id === n.axis;
    return {
     label: total21.obj2,
     on: obj21,
     d4: () => this.res({
      axis: total21.id
     }),
     e4: obj21 ? '#FFFFFF' : '#DDDDDD',
     sum5: '#000000',
     f4: obj21 ? '#000000' : '#999999',
     g4: obj21 ? 'underline' : 'none',
     h4: obj21 ? 700 : 400
    };
   }),
   n9: list.name + ' (' + list.unit + ')',
   p9: 'Injury probability curve against ' + list.name.toLowerCase() + '. ' + (arr * 100).toFixed(1) + ' percent at the current value.',
   q9: a2 ? 'With the other factors fixed, the injury probability reaches 50% when ' + list.name.toLowerCase() + ' is ' + d2.label + '.' : 'With the other factors fixed, the injury probability never reaches 50% inside the range of ' + list.name.toLowerCase() + '.',
   curve: idx,
   area: xx,
   pt: foo,
   calc5: d2,
   func5: e2,
   idx5: g2,
   r9: p2,
   s9: v2,
   t9: data2,
   u9: res2,
   c7: 'M' + 52 + ' ' + temp2(z2).toFixed(1) + ' L' + 504 + ' ' + temp2(num2).toFixed(1),
   v9: temp2(0).toFixed(1),
   w9: (temp2(0) - 8).toFixed(1),
   x9: 'Straight line of z against ' + list.name.toLowerCase() + '. Current z is ' + this.val5(tmp, 2) + '.',
   y9: item2,
   z9: aa2,
   num9: xx2,
   max9: thing2,
   min9: 'change in probability (points per ' + list.item2 + ')',
   temp9: 'Slope of the probability curve against ' + list.name.toLowerCase() + '.',
   tmp9: 'Right here, ' + list.item2 + ' more of ' + list.name.toLowerCase() + ' changes the injury probability by about ' + this.list5(Math.sign(list.w) * bb2 * 100, 2) + ' points.',
   cells: r3,
   bound: min3,
   data9: temp3,
   arr9: arr3,
   list9: p.total2.filter(item21 => item21.id !== list.id).map(str21 => {
    const flag21 = str21.id === test2.id;
    return {
     label: str21.obj2,
     on: flag21,
     d4: () => this.res({
      r2: str21.id
     }),
     e4: flag21 ? '#FFFFFF' : '#DDDDDD',
     sum5: '#000000',
     f4: flag21 ? '#000000' : '#999999',
     g4: flag21 ? 'underline' : 'none',
     h4: flag21 ? 700 : 400
    };
   }),
   val9: test2.name + ' (' + test2.unit + ')',
   res9: 'Probability when ' + list.name.toLowerCase() + ' and ' + test2.name.toLowerCase() + ' change together. The 50% boundary is a straight line, not a curve.',
   sum9: 'Map of injury probability against ' + list.name.toLowerCase() + ' and ' + test2.name.toLowerCase() + '.',
   src: q ? {
    label: 'Weights from the experiment',
    e4: '#008000',
    sum5: '#FFFFFF',
    make: 'Calculated with the w and b from 300 steps under the experiment settings (' + b10.p6 + ', ' + b10.q6 + ', ' + b10.r6 + '). Move a slider in the experiment and the prediction and graphs change right away.'
   } : r ? n.s2 >= 300 ? {
    label: 'Trained weights',
    e4: '#000000',
    sum5: '#FFFFFF',
    make: 'Calculated with the w and b found after 300 steps of training. Every graph in the other tabs uses these values too.'
   } : {
    label: 'Weights still training',
    e4: '#0000CC',
    sum5: '#FFFFFF',
    make: 'Using the w and b from step ' + n.s2 + '. As training goes on, the probability and the graphs move with it.'
   } : {
    label: 'Example weights',
    e4: '#FFFF00',
    sum5: '#000000',
    make: 'Not trained yet. Start training in tab 1 and these will be replaced by the trained w and b.'
   },
   thing7: cnt16,
   m5: () => this.m5(),
   test7: total16,
   stW: n.stW,
   cnt9: data21('stW'),
   get7: obj16,
   vnK: n.vnK,
   total9: data21('vnK'),
   obj9: i14,
   item9: data16,
   exp: b10,
   exH: n.exH,
   exLam: n.exLam,
   exN: n.exN,
   str9: val21('exH'),
   flag9: val21('exLam'),
   idx9: val21('exN'),
   func9: () => this.res({
    exH: 4,
    exLam: 0,
    exN: 8,
    src: 'exp'
   }),
   calc9: [['train', 'Weights from training'], ['exp', 'Weights from the experiment']].map(([idx21, aa21]) => {
    var bb21 = n.src === idx21;
    return {
     label: aa21,
     on: bb21,
     d4: () => this.res({
      src: idx21
     }),
     e4: bb21 ? '#FFFFFF' : '#DDDDDD',
     sum5: '#000000',
     f4: bb21 ? '#000000' : '#999999',
     g4: bb21 ? 'underline' : 'none',
     h4: bb21 ? 700 : 400
    };
   }),
   tmp2: {
    train: n.tmp2 === 'train',
    predict: n.tmp2 === 'predict',
    views: n.tmp2 === 'views',
    beyond: n.tmp2 === 'beyond',
    questions: n.tmp2 === 'questions',
    journey: n.tmp2 === 'journey',
    network: n.tmp2 === 'network',
    math: n.tmp2 === 'math',
    data: n.tmp2 === 'data',
    window: n.tmp2 === 'window'
   },
   doIt9: cnt21,
   stuff9: [['train', '1 Training', 'Find the weights'], ['predict', '2 Prediction', 'Enter my record'], ['views', '3 Analysis', 'Other views'], ['beyond', '4 Evaluation', 'Loss and threshold'], ['questions', '5 Questions', 'One step further'], ['journey', '6 Trial & Error', 'What went wrong'], ['network', '7 Network', 'Chain rule, layer by layer'], ['math', '8 Math', 'All in one place'], ['data', '9 Data', 'Where the records come from'], ['window', '10 Step Lab', 'My open question']].map(([xx21, yy21, thing21]) => {
    var stuff21 = n.tmp2 === xx21;
    return {
     label: yy21,
     thing9: thing21,
     on: stuff21,
     d4: () => this.res({
      tmp2: xx21
     }),
     e4: stuff21 ? '#FFFFFF' : '#DDDDDD',
     sum5: '#000000',
     f4: stuff21 ? '#000000' : '#999999',
     g4: stuff21 ? 'underline' : 'none',
     h4: stuff21 ? 700 : 400,
     sub: '#333333'
    };
   }),
   test9: {
    predict: () => this.calc4('predict'),
    views: () => this.calc4('views'),
    beyond: () => this.calc4('beyond'),
    questions: () => this.calc4('questions'),
    journey: () => this.calc4('journey'),
    network: () => this.calc4('network'),
    math: () => this.calc4('math'),
    data: () => this.calc4('data'),
    window: () => this.calc4('window')
   },
   go: Object.fromEntries([['ratio', 'predict'], ['cal', 'beyond'], ['conv', 'predict'], ['ramp', 'beyond'], ['study', 'journey'], ['train', 'train'], ['lab', 'train'], ['predict', 'predict'], ['calc', 'predict'], ['sens', 'views'], ['map', 'views'], ['loss', 'beyond'], ['roc', 'beyond'], ['reg', 'beyond'], ['cf', 'questions'], ['valley', 'questions'], ['boot', 'questions'], ['theory', 'train'], ['chain', 'network'], ['sym', 'network'], ['nonconvex', 'network']].map(([foo21, test21]) => [foo21, () => this.calc4(test21, 'sec-' + foo21)])),
   get9: 'load ' + n.load.toFixed(2) + ' · hard ' + n.hard + '% · strength ' + n.str + ' · cross training ' + n.alt.toFixed(1) + ' h · past injury: ' + (n.n2 ? 'yes' : 'no') + ' → injury probability ' + (arr * 100).toFixed(1) + '%',
   make9: n11,
   run9: total11,
   check9: j12,
   a10: min12,
   b10: a13,
   j1D: n.j1D,
   j2W: n.j2W,
   j3A: n.j3A,
   j3B: n.j3B,
   j3C: n.j3C,
   j4A: n.j4A,
   j4B: n.j4B,
   j4C: n.j4C,
   j5K: n.j5K,
   c10: data21('j1D'),
   d10: data21('j2W'),
   e10: data21('j3A'),
   f10: data21('j3B'),
   g10: data21('j3C'),
   h10: data21('j4A'),
   k10: data21('j4B'),
   m10: data21('j4C'),
   n10: data21('j5K'),
   p10: () => this.res({
    sum2: n.sum2 ? 0 : 1
   }),
   cf: m7,
   cfT: n.cfT,
   q10: data21('cfT'),
   r10: m8,
   s5: () => this.s5(),
   boot: m9,
   y5: () => this.y5(),
   t2: n.t2,
   s10: () => this.f3(),
   t10: () => {
    clearInterval(this.g3);
    this.res({
     s2: 0,
     t2: false,
     src: 'train'
    });
   },
   u10: n.t2 ? 'Training…' : total5 ? 'Train again' : 'Start training',
   v10: n.t2 ? '#444444' : '#FFFFFF',
   w10: n.t2 ? '#EEEEEE' : '#000000',
   x10: (n.s2 / 300 * 100).toFixed(1) + '%',
   y10: 'step ' + String(n.s2).padStart(3, '0') + ' / 300 · loss ' + r5.loss.toFixed(4) + ' · accuracy ' + (r5.e3 * 100).toFixed(1) + '% (answering "healthy" every time: 75.0%)' + (total5 ? ' · done' : n.t2 ? '' : n.s2 === 0 ? ' · waiting' : ''),
   z10: x5,
   num10: {
    x: t5(n.s2).toFixed(1),
    y: v5(r5.loss).toFixed(1)
   },
   max10: [0, 1, 2, 3].map(a22 => {
    const b22 = s5 + (0.7 - s5) * a22 / 3;
    return {
     y: v5(b22).toFixed(1),
     func4: (v5(b22) + 4).toFixed(1),
     label: b22.toFixed(2)
    };
   }),
   min10: [0, 100, 200, 300].map(c22 => ({
    x: t5(c22).toFixed(1),
    label: String(c22)
   })),
   temp10: 'Loss against the number of steps. Now ' + r5.loss.toFixed(3) + '.',
   tmp10: max5,
   data10: tmp5,
   arr10: res5,
   list10: [0, 0.75, 1.5, 2.25, 3].map(d22 => ({
    x: z5(d22).toFixed(1),
    label: String(d22)
   })),
   val10: 'Current probability curve drawn over the ' + RECORDS.length + ' records.',
   res10: xx3,
   sum10: i4,
   cnt10: j4,
   total10: p4,
   obj10: q4,
   item10: s4,
   str10: [0, 4, 8, 12, 16, 20].map(e22 => ({
    x: g4(e22).toFixed(1),
    label: e22 ? 'wk ' + e22 : 'now'
   })),
   flag10: 'Injury probability over 20 weeks of a steady build-up. ' + s4,
   idx10: y4,
   func10: z4,
   run7: tmp4,
   calc10: [0, 1, 2, 3, 4, 5].map(f22 => ({
    y: w4(f22).toFixed(1),
    func4: (w4(f22) + 4).toFixed(1),
    label: String(f22)
   })),
   doIt10: [0, 0.25, 0.5, 0.75, 1].map(g22 => ({
    x: u4(g22).toFixed(1),
    label: g22 * 100 + '%'
   })),
   idx4: 'Two loss curves against the predicted probability.',
   str4: 'The prediction now is ' + (arr * 100).toFixed(1) + '%. If the runner really gets injured the loss is ' + min4.toFixed(2) + '; if not, it is ' + temp4.toFixed(2) + '.',
   th: n.th,
   stuff10: data21('th'),
   thing10: n.th + '%',
   cm: aa4,
   test10: str4,
   get10: {
    x: bb4[0].toFixed(1),
    y: bb4[1].toFixed(1)
   },
   make10: [0, 0.25, 0.5, 0.75, 1].map(h22 => ({
    x: u4(h22).toFixed(1),
    label: h22 * 100 + '%'
   })),
   run10: 'Performance curve as the threshold changes.',
   check10: 'The share of warnings that were right depends on how rare injuries are. In the full data each healthy day here stands for 1/f = ' + (s18.healthyAll / s18.healthy).toFixed(1) + ' healthy days, so the same threshold would give about ' + aa4.total5 + ' / (' + aa4.total5 + ' + ' + aa4.obj5 + ' × ' + (s18.healthyAll / s18.healthy).toFixed(1) + ') = ' + (aa4.total5 / (aa4.total5 + aa4.obj5 * s18.healthyAll / s18.healthy) * 100).toFixed(1) + '% right. The share of injuries found and the area under the curve do not depend on f, apart from noise.',
   a11: 'accuracy ' + c5(aa4.total5 + aa4.item5, data4.length) + ' · warnings that were right ' + c5(aa4.total5, aa4.total5 + aa4.obj5) + ' · injuries found ' + c5(aa4.total5, aa4.total5 + aa4.str5) + ' · area under the curve ' + b5.toFixed(2),
   regK: n.regK,
   b11: data21('regK'),
   c11: 'λ = ' + f5.toFixed(2),
   d11: k5,
   e11: {
    x: g5(f5).toFixed(1),
    y: i5(n5).toFixed(1)
   },
   f11: [0, 1, 2, 3, 4].map(i22 => ({
    y: i5(i22).toFixed(1),
    func4: (i5(i22) + 4).toFixed(1),
    label: String(i22)
   })),
   g11: [0, 1, 2, 3].map(j22 => ({
    x: g5(j22).toFixed(1),
    label: String(j22)
   })),
   h11: 'Value where w stops, against the strength of the penalty.',
   k11: 'With λ = ' + f5.toFixed(2) + ', w stops at ' + n5.toFixed(3) + ' and the injury probability is ' + ((1 / (1 + Math.exp(-n5))) * 100).toFixed(1) + '%.',
   gdK: list3,
   n11: data21('gdK'),
   p11: obj3,
   q11: item3,
   r11: 'h = ' + list3 + '/140 ≈ ' + (list3 / 140).toFixed(3),
   s11: [-2, 0, 2, 4, 6].map(k22 => ({
    y: cnt3(k22).toFixed(1),
    func4: (cnt3(k22) + 4).toFixed(1),
    label: this.val5(k22, 0)
   })),
   t11: [0, 4, 8, 12, 16].map(m22 => ({
    x: res3(m22).toFixed(1),
    label: String(m22)
   })),
   u11: 'Value of a against the number of steps. ' + idx3,
   v11: 'Each step multiplies the distance by (1 − 7h) = ' + this.val5(val3, 2) + '. ' + idx3,
   w11: '= ' + this.val5(p.b, 2) + ' ' + j2.slice(0, 5).map(n22 => this.list5(n22.c, 2)).join(' '),
   x11: this.val5(tmp, 2),
   y11: '= 1 / (1 + e^(' + this.val5(-tmp, 2) + ')) = 1 / (1 + ' + Math.exp(-tmp).toFixed(3) + ')',
   z11: arr.toFixed(3),
   num11: Math.exp(tmp).toFixed(3),
   max11: 'For ' + list.item2 + ' more of ' + list.name.toLowerCase() + ', the odds are multiplied by e^(' + list.str2 + 'w) = ' + Math.exp(list.w * list.str2).toFixed(3) + '.'
  };
 }
}
DC.doIt(d, document.getElementById('view'), document.getElementById('app'));
