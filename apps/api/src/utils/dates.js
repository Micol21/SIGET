export const formatAR = (date) => {
  if (!date) return null;
  return new Intl.DateTimeFormat("es-AR", {
    timeZone: "America/Argentina/Buenos_Aires",
    dateStyle: "short",
    timeStyle: "medium",
    hour12: false,
  }).format(new Date(date));
};