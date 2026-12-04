export * from "./__Unnamed_union___Anonymous_field3"

import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIUniversalMessage{
    export namespace __Unnamed_union___Anonymous_field3{
        export class __Unnamed_struct_channelVoice2{
            constructor();
            /**
             * @paramLabel status
             * @paramLabel channel
             * @paramLabel reserved
             * @paramLabel _
             */
            constructor(status: CoreMIDI.MIDICVStatus, channel: Swift.UInt8, reserved: [Swift.UInt8, Swift.UInt8, Swift.UInt8], param4: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3);
            note: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_note
            polyPressure: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_polyPressure
            controlChange: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_controlChange
            programChange: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_programChange
            channelPressure: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelPressure
            pitchBend: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_pitchBend
            perNoteController: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_perNoteController
            controller: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_controller
            perNotePitchBend: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_perNotePitchBend
            perNoteManagement: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_perNoteManagement
        }
    }
}