import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

export class VStackLayout{
    alignment: SwiftUI.HorizontalAlignment
    spacing: CoreGraphics.CGFloat
    /**
     * @paramLabel alignment
     * @paramLabel spacing
     */
    constructor(alignment: SwiftUI.HorizontalAlignment, spacing: CoreGraphics.CGFloat);
}