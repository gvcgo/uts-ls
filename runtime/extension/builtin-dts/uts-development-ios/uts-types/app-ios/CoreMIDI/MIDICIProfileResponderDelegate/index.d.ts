import * as CoreMIDI from 'CoreMIDI';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A protocol that defines the methods to respond to MIDI-CI responder life-cycle events.
 */
export interface MIDICIProfileResponderDelegate<MIDICIProfileResponderDelegate> extends NSObjectProtocol{
    /**
     * Enables a MIDI-CI initiator to create a session or reject the connection attempt.
     * @paramLabel _
     * @paramLabel with
     */
    connectInitiator<MIDICIProfileResponderDelegate>(param1: Foundation.NSNumber, _with: CoreMIDI.MIDICIDeviceInfo): Swift.Bool;
    /**
     * Provides an opportunity to perform an action after the system disconnects the initiator.
     * @paramLabel _
     */
    initiatorDisconnected<MIDICIProfileResponderDelegate>(param1: Foundation.NSNumber): void;
    /**
     * Provides an opportunity to perform an action before the system sets the profile.
     * @paramLabel _
     * @paramLabel onChannel
     * @paramLabel enabled
     */
    willSetProfile<MIDICIProfileResponderDelegate>(param1: CoreMIDI.MIDICIProfile, onChannel: Swift.UInt8, enabled: Swift.Bool): Swift.Bool;
    /**
     * Processes MIDI data for a profile and channel.
     * @paramLabel for
     * @paramLabel onChannel
     * @paramLabel data
     */
    handleData<MIDICIProfileResponderDelegate>(_for: CoreMIDI.MIDICIProfile, onChannel: Swift.UInt8, data: Foundation.Data): void;
}