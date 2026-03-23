export const getMetalPrice = (name) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (name === "Palladium") {
        reject("Error");
      } else {
        resolve({
          price: Math.floor(Math.random() * 10000),
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        });
      }
    }, 1000);
  });
};
