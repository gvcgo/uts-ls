export * from "./Code"

import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';
import * as Foundation from 'Foundation';

/**
 * A structure that defines the errors that framework operations can generate.
 */
export class AVError{
    _nsError: Foundation.NSError
    /**
     * Creates an error structure with a code and custom data.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain for framework errors.
     */
    static errorDomain: Swift.String
    /**
     * An unknown error occurred.
     */
    static unknown: AVFoundation.AVError.Code
    /**
     * The operation couldn’t finish because there isn’t enough memory available to process the media.
     */
    static outOfMemory: AVFoundation.AVError.Code
    /**
     * The recording couldn’t start because the session isn’t running.
     */
    static sessionNotRunning: AVFoundation.AVError.Code
    /**
     * Your app can’t access the device because another session is currently using it.
     */
    static deviceAlreadyUsedByAnotherSession: AVFoundation.AVError.Code
    /**
     * The recording failed because the system received no data.
     */
    static noDataCaptured: AVFoundation.AVError.Code
    /**
     * Recording stopped because the configuration of media sources and destinations changed.
     */
    static sessionConfigurationChanged: AVFoundation.AVError.Code
    /**
     * Recording stopped because the disk is full.
     */
    static diskFull: AVFoundation.AVError.Code
    /**
     * A previously connected device is no longer accessible.
     */
    static deviceWasDisconnected: AVFoundation.AVError.Code
    /**
     * Recording stopped because the format of the source media changed.
     */
    static mediaChanged: AVFoundation.AVError.Code
    /**
     * The recording stopped because it reached the file’s maximum duration.
     */
    static maximumDurationReached: AVFoundation.AVError.Code
    /**
     * The recording stopped because it reached the file’s maximum size.
     */
    static maximumFileSizeReached: AVFoundation.AVError.Code
    /**
     * Recording stopped because there was an interruption in the input media.
     */
    static mediaDiscontinuity: AVFoundation.AVError.Code
    /**
     * The recording stopped because it reached the file’s maximum number of samples.
     */
    static maximumNumberOfSamplesForFileFormatReached: AVFoundation.AVError.Code
    /**
     * You app can’t access the device because it isn’t connected.
     */
    static deviceNotConnected: AVFoundation.AVError.Code
    /**
     * Your app can’t access the device because another app is currently using it.
     */
    static deviceInUseByAnotherApplication: AVFoundation.AVError.Code
    /**
     * Your app can’t change device settings because another process currently controls the device.
     */
    static deviceLockedForConfigurationByAnotherProcess: AVFoundation.AVError.Code
    /**
     * The recording stopped because the system interrupted the audio session.
     */
    static sessionWasInterrupted: AVFoundation.AVError.Code
    /**
     * The system couldn’t perform the operation because media services were unavailable.
     */
    static mediaServicesWereReset: AVFoundation.AVError.Code
    /**
     * The requested export operation failed.
     */
    static exportFailed: AVFoundation.AVError.Code
    /**
     * The system failed to decode the media.
     */
    static decodeFailed: AVFoundation.AVError.Code
    /**
     * The system couldn’t read the source media.
     */
    static invalidSourceMedia: AVFoundation.AVError.Code
    /**
     * A file with the same name exists at the location and you can’t overwrite it.
     */
    static fileAlreadyExists: AVFoundation.AVError.Code
    /**
     * The composition can’t add the source media because it contains gaps.
     */
    static compositionTrackSegmentsNotContiguous: AVFoundation.AVError.Code
    /**
     * You can’t add the source media because its duration in the destination is invalid.
     */
    static invalidCompositionTrackSegmentDuration: AVFoundation.AVError.Code
    /**
     * You can’t add the source media because its start time in the destination is invalid.
     */
    static invalidCompositionTrackSegmentSourceStartTime: AVFoundation.AVError.Code
    /**
     * You can’t add the source media because it has no duration.
     */
    static invalidCompositionTrackSegmentSourceDuration: AVFoundation.AVError.Code
    /**
     * The system can’t open the file because it’s in an unrecognized format.
     */
    static fileFormatNotRecognized: AVFoundation.AVError.Code
    /**
     * The file is corrupt or in an unrecognized format.
     */
    static fileFailedToParse: AVFoundation.AVError.Code
    /**
     * Your app can’t take a photo because there are too many unfinished photo capture requests.
     */
    static maximumStillImageCaptureRequestsExceeded: AVFoundation.AVError.Code
    /**
     * The app isn’t authorized to open the media.
     */
    static contentIsProtected: AVFoundation.AVError.Code
    /**
     * No image is available in the media at the indicated time.
     */
    static noImageAtTime: AVFoundation.AVError.Code
    /**
     * The system can’t find a suitable decoder for the media.
     */
    static decoderNotFound: AVFoundation.AVError.Code
    /**
     * The requested encoder isn’t found.
     */
    static encoderNotFound: AVFoundation.AVError.Code
    /**
     * The user isn’t authorized to play the media.
     */
    static contentIsNotAuthorized: AVFoundation.AVError.Code
    /**
     * The app isn’t authorized to play media.
     */
    static applicationIsNotAuthorized: AVFoundation.AVError.Code
    /**
     * You attempted to start a capture session in the background, which isn’t allowed in iOS.
     */
    static deviceIsNotAvailableInBackground: AVFoundation.AVError.Code
    /**
     * Your app attempted to perform an unsupported operation with the asset.
     */
    static operationNotSupportedForAsset: AVFoundation.AVError.Code
    /**
     * A suitable decoder for the media is temporarily available.
     */
    static decoderTemporarilyUnavailable: AVFoundation.AVError.Code
    /**
     * An appropriate encoder isn’t currently available.
     */
    static encoderTemporarilyUnavailable: AVFoundation.AVError.Code
    /**
     * You attempted to present an unsupported video composition.
     */
    static invalidVideoComposition: AVFoundation.AVError.Code
    /**
     * The current reference restrictions prevent the system from loading referenced media.
     */
    static referenceForbiddenByReferencePolicy: AVFoundation.AVError.Code
    /**
     * The path extension of the output URL is invalid.
     */
    static invalidOutputURLPathExtension: AVFoundation.AVError.Code
    /**
     * An unexpected problem occurred that prevented screen capture.
     */
    static screenCaptureFailed: AVFoundation.AVError.Code
    /**
     * Screen capture failed because the display was inactive.
     */
    static displayWasDisabled: AVFoundation.AVError.Code
    /**
     * The specified torch level is valid but currently unavailable, possibly due to overheating.
     */
    static torchLevelUnavailable: AVFoundation.AVError.Code
    /**
     * An interruption occurred while performing a reading or writing operation.
     */
    static operationInterrupted: AVFoundation.AVError.Code
    /**
     * You can’t display the media because the device isn’t capable of playing the content.
     */
    static incompatibleAsset: AVFoundation.AVError.Code
    /**
     * The system can’t load the requested media data.
     */
    static failedToLoadMediaData: AVFoundation.AVError.Code
    /**
     * The configuration of the HTTP server that streams the media resource isn’t correct.
     */
    static serverIncorrectlyConfigured: AVFoundation.AVError.Code
    /**
     * The user denied this app permission to capture media.
     */
    static applicationIsNotAuthorizedToUseDevice: AVFoundation.AVError.Code
    /**
     * The system can’t parse the media.
     */
    static failedToParse: AVFoundation.AVError.Code
    /**
     * The file type doesn’t support sample references.
     */
    static fileTypeDoesNotSupportSampleReferences: AVFoundation.AVError.Code
    /**
     * The system couldn’t decode the media data.
     */
    static undecodableMediaData: AVFoundation.AVError.Code
    /**
     * The AirPlay controller requires an internet connection to function.
     */
    static airPlayControllerRequiresInternet: AVFoundation.AVError.Code
    /**
     * The AirPlay receiver requires an internet connection to function.
     */
    static airPlayReceiverRequiresInternet: AVFoundation.AVError.Code
    /**
     * The compositor couldn’t composite video frames.
     */
    static videoCompositorFailed: AVFoundation.AVError.Code
    /**
     * Your app attempted to start recording a movie file while an existing recording is underway.
     */
    static recordingAlreadyInProgress: AVFoundation.AVError.Code
    /**
     * Your app requested unsupported output settings.
     */
    static unsupportedOutputSettings: AVFoundation.AVError.Code
    /**
     * The requested operation isn’t allowed.
     */
    static operationNotAllowed: AVFoundation.AVError.Code
    /**
     * The captured content is unavailable.
     */
    static contentIsUnavailable: AVFoundation.AVError.Code
    /**
     * The current asset format isn’t supported.
     */
    static formatUnsupported: AVFoundation.AVError.Code
    /**
     * The depth data isn’t properly structured.
     */
    static malformedDepth: AVFoundation.AVError.Code
    /**
     * The system couldn’t update the captured content.
     */
    static contentNotUpdated: AVFoundation.AVError.Code
    /**
     * The asset is no longer playable.
     */
    static noLongerPlayable: AVFoundation.AVError.Code
    /**
     * The system found no compatible external displays.
     */
    static noCompatibleAlternatesForExternalDisplay: AVFoundation.AVError.Code
    /**
     * The asset doesn’t contain a source track.
     */
    static noSourceTrack: AVFoundation.AVError.Code
    /**
     * The current asset doesn’t support playback.
     */
    static externalPlaybackNotSupportedForAsset: AVFoundation.AVError.Code
    /**
     * Your app attempted to perform an unsupported operation for the current preset.
     */
    static operationNotSupportedForPreset: AVFoundation.AVError.Code
    /**
     * Your app requested too many camera hardware resources.
     */
    static sessionHardwareCostOverage: AVFoundation.AVError.Code
    /**
     * The capture session doesn’t support the camera device’s active format.
     */
    static unsupportedDeviceActiveFormat: AVFoundation.AVError.Code
    /**
     * The system is incorrectly configured for the requested operation.
     */
    static incorrectlyConfigured: AVFoundation.AVError.Code
    /**
     * The operation attempted to write a new MPEG-4 segment that didn’t start with a sync sample.
     */
    static segmentStartedWithNonSyncSample: AVFoundation.AVError.Code
    /**
     * The system doesn’t have Rosetta installed and can’t perform the requested operation.
     */
    static rosettaNotInstalled: AVFoundation.AVError.Code
    /**
     * The asset handled a request to cancel loading a property value asynchronously.
     */
    static operationCancelled: AVFoundation.AVError.Code
    /**
     * The app canceled a request to retrieve a content key.
     */
    static contentKeyRequestCancelled: AVFoundation.AVError.Code
    /**
     * An invalid sample cursor produced an error.
     */
    static invalidSampleCursor: AVFoundation.AVError.Code
    /**
     * The system can’t load the requested sample data.
     */
    static failedToLoadSampleData: AVFoundation.AVError.Code
    /**
     * An AirPlay receiver is temporarily unavailable.
     */
    static airPlayReceiverTemporarilyUnavailable: AVFoundation.AVError.Code
    /**
     * The capture device in use.
     */
    device: AVFoundation.AVCaptureDevice
    /**
     * The time duration of the error.
     */
    time: CoreMedia.CMTime
    /**
     * The asset file size.
     */
    fileSize: Swift.Int64
    /**
     * The process ID.
     */
    processID: Swift.Int
    /**
     * A Boolean value that indicates whether recording finished successfully.
     */
    recordingSuccessfullyFinished: Swift.Bool
    /**
     * The asset media type.
     */
    mediaType: AVFoundation.AVMediaType
    /**
     * An array of media subtypes.
     */
    mediaSubtypes: Swift.Int[]
    /**
     * The presentation time stamp.
     */
    presentationTimeStamp: CoreMedia.CMTime
    /**
     * The persistent track ID, if the track exists.
     */
    persistentTrackID: Swift.Int32
    /**
     * The asset file type.
     */
    fileType: AVFoundation.AVFileType
}