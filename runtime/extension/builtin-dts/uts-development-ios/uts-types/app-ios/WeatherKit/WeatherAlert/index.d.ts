import * as WeatherKit from 'WeatherKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class WeatherAlert{
    detailsURL: Foundation.URL
    source: Swift.String
    summary: Swift.String
    region: Swift.String
    severity: WeatherKit.WeatherSeverity
    metadata: WeatherKit.WeatherMetadata
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}