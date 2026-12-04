export * from "./Status"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that exports assets in a format that you specify using an export preset.
 */
export class AVAssetExportSession extends ObjectiveC.NSObject{
    /**
     * Creates an export session with a preset configuration.
     * @paramLabel asset
     * @paramLabel presetName
     */
    constructor(asset: AVFoundation.AVAsset, presetName: Swift.String);
    /**
     * The name of the preset that the asset export session uses.
     */
    presetName: Swift.String
    /**
     * An asset that a session exports.
     */
    asset: AVFoundation.AVAsset
    /**
     * The file type of the output an asset export session writes.
     */
    outputFileType: AVFoundation.AVFileType
    /**
     * A URL where an asset export session writes its output.
     */
    outputURL: Foundation.URL
    /**
     * A Boolean value that indicates whether to optimize the movie for network use.
     */
    shouldOptimizeForNetworkUse: Swift.Bool
    /**
     * The status of the export session.
     */
    status: AVFoundation.AVAssetExportSession.Status
    /**
     * An optional error object.
     */
    error: Error
    /**
     * Starts the asynchronous execution of an export session.
     * @paramLabel completionHandler
     */
    exportAsynchronously(completionHandler: (param0: void)=> void): void;
    export(): void;
    /**
     * A value that indicates the progress of the export.
     */
    progress: Swift.Float
    /**
     * Cancels the execution of an export session.
     */
    cancelExport(): void;
    /**
     * Returns all available export preset names.
     */
    static allExportPresets(): Swift.String[];
    /**
     * Returns compatible export presets for the asset.
     * @paramLabel compatibleWith
     */
    static exportPresets(compatibleWith: AVFoundation.AVAsset): Swift.String[];
    /**
     * Determines an export preset’s compatibility to export the asset in a container of the output file type.
     * @paramLabel ofExportPreset
     * @paramLabel with
     * @paramLabel outputFileType
     * @paramLabel completionHandler
     */
    static determineCompatibility(ofExportPreset: Swift.String, _with: AVFoundation.AVAsset, outputFileType: AVFoundation.AVFileType, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * @paramLabel ofExportPreset
     * @paramLabel with
     * @paramLabel outputFileType
     */
    static compatibility(ofExportPreset: Swift.String, _with: AVFoundation.AVAsset, outputFileType: AVFoundation.AVFileType): Swift.Bool;
    /**
     * An array containing the types of files the session can write.
     */
    supportedFileTypes: AVFoundation.AVFileType[]
    /**
     * Determines the output file types an asset export session supports writing in its current configuration.
     * @paramLabel completionHandler
     */
    determineCompatibleFileTypes(completionHandler: (param0: (AVFoundation.AVFileType[]))=> void): void;
    compatibleFileTypes: AVFoundation.AVFileType[]
    /**
     * The time range of the source asset to export.
     */
    timeRange: CoreMedia.CMTimeRange
    /**
     * Provides an estimate of the maximum duration of the exported media.
     */
    maxDuration: CoreMedia.CMTime
    /**
     * The estimated length of the exported file, in bytes.
     */
    estimatedOutputFileLength: Swift.Int64
    /**
     * The file length that the output of the session must not exceed.
     */
    fileLengthLimit: Swift.Int64
    /**
     * Starts estimating the maximum duration of the export while considering the asset, preset, and time range configuration of the export session.
     * @paramLabel completionHandler
     */
    estimateMaximumDuration(completionHandler: (param0: [CoreMedia.CMTime, Error])=> void): void;
    estimatedMaximumDuration: CoreMedia.CMTime
    /**
     * Starts estimating the output file length of the export while considering the asset, preset, and time range configuration of the export session.
     * @paramLabel completionHandler
     */
    estimateOutputFileLength(completionHandler: (param0: [Swift.Int64, Error])=> void): void;
    estimatedOutputFileLengthInBytes: Swift.Int64
    /**
     * The metadata an export session writes to the output container file.
     */
    metadata: AVFoundation.AVMetadataItem[]
    /**
     * An object the export session uses to filter the metadata items it transfers to the output asset.
     */
    metadataItemFilter: AVFoundation.AVMetadataItemFilter
    /**
     * A processing algorithm for managing audio pitch for scaled audio edits.
     */
    audioTimePitchAlgorithm: AVFoundation.AVAudioTimePitchAlgorithm
    /**
     * The parameters for audio mixing and an indication of whether to enable nondefault audio mixing for export.
     */
    audioMix: AVFoundation.AVAudioMix
    /**
     * An optional object that provides instructions for how to composite frames of video.
     */
    videoComposition: AVFoundation.AVVideoComposition
    /**
     * An optional custom object to use when compositing video frames.
     */
    customVideoCompositor: AVFoundation.AVVideoCompositing
    /**
     * A policy that defines how the session exports alternate audio tracks.
     */
    audioTrackGroupHandling: AVFoundation.AVAssetTrackGroupOutputHandling
    /**
     * A Boolean value that indicates whether the export session can perform multiple passes over the source media to achieve better results.
     */
    canPerformMultiplePassesOverSourceMediaData: Swift.Bool
    /**
     * A directory suitable to store temporary files that the export process generates.
     */
    directoryForTemporaryFiles: Foundation.URL
}