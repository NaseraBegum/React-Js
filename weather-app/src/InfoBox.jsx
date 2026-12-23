import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnySnowingIcon from '@mui/icons-material/SunnySnowing';
export default function InfoBox({info}){
    const INIT_URL =
    "https://images.unsplash.com/photo-1626124902047-f3db8b02f740?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    const HOT_URL ="https://images.unsplash.com/photo-1447601932606-2b63e2e64331?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    const COLD_URL = "https://images.unsplash.com/photo-1668531387310-9c3c2f272d52?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    const RAIN_URL ="https://media.istockphoto.com/id/498063665/photo/rainy-landscape.webp?a=1&b=1&s=612x612&w=0&k=20&c=hOE6L7f7OoSKUW1Q4tR27GoEkOU_ywKJGCvSO77SeZg="
    return(
        <div className="InfoBox">
            <div className='cardContainer'>
                <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80 
          ?RAIN_URL : 
          info.temp>15 
          ? HOT_URL :
          COLD_URL
        }
        title="green iguana"
      />
      <CardContent>
       <Typography gutterBottom variant="h5" component="div">
      {info.city}
      {info.humidity > 80
        ? <ThunderstormIcon />
        : info.temp > 15
        ? <SunnySnowingIcon />
        : <AcUnitIcon />
        }
    </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component="span">
          <div>Temperature = {info.temp}&deg;C</div>
           <div>Humidity = {info.humidity}</div>
           <p>Min Temp = {info.tempMin} </p>
           <p>Max Temp = {info.tempMax} </p>
           <p>The weather can be described as <i>{info.weather}</i> amd  feelsLike {info.feelsLike}&deg;C </p>
        </Typography>
      </CardContent>
     
    </Card>
        </div>
        </div>
    )
}