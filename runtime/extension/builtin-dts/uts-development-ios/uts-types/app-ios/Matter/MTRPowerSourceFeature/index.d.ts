import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRPowerSourceFeature{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static wired: Matter.MTRPowerSourceFeature
    static battery: Matter.MTRPowerSourceFeature
    static rechargeable: Matter.MTRPowerSourceFeature
    static replaceable: Matter.MTRPowerSourceFeature
}