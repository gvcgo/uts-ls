import Parcelable from '../../android/os/Parcelable';
import Class from '../../java/lang/Class';
export default interface ParcelableSpan extends Parcelable {
    getSpanTypeId(): number;
}
