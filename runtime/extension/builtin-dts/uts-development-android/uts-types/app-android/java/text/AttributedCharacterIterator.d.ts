import CharacterIterator from '../../java/text/CharacterIterator';
import Map from '../../java/util/Map';
import Attribute from '../../java/text/AttributedCharacterIterator/Attribute';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface AttributedCharacterIterator extends CharacterIterator {
    static Attribute: typeof Attribute;
    getAttributes(): Map<any, any>;
    getAllAttributeKeys(): Set<any>;
    getRunLimit(param0: Set<any>): number;
    getRunStart(param0: Set<any>): number;
    getRunLimit(): number;
    getRunLimit(param0: Attribute): number;
    getAttribute(param0: Attribute): Object;
    getRunStart(): number;
    getRunStart(param0: Attribute): number;
}
