import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRKeypadInputFeature{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static navigationKeyCodes: Matter.MTRKeypadInputFeature
    static locationKeys: Matter.MTRKeypadInputFeature
    static numberKeys: Matter.MTRKeypadInputFeature
}