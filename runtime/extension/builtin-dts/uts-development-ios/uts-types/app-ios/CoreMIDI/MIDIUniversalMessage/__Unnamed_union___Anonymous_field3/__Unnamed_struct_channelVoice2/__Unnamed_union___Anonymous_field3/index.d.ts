export * from "./__Unnamed_struct_perNoteManagement"
export * from "./__Unnamed_struct_perNotePitchBend"
export * from "./__Unnamed_struct_controller"
export * from "./__Unnamed_struct_perNoteController"
export * from "./__Unnamed_struct_pitchBend"
export * from "./__Unnamed_struct_channelPressure"
export * from "./__Unnamed_struct_programChange"
export * from "./__Unnamed_struct_controlChange"
export * from "./__Unnamed_struct_polyPressure"
export * from "./__Unnamed_struct_note"

import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIUniversalMessage{
    export namespace __Unnamed_union___Anonymous_field3{
        export namespace __Unnamed_struct_channelVoice2{
            export class __Unnamed_union___Anonymous_field3{
                /**
                 * @paramLabel note
                 */
                constructor(note: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_note);
                /**
                 * @paramLabel polyPressure
                 */
                constructor(polyPressure: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_polyPressure);
                /**
                 * @paramLabel controlChange
                 */
                constructor(controlChange: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_controlChange);
                /**
                 * @paramLabel programChange
                 */
                constructor(programChange: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_programChange);
                /**
                 * @paramLabel channelPressure
                 */
                constructor(channelPressure: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelPressure);
                /**
                 * @paramLabel pitchBend
                 */
                constructor(pitchBend: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_pitchBend);
                /**
                 * @paramLabel perNoteController
                 */
                constructor(perNoteController: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_perNoteController);
                /**
                 * @paramLabel controller
                 */
                constructor(controller: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_controller);
                /**
                 * @paramLabel perNotePitchBend
                 */
                constructor(perNotePitchBend: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_perNotePitchBend);
                /**
                 * @paramLabel perNoteManagement
                 */
                constructor(perNoteManagement: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice2.__Unnamed_union___Anonymous_field3.__Unnamed_struct_perNoteManagement);
                constructor();
            }
        }
    }
}