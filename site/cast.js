/* 場景裏的哪個人用哪個模型（people/<id>.glb）。起初到人的墮落四關還沒有衣服，用原來的人形。 */
const EDEN = ['gen1', 'gen2a', 'gen2', 'gen3'];      // 衣服另有安排：先是光，再是無花果樹葉，再是皮衣（paint.js 的 WEAR）
const ALL = { man: 'adam', woman: 'eve', cain: 'cain', abel: 'abel', shem: 'shem', ham: 'ham', japh: 'japheth', wife: 'wifen', lot: 'lot', abram: 'abram', sarai: 'sarai', sarah: 'sarai', hagar: 'hagar', boy: 'boy', ish: 'boy', kid: 'boy', ph: 'pharaoh', eg1: 'egypt', eg2: 'egypt', mel: 'melchi', lw: 'lotwife', d1: 'daughter', d2: 'daughter' };
const BY = {
  gen6: { hero: 'noah', w1: 'wifes', w2: 'wifes', w3: 'wifes', p1: 'sodom', p2: 'herder', p3: 'builder' }, gen7: { hero: 'noah', w1: 'wifes', w2: 'wifes', w3: 'wifes' }, gen8: { hero: 'noah', w1: 'wifes', w2: 'wifes', w3: 'wifes' },
  gen11: { hero: 'servant', m1: 'builder', m2: 'shem', m3: 'builder', m4: 'ham', m5: 'japheth', m6: 'builder', m7: 'soldier', m8: 'herder' }, gen12: { hero: 'abram', k1: 'eliezer', k2: 'herder' }, gen12b: { sv: 'egypt' }, gen13: { hero: 'abram', h1: 'servant', h2: 'herder', h3: 'herder' },
  gen14: { hero: 'abram', k1: 'chedor', k2: 'sodom', k3: 'chedor', k4: 'sodom', k5: 'mamre', k6: 'lot', k7: 'mamre', k8: 'eliezer', k9: 'mamre', w1: 'soldier', w2: 'soldier', w3: 'soldier' }, gen15: { hero: 'abram' }, gen17: { hero: 'abram', w1: 'servant', w2: 'soldier', w3: 'eliezer' }, gen18: { hero: 'abram', sv: 'servant' }, gen18b: { hero: 'abram' },
  gen19: { hero: 'lot', s1: 'sodom', s2: 'sodom', s3: 'herder', s4: 'sodom', s5: 'builder', s6: 'servant', ab: 'abram' }
};
export const isNew = () => true, isEden = sc => EDEN.includes(sc);
export const castOf = (sc, k) => EDEN.includes(sc) ? (k === 'woman' || k === 'bride' ? 'eve' : 'adam') : (BY[sc] || {})[k] || (k === 'hero' ? 'you' : ALL[k] || 'servant');
// 舊骨頭的名字 → 新骨架（場景的程式還是用舊名字找骨頭）
export const BONE = { 'DEF-hips': 'Hips', 'DEF-spine.001': 'Spine', 'DEF-spine.002': 'Spine1', 'DEF-spine.003': 'Spine2', 'DEF-neck': 'Neck', 'DEF-head': 'Head' };
for (const [s, S] of [['L', 'Left'], ['R', 'Right']]) for (const [a, b] of [['shoulder', 'Shoulder'], ['upper_arm', 'Arm'], ['forearm', 'ForeArm'], ['hand', 'Hand'], ['thigh', 'UpLeg'], ['shin', 'Leg'], ['foot', 'Foot'], ['toe', 'ToeBase']]) BONE[`DEF-${a}.${s}`] = S + b;
