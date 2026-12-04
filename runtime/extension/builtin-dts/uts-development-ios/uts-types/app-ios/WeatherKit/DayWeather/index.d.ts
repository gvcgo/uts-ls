import * as Swift from 'Swift';
import * as WeatherKit from 'WeatherKit';
import * as Foundation from 'Foundation';

export class DayWeather{
    date: Foundation.Date
    condition: WeatherKit.WeatherCondition
    symbolName: Swift.String
    highTemperature: Foundation.Measurement<Foundation.UnitTemperature>
    lowTemperature: Foundation.Measurement<Foundation.UnitTemperature>
    precipitation: WeatherKit.Precipitation
    precipitationChance: Swift.Double
    rainfallAmount: Foundation.Measurement<Foundation.UnitLength>
    snowfallAmount: Foundation.Measurement<Foundation.UnitLength>
    sun: WeatherKit.SunEvents
    moon: WeatherKit.MoonEvents
    uvIndex: WeatherKit.UVIndex
    wind: WeatherKit.Wind
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}