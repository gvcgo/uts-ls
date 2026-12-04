import Annotation from '../../java/lang/annotation/Annotation';
import Class from '../../java/lang/Class';
export default interface ParcelField extends Annotation {
    value(): number;
    defaultValue(): string;
}
