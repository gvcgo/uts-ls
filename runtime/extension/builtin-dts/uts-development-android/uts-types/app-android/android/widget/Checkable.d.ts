import Class from '../../java/lang/Class';
export default interface Checkable {
    toggle(): void;
    isChecked(): boolean;
    setChecked(param0: boolean): void;
}
