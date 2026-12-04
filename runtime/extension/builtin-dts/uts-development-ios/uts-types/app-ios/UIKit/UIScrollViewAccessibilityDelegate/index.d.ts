import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of methods you can implement to provide accessibility information for a scroll view.
 */
export interface UIScrollViewAccessibilityDelegate<UIScrollViewAccessibilityDelegate> extends UIScrollViewDelegate, NSObjectProtocol{
    /**
     * Returns a string describing the content at the current offset in the scroll view.
     * @paramLabel for
     */
    accessibilityScrollStatus<UIScrollViewAccessibilityDelegate>(_for: UIKit.UIScrollView): Swift.String;
    /**
     * Returns an attributed string describing the content at the current offset in the scroll view.
     * @paramLabel for
     */
    accessibilityAttributedScrollStatus<UIScrollViewAccessibilityDelegate>(_for: UIKit.UIScrollView): Foundation.NSAttributedString;
}