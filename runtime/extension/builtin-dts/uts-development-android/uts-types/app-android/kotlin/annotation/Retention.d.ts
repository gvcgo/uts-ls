import { AnnotationRetention } from '../../kotlin/annotation/AnnotationRetention';
import Annotation from '../../java/lang/annotation/Annotation';
import Class from '../../java/lang/Class';
export default interface Retention extends Annotation {
    value(): AnnotationRetention;
}
