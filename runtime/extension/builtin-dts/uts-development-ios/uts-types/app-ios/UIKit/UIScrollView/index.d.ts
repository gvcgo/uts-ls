export * from "./DecelerationRate"
export * from "./ContentInsetAdjustmentBehavior"
export * from "./IndexDisplayMode"
export * from "./KeyboardDismissMode"
export * from "./IndicatorStyle"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A view that allows the scrolling and zooming of its contained views.
 */
export class UIScrollView extends UIKit.UIView{
    /**
     * The point at which the origin of the content view is offset from the origin of the scroll view.
     */
    contentOffset: CoreFoundation.CGPoint
    /**
     * The size of the content view.
     */
    contentSize: CoreFoundation.CGSize
    /**
     * The custom distance that the content view is inset from the safe area or scroll view edges.
     */
    contentInset: UIKit.UIEdgeInsets
    /**
     * The insets derived from the content insets and the safe area of the scroll view.
     */
    adjustedContentInset: UIKit.UIEdgeInsets
    /**
     * Notifies the scroll view when the adjusted content insets of the scroll view change.
     */
    adjustedContentInsetDidChange(): void;
    /**
     * The behavior for determining the adjusted content offsets.
     */
    contentInsetAdjustmentBehavior: UIKit.UIScrollView.ContentInsetAdjustmentBehavior
    /**
     * A Boolean value that indicates whether the system automatically adjusts the scroll indicator insets.
     */
    automaticallyAdjustsScrollIndicatorInsets: Swift.Bool
    /**
     * The layout guide based on the untranslated content rectangle of the scroll view.
     */
    contentLayoutGuide: UIKit.UILayoutGuide
    /**
     * The layout guide based on the untransformed frame rectangle of the scroll view.
     */
    frameLayoutGuide: UIKit.UILayoutGuide
    /**
     * The delegate of the scroll view.
     */
    delegate: UIKit.UIScrollViewDelegate
    /**
     * A Boolean value that determines whether scrolling is disabled in a particular direction.
     */
    isDirectionalLockEnabled: Swift.Bool
    /**
     * A Boolean value that controls whether the scroll view bounces past the edge of content and back again.
     */
    bounces: Swift.Bool
    /**
     * A Boolean value that determines whether bouncing always occurs when vertical scrolling reaches the end of the content.
     */
    alwaysBounceVertical: Swift.Bool
    /**
     * A Boolean value that determines whether bouncing always occurs when horizontal scrolling reaches the end of the content view.
     */
    alwaysBounceHorizontal: Swift.Bool
    /**
     * A Boolean value that determines whether paging is enabled for the scroll view.
     */
    isPagingEnabled: Swift.Bool
    /**
     * A Boolean value that determines whether scrolling is enabled.
     */
    isScrollEnabled: Swift.Bool
    /**
     * A Boolean value that controls whether the vertical scroll indicator is visible.
     */
    showsVerticalScrollIndicator: Swift.Bool
    /**
     * A Boolean value that controls whether the horizontal scroll indicator is visible.
     */
    showsHorizontalScrollIndicator: Swift.Bool
    /**
     * The style of the scroll indicators.
     */
    indicatorStyle: UIKit.UIScrollView.IndicatorStyle
    /**
     * The vertical distance the scroll indicators are inset from the edge of the scroll view.
     */
    verticalScrollIndicatorInsets: UIKit.UIEdgeInsets
    /**
     * The horizontal distance the scroll indicators are inset from the edge of the scroll view.
     */
    horizontalScrollIndicatorInsets: UIKit.UIEdgeInsets
    /**
     * The distance the scroll indicators are inset from the edge of the scroll view.
     */
    scrollIndicatorInsets: UIKit.UIEdgeInsets
    /**
     * A floating-point value that determines the rate of deceleration after the user lifts their finger.
     */
    decelerationRate: UIKit.UIScrollView.DecelerationRate
    /**
     * The manner in which the index appears while the user is scrolling.
     */
    indexDisplayMode: UIKit.UIScrollView.IndexDisplayMode
    /**
     * Sets the offset from the content view’s origin that corresponds to the scroll view’s origin.
     * @paramLabel _
     * @paramLabel animated
     */
    setContentOffset(param1: CoreFoundation.CGPoint, animated: Swift.Bool): void;
    /**
     * Scrolls a specific area of the content so that it’s visible in the scroll view.
     * @paramLabel _
     * @paramLabel animated
     */
    scrollRectToVisible(param1: CoreFoundation.CGRect, animated: Swift.Bool): void;
    /**
     * Displays the scroll indicators momentarily.
     */
    flashScrollIndicators(): void;
    /**
     * A Boolean value that indicates whether the user has touched the content to initiate scrolling.
     */
    isTracking: Swift.Bool
    /**
     * A Boolean value that indicates whether the user has begun scrolling the content.
     */
    isDragging: Swift.Bool
    /**
     * A Boolean value that indicates whether the content is moving in the scroll view after the user lifted their finger.
     */
    isDecelerating: Swift.Bool
    /**
     * A Boolean value that determines whether the scroll view delays the handling of touch-down gestures.
     */
    delaysContentTouches: Swift.Bool
    /**
     * A Boolean value that controls whether touches in the content view always lead to tracking.
     */
    canCancelContentTouches: Swift.Bool
    /**
     * Overridden by subclasses to customize the default behavior when a finger touches down in displayed content.
     * @paramLabel _
     * @paramLabel with
     * @paramLabel in
     */
    touchesShouldBegin(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent, _in: UIKit.UIView): Swift.Bool;
    /**
     * Returns whether to cancel touches related to the content subview and start dragging.
     * @paramLabel in
     */
    touchesShouldCancel(_in: UIKit.UIView): Swift.Bool;
    /**
     * A floating-point value that specifies the minimum scale factor that can apply to the scroll view’s content.
     */
    minimumZoomScale: CoreGraphics.CGFloat
    /**
     * A floating-point value that specifies the maximum scale factor that can apply to the scroll view’s content.
     */
    maximumZoomScale: CoreGraphics.CGFloat
    /**
     * A floating-point value that specifies the current scale factor applied to the scroll view’s content.
     */
    zoomScale: CoreGraphics.CGFloat
    /**
     * A floating-point value that specifies the current zoom scale.
     * @paramLabel _
     * @paramLabel animated
     */
    setZoomScale(param1: CoreGraphics.CGFloat, animated: Swift.Bool): void;
    /**
     * Zooms to a specific area of the content so that it’s visible in the scroll view.
     * @paramLabel to
     * @paramLabel animated
     */
    zoom(to: CoreFoundation.CGRect, animated: Swift.Bool): void;
    /**
     * A Boolean value that determines whether the scroll view animates the content scaling when the scaling exceeds the maximum or minimum limits.
     */
    bouncesZoom: Swift.Bool
    /**
     * A Boolean value that indicates whether the content view is currently zooming in or out.
     */
    isZooming: Swift.Bool
    /**
     * A Boolean value that indicates that zooming has exceeded the scaling limits specified for the scroll view.
     */
    isZoomBouncing: Swift.Bool
    /**
     * A Boolean value that controls whether the scroll-to-top gesture is enabled.
     */
    scrollsToTop: Swift.Bool
    /**
     * The underlying gesture recognizer for pan gestures.
     */
    panGestureRecognizer: UIKit.UIPanGestureRecognizer
    /**
     * The underlying gesture recognizer for pinch gestures.
     */
    pinchGestureRecognizer: UIKit.UIPinchGestureRecognizer
    /**
     * The underlying gesture recognizer for directional button presses.
     */
    directionalPressGestureRecognizer: UIKit.UIGestureRecognizer
    /**
     * The manner in which the system dismisses the keyboard when a drag begins in the scroll view.
     */
    keyboardDismissMode: UIKit.UIScrollView.KeyboardDismissMode
    /**
     * The refresh control associated with the scroll view.
     */
    refreshControl: UIKit.UIRefreshControl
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