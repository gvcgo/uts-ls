import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A set of methods that objects implement to provide data for, and manage text selections.
 */
export interface NSTextSelectionDataSource<NSTextSelectionDataSource> extends NSObjectProtocol{
    /**
     * Returns the starting and ending locations for the document.
     */
    documentRange: UIKit.NSTextRange
    /**
     * Enumerates the textual segment boundaries starting at the location you specify.
     * @paramLabel from
     * @paramLabel options
     * @paramLabel using
     */
    enumerateSubstrings<NSTextSelectionDataSource>(from: UIKit.NSTextLocation, options: Foundation.NSString.EnumerationOptions, using: (param0: [Swift.String, UIKit.NSTextRange, UIKit.NSTextRange, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns a text range that corresponds to selection granularity of the enclosing location.
     * @paramLabel for
     * @paramLabel enclosing
     */
    textRange<NSTextSelectionDataSource>(_for: UIKit.NSTextSelection.Granularity, enclosing: UIKit.NSTextLocation): UIKit.NSTextRange;
    /**
     * Returns a new location using the location and offset you specify.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    location<NSTextSelectionDataSource>(param1: UIKit.NSTextLocation, offsetBy: Swift.Int): UIKit.NSTextLocation;
    /**
     * Returns the offset between the two locations you specify.
     * @paramLabel from
     * @paramLabel to
     */
    offset<NSTextSelectionDataSource>(from: UIKit.NSTextLocation, to: UIKit.NSTextLocation): Swift.Int;
    /**
     * Returns the base writing direction at the location you specify.
     * @paramLabel at
     */
    baseWritingDirection<NSTextSelectionDataSource>(at: UIKit.NSTextLocation): UIKit.NSTextSelectionNavigation.WritingDirection;
    /**
     * Enumerates all the insertion point caret offsets from left to right in visual order.
     * @paramLabel at
     * @paramLabel using
     */
    enumerateCaretOffsetsInLineFragment<NSTextSelectionDataSource>(at: UIKit.NSTextLocation, using: (param0: [CoreGraphics.CGFloat, UIKit.NSTextLocation, Swift.Bool, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns the range of the line fragment that contains the point you specify.
     * @paramLabel for
     * @paramLabel inContainerAt
     */
    lineFragmentRange<NSTextSelectionDataSource>(_for: CoreFoundation.CGPoint, inContainerAt: UIKit.NSTextLocation): UIKit.NSTextRange;
    /**
     * Enumerates all the container boundaries starting from the location you specify.
     * @paramLabel from
     * @paramLabel reverse
     * @paramLabel using
     */
    enumerateContainerBoundaries<NSTextSelectionDataSource>(from: UIKit.NSTextLocation, reverse: Swift.Bool, using: (param0: [UIKit.NSTextLocation, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns the layout orientation at the location you specify.
     * @paramLabel at
     */
    textLayoutOrientation<NSTextSelectionDataSource>(at: UIKit.NSTextLocation): UIKit.NSTextSelectionNavigation.LayoutOrientation;
}