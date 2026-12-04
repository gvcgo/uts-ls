import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';

export class EdgeInsets{
    top: CoreGraphics.CGFloat
    leading: CoreGraphics.CGFloat
    bottom: CoreGraphics.CGFloat
    trailing: CoreGraphics.CGFloat
    /**
     * @paramLabel top
     * @paramLabel leading
     * @paramLabel bottom
     * @paramLabel trailing
     */
    constructor(top: CoreGraphics.CGFloat, leading: CoreGraphics.CGFloat, bottom: CoreGraphics.CGFloat, trailing: CoreGraphics.CGFloat);
    constructor();
    /**
     * @paramLabel _
     */
    constructor(param1: UIKit.NSDirectionalEdgeInsets);
    animatableData: SwiftUI.AnimatablePair<CoreGraphics.CGFloat, SwiftUI.AnimatablePair>
}