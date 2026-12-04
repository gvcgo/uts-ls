import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudioKit from 'CoreAudioKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

export class AUVerticalTabView extends UIKit.UIControl{
    selectedTabIndex: Swift.Int
    numActiveTabs: Swift.Int
    maxTabDimension: CoreGraphics.CGFloat
    /**
     * @paramLabel frame
     * @paramLabel data
     * @paramLabel horizontal
     */
    constructor(frame: CoreFoundation.CGRect, data: [], horizontal: Swift.Bool);
    accessibilityElements: any[]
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
    layoutSubviews(): void;
}