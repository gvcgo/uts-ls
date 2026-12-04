import Parcelable from '../../../android/os/Parcelable';
import Class from '../../../java/lang/Class';
export default interface StatefulAdapter {
    restoreState(param0: Parcelable): void;
    saveState(): Parcelable;
}
