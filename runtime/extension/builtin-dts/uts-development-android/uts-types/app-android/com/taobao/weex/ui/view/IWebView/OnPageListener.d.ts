import Class from '../../../../../../java/lang/Class';
export default interface OnPageListener {
    onPageFinish(param0: string, param1: boolean, param2: boolean): void;
    onPageStart(param0: string): void;
    onReceivedTitle(param0: string): void;
}
