import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as MessageUI from 'MessageUI';
import * as Swift from 'Swift';

/**
 * A standard view controller, whose interface lets the user manage, edit, and send email messages.  
 */
export class MFMailComposeViewController extends UIKit.UINavigationController{
    /**
     * Returns a Boolean that indicates whether the current device is able to send email.
     */
    static canSendMail(): Swift.Bool;
    /**
     * The mail composition view controller’s delegate.
     */
    mailComposeDelegate: MessageUI.MFMailComposeViewControllerDelegate
    /**
     * Sets the initial text for the subject line of the email.
     * @paramLabel _
     */
    setSubject(param1: Swift.String): void;
    /**
     * Sets the initial recipients to include in the email’s To field. 
     * @paramLabel _
     */
    setToRecipients(param1: Swift.String[]): void;
    /**
     * Sets the initial recipients to include in the email’s Cc field.
     * @paramLabel _
     */
    setCcRecipients(param1: Swift.String[]): void;
    /**
     * Sets the initial recipients to include in the email’s Bcc field.
     * @paramLabel _
     */
    setBccRecipients(param1: Swift.String[]): void;
    /**
     * Sets the initial body text to include in the email.
     * @paramLabel _
     * @paramLabel isHTML
     */
    setMessageBody(param1: Swift.String, isHTML: Swift.Bool): void;
    /**
     * Adds the specified data as an attachment to the message.
     * @paramLabel _
     * @paramLabel mimeType
     * @paramLabel fileName
     */
    addAttachmentData(param1: Foundation.Data, mimeType: Swift.String, fileName: Swift.String): void;
    /**
     * Sets the preferred email address to use in the From field, if such an address is available.
     * @paramLabel _
     */
    setPreferredSendingEmailAddress(param1: Swift.String): void;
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