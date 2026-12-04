import * as Swift from 'Swift';
import * as ClassKit from 'ClassKit';

/**
 * Keys that appear in the user info dictionary in errors that ClassKit creates.
 */
export class CLSErrorUserInfoKey{
    /**
     * Initializes the key with a value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Initializes the key with a value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A key whose value is the object that caused the error.
     */
    static objectKey: ClassKit.CLSErrorUserInfoKey
    /**
     * A key whose value is the array of errors that contributed to this error.
     */
    static underlyingErrorsKey: ClassKit.CLSErrorUserInfoKey
    static successfulObjectsKey: ClassKit.CLSErrorUserInfoKey
}