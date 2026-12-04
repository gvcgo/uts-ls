import Iterator from '../../../../java/util/Iterator';
import { LabelType } from '../../../../android/icu/text/AlphabeticIndex/Bucket/LabelType';
import Class from '../../../../java/lang/Class';
import Iterable from '../../../../java/lang/Iterable';
export default class Bucket<V> implements Iterable {
    public static class: Class<Bucket<any>>;
    static LabelType: typeof LabelType;
    public toString(): string;
    public iterator(): Iterator<any>;
    public size(): number;
    public getLabelType(): LabelType;
    public getLabel(): string;
}
