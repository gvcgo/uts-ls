import Class from '../../../../java/lang/Class';
export default interface DisplayListener {
    onDisplayChanged(param0: number): void;
    onDisplayAdded(param0: number): void;
    onDisplayRemoved(param0: number): void;
}
