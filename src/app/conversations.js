// Chat scripts for the prototype's real-time messaging, written in Taglish.
//
// Each exchange is one message the user can send (`say`, also shown as a
// suggested reply) and the other person's answer (`reply`). Typed messages are
// matched to an exchange by `keys` (lowercase words or phrases, English and
// Tagalog).
//
// Placeholders filled from the booking: {stop} pickup stop, {drop} drop-off
// stop, {time} pickup time, {car} car and plate, {start} driver's first stop,
// {fare} gas share, {seats} free seats, {name} the other person's first name.

// Customer writes, driver answers.
export const CUSTOMER_TO_DRIVER = [
  { keys: ['hi', 'hello', 'good morning', 'booked', 'nag-book'], say: 'Hi po! Nag-book po ako ng seat sa ride niyo.', reply: 'Hi! Got your booking. Kita tayo sa {stop} mga {time}.' },
  { keys: ['saan', 'san', 'where', 'wait', 'hintay', 'waiting shed'], say: 'Saan po ako maghihintay sa {stop}?', reply: 'Sa waiting shed sa {stop}, yung side papuntang Dasma.' },
  { keys: ['late', 'sorry', 'malelate'], say: 'Sorry po, malelate ako ng 5 minutes!', reply: 'Okay lang. Hanggang 3 minutes lang ako makakapaghintay sa stop, so message ka pag malapit ka na.' },
  { keys: ['anong kotse', 'car', 'plate', 'kulay', 'color'], say: 'Anong car po yung hahanapin ko?', reply: '{car}. Naka-hazard lights ako pag huminto na ako.' },
  { keys: ['otw', 'on my way', 'papunta'], say: 'OTW na po ako sa stop.', reply: 'Nice, paalis na rin ako ng {start}.' },
  { keys: ['nandito na', 'andito na', "i'm here", 'nasa stop'], say: 'Nandito na po ako sa stop.', reply: 'Copy, mga 5 minutes na lang ako.' },
  { keys: ['gaano', 'malayo', 'eta', 'how far', 'nasaan'], say: 'Gaano pa po kayo kalayo?', reply: 'Mga 8 minutes pa. Hindi naman traffic sa Bacoor.' },
  { keys: ['traffic', 'trapik'], say: 'Traffic po ba ngayon?', reply: 'Medyo mabagal malapit sa SM Bacoor, pero umaandar naman. On time pa rin for {time}.' },
  { keys: ['gcash', 'maya', 'e-wallet'], say: 'Pwede po bang GCash ang bayad?', reply: 'Yes, pwede GCash or cash. Bayad ka na lang pagbaba.' },
  { keys: ['barya', 'change', 'sukli', '100'], say: 'Okay lang po ba ₱100 ang ibayad ko?', reply: 'Sure, may barya ako.' },
  { keys: ['bag', 'gamit', 'luggage', 'backpack'], say: 'May dala po akong backpack at maliit na bag, okay lang po?', reply: 'Okay lang yun. May space pa sa trunk kung kailangan mo.' },
  { keys: ['aircon', 'ac', 'malamig'], say: 'May aircon po ba yung car?', reply: 'Yes, naka-on ang aircon. Sabihan mo lang ako pag masyadong malamig.' },
  { keys: ['harap', 'front', 'upo'], say: 'Pwede po ba ako sa harap umupo?', reply: 'Bakante ang front seat ngayon, sa’yo na.' },
  { keys: ['classmate', 'kasama', 'friend', 'sama'], say: 'Pwede po bang sumama yung classmate ko?', reply: 'Kailangan niya mag-book ng sariling seat sa Joyn para verified siya. May {seats} seats pa ako.' },
  { keys: ['cancel', 'hindi na'], say: 'Sorry po, baka mag-cancel ako.', reply: 'No problem. I-cancel mo lang sa app para ma-book ng iba yung seat.' },
  { keys: ['baba', 'ibaba', 'instead', 'drop me'], say: 'Pwede po bang sa Salitran na lang ako bumaba?', reply: 'Yes, nadadaanan ko ang Salitran. Palitan mo lang yung drop-off sa app para ma-update yung share mo.' },
  { keys: ['bahay', 'sunduin', 'house', 'subdivision'], say: 'Pwede niyo po ba akong sunduin sa bahay?', reply: 'Sorry, sa highway stops lang ako humihinto para hindi ako lumihis ng route. {stop} ang pinakamalapit sa’yo.' },
  { keys: ['pauwi', 'hapon', 'afternoon', 'balik'], say: 'Nagda-drive din po ba kayo pauwi mamayang hapon?', reply: 'Yes, umaalis ako ng SM Dasma mga 5:30 PM. I-post ko yung route mamaya.' },
  { keys: ['bukas', 'tomorrow'], say: 'Magda-drive din po ba kayo bukas?', reply: 'Yes, same time. Pwede ka ulit mag-book sa app mamayang gabi.' },
  { keys: ['salamat', 'thank', 'ty'], say: 'Salamat po sa ride!', reply: 'Walang anuman! Ingat sa school.' },
  { keys: ['ulan', 'umuulan', 'rain', 'payong'], say: 'Umuulan po, pwede po ba akong maghintay sa loob ng store?', reply: 'Sure, sa loob ka na lang. Message kita pag nasa harap na ako.' },
  { keys: ['tulog', 'matulog', 'sleep', 'idlip'], say: 'Okay lang po ba kung matulog ako sa byahe? Early class po kasi.', reply: 'Sige lang, gigisingin kita pag malapit na sa {drop}.' },
  { keys: ['magkano', 'how much', 'fare', 'share'], say: 'Magkano nga po ulit yung babayaran ko?', reply: '{fare}. Share mo lang yan sa gas, nasa booking mo rin.' },
  { keys: ['main road', 'saan kayo hihinto', 'loading'], say: 'Sa main road po ba kayo hihinto?', reply: 'Sa loading bay ako hihinto para hindi tayo makaabala sa traffic.' },
  { keys: ['tawag', 'call', 'number', 'text'], say: 'Pwede ko po ba kayong tawagan kung hindi ko makita yung car?', reply: 'Message mo muna ako dito. Magre-reply ako agad pag safe nang mag-check.' },
  { keys: ['pusa', 'aso', 'pet', 'cat', 'dog'], say: 'Okay lang po ba magdala ng pusa? Naka-carrier naman po.', reply: 'Okay lang basta nasa carrier siya.' },
  { keys: ['maaga', 'early', 'no rush'], say: 'Maaga po ako, no rush po.', reply: 'Thanks! On time pa rin ako for {time}.' },
  { keys: ['naiwan', 'left my', 'nakalimutan', 'forgot'], say: 'Parang naiwan ko po yung payong ko sa car niyo.', reply: 'Nakita ko na! Dadalhin ko bukas sa ride.' },
  { keys: ['rate', 'stars', 'review'], say: 'I-rate ko po kayo ng 5 stars!', reply: 'Salamat! I-rate din kita.' },
  { keys: ['sige', 'ok', 'okay', 'see you', 'kita tayo'], say: 'Sige po, see you!', reply: 'See you sa {stop}!' },
];

// Driver writes, a customer answers.
export const DRIVER_TO_CUSTOMER = [
  { keys: ['good morning', 'hi', 'hello', 'paalis'], say: 'Good morning! Paalis na ako ng {start}.', reply: 'Good morning po! Papunta na ako sa {stop}.' },
  { keys: ['10 minutes', 'malapit na', 'minutes away'], say: '10 minutes na lang ako sa stop mo.', reply: 'Okay po, nandito na ako.' },
  { keys: ['nandito na', 'andito na', 'hazard', 'nasa stop'], say: 'Nandito na ako sa stop, naka-hazard lights.', reply: 'Nakita ko na po kayo, papunta na ako.' },
  { keys: ['nasaan ka', 'saan ka', 'where are you'], say: 'Nasaan ka exactly?', reply: 'Malapit po sa waiting shed, naka-blue jacket ako.' },
  { keys: ['late', 'traffic', 'trapik', 'delay'], say: 'Traffic, mga 10 minutes late ako.', reply: 'Okay lang po, salamat sa pag-inform.' },
  { keys: ['by', 'only wait', '3 minutes', 'hintay'], say: 'Paki-nasa stop ka na by {time}. 3 minutes lang ako makakapaghintay.', reply: 'Got it po, aagahan ko.' },
  { keys: ['gcash', 'maya'], say: 'Pwede ka bang mag-GCash?', reply: 'Yes po, send ko pagbaba.' },
  { keys: ['share', 'magkano', 'fare', 'bayad'], say: 'Ang share mo ay {fare}. Bayad ka na lang pagbaba.', reply: 'Noted po, may exact amount ako.' },
  { keys: ['bag', 'gamit', 'luggage'], say: 'Marami ka bang dalang gamit?', reply: 'Backpack lang po.' },
  { keys: ['maaga', 'early', 'earlier'], say: 'Okay lang ba kung umalis tayo 5 minutes earlier?', reply: 'Yes po, kaya ko.' },
  { keys: ['gas', 'gasolinahan', 'magpapagas'], say: 'Magpapagas lang ako saglit, 3 minutes.', reply: 'Sige po, no problem.' },
  { keys: ['harap', 'front'], say: 'Bakante yung front seat kung gusto mo.', reply: 'Thanks po, dun na lang ako.' },
  { keys: ['ulan', 'umuulan', 'rain', 'loob'], say: 'Umuulan, sa loob ka na lang ng store maghintay.', reply: 'Okay po, message niyo na lang ako pag nasa harap na kayo.' },
  { keys: ['hindi kita makita', "can't see", 'wave', 'kaway'], say: 'Hindi kita makita. Pwede kang kumaway?', reply: 'Kumakaway po ako malapit sa jeepney stop sign.' },
  { keys: ['tuloy', 'still coming', 'darating'], say: 'Tuloy ka pa ba?', reply: 'Yes po! Malapit na, 2 minutes.' },
  { keys: ['malapit na tayo', 'drop-off', 'bababa'], say: 'Malapit na tayo sa drop-off mo.', reply: 'Thanks po, sa {drop} na lang po.' },
  { keys: ['seatbelt', 'belt'], say: 'Paki-seatbelt lang, thanks.', reply: 'Done po!' },
  { keys: ['aircon', 'ac', 'malamig'], say: 'Okay lang ba yung aircon?', reply: 'Okay na okay po, salamat.' },
  { keys: ['bukas', 'tomorrow', 'same route'], say: 'Same route ako bukas kung kailangan mo ng seat.', reply: 'Book ulit ako mamayang gabi po.' },
  { keys: ['5:30', 'pauwi', 'hapon', 'balik'], say: 'Pauwi rin ako mamayang 5:30 PM.', reply: 'Nice po, baka i-book ko rin yun.' },
  { keys: ['naiwan', 'payong', 'nakalimutan', 'left your'], say: 'Naiwan mo yung payong mo sa car.', reply: 'Ay, salamat po! Pwede po bang dalhin niyo bukas?' },
  { keys: ['salamat', 'thank', 'thanks for riding'], say: 'Salamat sa pagsabay sa Joyn today!', reply: 'Salamat din po! Ingat sa byahe.' },
  { keys: ['cancel', 'sira', 'problema'], say: 'Kailangan kong mag-cancel today, may problema yung car.', reply: 'Okay po, salamat sa maagang pag-inform. Hahanap na lang ako ng ibang ride sa app.' },
  { keys: ['ibang car', 'different car', 'iba yung'], say: 'Iba yung car ko today: gray Mirage.', reply: 'Noted po, gray Mirage.' },
  { keys: ['kain', 'eat', 'food', 'drink'], say: 'Paki-iwas lang kumain sa loob ng car, thanks!', reply: 'Of course po.' },
  { keys: ['classmate', 'kasama', 'other seat'], say: 'Pwede mag-book yung classmate mo sa isang seat pa.', reply: 'Sasabihan ko po siyang mag-book sa app.' },
  { keys: ['highway stop', 'labas', 'bahay', 'detour'], say: 'Hindi ako makakasundo sa labas ng highway stops.', reply: 'Gets po, lalakad na lang ako papuntang {stop}.' },
  { keys: ['confirm', 'pickup', 'saang stop'], say: 'Pa-confirm ng pickup stop mo?', reply: '{stop} po, mga {time}.' },
  { keys: ['loading bay', 'hindi sa shed'], say: 'Nasa loading bay ako, hindi sa waiting shed.', reply: 'Okay po, papunta na ako diyan.' },
  { keys: ['sige', 'see you', 'ok', 'okay', 'kita tayo'], say: 'Sige, see you!', reply: 'See you po!' },
];

const FALLBACK = {
  customer: 'Noted! Kita tayo sa {stop}.',
  driver: 'Okay po, kita tayo sa {stop}.',
};

export function fill(text, vars) {
  return text.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : `{${k}}`));
}

// The answer to a message the user sent, for the user's role.
export function replyFor(role, text, vars) {
  const list = role === 'driver' ? DRIVER_TO_CUSTOMER : CUSTOMER_TO_DRIVER;
  const lower = text.toLowerCase();
  const t = ` ${lower} `;
  const exact = list.find((x) => fill(x.say, vars).toLowerCase() === lower);
  // Short keys (hi, ac, ok, by) must match a whole word; longer ones can match anywhere.
  const hit = exact || list.find((x) => x.keys.some((k) => (k.length <= 3 ? new RegExp(`(^|[^a-z])${k}([^a-z]|$)`).test(t) : t.includes(k))));
  return fill(hit ? hit.reply : FALLBACK[role], vars);
}

// Suggested replies: the next few messages this user hasn't sent yet.
export function suggestionsFor(role, sentTexts, vars, count = 4) {
  const list = role === 'driver' ? DRIVER_TO_CUSTOMER : CUSTOMER_TO_DRIVER;
  const sent = new Set(sentTexts.map((s) => s.toLowerCase()));
  return list.map((x) => fill(x.say, vars)).filter((s) => !sent.has(s.toLowerCase())).slice(0, count);
}

// Typing time grows with the reply's length, like a real person.
export const typingMs = (reply) => Math.min(3200, 900 + reply.length * 28);
