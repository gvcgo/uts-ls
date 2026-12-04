import CollationKey from '../../java/text/CollationKey';
import CharacterIterator from '../../java/text/CharacterIterator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CollationElementIterator from '../../java/text/CollationElementIterator';
import Collator from '../../java/text/Collator';
export default class RuleBasedCollator extends Collator {
    public static class: Class<RuleBasedCollator>;
    public constructor(param0: string);
    public getRules(): string;
    public getCollationElementIterator(param0: string): CollationElementIterator;
    public getCollationKey(param0: string): CollationKey;
    public equals(param0: Object): boolean;
    public getCollationElementIterator(param0: CharacterIterator): CollationElementIterator;
    public compare(param0: Object, param1: Object): number;
    public clone(): Object;
    public equals(param0: string, param1: string): boolean;
    public hashCode(): number;
    public compare(param0: string, param1: string): number;
}
