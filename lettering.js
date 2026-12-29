// Headings in the game's stroke lettering: a grid 4 wide and 6 high, each run of digit pairs is one stroke.
const LETTERS = Object.fromEntries(("A 0602204246 0444|B 003041423303 334445360600|C 4130100105163645|D 00304145360600|E 40000646 0333|F 400006 0333|G 41301001051636454323|H 0006 4046 0343|I 2026|J 4045361605|" +
  "K 0006 400346|L 000646|M 0600234046|N 06004640|O 103041453616050110|P 06003041423303|Q 103041453616050110 2446|R 06003041423303 2346|S 413010010213334445361605|T 0040 2026|" +
  "U 000516364540|V 002640|W 0016233640|X 0046 4006|Y 002340 2326|Z 00400646|0 103041453616050110 1432|1 112026|2 01103041420646|3 0110304142334445361605 1333|" +
  "4 300444 3036|5 400003334445361605|6 4130100105163645443303|7 004016|8 103041423313020110 1304051636454433|9 0516364541301001021343|. 2526|, 2517|' 2022|! 2023 2526|- 1333|/ 0640")
  .split("|").map((one) => [one[0], one.slice(2).split(" ")]));

// class "ink": a dark cut-out edge under the coloured strokes, slanted as on the title screen
for (const el of document.querySelectorAll(".ink")) {
  const text = el.dataset.text || el.textContent.trim();
  let x = 0;
  const groups = text.split("|").map((part, p) => {
    let d = "";
    for (const c of part.toUpperCase()) {
      const slim = "I.,'!".includes(c) ? 1.3 : 0;
      for (const run of LETTERS[c] || []) {
        for (let i = 0; i < run.length; i += 2) d += `${i ? "L" : "M"}${+run[i] + x - slim} ${run[i + 1]}`;
      }
      x += c === " " ? 3.4 : slim ? 3.6 : 6.2;
    }
    return { d, p };
  });
  const wide = x - 2.2;
  const paths = groups.map((g) => `<path class="edge" d="${g.d}"/>`).join("") + groups.map((g) => `<path class="p${g.p}" d="${g.d}"/>`).join("");
  el.innerHTML = `<svg viewBox="-1 -1.2 ${wide + 3.2} 8.4" aria-hidden="true"><g transform="translate(1.5 0) skewX(-13)">${paths}</g></svg><span class="sr"></span>`;
  el.lastChild.textContent = text.replaceAll("|", "");
}
