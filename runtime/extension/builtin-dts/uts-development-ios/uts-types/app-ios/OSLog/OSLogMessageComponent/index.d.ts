export * from "./Argument"
export * from "./ArgumentCategory"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as OSLog from 'OSLog';
import * as Swift from 'Swift';

/**
 * The message arguments for a particular entry.
 */
export class OSLogMessageComponent extends ObjectiveC.NSObject{
    /**
     * The text immediately preceding a placeholder.
     */
    formatSubstring: Swift.String
    /**
     * The placeholder text for the message component.
     */
    placeholder: Swift.String
    /**
     * The type of argument that corresponds to the placeholder.
     */
    argumentCategory: OSLog.OSLogMessageComponent.ArgumentCategory
    /**
     * The argument formatted as a sequence of bytes.
     */
    argumentDataValue: Foundation.Data
    /**
     * The argument formatted as a double.
     */
    argumentDoubleValue: Swift.Double
    /**
     * The argument formatted as a signed 64-bit integer.
     */
    argumentInt64Value: Swift.Int64
    /**
     * The argument formatted as a number.
     */
    argumentNumberValue: Foundation.NSNumber
    /**
     * The argument formatted as a string.
     */
    argumentStringValue: Swift.String
    /**
     * The argument formatted as an unsigned 64-bit integer.
     */
    argumentUInt64Value: Swift.UInt64
    constructor();
    /**
     * The argument passed into the message component.
     */
    argument: OSLog.OSLogMessageComponent.Argument
}