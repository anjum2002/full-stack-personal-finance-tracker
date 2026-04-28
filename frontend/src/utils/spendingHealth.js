export function getSpendingHealth(income, expense) {
  const utilization = income > 0 ? expense / income : 0;
  if (utilization > 0.9) {
    return { label: 'High risk', message: 'You are using most of your income for spending.' };
  }
  if (utilization > 0.7) {
    return { label: 'Moderate risk', message: 'Your spending is higher than recommended.' };
  }
  return { label: 'Healthy', message: 'Your spending is under control.' };
}
