export * from "./BackgroundStyle"
export * from "./HorizontalAlignment"
export * from "./DisplayContext"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as SharedWithYou from 'SharedWithYou';

export class SWAttributionView extends UIKit.UIView{
    highlight: SharedWithYou.SWHighlight
    displayContext: SharedWithYou.SWAttributionView.DisplayContext
    horizontalAlignment: SharedWithYou.SWAttributionView.HorizontalAlignment
    backgroundStyle: SharedWithYou.SWAttributionView.BackgroundStyle
    preferredMaxLayoutWidth: CoreGraphics.CGFloat
    highlightMenu: UIKit.UIMenu
    menuTitleForHideAction: Swift.String
    supplementalMenu: UIKit.UIMenu
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}