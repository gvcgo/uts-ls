import * as CoreMIDI from 'CoreMIDI';
import * as Swift from 'Swift';

export namespace MIDIEventPacket{
    export class Builder{
        capacity: Swift.Int
        /**
         * @paramLabel maximumNumberMIDIWords
         */
        constructor(maximumNumberMIDIWords: Swift.Int);
        count: Swift.Int
        timeStamp: Swift.Int
        /**
         * @paramLabel _
         */
        append(param1: Swift.UInt32[]): void;
        /**
         * @paramLabel _
         */
        withUnsafePointer<Result>(param1: (param0: (Swift.UnsafePointer<CoreMIDI.MIDIEventPacket>))=> Result): Result;
        /**
         * @paramLabel _
         */
        withUnsafeMutableMIDIEventPacketPointer<Result>(param1: (param0: (CoreMIDI.UnsafeMutableMIDIEventPacketPointer))=> Result): Result;
    }
}