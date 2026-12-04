import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

export class BasicChartSymbolShape{
    /**
     * @paramLabel in
     */
    path(_in: CoreFoundation.CGRect): SwiftUI.Path;
    perceptualUnitRect: CoreFoundation.CGRect
    /**
     * @paramLabel lineWidth
     */
    strokeBorder(lineWidth: CoreGraphics.CGFloat): some;
}