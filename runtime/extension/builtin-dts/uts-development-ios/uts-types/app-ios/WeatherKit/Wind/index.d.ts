export * from "./CompassDirection"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as WeatherKit from 'WeatherKit';

export class Wind{
    compassDirection: WeatherKit.Wind.CompassDirection
    direction: Foundation.Measurement<Foundation.UnitAngle>
    speed: Foundation.Measurement<Foundation.UnitSpeed>
    gust: Foundation.Measurement<Foundation.UnitSpeed>
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}