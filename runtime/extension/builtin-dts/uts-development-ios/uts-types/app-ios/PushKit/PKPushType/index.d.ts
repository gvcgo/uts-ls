import * as Swift from 'Swift';
import * as PushKit from 'PushKit';

/**
 * Constants reflecting the push types you want to support.
 */
export class PKPushType{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A push type for Voice-over-IP (VoIP) call invitations. 
     */
    static voIP: PushKit.PKPushType
    /**
     * A push type for watchOS complications. 
     */
    static complication: PushKit.PKPushType
    /**
     * A push type for file provider updates. 
     */
    static fileProvider: PushKit.PKPushType
}