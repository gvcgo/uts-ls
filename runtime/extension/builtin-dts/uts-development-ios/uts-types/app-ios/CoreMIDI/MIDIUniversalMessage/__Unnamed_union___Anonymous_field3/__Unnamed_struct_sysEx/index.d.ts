import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIUniversalMessage{
    export namespace __Unnamed_union___Anonymous_field3{
        export class __Unnamed_struct_sysEx{
            constructor();
            /**
             * @paramLabel status
             * @paramLabel channel
             * @paramLabel data
             * @paramLabel reserved
             */
            constructor(status: CoreMIDI.MIDISysExStatus, channel: Swift.UInt8, data: [Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8], reserved: Swift.UInt8);
        }
    }
}