import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRFanControlWindSupportMask{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static sleepWind: Matter.MTRFanControlWindSupportMask
    static naturalWind: Matter.MTRFanControlWindSupportMask
}