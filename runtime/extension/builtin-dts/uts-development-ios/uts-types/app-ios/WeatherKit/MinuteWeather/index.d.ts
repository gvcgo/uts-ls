import * as Swift from 'Swift';
import * as WeatherKit from 'WeatherKit';
import * as Foundation from 'Foundation';

export class MinuteWeather{
    date: Foundation.Date
    precipitation: WeatherKit.Precipitation
    precipitationChance: Swift.Double
    precipitationIntensity: Foundation.Measurement<Foundation.UnitSpeed>
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}