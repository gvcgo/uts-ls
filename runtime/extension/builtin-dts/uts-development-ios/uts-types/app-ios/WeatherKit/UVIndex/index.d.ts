export * from "./ExposureCategory"

import * as WeatherKit from 'WeatherKit';
import * as Swift from 'Swift';

export class UVIndex{
    value: Swift.Int
    category: WeatherKit.UVIndex.ExposureCategory
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}