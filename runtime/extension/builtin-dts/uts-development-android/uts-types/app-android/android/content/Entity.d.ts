import Uri from '../../android/net/Uri';
import NamedContentValues from '../../android/content/Entity/NamedContentValues';
import Class from '../../java/lang/Class';
import ContentValues from '../../android/content/ContentValues';
import ArrayList from '../../java/util/ArrayList';
export default class Entity {
    public static class: Class<Entity>;
    static NamedContentValues: typeof NamedContentValues;
    public constructor(param0: ContentValues);
    public getEntityValues(): ContentValues;
    public addSubValue(param0: Uri, param1: ContentValues): void;
    public toString(): string;
    public getSubValues(): ArrayList<any>;
}
