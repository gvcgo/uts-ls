/**
 * MIDI System status types.
 */
export enum MIDISystemStatus{
    statusStartOfExclusive,
    statusEndOfExclusive,
    statusMTC,
    statusSongPosPointer,
    statusSongSelect,
    statusTuneRequest,
    statusTimingClock,
    statusStart,
    statusContinue,
    statusStop,
    statusActiveSending,
    statusSystemReset,
}