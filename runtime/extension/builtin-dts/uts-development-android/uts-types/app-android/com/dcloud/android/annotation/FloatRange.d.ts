import Annotation from '../../../../java/lang/annotation/Annotation';
import Class from '../../../../java/lang/Class';
export default interface FloatRange extends Annotation {
    to(): number;
    toInclusive(): boolean;
    from(): number;
    fromInclusive(): boolean;
}
