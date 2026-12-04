import Parcelable from '../../android/os/Parcelable';
import BluetoothGattCharacteristic from '../../android/bluetooth/BluetoothGattCharacteristic';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import UUID from '../../java/util/UUID';
import Parcel from '../../android/os/Parcel';
export default class BluetoothGattDescriptor implements Parcelable {
    public static class: Class<BluetoothGattDescriptor>;
    public static DISABLE_NOTIFICATION_VALUE: number[];
    public static ENABLE_INDICATION_VALUE: number[];
    public static PERMISSION_WRITE: number;
    public static PERMISSION_WRITE_ENCRYPTED: number;
    public static CREATOR: Creator<any>;
    public static PERMISSION_WRITE_SIGNED: number;
    public static PERMISSION_READ_ENCRYPTED_MITM: number;
    public static PERMISSION_READ_ENCRYPTED: number;
    public static PERMISSION_READ: number;
    public static ENABLE_NOTIFICATION_VALUE: number[];
    public static PERMISSION_WRITE_SIGNED_MITM: number;
    public static PERMISSION_WRITE_ENCRYPTED_MITM: number;
    public constructor(param0: UUID, param1: number);
    public describeContents(): number;
    public getCharacteristic(): BluetoothGattCharacteristic;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getPermissions(): number;
    public getUuid(): UUID;
    public getValue(): number[];
    public setValue(param0: number[]): boolean;
}
