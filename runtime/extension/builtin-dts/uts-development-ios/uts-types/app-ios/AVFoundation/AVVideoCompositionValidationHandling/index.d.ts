import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * Methods you can implement to indicate whether validation of a video composition should continue after specific errors are found.
 */
export interface AVVideoCompositionValidationHandling<AVVideoCompositionValidationHandling> extends NSObjectProtocol{
    /**
     * Reports a video composition layer instruction that does not correspond to the track ID used for the composition’s animation or to a track of the asset. 
     * @paramLabel _
     * @paramLabel shouldContinueValidatingAfterFindingInvalidValueForKey
     */
    videoComposition<AVVideoCompositionValidationHandling>(param1: AVFoundation.AVVideoComposition, shouldContinueValidatingAfterFindingInvalidValueForKey: Swift.String): Swift.Bool;
    /**
     * Reports a video composition layer instruction that does not correspond to the track ID used for the composition’s animation or to a track of the asset. 
     * @paramLabel _
     * @paramLabel shouldContinueValidatingAfterFindingEmptyTimeRange
     */
    videoComposition<AVVideoCompositionValidationHandling>(param1: AVFoundation.AVVideoComposition, shouldContinueValidatingAfterFindingEmptyTimeRange: CoreMedia.CMTimeRange): Swift.Bool;
    /**
     * Reports a video composition layer instruction that does not correspond to the track ID used for the composition’s animation or to a track of the asset. 
     * @paramLabel _
     * @paramLabel shouldContinueValidatingAfterFindingInvalidTimeRangeIn
     */
    videoComposition<AVVideoCompositionValidationHandling>(param1: AVFoundation.AVVideoComposition, shouldContinueValidatingAfterFindingInvalidTimeRangeIn: AVFoundation.AVVideoCompositionInstructionProtocol): Swift.Bool;
    /**
     * Reports a video composition layer instruction that does not correspond to the track ID used for the composition’s animation or to a track of the asset. 
     * @paramLabel _
     * @paramLabel shouldContinueValidatingAfterFindingInvalidTrackIDIn
     * @paramLabel layerInstruction
     * @paramLabel asset
     */
    videoComposition<AVVideoCompositionValidationHandling>(param1: AVFoundation.AVVideoComposition, shouldContinueValidatingAfterFindingInvalidTrackIDIn: AVFoundation.AVVideoCompositionInstructionProtocol, layerInstruction: AVFoundation.AVVideoCompositionLayerInstruction, asset: AVFoundation.AVAsset): Swift.Bool;
}