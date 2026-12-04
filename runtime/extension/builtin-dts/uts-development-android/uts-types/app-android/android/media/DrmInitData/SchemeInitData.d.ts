import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import UUID from '../../../java/util/UUID';
export default class SchemeInitData {
    public static class: Class<SchemeInitData>;
    public uuid: UUID;
    public mimeType: string;
    public data: number[];
    public static UUID_NIL: UUID;
    public constructor(param0: UUID, param1: string, param2: number[]);
    public equals(param0: Object): boolean;
    public hashCode(): number;
}
