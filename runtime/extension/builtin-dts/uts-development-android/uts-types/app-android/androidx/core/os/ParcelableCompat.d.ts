import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import ParcelableCompatCreatorCallbacks from '../../../androidx/core/os/ParcelableCompatCreatorCallbacks';
export default class ParcelableCompat {
    public static class: Class<ParcelableCompat>;
    public static newCreator<T>(param0: ParcelableCompatCreatorCallbacks<any, any>): Creator<any>;
}
