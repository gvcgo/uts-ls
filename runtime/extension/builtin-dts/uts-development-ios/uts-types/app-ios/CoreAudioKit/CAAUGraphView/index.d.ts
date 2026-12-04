import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as QuartzCore from 'QuartzCore';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class CAAUGraphView extends UIKit.UIView{
    hideLabels: Swift.Bool
    /**
     * @paramLabel data
     */
    configure(data: ): void;
    data(): Foundation.NSDictionary;
    /**
     * @paramLabel of
     */
    layoutSublayers(of: QuartzCore.CALayer): void;
    /**
     * @paramLabel value
     */
    locationForX(value: Swift.Float): CoreGraphics.CGFloat;
    /**
     * @paramLabel value
     */
    locationForY(value: Swift.Float): CoreGraphics.CGFloat;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    touchesBegan(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    touchesMoved(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    touchesEnded(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * @paramLabel _
     */
    gestureRecognizerShouldBegin(param1: UIKit.UIGestureRecognizer): Swift.Bool;
}