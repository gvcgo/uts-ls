import Annotation from '../../../java/lang/annotation/Annotation';
import Class from '../../../java/lang/Class';
export default interface CapturedViewProperty extends Annotation {
    retrieveReturn(): boolean;
}
