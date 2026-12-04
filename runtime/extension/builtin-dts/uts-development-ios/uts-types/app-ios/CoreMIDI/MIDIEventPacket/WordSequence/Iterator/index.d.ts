import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIEventPacket{
    export namespace WordSequence{
        export class Iterator{
            /**
             * @paramLabel _
             */
            constructor(param1: CoreMIDI.MIDIEventPacket.WordSequence);
            next(): Swift.UInt32;
        }
    }
}