import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The values for the attachment characteristics of attributed strings and related objects.
 */
export class NSTextAttachment extends ObjectiveC.NSObject{
    /**
     * Creates a text attachment object to contain the specified image.
     * @paramLabel data
     * @paramLabel ofType
     */
    constructor(data: Foundation.Data, ofType: Swift.String);
    /**
     * The contents for the text attachment.
     */
    contents: Foundation.Data
    /**
     * The file type of the contents for the text attachment.
     */
    fileType: Swift.String
    /**
     * An instance of the relevant image class that represents the contents of the text attachment object.
     */
    image: UIKit.UIImage
    /**
     * The layout bounds of the text attachment’s graphical representation in the text coordinate system.
     */
    bounds: CoreFoundation.CGRect
    /**
     * The text attachment’s file wrapper.
     */
    fileWrapper: Foundation.FileWrapper
    /**
     * The layout padding before and after the text attachment bounds.
     */
    lineLayoutPadding: CoreGraphics.CGFloat
    /**
     * Returns the text attachment view provider class, if any, for the file type you specify.
     * @paramLabel forFileType
     */
    static textAttachmentViewProviderClass(forFileType: Swift.String): Swift.AnyObject.Type;
    /**
     * Registers a specific file type with the attachment view provider.
     * @paramLabel _
     * @paramLabel forFileType
     */
    static registerViewProviderClass(param1: Swift.AnyObject.Type, forFileType: Swift.String): void;
    /**
     * A Boolean value that determines whether the text attachment uses text attachment views.
     */
    allowsTextAttachmentView: Swift.Bool
    /**
     * A Boolean value that indicates whether the text attachment uses text attachment views.
     */
    usesTextAttachmentView: Swift.Bool
    /**
     * Creates a text attachment object to contain the specified image.
     */
    constructor();
    /**
     * Specifies a character that denotes an attachment.
     */
    static character: Swift.Int
    /**
     * Creates a text attachment object to contain the specified image.
     * @paramLabel image
     */
    constructor(image: UIKit.UIImage);
}