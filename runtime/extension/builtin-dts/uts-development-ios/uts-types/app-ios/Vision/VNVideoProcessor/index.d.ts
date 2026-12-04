export * from "./RequestProcessingOptions"
export * from "./TimeIntervalCadence"
export * from "./FrameRateCadence"
export * from "./Cadence"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Foundation from 'Foundation';
import * as Vision from 'Vision';

/**
 * An object that performs offline analysis of video content.
 */
export class VNVideoProcessor extends ObjectiveC.NSObject{
    /**
     * Creates a video processor to perform Vision requests against the specified video asset.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Adds a request with processing options to the video processor.
     * @paramLabel _
     * @paramLabel processingOptions
     */
    addRequest(param1: Vision.VNRequest, processingOptions: Vision.VNVideoProcessor.RequestProcessingOptions): void;
    /**
     * Adds a Vision request to perform with the specified configuration.
     * @paramLabel _
     * @paramLabel withProcessingOptions
     */
    add(param1: Vision.VNRequest, withProcessingOptions: ): void;
    /**
     * Removes a Vision request from the video processor’s request queue.
     * @paramLabel _
     */
    removeRequest(param1: Vision.VNRequest): void;
    /**
     * Analyzes the specifed time range of the video content.
     * @paramLabel _
     */
    analyze(param1: CoreMedia.CMTimeRange): void;
    /**
     * Analyzes the specifed time range of the video content.
     * @paramLabel with
     */
    analyze(_with: CoreMedia.CMTimeRange): void;
    /**
     * Cancels the video processing.
     */
    cancel(): void;
}