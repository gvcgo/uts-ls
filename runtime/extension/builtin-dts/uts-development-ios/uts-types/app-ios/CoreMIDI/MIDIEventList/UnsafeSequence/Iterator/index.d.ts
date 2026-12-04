import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIEventList{
    export namespace UnsafeSequence{
        export class Iterator{
            /**
             * @paramLabel _
             */
            constructor(param1: CoreMIDI.MIDIEventList.UnsafeSequence);
            next(): Swift.UnsafePointer<CoreMIDI.MIDIEventPacket>;
        }
    }
}