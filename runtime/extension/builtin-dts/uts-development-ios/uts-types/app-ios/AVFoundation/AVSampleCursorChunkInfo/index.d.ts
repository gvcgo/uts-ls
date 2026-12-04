import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A value that provides information about a chunk of media samples.
 */
export class AVSampleCursorChunkInfo{
    /**
     * Creates a chunk information structure with the specified values.
     */
    constructor();
    /**
     * Creates a chunk information structure with the specified values.
     * @paramLabel chunkSampleCount
     * @paramLabel chunkHasUniformSampleSizes
     * @paramLabel chunkHasUniformSampleDurations
     * @paramLabel chunkHasUniformFormatDescriptions
     */
    constructor(chunkSampleCount: Swift.Int64, chunkHasUniformSampleSizes: ObjectiveC.ObjCBool, chunkHasUniformSampleDurations: ObjectiveC.ObjCBool, chunkHasUniformFormatDescriptions: ObjectiveC.ObjCBool);
}