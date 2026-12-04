import Annotation from '../../../java/lang/annotation/Annotation';
import Class from '../../../java/lang/Class';
export default interface FlagToString extends Annotation {
    equals(): number;
    mask(): number;
    name(): string;
    outputIf(): boolean;
}
