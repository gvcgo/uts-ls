import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

export class HStackLayout{
    alignment: SwiftUI.VerticalAlignment
    spacing: CoreGraphics.CGFloat
    /**
     * @paramLabel alignment
     * @paramLabel spacing
     */
    constructor(alignment: SwiftUI.VerticalAlignment, spacing: CoreGraphics.CGFloat);
}