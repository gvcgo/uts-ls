/**
 * MIDI System Exclusive (SysEx) types.
 */
export enum MIDISysExStatus{
    complete,
    start,
    continue,
    end,
    mixedDataSetHeader,
    mixedDataSetPayload,
}