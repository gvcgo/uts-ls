import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that plays MIDI data through a system sound module.
 */
export class AVMIDIPlayer extends ObjectiveC.NSObject{
    /**
     * Creates a player to play MIDI data with the specified soundbank.
     * @paramLabel contentsOf
     * @paramLabel soundBankURL
     */
    constructor(contentsOf: Foundation.URL, soundBankURL: Foundation.URL);
    /**
     * Creates a player to play MIDI data with the specified soundbank.
     * @paramLabel data
     * @paramLabel soundBankURL
     */
    constructor(data: Foundation.Data, soundBankURL: Foundation.URL);
    /**
     * Prepares the player to play the sequence by prerolling all events.
     */
    prepareToPlay(): void;
    /**
     * Plays the MIDI sequence.
     * @paramLabel _
     */
    play(param1: (param0: void)=> void): void;
    /**
     * Plays the MIDI sequence.
     */
    play(): void;
    /**
     * Stops playing the sequence.
     */
    stop(): void;
    /**
     * The duration, in seconds, of the currently loaded file.
     */
    duration: Swift.Double
    /**
     * A Boolean value that indicates whether the sequence is playing.
     */
    isPlaying: Swift.Bool
    /**
     * The playback rate of the player.
     */
    rate: Swift.Float
    /**
     * The current playback position, in seconds.
     */
    currentPosition: Swift.Double
    /**
     * Creates a player to play MIDI data with the specified soundbank.
     */
    constructor();
}