/**
 * The possible states of a Core Bluetooth manager.
 */
export enum CBManagerState{
    unknown,
    resetting,
    unsupported,
    unauthorized,
    poweredOff,
    poweredOn,
}