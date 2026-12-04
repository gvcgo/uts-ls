import CharSequence from '../../java/lang/CharSequence';
import Class from '../../java/lang/Class';
export default interface GetChars extends CharSequence {
    getChars(param0: number, param1: number, param2: string[], param3: number): void;
}
