// How to write the handwritten (cursive, כתב יד) Hebrew letters: stroke order and direction.
// Paths are traced over the handwriting font (Playpen Sans Hebrew) in a 300×300 box:
// the letter body sits between y≈95 (top) and y≈210 (baseline); Lamed rises above,
// and Kuf and the final forms Chaf, Nun, Fe, Cadi go below the line.

export const BOX = 300;
export const TOP = 95;
export const BASELINE = 210;

export interface Stroke {
  /** SVG path, drawn in writing direction. */
  d: string;
}

export interface WrittenLetter {
  id: string;
  /** The letter as text (printed form, for reference). */
  he: string;
  name: string;
  strokes: Stroke[];
  /** How to write it, in Lithuanian. */
  how: string;
  /** Letters easy to confuse with this one in handwriting. */
  careful?: string;
}

const s = (...d: string[]): Stroke[] => d.map((x) => ({ d: x }));

export const WRITTEN: WrittenLetter[] = [
  {
    id: 'alef',
    he: 'א',
    name: 'Alef',
    strokes: s('M108 86 Q100 145 103 206', 'M196 110 C190 92 150 92 141 140 C134 185 160 212 175 208 C190 205 198 192 203 180'),
    how: 'Pirma – kairysis stačias brūkšnys iš viršaus žemyn. Tada dešinėje – lankas kaip raidė „c“: nuo viršaus į kairę, apačia ir aukštyn į dešinę.',
    careful: 'Atrodo kaip „IC“.',
  },
  {
    id: 'bet',
    he: 'ב',
    name: 'Bet / Vet',
    strokes: s('M112 116 C125 98 160 92 180 110 C200 130 198 190 185 205 C170 218 145 210 128 162 L100 210'),
    how: 'Vienu judesiu: nuo viršutinio kairiojo kampo per viršų į dešinę, žemyn, apačia atgal į vidurį ir uodegėlė žemyn į kairę.',
    careful: 'Taškas viduje (Bet) ranka rašant paprastai nerašomas.',
  },
  {
    id: 'gimel',
    he: 'ג',
    name: 'Gimel',
    strokes: s('M150 98 L151 140 C153 152 168 152 162 142 C150 132 120 140 104 170 C95 200 120 222 150 218 C175 215 190 200 198 186'),
    how: 'Trumpas brūkšnelis iš viršaus žemyn, mažas užsukimas ir didelis lankas į kairę, per apačią ir aukštyn į dešinę.',
  },
  {
    id: 'dalet',
    he: 'ד',
    name: 'Dalet',
    strokes: s('M104 121 C125 98 170 90 192 115 C205 140 190 162 165 168 L140 166', 'M158 172 C168 182 175 195 172 210'),
    how: 'Lankas per viršų į dešinę ir atgal į kairę iki vidurio. Antras brūkšnelis – trumpa kojelė žemyn.',
    careful: 'Nesupainiokite su galine Chaf (ך) – jos kojelė ilga ir nusileidžia žemiau eilutės.',
  },
  {
    id: 'he',
    he: 'ה',
    name: 'He',
    strokes: s('M99 121 C120 98 165 90 188 110 C202 125 196 180 186 208', 'M117 156 L109 208'),
    how: 'Lankas: nuo kairės per viršų ir žemyn dešine puse iki eilutės. Tada atskirai – trumpa kairioji kojelė, kuri viršaus neliečia.',
    careful: 'Kairioji kojelė nesujungta su viršumi – kitaip gausite Chet (ח).',
  },
  {
    id: 'vav',
    he: 'ו',
    name: 'Vav',
    strokes: s('M149 96 Q154 150 146 208'),
    how: 'Vienas brūkšnys iš viršaus žemyn iki eilutės.',
    careful: 'Trumpesnė nei galinė Nun (ן), ilgesnė nei Jud (י).',
  },
  {
    id: 'zayin',
    he: 'ז',
    name: 'Zajin',
    strokes: s('M144 96 L144 134 C140 145 125 142 132 136 C150 128 180 140 185 165 C190 200 160 222 125 215 C110 212 102 208 98 204'),
    how: 'Trumpas brūkšnelis žemyn, mažas užsukimas, tada lankas į dešinę ir per apačią atgal į kairę – kaip skaitmuo „3“ apačia.',
  },
  {
    id: 'het',
    he: 'ח',
    name: 'Chet',
    strokes: s('M115 90 L107 206', 'M117 96 C160 88 195 100 199 140 C202 170 192 195 181 207'),
    how: 'Kairioji kojelė iš viršaus žemyn. Tada nuo jos viršaus – lankas į dešinę ir žemyn.',
    careful: 'Viršus sujungtas su kairiąja kojele – tuo skiriasi nuo He (ה).',
  },
  {
    id: 'tet',
    he: 'ט',
    name: 'Tet',
    strokes: s('M177 139 C183 145 190 152 192 165 C195 185 180 208 150 209 C125 210 100 185 106 140 C115 95 160 72 197 64'),
    how: 'Viena iš nedaugelio raidžių, pradedamų ne viršuje: pradėkite viduje, nuo mažo kabliuko, veskite žemyn, apačia į kairę ir dideliu lanku aukštyn iki dešiniojo viršaus.',
  },
  {
    id: 'yod',
    he: 'י',
    name: 'Jud',
    strokes: s('M151 96 L149 144'),
    how: 'Trumpas brūkšnelis viršutinėje eilutės pusėje, iš viršaus žemyn.',
    careful: 'Tik pusės aukščio – ilgesnis brūkšnys jau būtų Vav (ו).',
  },
  {
    id: 'kaf',
    he: 'כ',
    name: 'Kaf / Chaf',
    strokes: s('M108 112 C125 95 165 88 185 115 C205 145 195 200 150 208 C135 211 120 206 108 198'),
    how: 'Vienu judesiu: lankas nuo kairės per viršų, dešine puse žemyn ir apačia atgal į kairę – kaip veidrodinė „c“.',
  },
  {
    id: 'khaf-sofit',
    he: 'ך',
    name: 'Galinė Chaf',
    strokes: s('M106 117 C125 98 170 88 192 112 C205 135 192 160 156 166 C145 168 136 172 134 185 L128 258'),
    how: 'Lankas per viršų į dešinę ir atgal, tada ilga kojelė žemyn – žemiau eilutės.',
    careful: 'Rašoma tik žodžio gale. Kojelė nusileidžia žemiau eilutės – tuo skiriasi nuo Dalet (ד).',
  },
  {
    id: 'lamed',
    he: 'ל',
    name: 'Lamed',
    strokes: s('M190 50 C170 65 158 95 158 130 L157 180 C155 205 145 215 135 205 C128 198 124 190 122 184'),
    how: 'Vienintelė raidė, kylanti aukščiau eilutės. Pradėkite viršuje, veskite žemyn ir apačioje užlenkite kabliuką į kairę aukštyn.',
  },
  {
    id: 'mem',
    he: 'מ',
    name: 'Mem',
    strokes: s('M113 104 L110 206', 'M115 106 L188 207 L195 92'),
    how: 'Pirma – kairioji kojelė iš viršaus žemyn. Tada vėl nuo jos viršaus: įstrižai žemyn į dešinę ir aukštyn dešiniąja kojele.',
    careful: 'Pradėkite viršuje, ne apačioje – nors raidė ir primena lotynišką „N“.',
  },
  {
    id: 'mem-sofit',
    he: 'ם',
    name: 'Galinė Mem',
    strokes: s('M121 104 L101 226', 'M122 104 C145 88 190 92 202 135 C210 175 195 210 172 207 C150 205 135 185 124 155'),
    how: 'Pirma – įstrižas brūkšnys žemyn, šiek tiek žemiau eilutės. Tada nuo jo viršaus – kilpa į dešinę, apačia ir atgal prie brūkšnio.',
    careful: 'Rašoma tik žodžio gale. Kilpa uždara – kitaip panaši į Samech (ס).',
  },
  {
    id: 'nun',
    he: 'נ',
    name: 'Nun',
    strokes: s('M150 96 C157 140 158 180 148 198 C140 210 128 212 120 213'),
    how: 'Brūkšnys iš viršaus žemyn, apačioje lenkiamas į kairę ant eilutės.',
  },
  {
    id: 'nun-sofit',
    he: 'ן',
    name: 'Galinė Nun',
    strokes: s('M151 95 C155 170 150 220 140 260'),
    how: 'Ilgas brūkšnys iš viršaus žemyn – žemiau eilutės.',
    careful: 'Rašoma tik žodžio gale. Ilgesnė nei Vav (ו).',
  },
  {
    id: 'samekh',
    he: 'ס',
    name: 'Samech',
    strokes: s('M150 97 C115 97 103 125 103 152 C103 185 120 208 150 208 C180 208 197 185 197 152 C197 120 182 97 150 97'),
    how: 'Apskritimas: nuo viršaus į kairę, per apačią ir atgal į viršų (prieš laikrodžio rodyklę).',
  },
  {
    id: 'ayin',
    he: 'ע',
    name: 'Ajin',
    strokes: s('M102 92 C125 98 145 110 160 128 C178 150 185 205 150 210 C118 213 112 165 130 140 C145 118 170 105 194 98'),
    how: 'Vienu judesiu: nuo kairiojo viršaus įstrižai žemyn, kilpa apačioje ir aukštyn į dešinįjį viršų.',
  },
  {
    id: 'pe',
    he: 'פ',
    name: 'Pe / Fe',
    strokes: s('M104 104 C125 92 170 90 190 112 C210 138 200 200 155 209 C125 213 105 200 104 182 C104 165 125 158 145 162 C152 164 158 166 160 168'),
    how: 'Kaip Kaf (כ), bet apačioje lankas tęsiamas aukštyn ir užsukamas į vidų.',
  },
  {
    id: 'fe-sofit',
    he: 'ף',
    name: 'Galinė Fe',
    strokes: s('M151 178 L106 153 C130 145 165 130 186 113 C190 109 192 104 191 100 C185 140 182 200 176 235 C170 260 150 265 131 230'),
    how: 'Pradėkite viduje: trumpas brūkšnelis į kairę, aukštyn į dešinįjį viršų, tada ilgas brūkšnys žemyn žemiau eilutės su kabliuku į kairę.',
    careful: 'Rašoma tik žodžio gale.',
  },
  {
    id: 'tsadi',
    he: 'צ',
    name: 'Cadi',
    strokes: s('M110 112 C125 95 160 90 180 105 C195 120 190 140 165 140 L140 140 C185 140 200 165 192 190 C185 212 145 218 103 198'),
    how: 'Kaip skaitmuo „3“: viršutinis lankas į dešinę, atgal į vidurį, tada didesnis apatinis lankas.',
    careful: 'Panaši į skaitmenį „3“ ir į Zajin (ז) – Cadi neturi brūkšnelio viršuje.',
  },
  {
    id: 'tsadi-sofit',
    he: 'ץ',
    name: 'Galinė Cadi',
    strokes: s('M127 100 C110 108 100 130 108 148 C118 165 155 150 182 122', 'M200 98 C192 115 190 125 188 140 C185 190 185 225 175 245 C165 262 145 258 132 228'),
    how: 'Pirma kairėje – mažas lankelis, kylantis į dešinę. Tada dešinėje – ilgas brūkšnys žemyn žemiau eilutės su kabliuku į kairę.',
    careful: 'Rašoma tik žodžio gale.',
  },
  {
    id: 'qof',
    he: 'ק',
    name: 'Kuf',
    strokes: s('M102 113 C125 92 175 88 195 115 C208 140 195 170 162 188', 'M122 152 C120 190 118 225 114 258'),
    how: 'Lankas per viršų į dešinę ir žemyn. Tada atskirai – kairioji kojelė, nusileidžianti žemiau eilutės.',
  },
  {
    id: 'resh',
    he: 'ר',
    name: 'Reš',
    strokes: s('M100 113 C125 95 175 88 190 110 C200 130 195 180 180 208'),
    how: 'Vienas lankas: nuo kairės per viršų į dešinę ir žemyn iki eilutės.',
    careful: 'Viršus apvalus – kampuota Dalet (ד) turi kojelę.',
  },
  {
    id: 'shin',
    he: 'ש',
    name: 'Šin / Sin',
    strokes: s('M128 160 C160 142 180 115 165 95 C150 80 112 90 108 125 C105 165 128 210 158 210 C180 210 195 192 201 176'),
    how: 'Pradėkite viduje: kilpa aukštyn ir į kairę, tada didelis lankas per apačią ir aukštyn į dešinę.',
    careful: 'Taškas (Šin dešinėje, Sin kairėje) ranka rašant paprastai nerašomas.',
  },
  {
    id: 'tav',
    he: 'ת',
    name: 'Tav',
    strokes: s('M110 100 C122 140 130 190 110 215 C100 228 90 232 83 236', 'M112 98 C150 102 195 120 200 165 C202 185 196 198 192 206'),
    how: 'Kairioji kojelė iš viršaus žemyn, apačioje užlenkta į kairę. Tada nuo viršaus – lankas į dešinę ir žemyn.',
  },
];
