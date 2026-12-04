import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRLevelControlFeature{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static onOff: Matter.MTRLevelControlFeature
    static lighting: Matter.MTRLevelControlFeature
    static frequency: Matter.MTRLevelControlFeature
}