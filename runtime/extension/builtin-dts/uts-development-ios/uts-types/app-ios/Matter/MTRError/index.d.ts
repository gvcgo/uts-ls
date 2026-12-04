export * from "./Code"

import * as Swift from 'Swift';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static generalError: Matter.MTRError.Code
    static invalidStringLength: Matter.MTRError.Code
    static invalidIntegerValue: Matter.MTRError.Code
    static invalidArgument: Matter.MTRError.Code
    static invalidMessageLength: Matter.MTRError.Code
    static invalidState: Matter.MTRError.Code
    static wrongAddressType: Matter.MTRError.Code
    static integrityCheckFailed: Matter.MTRError.Code
    static timeout: Matter.MTRError.Code
    static bufferTooSmall: Matter.MTRError.Code
    static fabricExists: Matter.MTRError.Code
}