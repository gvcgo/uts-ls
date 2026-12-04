export * from "./Iterator"

import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIPacket{
    export class ByteSequence{
        makeIterator(): CoreMIDI.MIDIPacket.ByteSequence.Iterator;
        count: Swift.Int
    }
}