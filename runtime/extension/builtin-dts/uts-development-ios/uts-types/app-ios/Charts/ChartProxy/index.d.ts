import * as Swift from 'Swift';
import * as Charts from 'Charts';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

export class ChartProxy{
    plotAreaFrame: SwiftUI.Anchor<CoreFoundation.CGRect>
    plotAreaSize: CoreFoundation.CGSize
    /**
     * @paramLabel forX
     */
    position<P>(forX: P): CoreGraphics.CGFloat;
    /**
     * @paramLabel forY
     */
    position<P>(forY: P): CoreGraphics.CGFloat;
    /**
     * @paramLabel for
     */
    position<X, Y>(_for: [X, Y]): CoreFoundation.CGPoint;
    /**
     * @paramLabel forX
     */
    positionRange<P>(forX: P): Swift.ClosedRange<CoreGraphics.CGFloat>;
    /**
     * @paramLabel forY
     */
    positionRange<P>(forY: P): Swift.ClosedRange<CoreGraphics.CGFloat>;
    /**
     * @paramLabel for
     */
    positionRange<X, Y>(_for: [X, Y]): CoreFoundation.CGRect;
    /**
     * @paramLabel atX
     * @paramLabel as
     */
    value<P>(atX: CoreGraphics.CGFloat, as: P): P;
    /**
     * @paramLabel atY
     * @paramLabel as
     */
    value<P>(atY: CoreGraphics.CGFloat, as: P): P;
    /**
     * @paramLabel at
     * @paramLabel as
     */
    value<X, Y>(at: CoreFoundation.CGPoint, as: [X, Y]): [X, Y];
}