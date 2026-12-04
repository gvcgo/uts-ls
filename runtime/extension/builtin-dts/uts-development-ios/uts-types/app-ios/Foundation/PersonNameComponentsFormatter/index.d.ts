export * from "./Options"
export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A formatter that provides localized representations of the components of a person’s name.
 */
export class PersonNameComponentsFormatter extends Foundation.Formatter{
    /**
     * The formatting style of the receiver.
     */
    style: Foundation.PersonNameComponentsFormatter.Style
    /**
     * A Boolean value that specifies whether the receiver should use only the phonetic representations of name components. 
 by default.
     */
    isPhonetic: Swift.Bool
    locale: Foundation.Locale
    /**
     * Returns a string formatted for a given 
 object using the provided style and options.
     * @paramLabel from
     * @paramLabel style
     * @paramLabel options
     */
    static localizedString(from: Foundation.PersonNameComponents, style: Foundation.PersonNameComponentsFormatter.Style, options: Foundation.PersonNameComponentsFormatter.Options): Swift.String;
    /**
     * Returns a string formatted for a given 
 object.
     * @paramLabel from
     */
    string(from: Foundation.PersonNameComponents): Swift.String;
    /**
     * Returns an attributed string formatted for a given 
 object, with attribute annotations for each component.
     * @paramLabel from
     */
    annotatedString(from: Foundation.PersonNameComponents): Foundation.NSAttributedString;
    /**
     * Returns a person name components object from a given string.
     * @paramLabel from
     */
    personNameComponents(from: Swift.String): Foundation.PersonNameComponents;
    /**
     * Returns by reference a person name components object after creating it from a given string.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel errorDescription
     */
    getObjectValue(param1: Swift.AutoreleasingUnsafeMutablePointer, _for: Swift.String, errorDescription: Swift.AutoreleasingUnsafeMutablePointer): Swift.Bool;
    constructor();
}