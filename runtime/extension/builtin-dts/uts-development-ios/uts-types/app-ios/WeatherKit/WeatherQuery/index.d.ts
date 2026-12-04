import * as Foundation from 'Foundation';
import * as WeatherKit from 'WeatherKit';

export class WeatherQuery<T>{
    static current: WeatherKit.WeatherQuery<WeatherKit.CurrentWeather>
    static minute: WeatherKit.WeatherQuery
    static hourly: WeatherKit.WeatherQuery<WeatherKit.Forecast>
    static daily: WeatherKit.WeatherQuery<WeatherKit.Forecast>
    static alerts: WeatherKit.WeatherQuery
    static availability: WeatherKit.WeatherQuery<WeatherKit.WeatherAvailability>
    /**
     * @paramLabel startDate
     * @paramLabel endDate
     */
    static daily<T = WeatherKit.Forecast<WeatherKit.DayWeather>>(startDate: Foundation.Date, endDate: Foundation.Date): WeatherKit.WeatherQuery<T>;
    /**
     * @paramLabel startDate
     * @paramLabel endDate
     */
    static hourly<T = WeatherKit.Forecast<WeatherKit.HourWeather>>(startDate: Foundation.Date, endDate: Foundation.Date): WeatherKit.WeatherQuery<T>;
}