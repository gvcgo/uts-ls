import Annotation from '../../../../java/lang/annotation/Annotation';
import Class from '../../../../java/lang/Class';
export default interface SerializedName extends Annotation {
    value(): string;
    alternate(): string[];
}
