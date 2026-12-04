/**
 * MIDI status types.
 */
export enum MIDICVStatus{
    noteOff,
    noteOn,
    polyPressure,
    controlChange,
    programChange,
    channelPressure,
    pitchBend,
    registeredPNC,
    assignablePNC,
    registeredControl,
    assignableControl,
    relRegisteredControl,
    relAssignableControl,
    perNotePitchBend,
    perNoteMgmt,
}