import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRColorControlFeature{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static hueAndSaturation: Matter.MTRColorControlFeature
    static enhancedHue: Matter.MTRColorControlFeature
    static colorLoop: Matter.MTRColorControlFeature
    static XY: Matter.MTRColorControlFeature
    static colorTemperature: Matter.MTRColorControlFeature
}