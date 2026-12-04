import Annotation from '../java/lang/annotation/Annotation';
import Class from '../java/lang/Class';
export default interface ReplaceWith extends Annotation {
    imports(): string[];
    expression(): string;
}
