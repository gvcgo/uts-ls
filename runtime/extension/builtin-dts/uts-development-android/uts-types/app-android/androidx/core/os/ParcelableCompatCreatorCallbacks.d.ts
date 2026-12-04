import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ClassLoader from '../../../java/lang/ClassLoader';
import Parcel from '../../../android/os/Parcel';
export default interface ParcelableCompatCreatorCallbacks<T, T> {
    newArray(param0: number): Object[];
    createFromParcel(param0: Parcel, param1: ClassLoader): Object;
}
