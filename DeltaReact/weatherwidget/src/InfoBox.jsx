import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox({info}){
    const INIT_URL = "https://images.unsplash.com/photo-1722858343990-1604f540c15d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    let info = {
        city : "Delhi",
        feelslike : 24.84,
        temp : 25.85,
        tempMin : 25.05,
        tempMax : 25.05,
        Humidity : 47,
        weather : "haze",
    };
    return (
        <div className="InfoBox">
            <div className="cardContainer">
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={INIT_URL}
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city}
                        </Typography>
                        <Typography variant="body2"  color='text.secondary' component={"span"}>
                            <p>
                                Temperature = {info.temp}&deg;C
                            </p>
                            <p>Humidity = {info.Humidity}</p>
                            <p>MinTemp = {info.tempMin}&deg;C</p>
                            <p>MaxTemp = {info.tempMax}&deg;C</p>
                            <p>FeelsLike = {info.feelslike}</p>
                            <p>The weather is described as {info.weather}</p>
                        </Typography>
                    </CardContent>
      
                </Card>
            </div>
        </div>
    );
}