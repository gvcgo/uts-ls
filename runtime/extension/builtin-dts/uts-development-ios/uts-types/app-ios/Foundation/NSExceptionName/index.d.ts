import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class NSExceptionName{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * 
 raises an 
 if a string cannot be represented in a file-system or string encoding.
     */
    static characterConversionException: Foundation.NSExceptionName
    /**
     * 
 raises an 
 if a string cannot be parsed as a property list.
     */
    static parseErrorException: Foundation.NSExceptionName
    /**
     * The exception raised if there is an exactness error.
     */
    static decimalNumberExactnessException: Foundation.NSExceptionName
    /**
     * The exception raised on overflow.
     */
    static decimalNumberOverflowException: Foundation.NSExceptionName
    /**
     * The exception raised on underflow.
     */
    static decimalNumberUnderflowException: Foundation.NSExceptionName
    /**
     * The exception raised on divide by zero.
     */
    static decimalNumberDivideByZeroException: Foundation.NSExceptionName
    /**
     * A generic name for an exception.
     */
    static genericException: Foundation.NSExceptionName
    /**
     * Name of an exception that occurs when attempting to access outside the bounds of some data, such as beyond the end of a string.
     */
    static rangeException: Foundation.NSExceptionName
    /**
     * Name of an exception that occurs when you pass an invalid argument to a method, such as a 
 pointer where a non-
 object is required.
     */
    static invalidArgumentException: Foundation.NSExceptionName
    /**
     * Name of an exception that occurs when an internal assertion fails and implies an unexpected condition within the called code.
     */
    static internalInconsistencyException: Foundation.NSExceptionName
    /**
     * Obsolete; not currently used.
     */
    static mallocException: Foundation.NSExceptionName
    /**
     * Name of an exception that occurs when a remote object is accessed from a thread that should not access it. 
     */
    static objectInaccessibleException: Foundation.NSExceptionName
    /**
     * Name of an exception that occurs when the remote side of the 
 refused to send the message to the object because the object has never been vended.
     */
    static objectNotAvailableException: Foundation.NSExceptionName
    /**
     * Name of an exception that occurs when an internal assertion fails and implies an unexpected condition within the distributed objects.
     */
    static destinationInvalidException: Foundation.NSExceptionName
    /**
     * Name of an exception that occurs when a timeout set on a port expires during a send or receive operation. 
     */
    static portTimeoutException: Foundation.NSExceptionName
    /**
     * Name of an exception that occurs when the send port of an 
 has become invalid.
     */
    static invalidSendPortException: Foundation.NSExceptionName
    /**
     * Name of an exception that occurs when the receive port of an 
 has become invalid. 
     */
    static invalidReceivePortException: Foundation.NSExceptionName
    /**
     * Generic error occurred on send. 
     */
    static portSendException: Foundation.NSExceptionName
    /**
     * Generic error occurred on receive. 
     */
    static portReceiveException: Foundation.NSExceptionName
    /**
     * No longer used.
     */
    static oldStyleException: Foundation.NSExceptionName
    /**
     * The name of an exception raised by 
 if there are problems initializing or encoding.
     */
    static inconsistentArchiveException: Foundation.NSExceptionName
    /**
     * Raised by 
 if attempts to determine file-handle type fail or if attempts to read from a file or channel fail.
     */
    static fileHandleOperationException: Foundation.NSExceptionName
    /**
     * The name of the exception raised by 
 if there is a problem creating an archive.
     */
    static invalidArchiveOperationException: Foundation.NSExceptionName
    /**
     * The name of the exception raised by 
 if there is a problem extracting an archive.
     */
    static invalidUnarchiveOperationException: Foundation.NSExceptionName
    /**
     * The name of the exception raised if the 
 method is called for an invocation method with a 
 return type. 
     */
    static invocationOperationVoidResultException: Foundation.NSExceptionName
    /**
     * The name of the exception raised if the 
 method is called after the operation was cancelled. 
     */
    static invocationOperationCancelledException: Foundation.NSExceptionName
    /**
     * Raised when a key value coding operation fails. 
 keys are described in 
     */
    static undefinedKeyException: Foundation.NSExceptionName
}