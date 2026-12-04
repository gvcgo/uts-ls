import Annotation from '../../java/lang/annotation/Annotation';
import Class from '../../java/lang/Class';
export default interface TargetApi extends Annotation {
    value(): number;
}
