import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * An object that presents a sheet that prompts the user to allow a request for identity information.
 */
export class PKIdentityAuthorizationController extends ObjectiveC.NSObject{
    /**
     * Returns whether an identity document is available to request.
     * @paramLabel _
     * @paramLabel completion
     */
    checkCanRequestDocument(param1: PassKit.PKIdentityDocumentDescriptor, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * @paramLabel _
     */
    canRequestDocument(param1: PassKit.PKIdentityDocumentDescriptor): Swift.Bool;
    /**
     * Prompts the user to approve the request to get the identity information.
     * @paramLabel _
     * @paramLabel completion
     */
    requestDocument(param1: PassKit.PKIdentityRequest, completion: (param0: [PassKit.PKIdentityDocument, Error])=> void): void;
    /**
     * Prompts the user to approve the request to get the identity information.
     * @paramLabel _
     */
    requestDocument(param1: PassKit.PKIdentityRequest): PassKit.PKIdentityDocument;
    /**
     * Cancels a request in progress.
     */
    cancelRequest(): void;
    constructor();
}