import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The optional methods that delegates of content storage objects implement to handle content processing. 
 */
export interface NSTextContentStorageDelegate<NSTextContentStorageDelegate> extends NSTextContentManagerDelegate, NSObjectProtocol{
    /**
     * Returns a custom paragraph for a range that you provide from the object’s attributed string.
     * @paramLabel _
     * @paramLabel textParagraphWith
     */
    textContentStorage<NSTextContentStorageDelegate>(param1: UIKit.NSTextContentStorage, textParagraphWith: Foundation._NSRange): UIKit.NSTextParagraph;
}