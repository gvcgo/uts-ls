import * as WeatherKit from 'WeatherKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class WeatherAttribution{
    serviceName: Swift.String
    legalPageURL: Foundation.URL
    squareMarkURL: Foundation.URL
    combinedMarkDarkURL: Foundation.URL
    combinedMarkLightURL: Foundation.URL
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}