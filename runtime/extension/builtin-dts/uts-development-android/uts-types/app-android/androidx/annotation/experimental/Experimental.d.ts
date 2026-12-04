import Annotation from '../../../java/lang/annotation/Annotation';
import Class from '../../../java/lang/Class';
import { Level } from '../../../androidx/annotation/experimental/Experimental/Level';
export default interface Experimental extends Annotation {
    static Level: typeof Level;
    level(): Level;
}
