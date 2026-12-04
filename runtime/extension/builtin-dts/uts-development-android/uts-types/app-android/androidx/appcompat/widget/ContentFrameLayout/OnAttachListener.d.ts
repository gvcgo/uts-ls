import Class from '../../../../java/lang/Class';
export default interface OnAttachListener {
    onDetachedFromWindow(): void;
    onAttachedFromWindow(): void;
}
