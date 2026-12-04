import Loader from '../../../android/content/Loader';
import Class from '../../../java/lang/Class';
export default interface OnLoadCanceledListener<D> {
    onLoadCanceled(param0: Loader<any>): void;
}
