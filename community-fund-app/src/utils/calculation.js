export const getTotalCollected = (contributions) => {
  return contributions.reduce((sum, c) => sum + Number(c.amount), 0);
};

export const getMemberTotalPaid = (contributions, memberId) => {
  return contributions
    .filter((c) => c.memberId === memberId)
    .reduce((sum, c) => sum + Number(c.amount), 0);
};
