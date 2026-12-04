import Annotation from '../../../java/lang/annotation/Annotation';
import Class from '../../../java/lang/Class';
import { ElementType } from '../../../java/lang/annotation/ElementType';
export default interface Target extends Annotation {
    value(): ElementType[];
}
