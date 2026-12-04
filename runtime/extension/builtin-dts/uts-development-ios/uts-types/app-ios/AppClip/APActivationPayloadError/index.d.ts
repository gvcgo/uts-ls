export * from "./Code"

import * as Swift from 'Swift';
import * as AppClip from 'AppClip';
import * as Foundation from 'Foundation';

export class APActivationPayloadError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static disallowed: AppClip.APActivationPayloadError.Code
    static doesNotMatch: AppClip.APActivationPayloadError.Code
}