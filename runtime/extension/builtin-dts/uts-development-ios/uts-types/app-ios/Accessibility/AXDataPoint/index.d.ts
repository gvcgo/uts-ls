export * from "./Value"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Accessibility from 'Accessibility';

export class AXDataPoint extends ObjectiveC.NSObject{
    xValue: Accessibility.AXDataPointValue
    yValue: Accessibility.AXDataPointValue
    label: Swift.String
    attributedLabel: Foundation.NSAttributedString
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel additionalValues
     * @paramLabel label
     */
    constructor(x: Swift.Double, y: Swift.Double, additionalValues: Accessibility.AXDataPoint.Value[], label: Swift.String);
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel additionalValues
     * @paramLabel label
     */
    constructor(x: Swift.String, y: Swift.Double, additionalValues: Accessibility.AXDataPoint.Value[], label: Swift.String);
}