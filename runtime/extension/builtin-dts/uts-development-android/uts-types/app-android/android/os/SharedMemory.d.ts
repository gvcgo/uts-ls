import Parcelable from '../../android/os/Parcelable';
import Closeable from '../../java/io/Closeable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import ByteBuffer from '../../java/nio/ByteBuffer';
import Parcel from '../../android/os/Parcel';
export default class SharedMemory implements Parcelable, Closeable {
    public static class: Class<SharedMemory>;
    public static CREATOR: Creator<any>;
    public getSize(): number;
    public mapReadWrite(): ByteBuffer;
    public setProtect(param0: number): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public map(param0: number, param1: number, param2: number): ByteBuffer;
    public mapReadOnly(): ByteBuffer;
    public close(): void;
    public describeContents(): number;
    public static unmap(param0: ByteBuffer): void;
    public static create(param0: string, param1: number): SharedMemory;
}
