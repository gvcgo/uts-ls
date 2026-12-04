import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIUniversalMessage{
    export namespace __Unnamed_union___Anonymous_field3{
        export namespace __Unnamed_struct_channelVoice2{
            export namespace __Unnamed_union___Anonymous_field3{
                export class __Unnamed_struct_note{
                    constructor();
                    /**
                     * @paramLabel number
                     * @paramLabel attributeType
                     * @paramLabel velocity
                     * @paramLabel attribute
                     */
                    constructor(_number: Swift.UInt8, attributeType: CoreMIDI.MIDINoteAttribute, velocity: Swift.UInt16, attribute: Swift.UInt16);
                }
            }
        }
    }
}