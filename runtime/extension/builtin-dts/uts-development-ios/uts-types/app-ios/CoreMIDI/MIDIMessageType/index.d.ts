/**
 * Supported MIDI message types.
 */
export enum MIDIMessageType{
    utility,
    system,
    channelVoice1,
    sysEx,
    channelVoice2,
    data128,
    unknownF,
}