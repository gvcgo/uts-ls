import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';
import * as Charts from 'Charts';

export interface AxisMark{
    /**
     * @paramLabel _
     */
    foregroundStyle<AxisMark, S>(param1: S): some;
    /**
     * @paramLabel _
     */
    font<AxisMark>(param1: SwiftUI.Font): some;
    /**
     * @paramLabel x
     * @paramLabel y
     */
    offset<AxisMark>(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): some;
    /**
     * @paramLabel _
     */
    offset<AxisMark>(param1: CoreFoundation.CGSize): some;
}