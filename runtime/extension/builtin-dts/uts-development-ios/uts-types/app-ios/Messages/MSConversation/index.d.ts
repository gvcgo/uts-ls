import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Messages from 'Messages';
import * as Foundation from 'Foundation';

/**
 * An object that represents a conversation in the Messages app.
 */
export class MSConversation extends ObjectiveC.NSObject{
    /**
     * A UUID that identifies the user on this device.
     */
    localParticipantIdentifier: Foundation.UUID
    /**
     * An array of UUIDs representing the remote participants in this conversation.
     */
    remoteParticipantIdentifiers: Foundation.UUID[]
    /**
     * The message that the user selected in the conversation transcript.
     */
    selectedMessage: Messages.MSMessage
    /**
     * Inserts a sticker into the current context. 
     * @paramLabel _
     * @paramLabel completionHandler
     */
    insert(param1: Messages.MSMessage, completionHandler: (param0: (Error))=> void): void;
    /**
     * Inserts a sticker into the current context. 
     * @paramLabel _
     */
    insert(param1: Messages.MSMessage): void;
    /**
     * Inserts a sticker into the current context. 
     * @paramLabel _
     * @paramLabel completionHandler
     */
    insert(param1: Messages.MSSticker, completionHandler: (param0: (Error))=> void): void;
    /**
     * Inserts a sticker into the current context. 
     * @paramLabel _
     */
    insert(param1: Messages.MSSticker): void;
    /**
     * Inserts text into the Messages app’s input field. 
     * @paramLabel _
     * @paramLabel completionHandler
     */
    insertText(param1: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Inserts text into the Messages app’s input field. 
     * @paramLabel _
     */
    insertText(param1: Swift.String): void;
    /**
     * Inserts an attachment into the current context.
     * @paramLabel _
     * @paramLabel withAlternateFilename
     * @paramLabel completionHandler
     */
    insertAttachment(param1: Foundation.URL, withAlternateFilename: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Inserts an attachment into the current context.
     * @paramLabel _
     * @paramLabel withAlternateFilename
     */
    insertAttachment(param1: Foundation.URL, withAlternateFilename: Swift.String): void;
    /**
     * Sends a sticker.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    send(param1: Messages.MSMessage, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends a sticker.
     * @paramLabel _
     */
    send(param1: Messages.MSMessage): void;
    /**
     * Sends a sticker.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    send(param1: Messages.MSSticker, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends a sticker.
     * @paramLabel _
     */
    send(param1: Messages.MSSticker): void;
    /**
     * Sends a text message.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    sendText(param1: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends a text message.
     * @paramLabel _
     */
    sendText(param1: Swift.String): void;
    /**
     * Sends the media file specified by the given URL.
     * @paramLabel _
     * @paramLabel withAlternateFilename
     * @paramLabel completionHandler
     */
    sendAttachment(param1: Foundation.URL, withAlternateFilename: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends the media file specified by the given URL.
     * @paramLabel _
     * @paramLabel withAlternateFilename
     */
    sendAttachment(param1: Foundation.URL, withAlternateFilename: Swift.String): void;
    constructor();
}