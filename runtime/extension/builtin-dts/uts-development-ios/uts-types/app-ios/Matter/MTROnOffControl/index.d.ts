import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTROnOffControl{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static acceptOnlyWhenOn: Matter.MTROnOffControl
}