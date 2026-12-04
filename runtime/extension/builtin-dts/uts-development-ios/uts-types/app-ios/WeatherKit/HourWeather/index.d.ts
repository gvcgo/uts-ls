import * as WeatherKit from 'WeatherKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class HourWeather{
    date: Foundation.Date
    cloudCover: Swift.Double
    condition: WeatherKit.WeatherCondition
    symbolName: Swift.String
    dewPoint: Foundation.Measurement<Foundation.UnitTemperature>
    humidity: Swift.Double
    isDaylight: Swift.Bool
    precipitation: WeatherKit.Precipitation
    precipitationChance: Swift.Double
    precipitationAmount: Foundation.Measurement<Foundation.UnitLength>
    pressure: Foundation.Measurement<Foundation.UnitPressure>
    pressureTrend: WeatherKit.PressureTrend
    temperature: Foundation.Measurement<Foundation.UnitTemperature>
    apparentTemperature: Foundation.Measurement<Foundation.UnitTemperature>
    uvIndex: WeatherKit.UVIndex
    visibility: Foundation.Measurement<Foundation.UnitLength>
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