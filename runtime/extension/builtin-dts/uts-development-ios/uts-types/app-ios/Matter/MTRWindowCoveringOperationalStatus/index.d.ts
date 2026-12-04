import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRWindowCoveringOperationalStatus{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static global: Matter.MTRWindowCoveringOperationalStatus
    static lift: Matter.MTRWindowCoveringOperationalStatus
    static tilt: Matter.MTRWindowCoveringOperationalStatus
}