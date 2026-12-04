import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export class AnimationFillMode{
    rawValue: Swift.Int8
    static none: RealityFoundation.AnimationFillMode
    static forwards: RealityFoundation.AnimationFillMode
    static backwards: RealityFoundation.AnimationFillMode
    static both: RealityFoundation.AnimationFillMode
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int8);
}