// $1,234.50 এই ফরম্যাটে টাকা দেখানোর ফাংশন
export const money = (n) =>
  "$" +
  Number(n).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

// দশমিক ছাড়া (যেমন $189)
export const moneyShort = (n) => "$" + Math.round(n);
