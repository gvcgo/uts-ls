export * from "./Code"

import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';

export class NEAppProxyFlowError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static notConnected: NetworkExtension.NEAppProxyFlowError.Code
    static peerReset: NetworkExtension.NEAppProxyFlowError.Code
    static hostUnreachable: NetworkExtension.NEAppProxyFlowError.Code
    static invalidArgument: NetworkExtension.NEAppProxyFlowError.Code
    static aborted: NetworkExtension.NEAppProxyFlowError.Code
    static refused: NetworkExtension.NEAppProxyFlowError.Code
    static timedOut: NetworkExtension.NEAppProxyFlowError.Code
    static internal: NetworkExtension.NEAppProxyFlowError.Code
    static datagramTooLarge: NetworkExtension.NEAppProxyFlowError.Code
    static readAlreadyPending: NetworkExtension.NEAppProxyFlowError.Code
}