import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRWindowCoveringFeature{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static lift: Matter.MTRWindowCoveringFeature
    static tilt: Matter.MTRWindowCoveringFeature
    static positionAwareLift: Matter.MTRWindowCoveringFeature
    static absolutePosition: Matter.MTRWindowCoveringFeature
    static positionAwareTilt: Matter.MTRWindowCoveringFeature
}