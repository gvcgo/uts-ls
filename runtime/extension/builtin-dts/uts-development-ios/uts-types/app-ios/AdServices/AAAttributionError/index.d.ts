export * from "./Code"

import * as Swift from 'Swift';
import * as AdServices from 'AdServices';
import * as Foundation from 'Foundation';

export class AAAttributionError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static networkError: AdServices.AAAttributionError.Code
    static internalError: AdServices.AAAttributionError.Code
    static platformNotSupported: AdServices.AAAttributionError.Code
}