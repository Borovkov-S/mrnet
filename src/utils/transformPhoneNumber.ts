export const transformPhoneNumber = (phone: string) => {
  return "+7" + phone.split(" ").join("").slice(1);
};
