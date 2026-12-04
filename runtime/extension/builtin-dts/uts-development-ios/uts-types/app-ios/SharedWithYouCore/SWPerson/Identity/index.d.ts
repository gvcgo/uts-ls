import * as ObjectiveC from 'ObjectiveC';
import * as SharedWithYouCore from 'SharedWithYouCore';
import * as Foundation from 'Foundation';

export namespace SWPerson{
    export class Identity extends ObjectiveC.NSObject{
        rootHash: Foundation.Data
        /**
         * @paramLabel rootHash
         */
        constructor(rootHash: Foundation.Data);
    }
}