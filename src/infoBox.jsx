import { Card, CardContent, Typography } from "@mui/material";

export default function InfoBox({ info }) {
  const HOT_URL = "https://images.unsplash.com/photo-1699888346595-88d6fee942a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG90JTIwaW1hZ2V8ZW58MHx8MHx8fDA%3D";
  const COLD_URL = "https://plus.unsplash.com/premium_photo-1668792545129-72d876248c1b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29sZCUyMGltYWdlfGVufDB8fDB8fHww";
  const RAIN_URL = "https://plus.unsplash.com/premium_photo-1664303020217-29f776002c7c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmFpbiUyMGltYWdlfGVufDB8fDB8fHww";

  let imageUrl = "";

  if (info.humidity > 80) {
      imageUrl = HOT_URL;

  } else if (info.temp > 15) {
    imageUrl = RAIN_URL;
  } else {
    imageUrl = COLD_URL;
  }

  return (
    <Card sx={{ maxWidth: 345, margin: "20px auto" }}>
      <img
        src={imageUrl}
        alt="weather"
        style={{ height: 200, width: "100%", objectFit: "cover" }}
      />
      <CardContent>
        <Typography variant="h5">{info.city}</Typography>
        <Typography variant="body2">Temperature: {info.temp}°C</Typography>
        <Typography variant="body2">Humidity: {info.humidity}%</Typography>
        <Typography variant="body2">Feels Like: {info.feels_like}°C</Typography>
      </CardContent>
    </Card>
  );
}
