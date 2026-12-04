import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';

export class MagnificationGesture{
    minimumScaleDelta: CoreGraphics.CGFloat
    /**
     * @paramLabel minimumScaleDelta
     */
    constructor(minimumScaleDelta: CoreGraphics.CGFloat);
}