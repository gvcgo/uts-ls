import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIEventPacket{
    export class WordCollection{
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.UnsafePointer<CoreMIDI.MIDIEventPacket>);
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.UnsafePointer<CoreMIDI.MIDIEventPacket>);
        count: Swift.Int
        startIndex: Swift.Int
        endIndex: Swift.Int
    }
}