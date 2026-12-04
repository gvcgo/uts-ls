import Class from '../../../../../java/lang/Class';
export default interface OnImageSavedCallback {
    onSaveSucceed(param0: string): void;
    onSaveFailed(param0: string): void;
}
