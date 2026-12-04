export * from "./ErrorCode"
export * from "./PolarPattern"
export * from "./Orientation"
export * from "./Location"
export * from "./RecordPermission"
export * from "./StereoOrientation"
export * from "./PromptStyle"
export * from "./RouteSharingPolicy"
export * from "./IOType"
export * from "./SilenceSecondaryAudioHintType"
export * from "./SetActiveOptions"
export * from "./InterruptionReason"
export * from "./InterruptionOptions"
export * from "./InterruptionType"
export * from "./CategoryOptions"
export * from "./RouteChangeReason"
export * from "./PortOverride"
export * from "./Mode"
export * from "./Category"
export * from "./Port"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that communicates to the system how you intend to use audio in your app.
 */
export class AVAudioSession extends ObjectiveC.NSObject{
    /**
     * Returns the shared audio session instance.
     */
    static sharedInstance(): AVFAudio.AVAudioSession;
    /**
     * The audio session categories available on the current device.
     */
    availableCategories: AVFAudio.AVAudioSession.Category[]
    /**
     * Sets the session category, mode, route-sharing policy, and options.
     * @paramLabel _
     */
    setCategory(param1: AVFAudio.AVAudioSession.Category): void;
    /**
     * Sets the session category, mode, route-sharing policy, and options.
     * @paramLabel _
     * @paramLabel options
     */
    setCategory(param1: AVFAudio.AVAudioSession.Category, options: AVFAudio.AVAudioSession.CategoryOptions): void;
    /**
     * Sets the session category, mode, route-sharing policy, and options.
     * @paramLabel _
     * @paramLabel mode
     * @paramLabel options
     */
    setCategory(param1: AVFAudio.AVAudioSession.Category, mode: AVFAudio.AVAudioSession.Mode, options: AVFAudio.AVAudioSession.CategoryOptions): void;
    /**
     * Sets the session category, mode, route-sharing policy, and options.
     * @paramLabel _
     * @paramLabel mode
     * @paramLabel policy
     * @paramLabel options
     */
    setCategory(param1: AVFAudio.AVAudioSession.Category, mode: AVFAudio.AVAudioSession.Mode, policy: AVFAudio.AVAudioSession.RouteSharingPolicy, options: AVFAudio.AVAudioSession.CategoryOptions): void;
    /**
     * The current audio session category.
     */
    category: AVFAudio.AVAudioSession.Category
    /**
     * The set of options associated with the current audio session category.
     */
    categoryOptions: AVFAudio.AVAudioSession.CategoryOptions
    /**
     * The current route-sharing policy.
     */
    routeSharingPolicy: AVFAudio.AVAudioSession.RouteSharingPolicy
    /**
     * The audio session modes available on the device.
     */
    availableModes: AVFAudio.AVAudioSession.Mode[]
    /**
     * Sets the audio session’s mode.
     * @paramLabel _
     */
    setMode(param1: AVFAudio.AVAudioSession.Mode): void;
    /**
     * The current audio session’s mode.
     */
    mode: AVFAudio.AVAudioSession.Mode
    /**
     * Sets a Boolean value that indicates whether system sounds and haptics play while recording from audio input.
     * @paramLabel _
     */
    setAllowHapticsAndSystemSoundsDuringRecording(param1: Swift.Bool): void;
    /**
     * A Boolean value that indicates whether system sounds and haptics play while recording from audio input.
     */
    allowHapticsAndSystemSoundsDuringRecording: Swift.Bool
    /**
     * The current recording permission status.
     */
    recordPermission: AVFAudio.AVAudioSession.RecordPermission
    /**
     * Requests the user’s permission to record audio.
     * @paramLabel _
     */
    requestRecordPermission(param1: (param0: (Swift.Bool))=> void): void;
    /**
     * Temporarily changes the current audio route.
     * @paramLabel _
     */
    overrideOutputAudioPort(param1: AVFAudio.AVAudioSession.PortOverride): void;
    /**
     * Sets the preferred input port for audio routing.
     * @paramLabel _
     */
    setPreferredInput(param1: AVFAudio.AVAudioSessionPortDescription): void;
    /**
     * The preferred input port for audio routing.
     */
    preferredInput: AVFAudio.AVAudioSessionPortDescription
    /**
     * Sets the preference for not interrupting the audio session with system alerts.
     * @paramLabel _
     */
    setPrefersNoInterruptionsFromSystemAlerts(param1: Swift.Bool): void;
    /**
     * A Boolean value that indicates a preference for not interrupting the session with system alerts.
     */
    prefersNoInterruptionsFromSystemAlerts: Swift.Bool
    constructor();
    /**
     * A notification the system posts when an audio interruption occurs.
     */
    static interruptionNotification: Foundation.NSNotification.Name
    /**
     * A notification the system posts when its audio route changes.
     */
    static routeChangeNotification: Foundation.NSNotification.Name
    /**
     * A notification the system posts when it terminates the media server.
     */
    static mediaServicesWereLostNotification: Foundation.NSNotification.Name
    /**
     * A notification the system posts when the media server restarts.
     */
    static mediaServicesWereResetNotification: Foundation.NSNotification.Name
    /**
     * A notification the system posts when the primary audio from other apps starts and stops.
     */
    static silenceSecondaryAudioHintNotification: Foundation.NSNotification.Name
    /**
     * A notification the system posts when its spatial playback capabilities change.
     */
    static spatialPlaybackCapabilitiesChangedNotification: Foundation.NSNotification.Name
    /**
     * Activates or deactivates your app’s audio session; provides flags for use by other audio sessions.
     * @paramLabel _
     * @paramLabel options
     */
    setActive(param1: Swift.Bool, options: AVFAudio.AVAudioSession.SetActiveOptions): void;
    /**
     * Sets the preferred sample rate for audio input and output.
     * @paramLabel _
     */
    setPreferredSampleRate(param1: Swift.Double): void;
    /**
     * The preferred sample rate, in hertz.
     */
    preferredSampleRate: Swift.Double
    /**
     * Sets the preferred audio I/O buffer duration.
     * @paramLabel _
     */
    setPreferredIOBufferDuration(param1: Swift.Double): void;
    /**
     * The preferred I/O buffer duration, in seconds.
     */
    preferredIOBufferDuration: Swift.Double
    /**
     * Sets the preferred number of input channels for the current route.
     * @paramLabel _
     */
    setPreferredInputNumberOfChannels(param1: Swift.Int): void;
    /**
     * The preferred number of input channels for the current route.
     */
    preferredInputNumberOfChannels: Swift.Int
    /**
     * Sets the preferred number of output channels for the current route.
     * @paramLabel _
     */
    setPreferredOutputNumberOfChannels(param1: Swift.Int): void;
    /**
     * The preferred number of output channels for the current route.
     */
    preferredOutputNumberOfChannels: Swift.Int
    /**
     * Sets the audio session’s preferred stereo input orientation.
     * @paramLabel _
     */
    setPreferredInputOrientation(param1: AVFAudio.AVAudioSession.StereoOrientation): void;
    /**
     * The audio session’s preferred stereo input orientation.
     */
    preferredInputOrientation: AVFAudio.AVAudioSession.StereoOrientation
    /**
     * An orientation value that dictates which directions represent left and right when capturing audio from a built-in microphone configured for stereo recording.
     */
    inputOrientation: AVFAudio.AVAudioSession.StereoOrientation
    /**
     * The maximum number of input channels available for the current audio route.
     */
    maximumInputNumberOfChannels: Swift.Int
    /**
     * The maximum number of output channels available for the current audio route.
     */
    maximumOutputNumberOfChannels: Swift.Int
    /**
     * Changes the input gain to the specified value.
     * @paramLabel _
     */
    setInputGain(param1: Swift.Float): void;
    /**
     * The gain applied to inputs associated with the session.
     */
    inputGain: Swift.Float
    /**
     * A Boolean value that indicates whether you can set the input gain.
     */
    isInputGainSettable: Swift.Bool
    /**
     * A Boolean value that indicates whether an audio input path is available.
     */
    isInputAvailable: Swift.Bool
    /**
     * An array of available data sources for the audio session’s current input port.
     */
    inputDataSources: AVFAudio.AVAudioSessionDataSourceDescription[]
    /**
     * The currently selected input data source.
     */
    inputDataSource: AVFAudio.AVAudioSessionDataSourceDescription
    /**
     * Selects a data source for the audio session’s current input port.
     * @paramLabel _
     */
    setInputDataSource(param1: AVFAudio.AVAudioSessionDataSourceDescription): void;
    /**
     * An array of available output data sources for the current audio route.
     */
    outputDataSources: AVFAudio.AVAudioSessionDataSourceDescription[]
    /**
     * The currently selected output data source.
     */
    outputDataSource: AVFAudio.AVAudioSessionDataSourceDescription
    /**
     * Sets the output data source for an audio session.
     * @paramLabel _
     */
    setOutputDataSource(param1: AVFAudio.AVAudioSessionDataSourceDescription): void;
    /**
     * The current audio sample rate, in hertz.
     */
    sampleRate: Swift.Double
    /**
     * The number of audio input channels for the current route.
     */
    inputNumberOfChannels: Swift.Int
    /**
     * The number of audio output channels.
     */
    outputNumberOfChannels: Swift.Int
    /**
     * The latency for audio input, in seconds.
     */
    inputLatency: Swift.Double
    /**
     * The latency for audio output, in seconds.
     */
    outputLatency: Swift.Double
    /**
     * The current I/O buffer duration, in seconds.
     */
    ioBufferDuration: Swift.Double
    /**
     * A Boolean value that indicates whether another app is playing audio.
     */
    isOtherAudioPlaying: Swift.Bool
    /**
     * A Boolean value that indicates whether another app, with a nonmixable audio session, is playing audio.
     */
    secondaryAudioShouldBeSilencedHint: Swift.Bool
    /**
     * The systemwide output volume set by the user.
     */
    outputVolume: Swift.Float
    /**
     * A hint to audio sessions that use voice prompt mode to alter the type of prompts they issue in response to other system audio, such as Siri and phone calls.
     */
    promptStyle: AVFAudio.AVAudioSession.PromptStyle
    /**
     * An array of input ports available for audio routing.
     */
    availableInputs: AVFAudio.AVAudioSessionPortDescription[]
    /**
     * A description of the current audio route’s input and output ports.
     */
    currentRoute: AVFAudio.AVAudioSessionRouteDescription
    /**
     * Sets the audio session’s aggregated I/O configuration preference.
     * @paramLabel _
     */
    setAggregatedIOPreference(param1: AVFAudio.AVAudioSession.IOType): void;
    /**
     * Sets whether your app supplies multichannel audio content.
     * @paramLabel _
     */
    setSupportsMultichannelContent(param1: Swift.Bool): void;
    /**
     * A Boolean value that indicates whether your app supplies multichannel audio content.
     */
    supportsMultichannelContent: Swift.Bool
}