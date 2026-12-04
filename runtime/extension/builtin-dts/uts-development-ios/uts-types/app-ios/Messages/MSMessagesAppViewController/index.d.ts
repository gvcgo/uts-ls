import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Messages from 'Messages';

/**
 * The principal view controller for iMessage apps.
 */
export class MSMessagesAppViewController extends UIKit.UIViewController{
    /**
     * The conversation currently displayed in the transcript.
     */
    activeConversation: Messages.MSConversation
    /**
     * The extension’s current presentation style.
     */
    presentationStyle: Messages.MSMessagesAppPresentationStyle
    /**
     * The context describing where your iMessage app is presented.
     */
    presentationContext: Messages.MSMessagesAppPresentationContext
    /**
     * Asks the extension’s user interface to transition to the provided style.
     * @paramLabel _
     */
    requestPresentationStyle(param1: Messages.MSMessagesAppPresentationStyle): void;
    /**
     * Invoked just before the Messages extension becomes active.
     * @paramLabel with
     */
    willBecomeActive(_with: Messages.MSConversation): void;
    /**
     * Invoked after the Messages extension becomes active.
     * @paramLabel with
     */
    didBecomeActive(_with: Messages.MSConversation): void;
    /**
     * Invoked just before the message resigns its active status.
     * @paramLabel with
     */
    willResignActive(_with: Messages.MSConversation): void;
    /**
     * Invoked after the message resigns its active status.
     * @paramLabel with
     */
    didResignActive(_with: Messages.MSConversation): void;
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
    /**
     * Dismisses the extension and marks it for termination.
     */
    dismiss(): void;
    /**
     * Invoked in response to the user selecting a message object in the transcript, before the system updates the conversation’s 
 property.
     * @paramLabel _
     * @paramLabel conversation
     */
    willSelect(param1: Messages.MSMessage, conversation: Messages.MSConversation): void;
    /**
     * Invoked in response to the user selecting a message object in the transcript, after the system updates the conversation’s 
 property.
     * @paramLabel _
     * @paramLabel conversation
     */
    didSelect(param1: Messages.MSMessage, conversation: Messages.MSConversation): void;
    /**
     * Invoked when the iMessage app receives a new message object.
     * @paramLabel _
     * @paramLabel conversation
     */
    didReceive(param1: Messages.MSMessage, conversation: Messages.MSConversation): void;
    /**
     * Invoked when the user sends a message object.
     * @paramLabel _
     * @paramLabel conversation
     */
    didStartSending(param1: Messages.MSMessage, conversation: Messages.MSConversation): void;
    /**
     * Invoked when the user deletes a message object from the Messages app’s input field.
     * @paramLabel _
     * @paramLabel conversation
     */
    didCancelSending(param1: Messages.MSMessage, conversation: Messages.MSConversation): void;
    /**
     * Tells the view controller that the extension is about to transition to a new presentation style.
     * @paramLabel to
     */
    willTransition(to: Messages.MSMessagesAppPresentationStyle): void;
    /**
     * Tells the view controller that the extension has transitioned to a new presentation style.
     * @paramLabel to
     */
    didTransition(to: Messages.MSMessagesAppPresentationStyle): void;
}