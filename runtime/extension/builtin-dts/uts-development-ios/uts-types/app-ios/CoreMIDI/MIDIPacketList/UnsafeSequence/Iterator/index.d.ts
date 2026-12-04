import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIPacketList{
    export namespace UnsafeSequence{
        export class Iterator{
            /**
             * @paramLabel _
             */
            constructor(param1: CoreMIDI.MIDIPacketList.UnsafeSequence);
            next(): Swift.UnsafePointer<CoreMIDI.MIDIPacket>;
        }
    }
}