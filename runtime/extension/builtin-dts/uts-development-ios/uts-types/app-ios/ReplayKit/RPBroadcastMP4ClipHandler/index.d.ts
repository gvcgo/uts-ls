import * as ObjectiveC from 'ObjectiveC';
import * as ReplayKit from 'ReplayKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that processes MP4 movie clips from ReplayKit.
 */
export class RPBroadcastMP4ClipHandler extends ReplayKit.RPBroadcastHandler{
    /**
     * Processes MP4 movie clips for a live broadcast.
     * @paramLabel with
     * @paramLabel setupInfo
     * @paramLabel finished
     */
    processMP4Clip(_with: Foundation.URL, setupInfo: , finished: Swift.Bool): void;
    /**
     * Applies configuration update changes to the next MP4 movie clip.
     * @paramLabel withUpdatedBroadcastConfiguration
     * @paramLabel error
     */
    finishedProcessingMP4Clip(withUpdatedBroadcastConfiguration: ReplayKit.RPBroadcastConfiguration, error: Error): void;
    constructor();
}