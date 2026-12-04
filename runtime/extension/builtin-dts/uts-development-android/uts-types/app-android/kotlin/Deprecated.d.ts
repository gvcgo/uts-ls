import ReplaceWith from '../kotlin/ReplaceWith';
import { DeprecationLevel } from '../kotlin/DeprecationLevel';
import Annotation from '../java/lang/annotation/Annotation';
import Class from '../java/lang/Class';
export default interface Deprecated extends Annotation {
    level(): DeprecationLevel;
    replaceWith(): ReplaceWith;
    message(): string;
}
