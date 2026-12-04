export * from "./__Unnamed_struct_unknown"
export * from "./__Unnamed_struct_data128"
export * from "./__Unnamed_struct_channelVoice2"
export * from "./__Unnamed_struct_sysEx"
export * from "./__Unnamed_struct_channelVoice1"
export * from "./__Unnamed_struct_system"
export * from "./__Unnamed_struct_utility"

import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIUniversalMessage{
    export class __Unnamed_union___Anonymous_field3{
        /**
         * @paramLabel utility
         */
        constructor(utility: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_utility);
        /**
         * @paramLabel system
         */
        constructor(system: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_system);
        /**
         * @paramLabel channelVoice1
         */
        constructor(channelVoice1: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice1);
        /**
         * @paramLabel sysEx
         */
        constructor(sysEx: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_sysEx);
        /**
         * @paramLabel channelVoice2
         */
        constructor(channelVoice2: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2);
        /**
         * @paramLabel data128
         */
        constructor(data128: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_data128);
        /**
         * @paramLabel unknown
         */
        constructor(unknown: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_unknown);
        constructor();
    }
}