export * from "./MediaDataLocation"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that appends media samples to a track in an asset writer’s output file.
 */
export class AVAssetWriterInput extends ObjectiveC.NSObject{
    /**
     * Creates an input that appends sample buffers of the specified type and format hint to the output file.
     * @paramLabel mediaType
     * @paramLabel outputSettings
     */
    constructor(mediaType: AVFoundation.AVMediaType, outputSettings: );
    /**
     * Creates an input that appends sample buffers of the specified type and format hint to the output file.
     * @paramLabel mediaType
     * @paramLabel outputSettings
     * @paramLabel sourceFormatHint
     */
    constructor(mediaType: AVFoundation.AVMediaType, outputSettings: , sourceFormatHint: CoreMedia.CMFormatDescription);
    /**
     * The media type of the samples that the input accepts.
     */
    mediaType: AVFoundation.AVMediaType
    /**
     * The settings to use for encoding media data you append to the output.
     */
    outputSettings: 
    /**
     * A hint about the format of the sample buffers to append to the input.
     */
    sourceFormatHint: CoreMedia.CMFormatDescription
    /**
     * The track-level metadata to write to the output.
     */
    metadata: AVFoundation.AVMetadataItem[]
    /**
     * A Boolean value that indicates whether the input is ready to accept media data.
     */
    isReadyForMoreMediaData: Swift.Bool
    /**
     * A Boolean value that indicates whether the input tailors its processing for real-time sources.
     */
    expectsMediaDataInRealTime: Swift.Bool
    /**
     * Tells the input to request media data, at its convenience, to write to the output file.
     * @paramLabel on
     * @paramLabel using
     */
    requestMediaDataWhenReady(on: Dispatch.DispatchQueue, using: (param0: void)=> void): void;
    /**
     * Appends a sample buffer to an input to write to the output file.
     * @paramLabel _
     */
    append(param1: CoreMedia.CMSampleBuffer): Swift.Bool;
    /**
     * Marks the input as finished to indicate that you’re done appending samples to it.
     */
    markAsFinished(): void;
    /**
     * The language code of the input’s track.
     */
    languageCode: Swift.String
    /**
     * The extended language for the input’s track.
     */
    extendedLanguageTag: Swift.String
    /**
     * The natural display dimensions of the output’s visual media.
     */
    naturalSize: CoreFoundation.CGSize
    /**
     * The transform to use for display of the output’s visual media.
     */
    transform: CoreFoundation.CGAffineTransform
    /**
     * The volume to prefer for playback of the output’s audio data.
     */
    preferredVolume: Swift.Float
    /**
     * A Boolean value that indicates whether to enable a track in the output for playback and processing.
     */
    marksOutputTrackAsEnabled: Swift.Bool
    /**
     * The time scale of the track in the output file.
     */
    mediaTimeScale: Swift.Int32
    /**
     * The duration to use for each chunk of sample data in the output file.
     */
    preferredMediaChunkDuration: CoreMedia.CMTime
    /**
     * The boundary, in bytes, for aligning media chunks.
     */
    preferredMediaChunkAlignment: Swift.Int
    /**
     * The base URL sample references are relative to.
     */
    sampleReferenceBaseURL: Foundation.URL
    /**
     * Specifies how the input lays out and interleaves media data.
     */
    mediaDataLocation: AVFoundation.AVAssetWriterInput.MediaDataLocation
    /**
     * Determines whether it’s valid to associate another input’s track with this input’s track.
     * @paramLabel withTrackOf
     * @paramLabel type
     */
    canAddTrackAssociation(withTrackOf: AVFoundation.AVAssetWriterInput, type: Swift.String): Swift.Bool;
    /**
     * Adds an association between input tracks.
     * @paramLabel withTrackOf
     * @paramLabel type
     */
    addTrackAssociation(withTrackOf: AVFoundation.AVAssetWriterInput, type: Swift.String): void;
    /**
     * A Boolean value that indicates whether the input attempts to encode the source media data using multiple passes.
     */
    performsMultiPassEncodingIfSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether the input may perform multiple passes over appended media data.
     */
    canPerformMultiplePasses: Swift.Bool
    /**
     * An object that describes the requirements for the current pass.
     */
    currentPassDescription: AVFoundation.AVAssetWriterInputPassDescription
    /**
     * Tells the input to invoke a callback whenever it begins a new pass.
     * @paramLabel on
     * @paramLabel using
     */
    respondToEachPassDescription(on: Dispatch.DispatchQueue, using: (param0: void)=> void): void;
    /**
     * Tells the input to analyze the appended media to determine whether it can improve the results by reencoding certain segments.
     */
    markCurrentPassAsFinished(): void;
}