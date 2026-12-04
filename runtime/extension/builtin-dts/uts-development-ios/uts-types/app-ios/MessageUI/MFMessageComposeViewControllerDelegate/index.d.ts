import * as MessageUI from 'MessageUI';

/**
 * An interface for responding to user interactions with a message compose view controller.
 */
export interface MFMessageComposeViewControllerDelegate<MFMessageComposeViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the user finished composing the message. 
     * @paramLabel _
     * @paramLabel didFinishWith
     */
    messageComposeViewController<MFMessageComposeViewControllerDelegate>(param1: MessageUI.MFMessageComposeViewController, didFinishWith: MessageUI.MessageComposeResult): void;
}