import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export class UnsafeMutableMIDIEventPacketPointer{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDIEventPacket>);
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDIEventPacket>);
    count: Swift.Int
    timeStamp: Swift.Int
    startIndex: Swift.Int
    endIndex: Swift.Int
    makeIterator(): CoreMIDI.MIDIEventPacket.WordSequence.Iterator;
}