import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreAudioKit from 'CoreAudioKit';

export class CAAUEQGraphView extends CoreAudioKit.CAAUGraphView{
    dataSource: CoreAudioKit.CAAUViewParameterDataSource
    removeFromSuperview(): void;
    tintColorDidChange(): void;
    accessibilityElements: any[]
    /**
     * @paramLabel for
     * @paramLabel for
     */
    addPointControl(_for: Swift.UInt32, _for: Swift.UInt32): CoreAudioKit.CAAUFilterControl;
    /**
     * @paramLabel for
     * @paramLabel width
     */
    addRegionControl(_for: Swift.UInt32, width: Swift.UInt32): CoreAudioKit.CAAUFilterControl;
    /**
     * @paramLabel for
     * @paramLabel width
     * @paramLabel useTrianglesForWidth
     */
    addRegionControl(_for: Swift.UInt32, width: Swift.UInt32, useTrianglesForWidth: Swift.Bool): CoreAudioKit.CAAUFilterControl;
    /**
     * @paramLabel for
     * @paramLabel y
     * @paramLabel width
     */
    addRegionControl(_for: Swift.UInt32, y: Swift.UInt32, width: Swift.UInt32): CoreAudioKit.CAAUFilterControl;
    /**
     * @paramLabel for
     * @paramLabel y
     * @paramLabel width
     * @paramLabel useTrianglesForWidth
     */
    addRegionControl(_for: Swift.UInt32, y: Swift.UInt32, width: Swift.UInt32, useTrianglesForWidth: Swift.Bool): CoreAudioKit.CAAUFilterControl;
    /**
     * @paramLabel index
     */
    changeControlToHorizontalPoint(index: Swift.Int): void;
    /**
     * @paramLabel index
     * @paramLabel y
     * @paramLabel width
     */
    changeControlToRegion(index: Swift.Int, y: Swift.UInt32, width: Swift.UInt32): void;
    /**
     * @paramLabel index
     * @paramLabel y
     */
    changeControlToPoint(index: Swift.Int, y: Swift.UInt32): void;
    /**
     * @paramLabel index
     * @paramLabel width
     */
    changeControlToHorizontalPoint(index: Swift.Int, width: Swift.UInt32): void;
    disableAllControls(): void;
    /**
     * @paramLabel _
     */
    setActiveControl(param1: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel bypassed
     */
    setBypassed(param1: Swift.Int, bypassed: Swift.Bool): void;
    graphFrame(): CoreFoundation.CGRect;
    graphView(): CoreAudioKit.CAAUEQGraphView;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    touchesBegan(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    touchesEnded(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    touchesCancelled(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    touchesMoved(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * @paramLabel location
     */
    valueForX(location: CoreGraphics.CGFloat): Swift.Float;
    /**
     * @paramLabel location
     */
    valueForY(location: CoreGraphics.CGFloat): Swift.Float;
    redrawCurve(): void;
    /**
     * @paramLabel of
     */
    layoutSublayers(of: QuartzCore.CALayer): void;
    /**
     * @paramLabel for
     * @paramLabel value
     */
    updateView(_for: Swift.UInt32, value: Swift.Float): void;
}