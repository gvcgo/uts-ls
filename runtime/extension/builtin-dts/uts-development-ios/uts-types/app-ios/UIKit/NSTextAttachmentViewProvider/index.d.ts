import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A container object that associates a text attachment at a particular document location with a view object.
 */
export class NSTextAttachmentViewProvider extends ObjectiveC.NSObject{
    /**
     * Creates a new text attachment view whose content starts at the location you provide.
     * @paramLabel textAttachment
     * @paramLabel parentView
     * @paramLabel textLayoutManager
     * @paramLabel location
     */
    constructor(textAttachment: UIKit.NSTextAttachment, parentView: UIKit.UIView, textLayoutManager: UIKit.NSTextLayoutManager, location: UIKit.NSTextLocation);
    /**
     * The text attachment for this view.
     */
    textAttachment: UIKit.NSTextAttachment
    /**
     * The text layout manager for this view.
     */
    textLayoutManager: UIKit.NSTextLayoutManager
    /**
     * The location that indicates the start of the text attachment.
     */
    location: UIKit.NSTextLocation
    /**
     * The text attachment’s view.
     */
    view: UIKit.UIView
    /**
     * Draws the custom view hierarchy that text attachment view subclasses implement.
     */
    loadView(): void;
    /**
     * A Boolean value that determines the text attachment’s bounds policy.
     */
    tracksTextAttachmentViewBounds: Swift.Bool
    /**
     * Returns the layout bounds for an attachment at a specific text location that contains the text attributes you specify.
     * @paramLabel for
     * @paramLabel location
     * @paramLabel textContainer
     * @paramLabel proposedLineFragment
     * @paramLabel position
     */
    attachmentBounds(_for: , location: UIKit.NSTextLocation, textContainer: UIKit.NSTextContainer, proposedLineFragment: CoreFoundation.CGRect, position: CoreFoundation.CGPoint): CoreFoundation.CGRect;
}