import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * A protocol you implement to receive metadata callbacks from a player item metadata collector.
 */
export interface AVPlayerItemMetadataCollectorPushDelegate<AVPlayerItemMetadataCollectorPushDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate the collected metadata group information has changed and needs to be updated.
     * @paramLabel _
     * @paramLabel didCollect
     * @paramLabel indexesOfNewGroups
     * @paramLabel indexesOfModifiedGroups
     */
    metadataCollector<AVPlayerItemMetadataCollectorPushDelegate>(param1: AVFoundation.AVPlayerItemMetadataCollector, didCollect: AVFoundation.AVDateRangeMetadataGroup[], indexesOfNewGroups: Foundation.IndexSet, indexesOfModifiedGroups: Foundation.IndexSet): void;
}