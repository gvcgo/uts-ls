/**
 * Values that represent the current state of a central manager object.
 */
export enum CBCentralManagerState{
    unknown,
    resetting,
    unsupported,
    unauthorized,
    poweredOff,
    poweredOn,
}