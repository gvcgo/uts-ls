export * from "./ScaleType"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Accessibility from 'Accessibility';

export class AXNumericDataAxisDescriptor extends ObjectiveC.NSObject{
    scaleType: Accessibility.AXNumericDataAxisDescriptor.ScaleType
    valueDescriptionProvider: (param0: (Swift.Double))=> Swift.String
    range: Swift.ClosedRange<Swift.Double>
    gridlinePositions: Swift.Double[]
    /**
     * @paramLabel title
     * @paramLabel range
     * @paramLabel gridlinePositions
     * @paramLabel valueDescriptionProvider
     */
    constructor(title: Swift.String, range: Swift.ClosedRange<Swift.Double>, gridlinePositions: Swift.Double[], valueDescriptionProvider: (param0: (Swift.Double))=> Swift.String);
    /**
     * @paramLabel attributedTitle
     * @paramLabel range
     * @paramLabel gridlinePositions
     * @paramLabel valueDescriptionProvider
     */
    constructor(attributedTitle: Foundation.NSAttributedString, range: Swift.ClosedRange<Swift.Double>, gridlinePositions: Swift.Double[], valueDescriptionProvider: (param0: (Swift.Double))=> Swift.String);
}