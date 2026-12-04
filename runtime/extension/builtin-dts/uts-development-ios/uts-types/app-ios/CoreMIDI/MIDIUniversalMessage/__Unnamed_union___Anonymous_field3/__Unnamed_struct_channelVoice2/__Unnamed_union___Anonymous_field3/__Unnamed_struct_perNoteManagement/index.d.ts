import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIUniversalMessage{
    export namespace __Unnamed_union___Anonymous_field3{
        export namespace __Unnamed_struct_channelVoice2{
            export namespace __Unnamed_union___Anonymous_field3{
                export class __Unnamed_struct_perNoteManagement{
                    constructor();
                    /**
                     * @paramLabel note
                     * @paramLabel options
                     * @paramLabel reserved
                     */
                    constructor(note: Swift.UInt8, options: CoreMIDI.MIDIPerNoteManagementOptions, reserved: [Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8]);
                }
            }
        }
    }
}