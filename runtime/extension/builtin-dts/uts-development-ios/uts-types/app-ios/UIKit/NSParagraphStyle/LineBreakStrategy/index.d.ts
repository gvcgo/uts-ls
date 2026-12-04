import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace NSParagraphStyle{
    /**
     * Constants that specify how the text system breaks lines while laying out paragraphs.
     */
    export class LineBreakStrategy{
        /**
         * Creates a line-break strategy with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The text system pushes out individual lines to avoid an orphan word on the last line of the paragraph.
         */
        static pushOut: UIKit.NSParagraphStyle.LineBreakStrategy
        /**
         * The text system prohibits breaking between Hangul characters.
         */
        static hangulWordPriority: UIKit.NSParagraphStyle.LineBreakStrategy
        /**
         * The text system uses the same configuration of line-break strategies that it uses for standard UI labels. 
         */
        static standard: UIKit.NSParagraphStyle.LineBreakStrategy
    }
}