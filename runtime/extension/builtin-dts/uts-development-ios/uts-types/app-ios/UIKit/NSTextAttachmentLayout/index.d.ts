import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A set of methods that define the interface to attachment objects from a text layout manager.
 */
export interface NSTextAttachmentLayout<NSTextAttachmentLayout> extends NSObjectProtocol{
    /**
     * Returns the image object rendered at the bounds and inside the text container you specify.
     * @paramLabel for
     * @paramLabel attributes
     * @paramLabel location
     * @paramLabel textContainer
     */
    image<NSTextAttachmentLayout>(_for: CoreFoundation.CGRect, attributes: , location: UIKit.NSTextLocation, textContainer: UIKit.NSTextContainer): UIKit.UIImage;
    /**
     * Returns the layout bounds of the attachment you specify.
     * @paramLabel for
     * @paramLabel location
     * @paramLabel textContainer
     * @paramLabel proposedLineFragment
     * @paramLabel position
     */
    attachmentBounds<NSTextAttachmentLayout>(_for: , location: UIKit.NSTextLocation, textContainer: UIKit.NSTextContainer, proposedLineFragment: CoreFoundation.CGRect, position: CoreFoundation.CGPoint): CoreFoundation.CGRect;
    /**
     * Returns the text attachment view provider corresponding to the file type.
     * @paramLabel for
     * @paramLabel location
     * @paramLabel textContainer
     */
    viewProvider<NSTextAttachmentLayout>(_for: UIKit.UIView, location: UIKit.NSTextLocation, textContainer: UIKit.NSTextContainer): UIKit.NSTextAttachmentViewProvider;
}