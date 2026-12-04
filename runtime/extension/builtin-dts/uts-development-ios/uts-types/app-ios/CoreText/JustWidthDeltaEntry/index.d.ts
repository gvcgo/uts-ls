import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class JustWidthDeltaEntry{
    constructor();
    /**
     * @paramLabel justClass
     * @paramLabel beforeGrowLimit
     * @paramLabel beforeShrinkLimit
     * @paramLabel afterGrowLimit
     * @paramLabel afterShrinkLimit
     * @paramLabel growFlags
     * @paramLabel shrinkFlags
     */
    constructor(justClass: Swift.UInt32, beforeGrowLimit: Swift.Int32, beforeShrinkLimit: Swift.Int32, afterGrowLimit: Swift.Int32, afterShrinkLimit: Swift.Int32, growFlags: Swift.UInt16, shrinkFlags: Swift.UInt16);
}