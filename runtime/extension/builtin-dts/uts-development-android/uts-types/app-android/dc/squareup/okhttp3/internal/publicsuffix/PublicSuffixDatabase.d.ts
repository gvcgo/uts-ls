import CountDownLatch from '../../../../../java/util/concurrent/CountDownLatch';
import AtomicBoolean from '../../../../../java/util/concurrent/atomic/AtomicBoolean';
import Class from '../../../../../java/lang/Class';
export default class PublicSuffixDatabase {
    public static class: Class<PublicSuffixDatabase>;
    public static PUBLIC_SUFFIX_RESOURCE: string;
    public constructor();
    public getEffectiveTldPlusOne(param0: string): string;
    public setListBytes(param0: number[], param1: number[]): void;
    public static get(): PublicSuffixDatabase;
}
