import List from '../../../../../java/util/List';
import Date from '../../../../../java/util/Date';
import DateType from '../../../../../com/google/gson/internal/bind/DefaultDateTypeAdapter/DateType';
import 1 from '../../../../../com/google/gson/internal/bind/DefaultDateTypeAdapter/1';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import JsonWriter from '../../../../../com/google/gson/stream/JsonWriter';
import JsonReader from '../../../../../com/google/gson/stream/JsonReader';
import TypeAdapter from '../../../../../com/google/gson/TypeAdapter';
export default class DefaultDateTypeAdapter<T> extends TypeAdapter {
    public static class: Class<DefaultDateTypeAdapter<any>>;
    static DateType: typeof DateType;
    public constructor(param0: DateType<any>, param1: number, param2: any);
    public constructor(param0: DateType<any>, param1: number, param2: number, param3: any);
    public constructor(param0: DateType<any>, param1: string, param2: any);
    public toString(): string;
    public read(param0: JsonReader): Object;
    public write(param0: JsonWriter, param1: Object): void;
    public write(param0: JsonWriter, param1: Date): void;
    public read(param0: JsonReader): Date;
}
