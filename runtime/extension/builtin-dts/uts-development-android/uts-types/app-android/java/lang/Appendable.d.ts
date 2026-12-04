import CharSequence from '../../java/lang/CharSequence';
import Class from '../../java/lang/Class';
export default interface Appendable {
    append(param0: CharSequence): Appendable;
    append(param0: string): Appendable;
    append(param0: CharSequence, param1: number, param2: number): Appendable;
}
