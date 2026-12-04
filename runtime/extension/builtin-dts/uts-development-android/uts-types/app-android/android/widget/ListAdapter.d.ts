import Adapter from '../../android/widget/Adapter';
import Class from '../../java/lang/Class';
export default interface ListAdapter extends Adapter {
    areAllItemsEnabled(): boolean;
    isEnabled(param0: number): boolean;
}
