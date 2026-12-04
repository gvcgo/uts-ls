import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * The interface for the delegate of a scroll view.
 */
export interface UIScrollViewDelegate<UIScrollViewDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate when the user scrolls the content view within the scroll view.
     * @paramLabel _
     */
    scrollViewDidScroll<UIScrollViewDelegate>(param1: UIKit.UIScrollView): void;
    /**
     * Tells the delegate that the scroll view’s zoom factor changed.
     * @paramLabel _
     */
    scrollViewDidZoom<UIScrollViewDelegate>(param1: UIKit.UIScrollView): void;
    /**
     * Tells the delegate when the scroll view is about to start scrolling the content.
     * @paramLabel _
     */
    scrollViewWillBeginDragging<UIScrollViewDelegate>(param1: UIKit.UIScrollView): void;
    /**
     * Tells the delegate when the user finishes scrolling the content.
     * @paramLabel _
     * @paramLabel withVelocity
     * @paramLabel targetContentOffset
     */
    scrollViewWillEndDragging<UIScrollViewDelegate>(param1: UIKit.UIScrollView, withVelocity: CoreFoundation.CGPoint, targetContentOffset: Swift.UnsafeMutablePointer<CoreFoundation.CGPoint>): void;
    /**
     * Tells the delegate when dragging ended in the scroll view.
     * @paramLabel _
     * @paramLabel willDecelerate
     */
    scrollViewDidEndDragging<UIScrollViewDelegate>(param1: UIKit.UIScrollView, willDecelerate: Swift.Bool): void;
    /**
     * Tells the delegate that the scroll view is starting to decelerate the scrolling movement.
     * @paramLabel _
     */
    scrollViewWillBeginDecelerating<UIScrollViewDelegate>(param1: UIKit.UIScrollView): void;
    /**
     * Tells the delegate that the scroll view ended decelerating the scrolling movement.
     * @paramLabel _
     */
    scrollViewDidEndDecelerating<UIScrollViewDelegate>(param1: UIKit.UIScrollView): void;
    /**
     * Tells the delegate when a scrolling animation in the scroll view concludes.
     * @paramLabel _
     */
    scrollViewDidEndScrollingAnimation<UIScrollViewDelegate>(param1: UIKit.UIScrollView): void;
    /**
     * Asks the delegate for the view to scale when zooming is about to occur in the scroll view.
     * @paramLabel in
     */
    viewForZooming<UIScrollViewDelegate>(_in: UIKit.UIScrollView): UIKit.UIView;
    /**
     * Tells the delegate that zooming of the content in the scroll view is about to commence.
     * @paramLabel _
     * @paramLabel with
     */
    scrollViewWillBeginZooming<UIScrollViewDelegate>(param1: UIKit.UIScrollView, _with: UIKit.UIView): void;
    /**
     * Tells the delegate when zooming of the content in the scroll view completed.
     * @paramLabel _
     * @paramLabel with
     * @paramLabel atScale
     */
    scrollViewDidEndZooming<UIScrollViewDelegate>(param1: UIKit.UIScrollView, _with: UIKit.UIView, atScale: CoreGraphics.CGFloat): void;
    /**
     * Asks the delegate if the scroll view should scroll to the top of the content.
     * @paramLabel _
     */
    scrollViewShouldScrollToTop<UIScrollViewDelegate>(param1: UIKit.UIScrollView): Swift.Bool;
    /**
     * Tells the delegate that the scroll view scrolled to the top of the content.
     * @paramLabel _
     */
    scrollViewDidScrollToTop<UIScrollViewDelegate>(param1: UIKit.UIScrollView): void;
    /**
     * Tells the delegate when the scroll view’s inset values change.
     * @paramLabel _
     */
    scrollViewDidChangeAdjustedContentInset<UIScrollViewDelegate>(param1: UIKit.UIScrollView): void;
}