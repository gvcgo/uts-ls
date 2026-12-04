import Annotation from '../java/lang/annotation/Annotation';
import Class from '../java/lang/Class';
export default interface SinceKotlin extends Annotation {
    version(): string;
}
