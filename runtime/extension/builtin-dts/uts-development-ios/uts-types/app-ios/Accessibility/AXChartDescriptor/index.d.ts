export * from "./ContentDirection"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Accessibility from 'Accessibility';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class AXChartDescriptor extends ObjectiveC.NSObject{
    title: Swift.String
    attributedTitle: Foundation.NSAttributedString
    summary: Swift.String
    contentDirection: Accessibility.AXChartDescriptor.ContentDirection
    contentFrame: CoreFoundation.CGRect
    series: Accessibility.AXDataSeriesDescriptor[]
    yAxis: Accessibility.AXNumericDataAxisDescriptor
    xAxis: Accessibility.AXDataAxisDescriptor
    additionalAxes: Accessibility.AXDataAxisDescriptor[]
    /**
     * @paramLabel title
     * @paramLabel summary
     * @paramLabel xAxis
     * @paramLabel yAxis
     * @paramLabel additionalAxes
     * @paramLabel series
     */
    constructor(title: Swift.String, summary: Swift.String, xAxis: Accessibility.AXDataAxisDescriptor, yAxis: Accessibility.AXNumericDataAxisDescriptor, additionalAxes: Accessibility.AXDataAxisDescriptor[], series: Accessibility.AXDataSeriesDescriptor[]);
    /**
     * @paramLabel attributedTitle
     * @paramLabel summary
     * @paramLabel xAxis
     * @paramLabel yAxis
     * @paramLabel additionalAxes
     * @paramLabel series
     */
    constructor(attributedTitle: Foundation.NSAttributedString, summary: Swift.String, xAxis: Accessibility.AXDataAxisDescriptor, yAxis: Accessibility.AXNumericDataAxisDescriptor, additionalAxes: Accessibility.AXDataAxisDescriptor[], series: Accessibility.AXDataSeriesDescriptor[]);
}