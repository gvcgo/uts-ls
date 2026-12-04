import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRWindowCoveringConfigStatus{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static operational: Matter.MTRWindowCoveringConfigStatus
    static onlineReserved: Matter.MTRWindowCoveringConfigStatus
    static liftMovementReversed: Matter.MTRWindowCoveringConfigStatus
    static liftPositionAware: Matter.MTRWindowCoveringConfigStatus
    static tiltPositionAware: Matter.MTRWindowCoveringConfigStatus
    static liftEncoderControlled: Matter.MTRWindowCoveringConfigStatus
    static tiltEncoderControlled: Matter.MTRWindowCoveringConfigStatus
}