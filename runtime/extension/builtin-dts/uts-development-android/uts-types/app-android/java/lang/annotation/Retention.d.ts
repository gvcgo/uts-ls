import Annotation from '../../../java/lang/annotation/Annotation';
import Class from '../../../java/lang/Class';
import { RetentionPolicy } from '../../../java/lang/annotation/RetentionPolicy';
export default interface Retention extends Annotation {
    value(): RetentionPolicy;
}
