import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import UUID from '../../../../java/util/UUID';
export default class Descriptor {
    public static class: Class<Descriptor>;
    public uuid: UUID;
    public implementor: string;
    public name: string;
    public type: UUID;
    public connectMode: string;
    public constructor();
    public constructor(param0: string, param1: string, param2: string, param3: string, param4: string);
    public equals(param0: Object): boolean;
    public hashCode(): number;
}
