import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIPacketList{
    export class Builder{
        /**
         * @paramLabel byteSize
         */
        constructor(byteSize: Swift.Int);
        /**
         * @paramLabel timestamp
         * @paramLabel data
         */
        append(timestamp: Swift.UInt64, data: Swift.UInt8[]): Swift.UnsafePointer<CoreMIDI.MIDIPacket>;
        clear(): void;
        count: Swift.Int
        /**
         * @paramLabel _
         */
        withUnsafePointer<Result>(param1: (param0: (Swift.UnsafePointer<CoreMIDI.MIDIPacketList>))=> Result): Result;
        /**
         * @paramLabel _
         */
        withUnsafeMutableMIDIPacketListPointer<Result>(param1: (param0: (CoreMIDI.UnsafeMutableMIDIPacketListPointer))=> Result): Result;
    }
}