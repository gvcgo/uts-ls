import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * A capture output that records video and audio to a QuickTime movie file.
 */
export class AVCaptureMovieFileOutput extends AVFoundation.AVCaptureFileOutput{
    /**
     * Creates a movie file output.
     */
    constructor();
    /**
     * The number of seconds of output that are written per fragment.
     */
    movieFragmentInterval: CoreMedia.CMTime
    /**
     * The metadata for the output file.
     */
    metadata: AVFoundation.AVMetadataItem[]
    /**
     * The video codec types currently supported for recording movie files.
     */
    availableVideoCodecTypes: AVFoundation.AVVideoCodecType[]
    /**
     * The list of supported keys for the output settings dictionary.
     * @paramLabel for
     */
    supportedOutputSettingsKeys(_for: AVFoundation.AVCaptureConnection): Swift.String[];
    /**
     * Returns the options used to reencode media from a given connection as it's being recorded.
     * @paramLabel for
     */
    outputSettings(_for: AVFoundation.AVCaptureConnection): ;
    /**
     * Sets the options dictionary used to reencode media from the given connection as it's being recorded.
     * @paramLabel _
     * @paramLabel for
     */
    setOutputSettings(param1: , _for: AVFoundation.AVCaptureConnection): void;
    /**
     * A Boolean indicating whether the capture device records video orientation.
     * @paramLabel for
     */
    recordsVideoOrientationAndMirroringChangesAsMetadataTrack(_for: AVFoundation.AVCaptureConnection): Swift.Bool;
    /**
     * A Boolean indicating whether the capture device sets video orientation.
     * @paramLabel _
     * @paramLabel for
     */
    setRecordsVideoOrientationAndMirroringChangesAsMetadataTrack(param1: Swift.Bool, _for: AVFoundation.AVCaptureConnection): void;
    /**
     * A Boolean value that indicates whether to restrict constituent device switching behavior during recording.
     */
    isPrimaryConstituentDeviceSwitchingBehaviorForRecordingEnabled: Swift.Bool
    /**
     * Sets the camera switching behavior to use during recording.
     * @paramLabel _
     * @paramLabel restrictedSwitchingBehaviorConditions
     */
    setPrimaryConstituentDeviceSwitchingBehaviorForRecording(param1: AVFoundation.AVCaptureDevice.PrimaryConstituentDeviceSwitchingBehavior, restrictedSwitchingBehaviorConditions: AVFoundation.AVCaptureDevice.PrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions): void;
    /**
     * The camera switching behavior to use for recording.
     */
    primaryConstituentDeviceSwitchingBehaviorForRecording: AVFoundation.AVCaptureDevice.PrimaryConstituentDeviceSwitchingBehavior
    /**
     * The conditions during which camera switching may occur while recording.
     */
    primaryConstituentDeviceRestrictedSwitchingBehaviorConditionsForRecording: AVFoundation.AVCaptureDevice.PrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions
}