import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that describes the attributes of media samples to consider when resynchronizing a decoder.
 */
export class AVSampleCursorSyncInfo{
    /**
     * Creates a sample cursor sync information structure with media sample information.
     */
    constructor();
    /**
     * Creates a sample cursor sync information structure with media sample information.
     * @paramLabel sampleIsFullSync
     * @paramLabel sampleIsPartialSync
     * @paramLabel sampleIsDroppable
     */
    constructor(sampleIsFullSync: ObjectiveC.ObjCBool, sampleIsPartialSync: ObjectiveC.ObjCBool, sampleIsDroppable: ObjectiveC.ObjCBool);
}