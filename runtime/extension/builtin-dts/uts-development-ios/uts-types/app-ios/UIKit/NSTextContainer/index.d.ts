import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A region where text layout occurs.
 */
export class NSTextContainer extends ObjectiveC.NSObject{
    /**
     * Creates a text container from data in an unarchiver.
     * @paramLabel size
     */
    constructor(size: CoreFoundation.CGSize);
    /**
     * Creates a text container from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The text container’s layout manager.
     */
    layoutManager: UIKit.NSLayoutManager
    /**
     * Replaces the layout manager for the group of text system objects that contains the text container.
     * @paramLabel _
     */
    replaceLayoutManager(param1: UIKit.NSLayoutManager): void;
    textLayoutManager: UIKit.NSTextLayoutManager
    /**
     * The size of the text container’s bounding rectangle.
     */
    size: CoreFoundation.CGSize
    /**
     * An array of path objects that represents the regions where text doesn’t display in the text container.
     */
    exclusionPaths: UIKit.UIBezierPath[]
    /**
     * The behavior of the last line inside the text container.
     */
    lineBreakMode: UIKit.NSLineBreakMode
    /**
     * The value for the text inset within line fragment rectangles.
     */
    lineFragmentPadding: CoreGraphics.CGFloat
    /**
     * The maximum number of lines that the text container can store.
     */
    maximumNumberOfLines: Swift.Int
    /**
     * Returns the bounds of a line fragment rectangle inside the text container for the proposed rectangle.
     * @paramLabel forProposedRect
     * @paramLabel at
     * @paramLabel writingDirection
     * @paramLabel remaining
     */
    lineFragmentRect(forProposedRect: CoreFoundation.CGRect, at: Swift.Int, writingDirection: UIKit.NSWritingDirection, remaining: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>): CoreFoundation.CGRect;
    /**
     * A Boolean that indicates whether the text container’s region is a rectangle with no holes or gaps, and whose edges are parallel to the text view's coordinate system axes.
     */
    isSimpleRectangularTextContainer: Swift.Bool
    /**
     * A Boolean that controls whether the text container adjusts the width of its bounding rectangle when its text view resizes.
     */
    widthTracksTextView: Swift.Bool
    /**
     * A Boolean that controls whether the text container adjusts the height of its bounding rectangle when its text view resizes.
     */
    heightTracksTextView: Swift.Bool
    /**
     * Creates a text container from data in an unarchiver.
     */
    constructor();
}