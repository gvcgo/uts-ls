export * from "./UnitStyle"
export * from "./Context"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An abstract class that declares an interface for objects that create, interpret, and validate the textual representation of values. 
 */
export class Formatter extends ObjectiveC.NSObject{
    /**
     * The default implementation of this method raises an exception.
     * @paramLabel for
     */
    string(_for: any): Swift.String;
    /**
     * The default implementation returns 
 to indicate that the formatter object does not provide an attributed string.
     * @paramLabel for
     * @paramLabel withDefaultAttributes
     */
    attributedString(_for: any, withDefaultAttributes: ): Foundation.NSAttributedString;
    /**
     * The default implementation of this method invokes 
.
     * @paramLabel for
     */
    editingString(_for: any): Swift.String;
    /**
     * The default implementation of this method raises an exception.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel errorDescription
     */
    getObjectValue(param1: Swift.AutoreleasingUnsafeMutablePointer, _for: Swift.String, errorDescription: Swift.AutoreleasingUnsafeMutablePointer): Swift.Bool;
    /**
     * This method should be implemented in subclasses that want to validate user changes to a string in a field, where the user changes are not necessarily at the end of the string, and preserve the selection (or set a different one, such as selecting the erroneous part of the string the user has typed).
     * @paramLabel _
     * @paramLabel newEditingString
     * @paramLabel errorDescription
     */
    isPartialStringValid(param1: Swift.String, newEditingString: Swift.AutoreleasingUnsafeMutablePointer, errorDescription: Swift.AutoreleasingUnsafeMutablePointer): Swift.Bool;
    /**
     * This method should be implemented in subclasses that want to validate user changes to a string in a field, where the user changes are not necessarily at the end of the string, and preserve the selection (or set a different one, such as selecting the erroneous part of the string the user has typed).
     * @paramLabel _
     * @paramLabel proposedSelectedRange
     * @paramLabel originalString
     * @paramLabel originalSelectedRange
     * @paramLabel errorDescription
     */
    isPartialStringValid(param1: Swift.AutoreleasingUnsafeMutablePointer<Foundation.NSString>, proposedSelectedRange: Swift.UnsafeMutablePointer<Foundation._NSRange>, originalString: Swift.String, originalSelectedRange: Foundation._NSRange, errorDescription: Swift.AutoreleasingUnsafeMutablePointer): Swift.Bool;
    constructor();
}