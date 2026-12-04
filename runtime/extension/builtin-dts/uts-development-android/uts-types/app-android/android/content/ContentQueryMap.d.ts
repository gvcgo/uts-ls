import Handler from '../../android/os/Handler';
import Map from '../../java/util/Map';
import Class from '../../java/lang/Class';
import ContentValues from '../../android/content/ContentValues';
import Observable from '../../java/util/Observable';
import Cursor from '../../android/database/Cursor';
export default class ContentQueryMap extends Observable {
    public static class: Class<ContentQueryMap>;
    public constructor(param0: Cursor, param1: string, param2: boolean, param3: Handler);
    public setKeepUpdated(param0: boolean): void;
    protected finalize(): void;
    public requery(): void;
    public getRows(): Map<any, any>;
    public close(): void;
    public getValues(param0: string): ContentValues;
}
