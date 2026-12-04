import Loader from '../../../android/content/Loader';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface OnLoadCompleteListener<D> {
    onLoadComplete(param0: Loader<any>, param1: Object): void;
}
