import Annotation from '../../../../../../java/lang/annotation/Annotation';
import Class from '../../../../../../java/lang/Class';
export default interface FastJsonFilter extends Annotation {
    props(): string[];
    clazz(): Class<any>;
}
