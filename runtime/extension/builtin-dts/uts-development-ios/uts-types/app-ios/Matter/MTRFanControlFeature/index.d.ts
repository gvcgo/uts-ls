import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRFanControlFeature{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static multiSpeed: Matter.MTRFanControlFeature
    static auto: Matter.MTRFanControlFeature
    static rocking: Matter.MTRFanControlFeature
    static wind: Matter.MTRFanControlFeature
}