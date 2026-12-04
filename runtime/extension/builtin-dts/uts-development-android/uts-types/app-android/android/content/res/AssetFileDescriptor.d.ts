import ParcelFileDescriptor from '../../../android/os/ParcelFileDescriptor';
import Bundle from '../../../android/os/Bundle';
import Parcelable from '../../../android/os/Parcelable';
import FileOutputStream from '../../../java/io/FileOutputStream';
import Creator from '../../../android/os/Parcelable/Creator';
import FileInputStream from '../../../java/io/FileInputStream';
import Parcel from '../../../android/os/Parcel';
import FileDescriptor from '../../../java/io/FileDescriptor';
import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
export default class AssetFileDescriptor implements Parcelable, Closeable {
    public static class: Class<AssetFileDescriptor>;
    public static CREATOR: Creator<any>;
    public static UNKNOWN_LENGTH: number;
    public constructor(param0: ParcelFileDescriptor, param1: number, param2: number);
    public constructor(param0: ParcelFileDescriptor, param1: number, param2: number, param3: Bundle);
    public toString(): string;
    public getDeclaredLength(): number;
    public getExtras(): Bundle;
    public createOutputStream(): FileOutputStream;
    public close(): void;
    public getStartOffset(): number;
    public describeContents(): number;
    public getFileDescriptor(): FileDescriptor;
    public getParcelFileDescriptor(): ParcelFileDescriptor;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getLength(): number;
    public createInputStream(): FileInputStream;
}
