import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRWindowCoveringMode{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static motorDirectionReversed: Matter.MTRWindowCoveringMode
    static calibrationMode: Matter.MTRWindowCoveringMode
    static maintenanceMode: Matter.MTRWindowCoveringMode
    static ledFeedback: Matter.MTRWindowCoveringMode
}