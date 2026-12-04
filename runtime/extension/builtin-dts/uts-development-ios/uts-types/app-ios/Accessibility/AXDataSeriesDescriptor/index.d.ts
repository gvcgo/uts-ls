import * as ObjectiveC from 'ObjectiveC';
import * as Accessibility from 'Accessibility';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class AXDataSeriesDescriptor extends ObjectiveC.NSObject{
    name: Swift.String
    attributedName: Foundation.NSAttributedString
    isContinuous: Swift.Bool
    dataPoints: Accessibility.AXDataPoint[]
    /**
     * @paramLabel name
     * @paramLabel isContinuous
     * @paramLabel dataPoints
     */
    constructor(name: Swift.String, isContinuous: Swift.Bool, dataPoints: Accessibility.AXDataPoint[]);
    /**
     * @paramLabel attributedName
     * @paramLabel isContinuous
     * @paramLabel dataPoints
     */
    constructor(attributedName: Foundation.NSAttributedString, isContinuous: Swift.Bool, dataPoints: Accessibility.AXDataPoint[]);
}