import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export namespace ApplicationMusicPlayer{
    export namespace Queue{
        export class Entries{
            constructor();
            /**
             * @paramLabel into
             */
            hash(into: Swift.Hasher): void;
            makeIterator(): Swift.IndexingIterator;
            startIndex: Swift.Int
            endIndex: Swift.Int
            indices: Swift.Range<Swift.Int>
            /**
             * @paramLabel _
             * @paramLabel offsetBy
             */
            index(param1: Swift.Int, offsetBy: Swift.Int): Swift.Int;
            /**
             * @paramLabel _
             * @paramLabel offsetBy
             * @paramLabel limitedBy
             */
            index(param1: Swift.Int, offsetBy: Swift.Int, limitedBy: Swift.Int): Swift.Int;
            /**
             * @paramLabel after
             */
            index(after: Swift.Int): Swift.Int;
            /**
             * @paramLabel after
             */
            formIndex(after: Swift.Int): void;
            /**
             * @paramLabel from
             * @paramLabel to
             */
            distance(from: Swift.Int, to: Swift.Int): Swift.Int;
            /**
             * @paramLabel before
             */
            index(before: Swift.Int): Swift.Int;
            /**
             * @paramLabel before
             */
            formIndex(before: Swift.Int): void;
            /**
             * @paramLabel _
             * @paramLabel with
             */
            replaceSubrange<C>(param1: Swift.Range<Swift.Int>, _with: C): void;
            /**
             * @paramLabel arrayLiteral
             */
            constructor(arrayLiteral: MusicKit.MusicPlayer.Queue.Entry[]);
            hashValue: Swift.Int
        }
    }
}