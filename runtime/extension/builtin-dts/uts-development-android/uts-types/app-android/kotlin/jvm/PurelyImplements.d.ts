import Annotation from '../../java/lang/annotation/Annotation';
import Class from '../../java/lang/Class';
export default interface PurelyImplements extends Annotation {
    value(): string;
}
