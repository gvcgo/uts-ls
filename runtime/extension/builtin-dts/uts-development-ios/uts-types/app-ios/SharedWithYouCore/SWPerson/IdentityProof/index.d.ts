import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace SWPerson{
    export class IdentityProof extends ObjectiveC.NSObject{
        inclusionHashes: Foundation.Data[]
        publicKey: Foundation.Data
        publicKeyIndex: Swift.Int
    }
}