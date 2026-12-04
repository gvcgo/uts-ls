import Annotation from '../java/lang/annotation/Annotation';
import Class from '../java/lang/Class';
export default interface DeprecatedSinceKotlin extends Annotation {
    hiddenSince(): string;
    errorSince(): string;
    warningSince(): string;
}
