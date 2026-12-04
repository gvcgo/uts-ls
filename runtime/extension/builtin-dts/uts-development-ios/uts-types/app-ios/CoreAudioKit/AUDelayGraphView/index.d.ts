import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudioKit from 'CoreAudioKit';
import * as Swift from 'Swift';

export class AUDelayGraphView extends CoreAudioKit.CAAUGraphView{
    invert: Swift.Bool
    accessibilityIncrement(): void;
    accessibilityDecrement(): void;
    accessibilityActivate(): Swift.Bool;
    dataSource: (CoreAudioKit.CAAUViewParameterDataSource)
    /**
     * @paramLabel data
     */
    configure(data: ): void;
    zoomFactor: Swift.Float
    /**
     * @paramLabel for
     * @paramLabel value
     */
    update(_for: Swift.UInt32, value: Swift.Float): void;
    graphFrame(): CoreFoundation.CGRect;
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
    tintColorDidChange(): void;
}