import Rect from '../../../android/graphics/Rect';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import SurfaceControl from '../../../android/view/SurfaceControl';
import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
export default class Transaction implements Closeable, Parcelable {
    public static class: Class<Transaction>;
    public static CREATOR: Creator<any>;
    public constructor();
    public setVisibility(param0: SurfaceControl, param1: boolean): Transaction;
    public merge(param0: Transaction): Transaction;
    public apply(): void;
    public reparent(param0: SurfaceControl, param1: SurfaceControl): Transaction;
    public setLayer(param0: SurfaceControl, param1: number): Transaction;
    public setAlpha(param0: SurfaceControl, param1: number): Transaction;
    public close(): void;
    public setFrameRate(param0: SurfaceControl, param1: number, param2: number, param3: number): Transaction;
    public describeContents(): number;
    public setBufferSize(param0: SurfaceControl, param1: number, param2: number): Transaction;
    public setFrameRate(param0: SurfaceControl, param1: number, param2: number): Transaction;
    public setGeometry(param0: SurfaceControl, param1: Rect, param2: Rect, param3: number): Transaction;
    public writeToParcel(param0: Parcel, param1: number): void;
}
