import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CallKit from 'CallKit';

/**
 * A programmatic interface for adding identification and blocking entries to a Call Directory app extension.
 */
export class CXCallDirectoryExtensionContext extends Foundation.NSExtensionContext{
    /**
     * Sets a delegate that can handle request failures for the Call Directory extension context object.
     */
    delegate: CallKit.CXCallDirectoryExtensionContextDelegate
    /**
     * A Boolean value that indicates whether the request provides data incrementally.
     */
    isIncremental: Swift.Bool
    /**
     * Adds a blocking entry with the specified phone number.
     * @paramLabel withNextSequentialPhoneNumber
     */
    addBlockingEntry(withNextSequentialPhoneNumber: Swift.Int64): void;
    /**
     * Removes a blocking entry that contains the specified phone number.
     * @paramLabel withPhoneNumber
     */
    removeBlockingEntry(withPhoneNumber: Swift.Int64): void;
    /**
     * Removes all stored blocking entries.
     */
    removeAllBlockingEntries(): void;
    /**
     * Adds an identification entry with the specified phone number and label.
     * @paramLabel withNextSequentialPhoneNumber
     * @paramLabel label
     */
    addIdentificationEntry(withNextSequentialPhoneNumber: Swift.Int64, label: Swift.String): void;
    /**
     * Removes an identification entry that contains the specified phone number.
     * @paramLabel withPhoneNumber
     */
    removeIdentificationEntry(withPhoneNumber: Swift.Int64): void;
    /**
     * Removes all stored identification entries.
     */
    removeAllIdentificationEntries(): void;
    /**
     * Completes the request to the extension context.
     * @paramLabel completionHandler
     */
    completeRequest(completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Completes the request to the extension context.
     */
    completeRequest(): Swift.Bool;
    constructor();
}