import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIEventList{
    export class Builder{
        /**
         * @paramLabel inProtocol
         * @paramLabel wordSize
         */
        constructor(inProtocol: CoreMIDI.MIDIProtocolID, wordSize: Swift.Int);
        /**
         * @paramLabel timestamp
         * @paramLabel words
         */
        append(timestamp: Swift.UInt64, words: Swift.UInt32[]): Swift.UnsafePointer<CoreMIDI.MIDIEventPacket>;
        clear(): void;
        count: Swift.Int
        /**
         * @paramLabel _
         */
        withUnsafePointer<Result>(param1: (param0: (Swift.UnsafePointer<CoreMIDI.MIDIEventList>))=> Result): Result;
        /**
         * @paramLabel _
         */
        withUnsafeMutableMIDIEventListPointer<Result>(param1: (param0: (CoreMIDI.UnsafeMutableMIDIEventListPointer))=> Result): Result;
    }
}