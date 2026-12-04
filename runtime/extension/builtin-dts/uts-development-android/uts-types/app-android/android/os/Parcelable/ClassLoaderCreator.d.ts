import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Creator from '../../../android/os/Parcelable/Creator';
import ClassLoader from '../../../java/lang/ClassLoader';
import Parcel from '../../../android/os/Parcel';
export default interface ClassLoaderCreator<T> extends Creator {
    createFromParcel(param0: Parcel, param1: ClassLoader): Object;
}
