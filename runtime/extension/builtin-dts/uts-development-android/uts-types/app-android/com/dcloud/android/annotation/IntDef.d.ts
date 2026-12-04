import Annotation from '../../../../java/lang/annotation/Annotation';
import Class from '../../../../java/lang/Class';
export default interface IntDef extends Annotation {
    flag(): boolean;
    value(): number[];
}
