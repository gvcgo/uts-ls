import ParcelFileDescriptor from '../../../android/os/ParcelFileDescriptor';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import File from '../../../java/io/File';
import Parcel from '../../../android/os/Parcel';
import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
import InputStream from '../../../java/io/InputStream';
export default class Entry implements Parcelable, Closeable {
    public static class: Class<Entry>;
    public static CREATOR: Creator<any>;
    public constructor(param0: string, param1: number, param2: number[], param3: number);
    public constructor(param0: string, param1: number, param2: File, param3: number);
    public constructor(param0: string, param1: number);
    public constructor(param0: string, param1: number, param2: string);
    public constructor(param0: string, param1: number, param2: ParcelFileDescriptor, param3: number);
    public close(): void;
    public getInputStream(): InputStream;
    public describeContents(): number;
    public getTimeMillis(): number;
    public getFlags(): number;
    public getText(param0: number): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getTag(): string;
}
