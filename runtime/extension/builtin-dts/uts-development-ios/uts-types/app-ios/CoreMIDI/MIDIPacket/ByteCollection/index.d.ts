import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIPacket{
    export class ByteCollection{
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.UnsafePointer<CoreMIDI.MIDIPacket>);
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.UnsafePointer<CoreMIDI.MIDIPacket>);
        count: Swift.Int
        startIndex: Swift.Int
        endIndex: Swift.Int
    }
}