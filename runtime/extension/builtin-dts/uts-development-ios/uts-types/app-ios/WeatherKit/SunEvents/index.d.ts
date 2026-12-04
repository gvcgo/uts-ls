import * as WeatherKit from 'WeatherKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class SunEvents{
    astronomicalDawn: Foundation.Date
    nauticalDawn: Foundation.Date
    civilDawn: Foundation.Date
    sunrise: Foundation.Date
    solarNoon: Foundation.Date
    sunset: Foundation.Date
    civilDusk: Foundation.Date
    nauticalDusk: Foundation.Date
    astronomicalDusk: Foundation.Date
    solarMidnight: Foundation.Date
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}