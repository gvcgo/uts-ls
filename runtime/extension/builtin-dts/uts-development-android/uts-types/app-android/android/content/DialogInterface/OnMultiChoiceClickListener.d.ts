import Class from '../../../java/lang/Class';
import DialogInterface from '../../../android/content/DialogInterface';
export default interface OnMultiChoiceClickListener {
    onClick(param0: DialogInterface, param1: number, param2: boolean): void;
}
