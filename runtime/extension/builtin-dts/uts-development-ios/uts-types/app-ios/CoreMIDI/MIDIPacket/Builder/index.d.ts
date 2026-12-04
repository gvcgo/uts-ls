import * as CoreMIDI from 'CoreMIDI';
import * as Swift from 'Swift';

export namespace MIDIPacket{
    export class Builder{
        capacity: Swift.Int
        /**
         * @paramLabel maximumNumberMIDIBytes
         */
        constructor(maximumNumberMIDIBytes: Swift.Int);
        count: Swift.Int
        timeStamp: Swift.Int
        /**
         * @paramLabel _
         */
        append(param1: Swift.UInt8[]): void;
        /**
         * @paramLabel _
         */
        withUnsafePointer<Result>(param1: (param0: (Swift.UnsafePointer<CoreMIDI.MIDIPacket>))=> Result): Result;
        /**
         * @paramLabel _
         */
        withUnsafeMutableMIDIPacketPointer<Result>(param1: (param0: (CoreMIDI.UnsafeMutableMIDIPacketPointer))=> Result): Result;
    }
}