export * from "./Code"

import * as Swift from 'Swift';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRInteractionError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static failure: Matter.MTRInteractionError.Code
    static invalidSubscription: Matter.MTRInteractionError.Code
    static unsupportedAccess: Matter.MTRInteractionError.Code
    static unsupportedEndpoint: Matter.MTRInteractionError.Code
    static invalidAction: Matter.MTRInteractionError.Code
    static unsupportedCommand: Matter.MTRInteractionError.Code
    static invalidCommand: Matter.MTRInteractionError.Code
    static unsupportedAttribute: Matter.MTRInteractionError.Code
    static constraintError: Matter.MTRInteractionError.Code
    static unsupportedWrite: Matter.MTRInteractionError.Code
    static resourceExhausted: Matter.MTRInteractionError.Code
    static notFound: Matter.MTRInteractionError.Code
    static unreportableAttribute: Matter.MTRInteractionError.Code
    static invalidDataType: Matter.MTRInteractionError.Code
    static unsupportedRead: Matter.MTRInteractionError.Code
    static dataVersionMismatch: Matter.MTRInteractionError.Code
    static timeout: Matter.MTRInteractionError.Code
    static busy: Matter.MTRInteractionError.Code
    static unsupportedCluster: Matter.MTRInteractionError.Code
    static noUpstreamSubscription: Matter.MTRInteractionError.Code
    static needsTimedInteraction: Matter.MTRInteractionError.Code
    static unsupportedEvent: Matter.MTRInteractionError.Code
    static pathsExhausted: Matter.MTRInteractionError.Code
    static timedRequestMismatch: Matter.MTRInteractionError.Code
    static failsafeRequired: Matter.MTRInteractionError.Code
}