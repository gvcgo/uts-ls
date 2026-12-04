export * from "./AvailabilityKind"

import * as Swift from 'Swift';
import * as WeatherKit from 'WeatherKit';

export class WeatherAvailability{
    minuteAvailability: WeatherKit.WeatherAvailability.AvailabilityKind
    alertAvailability: WeatherKit.WeatherAvailability.AvailabilityKind
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}