import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The optional methods that delegates of text storage objects implement to handle text-edit processing.
 */
export interface NSTextStorageDelegate<NSTextStorageDelegate> extends NSObjectProtocol{
    /**
     * The method the framework calls when a text storage object has finished processing edits.
     * @paramLabel _
     * @paramLabel willProcessEditing
     * @paramLabel range
     * @paramLabel changeInLength
     */
    textStorage<NSTextStorageDelegate>(param1: UIKit.NSTextStorage, willProcessEditing: UIKit.NSTextStorage.EditActions, range: Foundation._NSRange, changeInLength: Swift.Int): void;
    /**
     * The method the framework calls when a text storage object has finished processing edits.
     * @paramLabel _
     * @paramLabel didProcessEditing
     * @paramLabel range
     * @paramLabel changeInLength
     */
    textStorage<NSTextStorageDelegate>(param1: UIKit.NSTextStorage, didProcessEditing: UIKit.NSTextStorage.EditActions, range: Foundation._NSRange, changeInLength: Swift.Int): void;
}