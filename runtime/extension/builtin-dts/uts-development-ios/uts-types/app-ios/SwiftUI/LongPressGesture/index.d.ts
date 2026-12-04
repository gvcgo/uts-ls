import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

export class LongPressGesture{
    minimumDuration: Swift.Double
    maximumDistance: CoreGraphics.CGFloat
    /**
     * @paramLabel minimumDuration
     * @paramLabel maximumDistance
     */
    constructor(minimumDuration: Swift.Double, maximumDistance: CoreGraphics.CGFloat);
}