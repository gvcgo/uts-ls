import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default interface X509Extension {
    getNonCriticalExtensionOIDs(): Set<any>;
    getExtensionValue(param0: string): number[];
    hasUnsupportedCriticalExtension(): boolean;
    getCriticalExtensionOIDs(): Set<any>;
}
