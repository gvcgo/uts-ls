import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default interface Creator<T> {
    newArray(param0: number): Object[];
    createFromParcel(param0: Parcel): Object;
}
