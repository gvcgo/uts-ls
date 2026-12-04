import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An abstract class that defines the interface to read media samples from an asset reader.
 */
export class AVAssetReaderOutput extends ObjectiveC.NSObject{
    /**
     * The media type of samples that the output reads.
     */
    mediaType: AVFoundation.AVMediaType
    /**
     * A Boolean value that indicates whether the output vends copied sample data.
     */
    alwaysCopiesSampleData: Swift.Bool
    /**
     * Copies the next sample buffer from the output.
     */
    copyNextSampleBuffer(): CoreMedia.CMSampleBuffer;
    constructor();
    /**
     * A Boolean value that indicates whether the output supports reconfiguring the time ranges it reads.
     */
    supportsRandomAccess: Swift.Bool
    /**
     * Restarts reading with a new set of time ranges.
     * @paramLabel forReadingTimeRanges
     */
    reset(forReadingTimeRanges: Foundation.NSValue[]): void;
    /**
     * Tells the output that it’s finished reconfiguring time ranges, and allows the asset reader to advance to a completed state.
     */
    markConfigurationAsFinal(): void;
}