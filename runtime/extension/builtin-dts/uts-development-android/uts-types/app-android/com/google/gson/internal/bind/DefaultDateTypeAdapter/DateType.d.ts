import DefaultDateTypeAdapter from '../../../../../../com/google/gson/internal/bind/DefaultDateTypeAdapter';
import Date from '../../../../../../java/util/Date';
import Class from '../../../../../../java/lang/Class';
import TypeAdapterFactory from '../../../../../../com/google/gson/TypeAdapterFactory';
export default class DateType<T> {
    public static class: Class<DateType<any>>;
    public static DATE: DateType<any>;
    protected constructor(param0: Class<any>);
    public createAdapterFactory(param0: number): TypeAdapterFactory;
    public createDefaultsAdapterFactory(): TypeAdapterFactory;
    public createAdapterFactory(param0: number, param1: number): TypeAdapterFactory;
    protected deserialize(param0: Date): Date;
    public createAdapterFactory(param0: string): TypeAdapterFactory;
}
