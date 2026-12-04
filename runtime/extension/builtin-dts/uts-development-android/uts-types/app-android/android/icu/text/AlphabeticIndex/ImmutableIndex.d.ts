import CharSequence from '../../../../java/lang/CharSequence';
import Iterator from '../../../../java/util/Iterator';
import Bucket from '../../../../android/icu/text/AlphabeticIndex/Bucket';
import Class from '../../../../java/lang/Class';
import Iterable from '../../../../java/lang/Iterable';
export default class ImmutableIndex<V> implements Iterable {
    public static class: Class<ImmutableIndex<any>>;
    public getBucketIndex(param0: CharSequence): number;
    public iterator(): Iterator<any>;
    public getBucketCount(): number;
    public getBucket(param0: number): Bucket<any>;
}
