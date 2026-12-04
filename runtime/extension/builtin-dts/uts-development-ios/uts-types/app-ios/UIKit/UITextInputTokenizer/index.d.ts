import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A tokenizer, which is an object that allows the text input system to evaluate text units of different granularities.
 */
export interface UITextInputTokenizer<UITextInputTokenizer> extends NSObjectProtocol{
    /**
     * Return the range for the text enclosing a text position in a text unit of a given granularity in a given direction.
     * @paramLabel _
     * @paramLabel with
     * @paramLabel inDirection
     */
    rangeEnclosingPosition<UITextInputTokenizer>(param1: UIKit.UITextPosition, _with: UIKit.UITextGranularity, inDirection: UIKit.UITextDirection): UIKit.UITextRange;
    /**
     * Return whether a text position is within a text unit of a specified granularity in a specified direction.
     * @paramLabel _
     * @paramLabel atBoundary
     * @paramLabel inDirection
     */
    isPosition<UITextInputTokenizer>(param1: UIKit.UITextPosition, atBoundary: UIKit.UITextGranularity, inDirection: UIKit.UITextDirection): Swift.Bool;
    /**
     * Return the next text position at a boundary of a text unit of the given granularity in a given direction.
     * @paramLabel from
     * @paramLabel toBoundary
     * @paramLabel inDirection
     */
    position<UITextInputTokenizer>(from: UIKit.UITextPosition, toBoundary: UIKit.UITextGranularity, inDirection: UIKit.UITextDirection): UIKit.UITextPosition;
    /**
     * Return whether a text position is within a text unit of a specified granularity in a specified direction.
     * @paramLabel _
     * @paramLabel withinTextUnit
     * @paramLabel inDirection
     */
    isPosition<UITextInputTokenizer>(param1: UIKit.UITextPosition, withinTextUnit: UIKit.UITextGranularity, inDirection: UIKit.UITextDirection): Swift.Bool;
}