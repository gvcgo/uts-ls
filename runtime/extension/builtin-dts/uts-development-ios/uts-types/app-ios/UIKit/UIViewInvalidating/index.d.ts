import * as UIKit from 'UIKit';

/**
 * Implements a type of invalidation that can occur on a view that requires an update.
 */
export interface UIViewInvalidating{
    /**
     * Indicates to the system that an aspect of a view is invalid and triggers the necessary update.
     * @paramLabel view
     */
    invalidate<UIViewInvalidating>(view: UIKit.UIView): void;
    /**
     * A change that requires the system to redraw a view’s content.
     */
    /**
     * A change that invalidates the layout of the containing view’s subviews.
     */
    /**
     * A change that invalidates a view’s constraints.
     */
    /**
     * A change that invalidates a view’s intrinsic size.
     */
    /**
     * A change that invalidates a view’s configuration.
     */
}

export namespace UIViewInvalidating{
    export var display: UIKit.UIView.Invalidations.Display
    export var layout: UIKit.UIView.Invalidations.Layout
    export var constraints: UIKit.UIView.Invalidations.Constraints
    export var intrinsicContentSize: UIKit.UIView.Invalidations.IntrinsicContentSize
    export var configuration: UIKit.UIView.Invalidations.Configuration
}