import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The direction of the text.
 */
export class UITextDirection{
    /**
     * Creates a text direction with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * Specifies the direction of text storage.
     * @paramLabel _
     */
    static storage(param1: UIKit.UITextStorageDirection): UIKit.UITextDirection;
    /**
     * Specifies the direction of text layout.
     * @paramLabel _
     */
    static layout(param1: UIKit.UITextLayoutDirection): UIKit.UITextDirection;
}