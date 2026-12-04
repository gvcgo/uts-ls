export * from "./Status"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that reads media data from an asset.
 */
export class AVAssetReader extends ObjectiveC.NSObject{
    /**
     * Creates an object to read media data from an asset.
     * @paramLabel asset
     */
    constructor(asset: AVFoundation.AVAsset);
    /**
     * The asset from which to read media data.
     */
    asset: AVFoundation.AVAsset
    /**
     * The status of reading sample buffers from the asset.
     */
    status: AVFoundation.AVAssetReader.Status
    /**
     * An error that describes the reason for a failure.
     */
    error: Error
    /**
     * The time range within the asset to read.
     */
    timeRange: CoreMedia.CMTimeRange
    /**
     * The outputs from which you read media data.
     */
    outputs: AVFoundation.AVAssetReaderOutput[]
    /**
     * Determines whether you can add the output to the asset reader.
     * @paramLabel _
     */
    canAdd(param1: AVFoundation.AVAssetReaderOutput): Swift.Bool;
    /**
     * Adds an output to the reader.
     * @paramLabel _
     */
    add(param1: AVFoundation.AVAssetReaderOutput): void;
    /**
     * Prepares the asset reader to start reading sample buffers from the asset.
     */
    startReading(): Swift.Bool;
    /**
     * Cancels any background work and stops the reader’s outputs from reading more samples.
     */
    cancelReading(): void;
}