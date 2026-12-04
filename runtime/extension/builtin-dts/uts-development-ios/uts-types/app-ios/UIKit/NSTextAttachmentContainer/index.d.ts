import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A set of methods that defines the interface to text attachment objects from a layout manager.
 */
export interface NSTextAttachmentContainer<NSTextAttachmentContainer> extends NSObjectProtocol{
    /**
     * Returns the image object that the layout manager renders in the specified image bounds rectangle inside the text container.
     * @paramLabel forBounds
     * @paramLabel textContainer
     * @paramLabel characterIndex
     */
    image<NSTextAttachmentContainer>(forBounds: CoreFoundation.CGRect, textContainer: UIKit.NSTextContainer, characterIndex: Swift.Int): UIKit.UIImage;
    /**
     * Returns the layout bounds of the text attachment to the layout manager.
     * @paramLabel for
     * @paramLabel proposedLineFragment
     * @paramLabel glyphPosition
     * @paramLabel characterIndex
     */
    attachmentBounds<NSTextAttachmentContainer>(_for: UIKit.NSTextContainer, proposedLineFragment: CoreFoundation.CGRect, glyphPosition: CoreFoundation.CGPoint, characterIndex: Swift.Int): CoreFoundation.CGRect;
}