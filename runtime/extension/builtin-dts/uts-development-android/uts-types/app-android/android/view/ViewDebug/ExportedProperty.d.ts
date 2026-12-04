import IntToString from '../../../android/view/ViewDebug/IntToString';
import Annotation from '../../../java/lang/annotation/Annotation';
import Class from '../../../java/lang/Class';
import FlagToString from '../../../android/view/ViewDebug/FlagToString';
export default interface ExportedProperty extends Annotation {
    indexMapping(): IntToString[];
    deepExport(): boolean;
    prefix(): string;
    flagMapping(): FlagToString[];
    category(): string;
    mapping(): IntToString[];
    resolveId(): boolean;
    hasAdjacentMapping(): boolean;
    formatToHexString(): boolean;
}
