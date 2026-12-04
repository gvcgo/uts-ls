import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudioKit from 'CoreAudioKit';

export class CACompressionView extends CoreAudioKit.CAAUGraphView{
    dataSource: (CoreAudioKit.AUCompressionParameterDataSource)
    accessibilityElements: any[]
    updateCompressionExpansionPaths(): void;
    updateCompressionTriangle(): void;
    updateGraph(): void;
    graphFrame(): CoreFoundation.CGRect;
    /**
     * @paramLabel location
     */
    valueForX(location: CoreGraphics.CGFloat): Swift.Float;
    /**
     * @paramLabel location
     */
    valueForY(location: CoreGraphics.CGFloat): Swift.Float;
    tintColorDidChange(): void;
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
}