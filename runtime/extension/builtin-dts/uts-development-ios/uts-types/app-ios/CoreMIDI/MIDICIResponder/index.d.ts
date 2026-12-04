import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';
import * as Foundation from 'Foundation';

/**
 * An object that responds to MIDI-CI inquiries from an initiator on behalf of a MIDI client, and handles profile and property exchange operations.
 */
export class MIDICIResponder extends ObjectiveC.NSObject{
    /**
     * An array of initiators.
     */
    initiators: Foundation.NSNumber[]
    /**
     * The profile delegate.
     */
    profileDelegate: CoreMIDI.MIDICIProfileResponderDelegate
    /**
     * The MIDI-CI device’s information.
     */
    deviceInfo: CoreMIDI.MIDICIDeviceInfo
    /**
     * Creates a new responder.
     * @paramLabel deviceInfo
     * @paramLabel profileDelegate
     * @paramLabel profileStates
     * @paramLabel supportProperties
     */
    constructor(deviceInfo: CoreMIDI.MIDICIDeviceInfo, profileDelegate: CoreMIDI.MIDICIProfileResponderDelegate, profileStates: CoreMIDI.MIDICIProfileState[], supportProperties: Swift.Bool);
    /**
     * Enables or disables a profile and notifies all connected initiators.
     * @paramLabel _
     * @paramLabel onChannel
     * @paramLabel isEnabled
     */
    notify(param1: CoreMIDI.MIDICIProfile, onChannel: Swift.UInt8, isEnabled: Swift.Bool): Swift.Bool;
    /**
     * Sends profile-specific data to all connected initiators.
     * @paramLabel _
     * @paramLabel onChannel
     * @paramLabel profileData
     */
    send(param1: CoreMIDI.MIDICIProfile, onChannel: Swift.UInt8, profileData: Foundation.Data): Swift.Bool;
    /**
     * Starts receiving initiator requests.
     */
    start(): Swift.Bool;
    /**
     * Stops receiving initiator requests and disconnects all connected initiators.
     */
    stop(): void;
}