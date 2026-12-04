import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudioKit from 'CoreAudioKit';

export class CAAUEQViewBase extends UIKit.UIView{
    headerView: CoreAudioKit.CAAUEQHeaderView
    graphView: CoreAudioKit.CAAUEQGraphView
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    didMoveToSuperview(): void;
    tintColorDidChange(): void;
    /**
     * @paramLabel for
     */
    configureView(_for: Swift.String): void;
    static requiresConstraintBasedLayout: Swift.Bool
}