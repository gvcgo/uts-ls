import Class from '../../../../../java/lang/Class';
export default interface OnGestureListener {
    onDrag(param0: number, param1: number): void;
    onScale(param0: number, param1: number, param2: number): void;
    onFling(param0: number, param1: number, param2: number, param3: number): void;
}
