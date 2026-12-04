import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIUniversalMessage{
    export namespace __Unnamed_union___Anonymous_field3{
        export namespace __Unnamed_struct_channelVoice2{
            export namespace __Unnamed_union___Anonymous_field3{
                export class __Unnamed_struct_perNotePitchBend{
                    constructor();
                    /**
                     * @paramLabel noteNumber
                     * @paramLabel reserved
                     * @paramLabel bend
                     */
                    constructor(noteNumber: Swift.UInt8, reserved: Swift.UInt8, bend: Swift.UInt32);
                }
            }
        }
    }
}