import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTROnOffFeature{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static lighting: Matter.MTROnOffFeature
}