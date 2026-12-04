import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents the text styling rules to apply to a media item’s textual content.
 */
export class AVTextStyleRule extends ObjectiveC.NSObject{
    /**
     * Converts one or more text style rules into a serializable property list object. 
     * @paramLabel for
     */
    static propertyList(_for: AVFoundation.AVTextStyleRule[]): any;
    /**
     * Creates an array of text style rule objects from the specified property-list object.
     * @paramLabel fromPropertyList
     */
    static textStyleRules(fromPropertyList: any): AVFoundation.AVTextStyleRule[];
    /**
     * Creates a text style rule object with the specified style attributes and text range information.
     * @paramLabel textMarkupAttributes
     */
    constructor(textMarkupAttributes: );
    /**
     * Creates a text style rule object with the specified style attributes and text range information.
     * @paramLabel textMarkupAttributes
     * @paramLabel textSelector
     */
    constructor(textMarkupAttributes: , textSelector: Swift.String);
    /**
     * A dictionary of text style attributes to apply to the text.
     */
    textMarkupAttributes: 
    /**
     * A string that identifies the text to which the attributes should apply. 
     */
    textSelector: Swift.String
}