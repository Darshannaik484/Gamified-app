export const updateStreak = (lastDate) => {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (!lastDate) return 1;

  if (lastDate.toDateString() === yesterday.toDateString()) {
    return 1; // continue streak
  }

  return 0; // reset
};
