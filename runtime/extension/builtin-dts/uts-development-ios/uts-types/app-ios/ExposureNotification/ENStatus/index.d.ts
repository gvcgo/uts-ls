/**
 * A set of cases that represents the overall status of exposure notification on the system.
 */
export enum ENStatus{
    unknown,
    active,
    disabled,
    bluetoothOff,
    restricted,
    paused,
    unauthorized,
}