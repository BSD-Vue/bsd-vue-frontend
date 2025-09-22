export function isValidAssignment(assignment) {
  return (
    assignment.points !== null &&
    assignment.possible !== null &&
    !isNaN(assignment.points) &&
    !isNaN(assignment.possible)
  );
}

export default function calcGrade(marks, isGradeScale100, full = true) {
  let catSums = {};
  for (let key in marks.categories) {
    catSums[key] = {
      points: 0,
      possible: 0,
      weight: marks.categories[key].weight,
    };
  }

  for (const assignment of marks.assignments.filter(
    (assignment) => !assignment.deleted
  )) {
    if (isValidAssignment(assignment)) {
      catSums[assignment.category].points += assignment.points;
      catSums[assignment.category].possible += assignment.possible;
    }
  }

  let weightedSum = 0;
  let totalWeight = 0;

  for (const category of Object.values(catSums)) {
    if (category.possible !== 0) {
      weightedSum += (category.points / category.possible) * category.weight;
      totalWeight += category.weight;
    }
  }

  if (!full) {
    return [catSums, weightedSum, totalWeight];
  }

  if (totalWeight === 0) {
    return "N/A";
  }

  let score = (weightedSum / totalWeight).toFixed(3) * 100;
  if (!isGradeScale100) {
    score /= 25;
  }
  return score.toFixed(1);
}

export function scoreNeeded(marks, wantedPerc, assignment) {
  let [catSums, weightedSum, totalWeight] = calcGrade(marks, true, false);

  const category = catSums[assignment.category]; // category of assignemnt

  if (category.possible) {
    weightedSum -= (category.points / category.possible) * category.weight;
  } else {
    totalWeight += category.weight;
  }

  const neededCategoryPerc =
    ((marks.isScale100 ? wantedPerc - 0.0005 : wantedPerc * 25 - 0.0125) *
      totalWeight -
      weightedSum) /
    category.weight;

  const neededCatPoints =
    neededCategoryPerc *
    (isValidAssignment(assignment)
      ? category.possible
      : category.possible + assignment.possible);

  return Math.max(
    (
      neededCatPoints -
      category.points +
      (isValidAssignment(assignment) ? assignment.points : 0) +
      0.1
    ).toFixed(1),
    0
  );
}
