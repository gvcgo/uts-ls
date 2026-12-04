import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CACornerMask{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static layerMinXMinYCorner: QuartzCore.CACornerMask
    static layerMaxXMinYCorner: QuartzCore.CACornerMask
    static layerMinXMaxYCorner: QuartzCore.CACornerMask
    static layerMaxXMaxYCorner: QuartzCore.CACornerMask
}