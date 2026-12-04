import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIUniversalMessage{
    export namespace __Unnamed_union___Anonymous_field3{
        export namespace __Unnamed_struct_channelVoice2{
            export namespace __Unnamed_union___Anonymous_field3{
                export class __Unnamed_struct_programChange{
                    constructor();
                    /**
                     * @paramLabel options
                     * @paramLabel program
                     * @paramLabel reserved
                     * @paramLabel bank
                     */
                    constructor(options: CoreMIDI.MIDIProgramChangeOptions, program: Swift.UInt8, reserved: [Swift.UInt8, Swift.UInt8], bank: Swift.UInt16);
                }
            }
        }
    }
}