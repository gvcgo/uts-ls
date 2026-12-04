import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
export default interface OnActivityResultListener {
    onActivityResult(param0: number, param1: number, param2: Intent): boolean;
}
