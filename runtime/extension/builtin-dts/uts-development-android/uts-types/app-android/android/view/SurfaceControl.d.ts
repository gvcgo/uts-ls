import Transaction from '../../android/view/SurfaceControl/Transaction';
import Parcelable from '../../android/os/Parcelable';
import Builder from '../../android/view/SurfaceControl/Builder';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class SurfaceControl implements Parcelable {
    public static class: Class<SurfaceControl>;
    public static CREATOR: Creator<any>;
    static Transaction: typeof Transaction;
    static Builder: typeof Builder;
    public constructor();
    public isValid(): boolean;
    public toString(): string;
    protected finalize(): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public release(): void;
    public describeContents(): number;
    public readFromParcel(param0: Parcel): void;
}
