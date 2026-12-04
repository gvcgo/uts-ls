import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIPacket{
    export namespace ByteSequence{
        export class Iterator{
            /**
             * @paramLabel _
             */
            constructor(param1: CoreMIDI.MIDIPacket.ByteSequence);
            next(): Swift.UInt8;
        }
    }
}