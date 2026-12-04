export namespace AVMIDIMetaEvent{
    /**
     * Constants that represent the types of meta events.
     */
    export enum EventType{
        sequenceNumber,
        text,
        copyright,
        trackName,
        instrument,
        lyric,
        marker,
        cuePoint,
        midiChannel,
        midiPort,
        endOfTrack,
        tempo,
        smpteOffset,
        timeSignature,
        keySignature,
        proprietaryEvent,
    }
}