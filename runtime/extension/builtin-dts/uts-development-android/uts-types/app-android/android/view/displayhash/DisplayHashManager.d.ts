import VerifiedDisplayHash from '../../../android/view/displayhash/VerifiedDisplayHash';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
import DisplayHash from '../../../android/view/displayhash/DisplayHash';
export default class DisplayHashManager {
    public static class: Class<DisplayHashManager>;
    public constructor();
    public verifyDisplayHash(param0: DisplayHash): VerifiedDisplayHash;
    public getSupportedHashAlgorithms(): Set<any>;
}
