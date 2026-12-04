import Spanned from '../../android/text/Spanned';
import Factory from '../../android/text/Spannable/Factory';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface Spannable extends Spanned {
    static Factory: typeof Factory;
    setSpan(param0: Object, param1: number, param2: number, param3: number): void;
    removeSpan(param0: Object): void;
}
