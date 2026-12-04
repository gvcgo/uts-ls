export * from "./Iterator"

import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIEventPacket{
    export class WordSequence{
        makeIterator(): CoreMIDI.MIDIEventPacket.WordSequence.Iterator;
        count: Swift.Int
    }
}