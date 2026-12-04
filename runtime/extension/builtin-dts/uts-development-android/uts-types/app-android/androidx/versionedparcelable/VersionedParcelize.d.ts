import Annotation from '../../java/lang/annotation/Annotation';
import Class from '../../java/lang/Class';
export default interface VersionedParcelize extends Annotation {
    jetifyAs(): string;
    factory(): Class<any>;
    isCustom(): boolean;
    ignoreParcelables(): boolean;
    allowSerialization(): boolean;
    deprecatedIds(): number[];
}
