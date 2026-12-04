import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * Information about the capabilities of the port and the hardware channels it supports.
 */
export class AVAudioSessionPortDescription extends ObjectiveC.NSObject{
    /**
     * The type of the port.
     */
    portType: AVFAudio.AVAudioSession.Port
    /**
     * A descriptive name for the port.
     */
    portName: Swift.String
    /**
     * A system-assigned unique identifier (UID) for the port.
     */
    uid: Swift.String
    /**
     * A Boolean value that indicates whether the associated hardware port has built-in processing for two-way voice communication.
     */
    hasHardwareVoiceCallProcessing: Swift.Bool
    /**
     * A Boolean value that indicates whether the port supports spatial audio playback.
     */
    isSpatialAudioEnabled: Swift.Bool
    /**
     * An array of channel objects that describe the port’s input or output channels.
     */
    channels: AVFAudio.AVAudioSessionChannelDescription[]
    /**
     * The available data sources for the port.
     */
    dataSources: AVFAudio.AVAudioSessionDataSourceDescription[]
    /**
     * The currently selected audio data source for the port.
     */
    selectedDataSource: AVFAudio.AVAudioSessionDataSourceDescription
    /**
     * The preferred audio data source for the port.
     */
    preferredDataSource: AVFAudio.AVAudioSessionDataSourceDescription
    /**
     * Sets the preferred audio data source for the port.
     * @paramLabel _
     */
    setPreferredDataSource(param1: AVFAudio.AVAudioSessionDataSourceDescription): void;
    constructor();
}