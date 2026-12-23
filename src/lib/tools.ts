export const getExperience = (startYear: number): number => {
  return new Date().getFullYear() - startYear;
};
