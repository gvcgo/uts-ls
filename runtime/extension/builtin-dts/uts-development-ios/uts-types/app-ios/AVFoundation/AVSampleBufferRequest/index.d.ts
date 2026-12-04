export * from "./Mode"
export * from "./Direction"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that describes a sample buffer creation request.
 */
export class AVSampleBufferRequest extends ObjectiveC.NSObject{
    /**
     * Creates a newly allocated sample buffer request with the specified sample cursor.
     * @paramLabel start
     */
    constructor(start: AVFoundation.AVSampleCursor);
    /**
     * The starting cursor position.
     */
    startCursor: AVFoundation.AVSampleCursor
    /**
     * The buffer sample direction.
     */
    direction: AVFoundation.AVSampleBufferRequest.Direction
    /**
     * The limiting position for sample loading.
     */
    limitCursor: AVFoundation.AVSampleCursor
    /**
     * The preferred minimum number of samples to load.
     */
    preferredMinSampleCount: Swift.Int
    /**
     * The maximum number of samples to load.
     */
    maxSampleCount: Swift.Int
    /**
     * The sample buffer request mode.
     */
    mode: AVFoundation.AVSampleBufferRequest.Mode
    /**
     * The deadline for sample data and output PTS for the sample buffer.
     */
    overrideTime: CoreMedia.CMTime
}