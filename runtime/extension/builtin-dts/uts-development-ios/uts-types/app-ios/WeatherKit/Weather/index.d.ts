import * as Swift from 'Swift';
import * as WeatherKit from 'WeatherKit';

export class Weather{
    currentWeather: WeatherKit.CurrentWeather
    minuteForecast: WeatherKit.Forecast<WeatherKit.MinuteWeather>
    hourlyForecast: WeatherKit.Forecast<WeatherKit.HourWeather>
    dailyForecast: WeatherKit.Forecast<WeatherKit.DayWeather>
    weatherAlerts: WeatherKit.WeatherAlert[]
    availability: WeatherKit.WeatherAvailability
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}