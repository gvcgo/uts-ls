import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';

/**
 * An object that represents a request for identity information from a Wallet pass.
 */
export class PKIdentityRequest extends ObjectiveC.NSObject{
    /**
     * The description of the document the app requests.
     */
    descriptor: PassKit.PKIdentityDocumentDescriptor
    /**
     * An arbitrary number that the signed response playload includes.
     */
    nonce: Foundation.Data
    /**
     * A value that represents the merchant that makes the request.
     */
    merchantIdentifier: Swift.String
    constructor();
}