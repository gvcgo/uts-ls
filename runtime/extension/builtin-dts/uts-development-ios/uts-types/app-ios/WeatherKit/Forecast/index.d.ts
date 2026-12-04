import * as Swift from 'Swift';
import * as WeatherKit from 'WeatherKit';

export class Forecast<Element>{
    forecast: Element[]
    metadata: WeatherKit.WeatherMetadata
    startIndex: Swift.Int
    endIndex: Swift.Int
    /**
     * @paramLabel to
     */
    encode<Element>(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor<Element>(from: Swift.Decoder);
    summary: Swift.String
    /**
     * @paramLabel from
     */
    constructor<Element = WeatherKit.HourWeather>(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode<Element = WeatherKit.HourWeather>(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor<Element = WeatherKit.DayWeather>(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode<Element = WeatherKit.DayWeather>(to: Swift.Encoder): void;
}