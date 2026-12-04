import Bitmap from '../../../android/graphics/Bitmap';
import Class from '../../../java/lang/Class';
export default interface IconListener {
    onReceivedIcon(param0: string, param1: Bitmap): void;
}
