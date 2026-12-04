export * from "./State"
export * from "./EnumerationOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A class that represents the layout fragment typically corresponding to a rendering surface such as layer or view subclass.
 */
export class NSTextLayoutFragment extends ObjectiveC.NSObject{
    /**
     * Create a new layout fragment using the provided text element and range.
     * @paramLabel textElement
     * @paramLabel range
     */
    constructor(textElement: UIKit.NSTextElement, range: UIKit.NSTextRange);
    /**
     * Create a new layout fragment using the provided text element and range.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns the layout manager for this text layout fragment.
     */
    textLayoutManager: UIKit.NSTextLayoutManager
    /**
     * Returns the parent text element.
     */
    textElement: UIKit.NSTextElement
    /**
     * Returns the range inside the text element relative to the document origin.
     */
    rangeInElement: UIKit.NSTextRange
    /**
     * Returns an array of text line fragments.
     */
    textLineFragments: UIKit.NSTextLineFragment[]
    /**
     * The queue on which the framework dispatches layout operations.
     */
    layoutQueue: Foundation.OperationQueue
    /**
     * The layout information state.
     */
    state: UIKit.NSTextLayoutFragment.State
    /**
     * Invalidates any layout information associated with the text layout fragment.
     */
    invalidateLayout(): void;
    /**
     * Returns the rectangle the framework uses for tiling the layout fragment inside the target layout coordinate system.
     */
    layoutFragmentFrame: CoreFoundation.CGRect
    /**
     * Returns the bounds defining the area required for rendering the contents.
     */
    renderingSurfaceBounds: CoreFoundation.CGRect
    /**
     * Returns the amount of margin space reserved during paragraph layout between the leading edge of the text layout fragment and the start of the lines in the paragraph.
     */
    leadingPadding: CoreGraphics.CGFloat
    /**
     * Returns the amount of margin space reserved during paragraph layout between the end of the lines in the paragraph and the trailing edge of the text layout fragment.
     */
    trailingPadding: CoreGraphics.CGFloat
    /**
     * Returns the amount of space reserved during paragraph layout between the top of the text layout fragment and the top of the first line in the paragraph.
     */
    topMargin: CoreGraphics.CGFloat
    /**
     * Returns the amount of space reserved during paragraph layout between the bottom of the last line in the paragraph and the bottom of the text layout fragment.
     */
    bottomMargin: CoreGraphics.CGFloat
    /**
     * Renders the visual representation of this element in the specified graphics context.
     * @paramLabel at
     * @paramLabel in
     */
    draw(at: CoreFoundation.CGPoint, _in: CoreGraphics.CGContext): void;
    /**
     * Returns the attachment view provider associated with the text layout fragment.
     */
    textAttachmentViewProviders: UIKit.NSTextAttachmentViewProvider[]
    /**
     * Returns the frame in the text layout fragment coordinate system for the attachment at the location you specify.
     * @paramLabel at
     */
    frameForTextAttachment(at: UIKit.NSTextLocation): CoreFoundation.CGRect;
}