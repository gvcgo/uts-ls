import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRColorControlColorLoopUpdateFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static updateAction: Matter.MTRColorControlColorLoopUpdateFlags
    static updateDirection: Matter.MTRColorControlColorLoopUpdateFlags
    static updateTime: Matter.MTRColorControlColorLoopUpdateFlags
    static updateStartHue: Matter.MTRColorControlColorLoopUpdateFlags
}