export * from "./State"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as LocalAuthentication from 'LocalAuthentication';

/**
 * A grouped set of requirements that gate access to a resource or operation.
 */
export class LARight extends ObjectiveC.NSObject{
    /**
     * The current authorization state for a right.
     */
    state: LocalAuthentication.LARight.State
    /**
     * An integer you use to identify a right.
     */
    tag: Swift.Int
    /**
     * Creates a right with the authentication requirements you supply.
     */
    constructor();
    /**
     * Creates a right with the authentication requirements you supply.
     * @paramLabel requirement
     */
    constructor(requirement: LocalAuthentication.LAAuthenticationRequirement);
    /**
     * Performs an authorization on the right with a window context you supply.
     * @paramLabel localizedReason
     * @paramLabel completion
     */
    authorize(localizedReason: Swift.String, completion: (param0: (Error))=> void): void;
    /**
     * Performs an authorization on the right with a window context you supply.
     * @paramLabel localizedReason
     */
    authorize(localizedReason: Swift.String): void;
    /**
     * Checks whether the right has permission to perform authorization.
     * @paramLabel completion
     */
    checkCanAuthorize(completion: (param0: (Error))=> void): void;
    /**
     * Checks whether the right has permission to perform authorization.
     */
    checkCanAuthorize(): void;
    /**
     * Invalidates a previously authorized right.
     * @paramLabel completion
     */
    deauthorize(completion: (param0: void)=> void): void;
    /**
     * Invalidates a previously authorized right.
     */
    deauthorize(): void;
}