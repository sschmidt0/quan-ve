export const getStatusStyles = (status: string) => {
  switch (status) {
    case "cancelled":
      return { backgroundColor: "#FEE2E2", color: "#991B1B" };
    case "delayed":
      return { backgroundColor: "#FEF3C7", color: "#92400E" };
    case "on-time":
      return { backgroundColor: "#E0F2FE", color: "#075985" };
    default:
      return { backgroundColor: "#E0F2FE", color: "#075985" };
  }
};
