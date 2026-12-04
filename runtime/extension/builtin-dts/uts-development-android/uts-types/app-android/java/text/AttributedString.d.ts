import AttributedCharacterIterator from '../../java/text/AttributedCharacterIterator';
import Attribute from '../../java/text/AttributedCharacterIterator/Attribute';
import Map from '../../java/util/Map';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class AttributedString {
    public static class: Class<AttributedString>;
    public constructor(param0: AttributedCharacterIterator, param1: number, param2: number);
    public constructor(param0: AttributedCharacterIterator);
    public constructor(param0: string, param1: Map<any, any>);
    public constructor(param0: string);
    public constructor(param0: AttributedCharacterIterator, param1: number, param2: number, param3: Attribute[]);
    public getIterator(param0: Attribute[], param1: number, param2: number): AttributedCharacterIterator;
    public addAttributes(param0: Map<any, any>, param1: number, param2: number): void;
    public getIterator(): AttributedCharacterIterator;
    public addAttribute(param0: Attribute, param1: Object, param2: number, param3: number): void;
    public getIterator(param0: Attribute[]): AttributedCharacterIterator;
    public addAttribute(param0: Attribute, param1: Object): void;
}
