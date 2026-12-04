import { AnnotationTarget } from '../../kotlin/annotation/AnnotationTarget';
import Annotation from '../../java/lang/annotation/Annotation';
import Class from '../../java/lang/Class';
export default interface Target extends Annotation {
    allowedTargets(): AnnotationTarget[];
}
