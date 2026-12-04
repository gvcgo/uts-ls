import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The interface for obtaining information about, and interacting with, a text item for pasting or dropping.
 */
export interface UITextPasteItem<UITextPasteItem> extends NSObjectProtocol{
    /**
     * The item provider for the item being pasted or dropped.
     */
    itemProvider: Foundation.NSItemProvider
    /**
     * The custom local object that the copy or drag source optionally attached to the drag item.
     */
    localObject: any
    /**
     * The dictionary of default attributes that the system applies, during pasting or dropping, to plaintext strings from an item provider.
     */
    defaultAttributes: 
    /**
     * Sets a text paste item’s attachment value to a specified value.
     * @paramLabel string
     */
    setResult<UITextPasteItem>(_string: Swift.String): void;
    /**
     * Sets a text paste item’s attachment value to a specified value.
     * @paramLabel attributedString
     */
    setResult<UITextPasteItem>(attributedString: Foundation.NSAttributedString): void;
    /**
     * Sets a text paste item’s attachment value to a specified value.
     * @paramLabel attachment
     */
    setResult<UITextPasteItem>(attachment: UIKit.NSTextAttachment): void;
    /**
     * Sets the text paste item’s textual value to not include data from the item provider.
     */
    setNoResult<UITextPasteItem>(): void;
    /**
     * Sets the text paste item’s value to the default value based on the item provider’s data.
     */
    setDefaultResult<UITextPasteItem>(): void;
}