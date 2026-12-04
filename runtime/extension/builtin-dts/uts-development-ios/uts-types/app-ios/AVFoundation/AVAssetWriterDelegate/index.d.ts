import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * A delegate protocol that defines the methods to implement to respond to asset-writing events.
 */
export interface AVAssetWriterDelegate<AVAssetWriterDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the asset writer output segment data and a report.
     * @paramLabel _
     * @paramLabel didOutputSegmentData
     * @paramLabel segmentType
     * @paramLabel segmentReport
     */
    assetWriter<AVAssetWriterDelegate>(param1: AVFoundation.AVAssetWriter, didOutputSegmentData: Foundation.Data, segmentType: AVFoundation.AVAssetSegmentType, segmentReport: AVFoundation.AVAssetSegmentReport): void;
    /**
     * Tells the delegate that the asset writer output segment data and a report.
     * @paramLabel _
     * @paramLabel didOutputSegmentData
     * @paramLabel segmentType
     */
    assetWriter<AVAssetWriterDelegate>(param1: AVFoundation.AVAssetWriter, didOutputSegmentData: Foundation.Data, segmentType: AVFoundation.AVAssetSegmentType): void;
}