export namespace GCDeviceBattery{
    /**
     * A state that indicates whether a device’s battery has power and is charging.
     */
    export enum State{
        unknown,
        discharging,
        charging,
        full,
    }
}