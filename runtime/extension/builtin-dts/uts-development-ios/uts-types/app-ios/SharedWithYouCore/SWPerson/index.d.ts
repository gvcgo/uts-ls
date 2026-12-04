export * from "./SignedIdentityProof"
export * from "./IdentityProof"
export * from "./Identity"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SharedWithYouCore from 'SharedWithYouCore';

export class SWPerson extends ObjectiveC.NSObject{
    /**
     * @paramLabel handle
     * @paramLabel identity
     * @paramLabel displayName
     * @paramLabel thumbnailImageData
     */
    constructor(handle: Swift.String, identity: SharedWithYouCore.SWPerson.Identity, displayName: Swift.String, thumbnailImageData: Foundation.Data);
}