import OutputStream from '../../java/io/OutputStream';
import Cloneable from '../../java/lang/Cloneable';
import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import BaseBundle from '../../android/os/BaseBundle';
import InputStream from '../../java/io/InputStream';
export default class PersistableBundle extends BaseBundle implements Cloneable, Parcelable {
    public static class: Class<PersistableBundle>;
    public static CREATOR: Creator<any>;
    public static EMPTY: PersistableBundle;
    public constructor(param0: number);
    public constructor();
    public constructor(param0: PersistableBundle);
    public toString(): string;
    public writeToStream(param0: OutputStream): void;
    public deepCopy(): PersistableBundle;
    public describeContents(): number;
    public putPersistableBundle(param0: string, param1: PersistableBundle): void;
    public getPersistableBundle(param0: string): PersistableBundle;
    public clone(): Object;
    public writeToParcel(param0: Parcel, param1: number): void;
    public static readFromStream(param0: InputStream): PersistableBundle;
}
