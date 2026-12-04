import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that represents a special condition that interrupts the normal flow of program execution.
 */
export class NSException extends ObjectiveC.NSObject{
    /**
     * Initializes and returns a newly allocated exception object.
     * @paramLabel name
     * @paramLabel reason
     * @paramLabel userInfo
     */
    constructor(name: Foundation.NSExceptionName, reason: Swift.String, userInfo: );
    /**
     * A string used to uniquely identify the receiver.
     */
    name: Foundation.NSExceptionName
    /**
     * A string containing a “human-readable” reason for the receiver.
     */
    reason: Swift.String
    /**
     * A dictionary containing application-specific data pertaining to the receiver.
     */
    userInfo: 
    /**
     * The call return addresses related to a raised exception.
     */
    callStackReturnAddresses: Foundation.NSNumber[]
    /**
     * An array containing the current call stack symbols.
     */
    callStackSymbols: Swift.String[]
    /**
     * Raises the receiver, causing program flow to jump to the local exception handler.
     */
    raise(): void;
    /**
     * Initializes and returns a newly allocated exception object.
     */
    constructor();
    /**
     * Raises the receiver, causing program flow to jump to the local exception handler.
     * @paramLabel _
     * @paramLabel format
     * @paramLabel arguments
     */
    static raise(param1: Foundation.NSExceptionName, format: Swift.String, arguments: Swift.CVaListPointer): void;
}