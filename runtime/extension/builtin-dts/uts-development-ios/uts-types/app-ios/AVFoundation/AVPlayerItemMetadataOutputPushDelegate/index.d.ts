import * as AVFoundation from 'AVFoundation';

/**
 * Methods you can implement to provide additional metadata.
 */
export interface AVPlayerItemMetadataOutputPushDelegate<AVPlayerItemMetadataOutputPushDelegate> extends AVPlayerItemOutputPushDelegate, NSObjectProtocol{
    /**
     * Tells the delegate a new collection of metadata items is available.
     * @paramLabel _
     * @paramLabel didOutputTimedMetadataGroups
     * @paramLabel from
     */
    metadataOutput<AVPlayerItemMetadataOutputPushDelegate>(param1: AVFoundation.AVPlayerItemMetadataOutput, didOutputTimedMetadataGroups: AVFoundation.AVTimedMetadataGroup[], from: AVFoundation.AVPlayerItemTrack): void;
}