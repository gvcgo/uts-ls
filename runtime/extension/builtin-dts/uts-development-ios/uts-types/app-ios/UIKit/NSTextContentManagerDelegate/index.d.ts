import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The optional methods that delegates of content manager objects implement for customizing or validating text elements.
 */
export interface NSTextContentManagerDelegate<NSTextContentManagerDelegate> extends NSObjectProtocol{
    /**
     * Returns a Boolean value that indicates whether the framework should skip this text element in the enumeration.
     * @paramLabel _
     * @paramLabel textElementAt
     */
    textContentManager<NSTextContentManagerDelegate>(param1: UIKit.NSTextContentManager, textElementAt: UIKit.NSTextLocation): UIKit.NSTextElement;
    /**
     * Returns a Boolean value that indicates whether the framework should skip this text element in the enumeration.
     * @paramLabel _
     * @paramLabel shouldEnumerate
     * @paramLabel options
     */
    textContentManager<NSTextContentManagerDelegate>(param1: UIKit.NSTextContentManager, shouldEnumerate: UIKit.NSTextElement, options: UIKit.NSTextContentManager.EnumerationOptions): Swift.Bool;
}