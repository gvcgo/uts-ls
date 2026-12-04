export * from "./Alignment"
export * from "./Distribution"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A streamlined interface for laying out a collection of views in either a column or a row.
 */
export class UIStackView extends UIKit.UIView{
    /**
     * Creates a stack view from data in an unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a stack view from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a stack view from data in an unarchiver.
     * @paramLabel arrangedSubviews
     */
    constructor(arrangedSubviews: UIKit.UIView[]);
    /**
     * The list of views arranged by the stack view.
     */
    arrangedSubviews: UIKit.UIView[]
    /**
     * Adds a view to the end of the arranged subviews array.
     * @paramLabel _
     */
    addArrangedSubview(param1: UIKit.UIView): void;
    /**
     * Removes the provided view from the stack’s array of arranged subviews.
     * @paramLabel _
     */
    removeArrangedSubview(param1: UIKit.UIView): void;
    /**
     * Adds the provided view to the array of arranged subviews at the specified index.
     * @paramLabel _
     * @paramLabel at
     */
    insertArrangedSubview(param1: UIKit.UIView, at: Swift.Int): void;
    /**
     * The axis along which the arranged views lay out.
     */
    axis: UIKit.NSLayoutConstraint.Axis
    /**
     * The distribution of the arranged views along the stack view’s axis.
     */
    distribution: UIKit.UIStackView.Distribution
    /**
     * The alignment of the arranged subviews perpendicular to the stack view’s axis.
     */
    alignment: UIKit.UIStackView.Alignment
    /**
     * The distance in points between the adjacent edges of the stack view’s arranged views.
     */
    spacing: CoreGraphics.CGFloat
    /**
     * Applies custom spacing after the specified view.
     * @paramLabel _
     * @paramLabel after
     */
    setCustomSpacing(param1: CoreGraphics.CGFloat, after: UIKit.UIView): void;
    /**
     * Returns the custom spacing after the specified view.
     * @paramLabel after
     */
    customSpacing(after: UIKit.UIView): CoreGraphics.CGFloat;
    /**
     * A Boolean value that determines whether the vertical spacing between views is measured from their baselines.
     */
    isBaselineRelativeArrangement: Swift.Bool
    /**
     * A Boolean value that determines whether the stack view lays out its arranged views relative to its layout margins.
     */
    isLayoutMarginsRelativeArrangement: Swift.Bool
    /**
     * Creates a stack view from data in an unarchiver.
     */
    constructor();
    /**
     * The default spacing for subviews within a stack view.
     */
    static spacingUseDefault: CoreGraphics.CGFloat
    /**
     * The system-defined spacing to the neighboring view.
     */
    static spacingUseSystem: CoreGraphics.CGFloat
}