import * as AudioToolbox from 'AudioToolbox';

/**
 * A specification for a bidirectional communication message channel.
 */
export interface AUMessageChannel<AUMessageChannel>{
    /**
     * Sends an audio unit a custom data message.
     * @paramLabel _
     */
    callAudioUnit<AUMessageChannel>(param1: ): ;
    /**
     * A callback for the audio unit to send a message to the host.
     */
    callHostBlock: (param0: ())=> 
}