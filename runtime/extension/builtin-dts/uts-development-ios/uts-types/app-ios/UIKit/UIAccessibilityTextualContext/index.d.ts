import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants that describe a named context that helps identify and classify the type of text inside an element.
 */
export class UIAccessibilityTextualContext{
    /**
     * Creates a textual context with the specified raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a textual context with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A constant that indicates the text appears in a word-processing context.
     */
    static wordProcessing: UIKit.UIAccessibilityTextualContext
    /**
     * A constant that indicates the text appears in a narrative speech context.
     */
    static narrative: UIKit.UIAccessibilityTextualContext
    /**
     * A constant that indicates the text appears in a messaging context.
     */
    static messaging: UIKit.UIAccessibilityTextualContext
    /**
     * A constant that indicates the text appears in a spreadsheet context.
     */
    static spreadsheet: UIKit.UIAccessibilityTextualContext
    /**
     * A constant that indicates the text appears in a file-system context.
     */
    static fileSystem: UIKit.UIAccessibilityTextualContext
    /**
     * A constant that indicates the text appears in a source-code context.
     */
    static sourceCode: UIKit.UIAccessibilityTextualContext
    /**
     * A constant that indicates the text appears in a console context.
     */
    static console: UIKit.UIAccessibilityTextualContext
}