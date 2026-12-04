/**
 * The types of state changes the system supports.
 */
export enum MIDINotificationMessageID{
    msgSetupChanged,
    msgObjectAdded,
    msgObjectRemoved,
    msgPropertyChanged,
    msgThruConnectionsChanged,
    msgSerialPortOwnerChanged,
    msgIOError,
}