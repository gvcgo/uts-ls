import * as CoreMedia from 'CoreMedia';

/**
 * A structure that maps a segment of a source time range to a target time range.
 */
export class CMTimeMapping{
    /**
     * Creates an empty time mapping.
     */
    constructor();
    /**
     * Creates an empty time mapping.
     * @paramLabel source
     * @paramLabel target
     */
    constructor(source: CoreMedia.CMTimeRange, target: CoreMedia.CMTimeRange);
    /**
     * An invalid time mapping.
     */
    static invalid: CoreMedia.CMTimeMapping
}