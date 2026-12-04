import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * Optional methods that delegates implement to handle editing and transaction processing.
 */
export interface NSTextStorageObserving<NSTextStorageObserving> extends NSObjectProtocol{
    textStorage: UIKit.NSTextStorage
    /**
     * @paramLabel for
     * @paramLabel edited
     * @paramLabel range
     * @paramLabel changeInLength
     * @paramLabel invalidatedRange
     */
    processEditing<NSTextStorageObserving>(_for: UIKit.NSTextStorage, edited: UIKit.NSTextStorage.EditActions, range: Foundation._NSRange, changeInLength: Swift.Int, invalidatedRange: Foundation._NSRange): void;
    /**
     * @paramLabel for
     * @paramLabel using
     */
    performEditingTransaction<NSTextStorageObserving>(_for: UIKit.NSTextStorage, using: (param0: void)=> void): void;
}