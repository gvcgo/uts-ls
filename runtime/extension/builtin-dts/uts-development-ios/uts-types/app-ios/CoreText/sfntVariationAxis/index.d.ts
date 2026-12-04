import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class sfntVariationAxis{
    constructor();
    /**
     * @paramLabel axisTag
     * @paramLabel minValue
     * @paramLabel defaultValue
     * @paramLabel maxValue
     * @paramLabel flags
     * @paramLabel nameID
     */
    constructor(axisTag: Swift.UInt32, minValue: Swift.Int32, defaultValue: Swift.Int32, maxValue: Swift.Int32, flags: Swift.Int16, nameID: Swift.Int16);
}