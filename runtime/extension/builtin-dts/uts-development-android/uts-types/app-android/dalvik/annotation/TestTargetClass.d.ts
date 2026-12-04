import Annotation from '../../java/lang/annotation/Annotation';
import Class from '../../java/lang/Class';
export default interface TestTargetClass extends Annotation {
    value(): Class<any>;
}
