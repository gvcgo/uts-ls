import * as CoreMIDI from 'CoreMIDI';
import * as Swift from 'Swift';

export class UnsafeMutableMIDIPacketListPointer{
    listSizeInBytes: Swift.Int
    lastPacket: Swift.UnsafeMutablePointer<CoreMIDI.MIDIPacket>
    /**
     * @paramLabel _
     * @paramLabel byteSize
     */
    constructor(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDIPacketList>, byteSize: Swift.Int);
    /**
     * @paramLabel _
     * @paramLabel byteSize
     */
    constructor(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDIPacketList>, byteSize: Swift.Int);
    count: Swift.Int
    clear(): void;
    /**
     * @paramLabel timestamp
     * @paramLabel data
     */
    append(timestamp: Swift.UInt64, data: Swift.UInt8[]): Swift.UnsafePointer<CoreMIDI.MIDIPacket>;
    makeIterator(): CoreMIDI.MIDIPacketList.UnsafeSequence.Iterator;
}