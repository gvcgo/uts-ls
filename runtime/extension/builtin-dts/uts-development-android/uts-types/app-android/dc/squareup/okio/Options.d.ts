import ByteString from '../../../dc/squareup/okio/ByteString';
import AbstractList from '../../../java/util/AbstractList';
import Buffer from '../../../dc/squareup/okio/Buffer';
import RandomAccess from '../../../java/util/RandomAccess';
import List from '../../../java/util/List';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Options extends AbstractList implements RandomAccess {
    public static class: Class<Options>;
    public trie: number[];
    public byteStrings: ByteString[];
    public get(param0: number): ByteString;
    public size(): number;
    public get(param0: number): Object;
    public static of(param0: ByteString[]): Options;
}
