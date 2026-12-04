export * from "./Messages"
export * from "./Reason"

import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * An instance for receiving and displaying App Store messages in your app.
 */
export class Message{
    /**
     * The reason that the App Store sends the message.
     */
    reason: StoreKit.Message.Reason
    /**
     * Hashes the essential components of this value by feeding them into the given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Requests the system to display the App Store message in the window scene.
     * @paramLabel in
     */
    display(_in: UIKit.UIWindowScene): void;
    /**
     * The asynchronous sequence that emits a message when the App Store creates a message.
     */
    static messages: StoreKit.Message.Messages
}