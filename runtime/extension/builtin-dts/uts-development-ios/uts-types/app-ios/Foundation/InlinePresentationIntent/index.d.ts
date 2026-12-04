import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A type that defines presentation intent for runs of characters for traits like emphasis, strikethrough, and code voice.
 */
export class InlinePresentationIntent{
    /**
     * Creates an inline presentation intent using the raw value you specify.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An intent that represents an emphasized presentation.
     */
    static emphasized: Foundation.InlinePresentationIntent
    /**
     * An intent that represents a strongly emphasized presentation.
     */
    static stronglyEmphasized: Foundation.InlinePresentationIntent
    /**
     * An intent that represents a code voice presentation.
     */
    static code: Foundation.InlinePresentationIntent
    /**
     * An intent that represents a strikethrough presentation.
     */
    static strikethrough: Foundation.InlinePresentationIntent
    /**
     * An intent that represents a soft line break.
     */
    static softBreak: Foundation.InlinePresentationIntent
    /**
     * An intent that represents a line break.
     */
    static lineBreak: Foundation.InlinePresentationIntent
    static inlineHTML: Foundation.InlinePresentationIntent
    static blockHTML: Foundation.InlinePresentationIntent
}