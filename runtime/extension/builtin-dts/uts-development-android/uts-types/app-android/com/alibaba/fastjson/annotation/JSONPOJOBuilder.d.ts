import Annotation from '../../../../java/lang/annotation/Annotation';
import Class from '../../../../java/lang/Class';
export default interface JSONPOJOBuilder extends Annotation {
    buildMethod(): string;
    withPrefix(): string;
}
