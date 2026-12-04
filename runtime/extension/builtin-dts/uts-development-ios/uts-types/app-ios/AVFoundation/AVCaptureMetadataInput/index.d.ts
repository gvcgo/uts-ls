import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * A capture input for providing timed metadata to a capture session.
 */
export class AVCaptureMetadataInput extends AVFoundation.AVCaptureInput{
    /**
     * Creates capture metadata input to provide timed groups to a capture session.
     * @paramLabel formatDescription
     * @paramLabel clock
     */
    constructor(formatDescription: CoreMedia.CMFormatDescription, clock: CoreMedia.CMClock);
    /**
     * Provides metadata to the capture session.
     * @paramLabel _
     */
    append(param1: AVFoundation.AVTimedMetadataGroup): void;
}