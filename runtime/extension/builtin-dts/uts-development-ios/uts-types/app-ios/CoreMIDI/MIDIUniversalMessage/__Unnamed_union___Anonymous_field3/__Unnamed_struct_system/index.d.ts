export * from "./__Unnamed_union___Anonymous_field1"

import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIUniversalMessage{
    export namespace __Unnamed_union___Anonymous_field3{
        export class __Unnamed_struct_system{
            constructor();
            /**
             * @paramLabel status
             * @paramLabel _
             */
            constructor(status: CoreMIDI.MIDISystemStatus, param2: CoreMIDI.MIDIUniversalMessage.__Unnamed_union___Anonymous_field3.__Unnamed_struct_system.__Unnamed_union___Anonymous_field1);
            timeCode: Swift.UInt8
            songPositionPointer: Swift.UInt16
            songSelect: Swift.UInt8
        }
    }
}