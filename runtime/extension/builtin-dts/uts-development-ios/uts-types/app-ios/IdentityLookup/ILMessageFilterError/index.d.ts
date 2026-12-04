export * from "./Code"

import * as Swift from 'Swift';
import * as IdentityLookup from 'IdentityLookup';
import * as Foundation from 'Foundation';

export class ILMessageFilterError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static system: IdentityLookup.ILMessageFilterError.Code
    static invalidNetworkURL: IdentityLookup.ILMessageFilterError.Code
    static networkURLUnauthorized: IdentityLookup.ILMessageFilterError.Code
    static networkRequestFailed: IdentityLookup.ILMessageFilterError.Code
    static redundantNetworkDeferral: IdentityLookup.ILMessageFilterError.Code
}