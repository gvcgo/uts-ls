import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace NSLayoutManager{
    /**
     * Constants that describe actions for control characters.
     */
    export class ControlCharacterAction{
        /**
         * Creates a new control character action with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        rawValue: Swift.Int
        /**
         * An action that removes the glyph from layout.
         */
        static zeroAdvancement: UIKit.NSLayoutManager.ControlCharacterAction
        /**
         * An action that adds whitespace. 
         */
        static whitespace: UIKit.NSLayoutManager.ControlCharacterAction
        /**
         * An action that inserts a horizontal tab.
         */
        static horizontalTab: UIKit.NSLayoutManager.ControlCharacterAction
        /**
         * An action that causes a line break. 
         */
        static lineBreak: UIKit.NSLayoutManager.ControlCharacterAction
        /**
         * An action that causes a paragraph break.
         */
        static paragraphBreak: UIKit.NSLayoutManager.ControlCharacterAction
        /**
         * An action that triggers a break in layout for the current container.
         */
        static containerBreak: UIKit.NSLayoutManager.ControlCharacterAction
    }
}