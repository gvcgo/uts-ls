import IOException from '../../../java/io/IOException';
import Class from '../../../java/lang/Class';
export default interface OnCloseListener {
    onClose(param0: IOException): void;
}
