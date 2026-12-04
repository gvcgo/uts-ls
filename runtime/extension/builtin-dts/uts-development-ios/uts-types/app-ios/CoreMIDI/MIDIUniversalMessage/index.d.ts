export * from "./__Unnamed_union___Anonymous_field3"

import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export class MIDIUniversalMessage{
    constructor();
    /**
     * @paramLabel type
     * @paramLabel group
     * @paramLabel reserved
     * @paramLabel _
     */
    constructor(type: CoreMIDI.MIDIMessageType, group: Swift.UInt8, reserved: [Swift.UInt8, Swift.UInt8, Swift.UInt8], param4: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3);
    utility: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_utility
    system: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_system
    channelVoice1: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice1
    sysEx: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_sysEx
    channelVoice2: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2
    data128: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_data128
    unknown: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_unknown
}