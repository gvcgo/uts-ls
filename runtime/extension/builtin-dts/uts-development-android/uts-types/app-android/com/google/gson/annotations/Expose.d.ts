import Annotation from '../../../../java/lang/annotation/Annotation';
import Class from '../../../../java/lang/Class';
export default interface Expose extends Annotation {
    serialize(): boolean;
    deserialize(): boolean;
}
