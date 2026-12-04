export * from "./__Unnamed_struct_controlChange"
export * from "./__Unnamed_struct_polyPressure"
export * from "./__Unnamed_struct_note"

import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIUniversalMessage{
    export namespace __Unnamed_union___Anonymous_field3{
        export namespace __Unnamed_struct_channelVoice1{
            export class __Unnamed_union___Anonymous_field3{
                /**
                 * @paramLabel note
                 */
                constructor(note: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice1.__Unnamed_union___Anonymous_field3.__Unnamed_struct_note);
                /**
                 * @paramLabel polyPressure
                 */
                constructor(polyPressure: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice1.__Unnamed_union___Anonymous_field3.__Unnamed_struct_polyPressure);
                /**
                 * @paramLabel controlChange
                 */
                constructor(controlChange: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_channelVoice1.__Unnamed_union___Anonymous_field3.__Unnamed_struct_controlChange);
                /**
                 * @paramLabel program
                 */
                constructor(program: Swift.UInt8);
                /**
                 * @paramLabel channelPressure
                 */
                constructor(channelPressure: Swift.UInt8);
                /**
                 * @paramLabel pitchBend
                 */
                constructor(pitchBend: Swift.UInt16);
                constructor();
            }
        }
    }
}