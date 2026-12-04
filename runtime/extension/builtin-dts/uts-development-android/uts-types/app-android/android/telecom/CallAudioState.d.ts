import BluetoothDevice from '../../android/bluetooth/BluetoothDevice';
import Parcelable from '../../android/os/Parcelable';
import Collection from '../../java/util/Collection';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class CallAudioState implements Parcelable {
    public static class: Class<CallAudioState>;
    public static CREATOR: Creator<any>;
    public static ROUTE_BLUETOOTH: number;
    public static ROUTE_EARPIECE: number;
    public static ROUTE_WIRED_OR_EARPIECE: number;
    public static ROUTE_SPEAKER: number;
    public static ROUTE_WIRED_HEADSET: number;
    public constructor(param0: boolean, param1: number, param2: number);
    public toString(): string;
    public isMuted(): boolean;
    public equals(param0: Object): boolean;
    public describeContents(): number;
    public getSupportedRouteMask(): number;
    public getRoute(): number;
    public getActiveBluetoothDevice(): BluetoothDevice;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getSupportedBluetoothDevices(): Collection<any>;
    public static audioRouteToString(param0: number): string;
}
