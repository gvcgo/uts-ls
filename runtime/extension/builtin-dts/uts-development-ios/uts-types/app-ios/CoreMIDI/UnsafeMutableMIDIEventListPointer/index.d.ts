import * as CoreMIDI from 'CoreMIDI';
import * as Swift from 'Swift';

export class UnsafeMutableMIDIEventListPointer{
    listSizeInBytes: Swift.Int
    lastPacket: Swift.UnsafeMutablePointer<CoreMIDI.MIDIEventPacket>
    midiProtocol: CoreMIDI.MIDIProtocolID
    /**
     * @paramLabel _
     * @paramLabel wordSize
     * @paramLabel inProtocol
     */
    constructor(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDIEventList>, wordSize: Swift.Int, inProtocol: CoreMIDI.MIDIProtocolID);
    /**
     * @paramLabel _
     * @paramLabel wordSize
     */
    constructor(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDIEventList>, wordSize: Swift.Int);
    count: Swift.Int
    clear(): void;
    /**
     * @paramLabel timestamp
     * @paramLabel words
     */
    append(timestamp: Swift.UInt64, words: Swift.UInt32[]): Swift.UnsafePointer<CoreMIDI.MIDIEventPacket>;
    makeIterator(): CoreMIDI.MIDIEventList.UnsafeSequence.Iterator;
}