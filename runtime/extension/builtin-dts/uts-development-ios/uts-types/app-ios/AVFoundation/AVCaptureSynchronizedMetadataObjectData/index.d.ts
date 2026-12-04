import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * A container for metadata objects collected using synchronized capture.
 */
export class AVCaptureSynchronizedMetadataObjectData extends AVFoundation.AVCaptureSynchronizedData{
    /**
     * The list of metadata objects captured at this synchronization timestamp.
     */
    metadataObjects: AVFoundation.AVMetadataObject[]
}