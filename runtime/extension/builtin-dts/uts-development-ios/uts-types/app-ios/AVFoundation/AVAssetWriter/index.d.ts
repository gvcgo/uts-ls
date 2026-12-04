export * from "./Status"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that writes media data to a container file.
 */
export class AVAssetWriter extends ObjectiveC.NSObject{
    /**
     * Creates an object that outputs segment data in a specified container format.
     * @paramLabel url
     * @paramLabel fileType
     */
    constructor(url: Foundation.URL, fileType: AVFoundation.AVFileType);
    /**
     * Creates an object that outputs segment data in a specified container format.
     * @paramLabel outputURL
     * @paramLabel fileType
     */
    constructor(outputURL: Foundation.URL, fileType: AVFoundation.AVFileType);
    /**
     * Creates an object that outputs segment data in a specified container format.
     * @paramLabel contentType
     */
    constructor(contentType: UniformTypeIdentifiers.UTType);
    /**
     * The location of the container file that the writer outputs.
     */
    outputURL: Foundation.URL
    /**
     * The type of container file that the writer outputs.
     */
    outputFileType: AVFoundation.AVFileType
    /**
     * The media types the asset writer supports adding as inputs.
     */
    availableMediaTypes: AVFoundation.AVMediaType[]
    /**
     * The status of writing samples to the output file.
     */
    status: AVFoundation.AVAssetWriter.Status
    /**
     * An error object that describes an asset-writing failure.
     */
    error: Error
    /**
     * An array of metadata items to write to the output file.
     */
    metadata: AVFoundation.AVMetadataItem[]
    /**
     * A Boolean value that indicates whether to write the output file to make it more suitable for playback over a network.
     */
    shouldOptimizeForNetworkUse: Swift.Bool
    /**
     * A directory to contain temporary files that the export process generates.
     */
    directoryForTemporaryFiles: Foundation.URL
    /**
     * The inputs an asset writer contains.
     */
    inputs: AVFoundation.AVAssetWriterInput[]
    /**
     * Determines whether the output file format supports the output settings for a specific media type.
     * @paramLabel outputSettings
     * @paramLabel forMediaType
     */
    canApply(outputSettings: , forMediaType: AVFoundation.AVMediaType): Swift.Bool;
    /**
     * Determines whether the asset writer supports adding the input group.
     * @paramLabel _
     */
    canAdd(param1: AVFoundation.AVAssetWriterInput): Swift.Bool;
    /**
     * Adds an input group to an asset writer.
     * @paramLabel _
     */
    add(param1: AVFoundation.AVAssetWriterInput): void;
    /**
     * Tells the writer to start writing its output.
     */
    startWriting(): Swift.Bool;
    /**
     * Starts an asset-writing session.
     * @paramLabel atSourceTime
     */
    startSession(atSourceTime: CoreMedia.CMTime): void;
    /**
     * Finishes an asset-writing session.
     * @paramLabel atSourceTime
     */
    endSession(atSourceTime: CoreMedia.CMTime): void;
    /**
     * Cancels the creation of the output file.
     */
    cancelWriting(): void;
    /**
     * Completes the writing of the output file.
     * @paramLabel completionHandler
     */
    finishWriting(completionHandler: (param0: void)=> void): void;
    /**
     * Completes the writing of the output file.
     */
    finishWriting(): void;
    /**
     * The interval at which to write movie fragments.
     */
    movieFragmentInterval: CoreMedia.CMTime
    /**
     * The sequence number of the initial movie fragment.
     */
    initialMovieFragmentSequenceNumber: Swift.Int
    /**
     * A Boolean value that indicates whether the asset writer outputs movie fragments suitable for combining with others.
     */
    producesCombinableFragments: Swift.Bool
    /**
     * A hint of the final duration of the output file.
     */
    overallDurationHint: CoreMedia.CMTime
    /**
     * The time scale of the movie.
     */
    movieTimeScale: Swift.Int32
    /**
     * Determines whether the asset writer supports adding the input group.
     * @paramLabel _
     */
    canAdd(param1: AVFoundation.AVAssetWriterInputGroup): Swift.Bool;
    /**
     * Adds an input group to an asset writer.
     * @paramLabel _
     */
    add(param1: AVFoundation.AVAssetWriterInputGroup): void;
    /**
     * The input groups an asset writer contains.
     */
    inputGroups: AVFoundation.AVAssetWriterInputGroup[]
    /**
     * The interval of output segments that you prefer.
     */
    preferredOutputSegmentInterval: CoreMedia.CMTime
    /**
     * The start time of the initial segment.
     */
    initialSegmentStartTime: CoreMedia.CMTime
    /**
     * A profile for the output file type.
     */
    outputFileTypeProfile: AVFoundation.AVFileTypeProfile
    /**
     * A delegate object that responds to asset-writing events.
     */
    delegate: AVFoundation.AVAssetWriterDelegate
    /**
     * Closes the current segment and outputs it to a delegate method.
     */
    flushSegment(): void;
}