import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as SharedWithYouCore from 'SharedWithYouCore';

export namespace SWPerson{
    export class SignedIdentityProof extends SharedWithYouCore.SWPerson.IdentityProof{
        /**
         * @paramLabel personIdentityProof
         * @paramLabel signatureData
         */
        constructor(personIdentityProof: SharedWithYouCore.SWPerson.IdentityProof, signatureData: Foundation.Data);
        signatureData: Foundation.Data
    }
}