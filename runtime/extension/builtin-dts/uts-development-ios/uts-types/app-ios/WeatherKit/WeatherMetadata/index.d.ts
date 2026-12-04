import * as WeatherKit from 'WeatherKit';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as Foundation from 'Foundation';

export class WeatherMetadata{
    date: Foundation.Date
    expirationDate: Foundation.Date
    location: CoreLocation.CLLocation
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}