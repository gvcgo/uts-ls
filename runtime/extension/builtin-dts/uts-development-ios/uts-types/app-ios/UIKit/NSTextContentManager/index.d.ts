export * from "./EnumerationOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An abstract class that defines the interface and a default implementation for managing the text document contents.
 */
export class NSTextContentManager extends ObjectiveC.NSObject{
    /**
     * Creates a new content manager object from data in an unarchiver.
     */
    constructor();
    /**
     * Creates a new content manager object from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The delegate for the content manager object.
     */
    delegate: UIKit.NSTextContentManagerDelegate
    /**
     * The array of text layout managers associated with this text content manager.
     */
    textLayoutManagers: UIKit.NSTextLayoutManager[]
    /**
     * Adds the layout manager you provide to the list of layout managers.
     * @paramLabel _
     */
    addTextLayoutManager(param1: UIKit.NSTextLayoutManager): void;
    /**
     * Removes the layout manager you specifiy from the list of layout managers.
     * @paramLabel _
     */
    removeTextLayoutManager(param1: UIKit.NSTextLayoutManager): void;
    /**
     * The primary text layout manager for this content.
     */
    primaryTextLayoutManager: UIKit.NSTextLayoutManager
    /**
     * Synchronizes changes to all nonprimary text layout managers.
     * @paramLabel _
     */
    synchronizeTextLayoutManagers(param1: (param0: (Error))=> void): void;
    /**
     * Synchronizes changes to all nonprimary text layout managers.
     */
    synchronizeTextLayoutManagers(): void;
    /**
     * Returns an array of text elements that intersect with the range you specify.
     * @paramLabel for
     */
    textElements(_for: UIKit.NSTextRange): UIKit.NSTextElement[];
    /**
     * Indicates there’s an active editing transaction from the primary text layout manager.
     */
    hasEditingTransaction: Swift.Bool
    /**
     * Performs an editing transaction and invokes a block upon completion.
     * @paramLabel _
     */
    performEditingTransaction(param1: (param0: void)=> void): void;
    /**
     * Records information about an edit action to the transaction.
     * @paramLabel in
     * @paramLabel newTextRange
     */
    recordEditAction(_in: UIKit.NSTextRange, newTextRange: UIKit.NSTextRange): void;
    /**
     * Determines if the framework should automatically synchronize all text layout managers when exiting an editing transaction.
     */
    automaticallySynchronizesTextLayoutManagers: Swift.Bool
    /**
     * Determines whether to automatically synchronize with the backing store when an editing transaction finishes.
     */
    automaticallySynchronizesToBackingStore: Swift.Bool
}