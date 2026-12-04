import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as WeatherKit from 'WeatherKit';

export class MoonEvents{
    phase: WeatherKit.MoonPhase
    moonrise: Foundation.Date
    moonset: Foundation.Date
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}