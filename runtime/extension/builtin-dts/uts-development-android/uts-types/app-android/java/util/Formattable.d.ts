import Class from '../../java/lang/Class';
import Formatter from '../../java/util/Formatter';
export default interface Formattable {
    formatTo(param0: Formatter, param1: number, param2: number, param3: number): void;
}
