import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as MessageUI from 'MessageUI';
import * as Swift from 'Swift';

/**
 * A standard view controller whose interface lets the user compose and send SMS or MMS messages. 
 */
export class MFMessageComposeViewController extends UIKit.UINavigationController{
    /**
     * Returns a Boolean value that indicates whether the current device is capable of sending text messages.
     */
    static canSendText(): Swift.Bool;
    /**
     * Indicates whether or not messages can include subject lines, according to the user’s configuration in Settings.
     */
    static canSendSubject(): Swift.Bool;
    /**
     * Indicates whether or not messages can include attachments.
     */
    static canSendAttachments(): Swift.Bool;
    /**
     * Indicates whether or not the message can accept a file, with the specified UTI, as an attachment.
     * @paramLabel _
     */
    static isSupportedAttachmentUTI(param1: Swift.String): Swift.Bool;
    /**
     * The delegate to which message-related notifications should be sent.
     */
    messageComposeDelegate: MessageUI.MFMessageComposeViewControllerDelegate
    /**
     * Disables the camera/attachment button in the message composition view.
     */
    disableUserAttachments(): void;
    /**
     * An array of strings that contains the initial recipients of the message.
     */
    recipients: Swift.String[]
    /**
     * The initial content of the message. 
     */
    body: Swift.String
    /**
     * The initial subject of the message.
     */
    subject: Swift.String
    /**
     * Returns an array of dictionaries that describe the properties of an attachment.
     */
    attachments: []
    /**
     * Attaches a specified file to the message.
     * @paramLabel _
     * @paramLabel withAlternateFilename
     */
    addAttachmentURL(param1: Foundation.URL, withAlternateFilename: Swift.String): Swift.Bool;
    /**
     * Attaches arbitrary content to the message.
     * @paramLabel _
     * @paramLabel typeIdentifier
     * @paramLabel filename
     */
    addAttachmentData(param1: Foundation.Data, typeIdentifier: Swift.String, filename: Swift.String): Swift.Bool;
    /**
     * @paramLabel _
     */
    insertCollaborationItemProvider(param1: Foundation.NSItemProvider): Swift.Bool;
    /**
     * @paramLabel navigationBarClass
     * @paramLabel toolbarClass
     */
    constructor(navigationBarClass: Swift.AnyObject.Type, toolbarClass: Swift.AnyObject.Type);
    /**
     * @paramLabel rootViewController
     */
    constructor(rootViewController: UIKit.UIViewController);
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}