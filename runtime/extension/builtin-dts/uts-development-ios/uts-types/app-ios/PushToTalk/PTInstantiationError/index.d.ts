export * from "./Code"

import * as Swift from 'Swift';
import * as PushToTalk from 'PushToTalk';
import * as Foundation from 'Foundation';

export class PTInstantiationError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static unknown: PushToTalk.PTInstantiationError.Code
    static invalidPlatform: PushToTalk.PTInstantiationError.Code
    static missingBackgroundMode: PushToTalk.PTInstantiationError.Code
    static missingPushServerEnvironment: PushToTalk.PTInstantiationError.Code
    static missingEntitlement: PushToTalk.PTInstantiationError.Code
    static instantiationAlreadyInProgress: PushToTalk.PTInstantiationError.Code
}