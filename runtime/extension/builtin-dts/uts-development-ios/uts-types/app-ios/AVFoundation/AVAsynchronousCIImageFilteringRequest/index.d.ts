import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';

/**
 * An object that supprts using Core Image filters to process an individual video frame in a video composition.
 */
export class AVAsynchronousCIImageFilteringRequest extends ObjectiveC.NSObject{
    /**
     * The width and height, in pixels, of the frame being processed.
     */
    renderSize: CoreFoundation.CGSize
    /**
     * The time in the video composition corresponding to the frame being processed.
     */
    compositionTime: CoreMedia.CMTime
    /**
     * Notifies AVFoundation that you cannot fulfill the image filtering request.
     * @paramLabel with
     */
    finish(_with: Error): void;
    constructor();
}