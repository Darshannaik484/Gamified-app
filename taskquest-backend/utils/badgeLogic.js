export const checkBadges = (xp) => {
  let badges = [];

  if (xp >= 100) badges.push("Bronze");
  if (xp >= 300) badges.push("Silver");
  if (xp >= 600) badges.push("Gold");

  return badges;
};
