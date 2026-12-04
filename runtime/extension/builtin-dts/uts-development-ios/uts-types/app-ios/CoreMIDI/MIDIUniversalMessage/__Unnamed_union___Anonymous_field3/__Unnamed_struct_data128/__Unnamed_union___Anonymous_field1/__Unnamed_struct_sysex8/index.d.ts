import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIUniversalMessage{
    export namespace __Unnamed_union___Anonymous_field3{
        export namespace __Unnamed_struct_data128{
            export namespace __Unnamed_union___Anonymous_field1{
                export class __Unnamed_struct_sysex8{
                    constructor();
                    /**
                     * @paramLabel byteCount
                     * @paramLabel streamID
                     * @paramLabel data
                     * @paramLabel reserved
                     */
                    constructor(byteCount: Swift.UInt8, streamID: Swift.UInt8, data: [Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8], reserved: Swift.UInt8);
                }
            }
        }
    }
}