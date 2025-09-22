export default function pickHex(weight) {
  const color1 = [29, 78, 216];
  const color2 = [249, 115, 22];

  var p = weight;

  var w = p * 2 - 1;
  var w1 = (w / 1 + 1) / 2;
  var w2 = 1 - w1;
  var rgb = [
    Math.round(color1[0] * w1 + color2[0] * w2),
    Math.round(color1[1] * w1 + color2[1] * w2),
    Math.round(color1[2] * w1 + color2[2] * w2),
  ];

  return "rgb(" + rgb.join() + ")";
}
