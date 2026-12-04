import * as MessageUI from 'MessageUI';

/**
 * An interface for responding to user interactions with a mail compose view controller.
 */
export interface MFMailComposeViewControllerDelegate<MFMailComposeViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the user wants to dismiss the mail composition view.
     * @paramLabel _
     * @paramLabel didFinishWith
     * @paramLabel error
     */
    mailComposeController<MFMailComposeViewControllerDelegate>(param1: MessageUI.MFMailComposeViewController, didFinishWith: MessageUI.MFMailComposeResult, error: Error): void;
}