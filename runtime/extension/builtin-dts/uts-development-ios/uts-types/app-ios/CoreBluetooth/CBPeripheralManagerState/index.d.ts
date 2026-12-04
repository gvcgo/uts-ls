/**
 * Values that represent the current state of the peripheral manager.
 */
export enum CBPeripheralManagerState{
    unknown,
    resetting,
    unsupported,
    unauthorized,
    poweredOff,
    poweredOn,
}