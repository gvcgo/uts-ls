import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that indicates the offset and length of storage for a media sample or its chunk.
 */
export class AVSampleCursorStorageRange{
    /**
     * Creates a storage range structure with offset and length values.
     */
    constructor();
    /**
     * Creates a storage range structure with offset and length values.
     * @paramLabel offset
     * @paramLabel length
     */
    constructor(offset: Swift.Int64, length: Swift.Int64);
}