import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class ErrorUserInfoKey{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static underlyingErrorKey: Foundation.ErrorUserInfoKey
    static localizedDescriptionKey: Foundation.ErrorUserInfoKey
    static localizedFailureReasonErrorKey: Foundation.ErrorUserInfoKey
    static localizedRecoverySuggestionErrorKey: Foundation.ErrorUserInfoKey
    static localizedRecoveryOptionsErrorKey: Foundation.ErrorUserInfoKey
    static recoveryAttempterErrorKey: Foundation.ErrorUserInfoKey
    static helpAnchorErrorKey: Foundation.ErrorUserInfoKey
    static stringEncodingErrorKey: Foundation.ErrorUserInfoKey
    static NSURLErrorKey: Foundation.ErrorUserInfoKey
    static filePathErrorKey: Foundation.ErrorUserInfoKey
}