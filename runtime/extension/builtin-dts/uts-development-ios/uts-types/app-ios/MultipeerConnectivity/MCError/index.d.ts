export * from "./Code"

import * as Swift from 'Swift';
import * as MultipeerConnectivity from 'MultipeerConnectivity';
import * as Foundation from 'Foundation';

export class MCError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static unknown: MultipeerConnectivity.MCError.Code
    static notConnected: MultipeerConnectivity.MCError.Code
    static invalidParameter: MultipeerConnectivity.MCError.Code
    static unsupported: MultipeerConnectivity.MCError.Code
    static timedOut: MultipeerConnectivity.MCError.Code
    static cancelled: MultipeerConnectivity.MCError.Code
    static unavailable: MultipeerConnectivity.MCError.Code
}