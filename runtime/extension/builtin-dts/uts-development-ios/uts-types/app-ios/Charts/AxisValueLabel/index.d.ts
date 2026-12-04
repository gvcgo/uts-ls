import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';
import * as Charts from 'Charts';

export class AxisValueLabel<Content>{
    /**
     * @paramLabel centered
     * @paramLabel anchor
     * @paramLabel multiLabelAlignment
     * @paramLabel collisionResolution
     * @paramLabel offsetsMarks
     * @paramLabel orientation
     * @paramLabel horizontalSpacing
     * @paramLabel verticalSpacing
     */
    constructor<Content = Swift.Never>(centered: Swift.Bool, anchor: SwiftUI.UnitPoint, multiLabelAlignment: SwiftUI.Alignment, collisionResolution: Charts.AxisValueLabelCollisionResolution, offsetsMarks: Swift.Bool, orientation: Charts.AxisValueLabelOrientation, horizontalSpacing: CoreGraphics.CGFloat, verticalSpacing: CoreGraphics.CGFloat);
    /**
     * @paramLabel centered
     * @paramLabel anchor
     * @paramLabel multiLabelAlignment
     * @paramLabel collisionResolution
     * @paramLabel offsetsMarks
     * @paramLabel orientation
     * @paramLabel horizontalSpacing
     * @paramLabel verticalSpacing
     * @paramLabel content
     */
    constructor<Content>(centered: Swift.Bool, anchor: SwiftUI.UnitPoint, multiLabelAlignment: SwiftUI.Alignment, collisionResolution: Charts.AxisValueLabelCollisionResolution, offsetsMarks: Swift.Bool, orientation: Charts.AxisValueLabelOrientation, horizontalSpacing: CoreGraphics.CGFloat, verticalSpacing: CoreGraphics.CGFloat, content: (param0: void)=> Content);
    /**
     * @paramLabel _
     * @paramLabel centered
     * @paramLabel anchor
     * @paramLabel multiLabelAlignment
     * @paramLabel collisionResolution
     * @paramLabel offsetsMarks
     * @paramLabel orientation
     * @paramLabel horizontalSpacing
     * @paramLabel verticalSpacing
     */
    constructor<Content = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, centered: Swift.Bool, anchor: SwiftUI.UnitPoint, multiLabelAlignment: SwiftUI.Alignment, collisionResolution: Charts.AxisValueLabelCollisionResolution, offsetsMarks: Swift.Bool, orientation: Charts.AxisValueLabelOrientation, horizontalSpacing: CoreGraphics.CGFloat, verticalSpacing: CoreGraphics.CGFloat);
    /**
     * @paramLabel _
     * @paramLabel centered
     * @paramLabel anchor
     * @paramLabel multiLabelAlignment
     * @paramLabel collisionResolution
     * @paramLabel offsetsMarks
     * @paramLabel orientation
     * @paramLabel horizontalSpacing
     * @paramLabel verticalSpacing
     */
    constructor<Content = SwiftUI.Text, S>(param1: S, centered: Swift.Bool, anchor: SwiftUI.UnitPoint, multiLabelAlignment: SwiftUI.Alignment, collisionResolution: Charts.AxisValueLabelCollisionResolution, offsetsMarks: Swift.Bool, orientation: Charts.AxisValueLabelOrientation, horizontalSpacing: CoreGraphics.CGFloat, verticalSpacing: CoreGraphics.CGFloat);
    /**
     * @paramLabel format
     * @paramLabel centered
     * @paramLabel anchor
     * @paramLabel multiLabelAlignment
     * @paramLabel collisionResolution
     * @paramLabel offsetsMarks
     * @paramLabel orientation
     * @paramLabel horizontalSpacing
     * @paramLabel verticalSpacing
     */
    constructor<Content = Swift.Never, Format, Format.FormatInput>(format: Format, centered: Swift.Bool, anchor: SwiftUI.UnitPoint, multiLabelAlignment: SwiftUI.Alignment, collisionResolution: Charts.AxisValueLabelCollisionResolution, offsetsMarks: Swift.Bool, orientation: Charts.AxisValueLabelOrientation, horizontalSpacing: CoreGraphics.CGFloat, verticalSpacing: CoreGraphics.CGFloat);
}