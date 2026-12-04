import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * An object that defines the interface to query for the requirements of the current pass.
 */
export class AVAssetWriterInputPassDescription extends ObjectiveC.NSObject{
    /**
     * An array of time ranges.
     */
    sourceTimeRanges: Foundation.NSValue[]
}