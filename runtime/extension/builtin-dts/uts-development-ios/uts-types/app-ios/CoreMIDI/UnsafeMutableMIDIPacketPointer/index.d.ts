import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export class UnsafeMutableMIDIPacketPointer{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDIPacket>);
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDIPacket>);
    count: Swift.Int
    timeStamp: Swift.Int
    startIndex: Swift.Int
    endIndex: Swift.Int
    makeIterator(): CoreMIDI.MIDIPacket.ByteSequence.Iterator;
}