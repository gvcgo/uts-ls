import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';

/**
 * A description of a binary shader archive that you want to create.
 */
export class MTLBinaryArchiveDescriptor extends ObjectiveC.NSObject{
    /**
     * A URL to a Metal binary archive file.
     */
    url: Foundation.URL
    constructor();
}