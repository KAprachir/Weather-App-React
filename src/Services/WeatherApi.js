export const fetchWeather = async (city) => {
  const apiKey = "3b17a8f7976138c7d4b3eddfd0236100";

  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`,
  );

  const data = await res.json();

  if (data.cod !== 200) {
    throw new Error("City not found");
  }

  return data;
};
