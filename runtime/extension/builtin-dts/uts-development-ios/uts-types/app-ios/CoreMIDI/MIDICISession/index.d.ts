import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * An object that represents a MIDI-CI session.
 */
export class MIDICISession extends ObjectiveC.NSObject{
    /**
     * Creates a MIDI-CI session.
     * @paramLabel discoveredNode
     * @paramLabel dataReadyHandler
     * @paramLabel disconnectHandler
     */
    constructor(discoveredNode: CoreMIDI.MIDICIDiscoveredNode, dataReadyHandler: (param0: void)=> void, disconnectHandler: (param0: [CoreMIDI.MIDICISession, Error])=> void);
    /**
     * The MIDI destination with which the session is communicating.
     */
    midiDestination: Swift.UInt32
    /**
     * A Boolean value that indicates whether the entity supports the MIDI-CI profile’s capability.
     */
    supportsProfileCapability: Swift.Bool
    /**
     * A Boolean value that indicates whether the entity supports the MIDI-CI property exchange capability.
     */
    supportsPropertyCapability: Swift.Bool
    /**
     * Information about a MIDI-CI device.
     */
    deviceInfo: CoreMIDI.MIDICIDeviceInfo
    /**
     * The maximum size of System Exclusive (SysEx) messages.
     */
    maxSysExSize: Foundation.NSNumber
    /**
     * The maximum number of simultaneous property exchange requests, if supported.
     */
    maxPropertyRequests: Foundation.NSNumber
    /**
     * Returns the profile state for the specified MIDI channel number.
     * @paramLabel forChannel
     */
    profileState(forChannel: Swift.UInt8): CoreMIDI.MIDICIProfileState;
    /**
     * Performs an asynchronous request to enable a profile for a specific MIDI channel number.
     * @paramLabel _
     * @paramLabel onChannel
     */
    enable(param1: CoreMIDI.MIDICIProfile, onChannel: Swift.UInt8): void;
    /**
     * Performs an asynchronous request to disable a profile for a specific MIDI channel number.
     * @paramLabel _
     * @paramLabel onChannel
     */
    disableProfile(param1: CoreMIDI.MIDICIProfile, onChannel: Swift.UInt8): void;
    /**
     * Sends profile-specific data to the MIDI-CI session.
     * @paramLabel _
     * @paramLabel onChannel
     * @paramLabel profileData
     */
    send(param1: CoreMIDI.MIDICIProfile, onChannel: Swift.UInt8, profileData: Foundation.Data): Swift.Bool;
    /**
     * An optional block the system calls after it enables or disables a profile.
     */
    profileChangedCallback: (param0: [CoreMIDI.MIDICISession, Swift.UInt8, CoreMIDI.MIDICIProfile, Swift.Bool])=> void
    /**
     * An optional block the system calls when a device sends profile-specific data to the session.
     */
    profileSpecificDataHandler: (param0: [CoreMIDI.MIDICISession, Swift.UInt8, CoreMIDI.MIDICIProfile, Foundation.Data])=> void
}