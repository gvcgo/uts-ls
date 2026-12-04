export * from "./Length"

import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';
import * as Charts from 'Charts';

export class AxisTick{
    /**
     * @paramLabel centered
     * @paramLabel length
     * @paramLabel stroke
     */
    constructor(centered: Swift.Bool, length: Charts.AxisTick.Length, stroke: SwiftUI.StrokeStyle);
    /**
     * @paramLabel centered
     * @paramLabel length
     * @paramLabel stroke
     */
    constructor(centered: Swift.Bool, length: CoreGraphics.CGFloat, stroke: SwiftUI.StrokeStyle);
}