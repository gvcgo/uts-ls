import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as CoreMedia from 'CoreMedia';

/**
 * Information about upcoming composition requests, such as composition start time and end time.
 */
export class AVVideoCompositionRenderHint extends ObjectiveC.NSObject{
    /**
     * The start time of the upcoming composition requests.
     */
    startCompositionTime: CoreMedia.CMTime
    /**
     * The end time of the upcoming composition requests.
     */
    endCompositionTime: CoreMedia.CMTime
    constructor();
}