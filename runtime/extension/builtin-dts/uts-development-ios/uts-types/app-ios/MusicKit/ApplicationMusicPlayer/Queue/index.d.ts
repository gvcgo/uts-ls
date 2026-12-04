export * from "./Entries"

import * as Swift from 'Swift';
import * as S from 'S';
import * as MusicKit from 'MusicKit';

export namespace ApplicationMusicPlayer{
    export class Queue extends MusicKit.MusicPlayer.Queue{
        /**
         * @paramLabel for
         * @paramLabel startingAt
         */
        constructor<S, PlayableMusicItemType = S.Element>(_for: S, startingAt: S.Element);
        /**
         * @paramLabel _
         * @paramLabel startingAt
         */
        constructor<S>(param1: S, startingAt: S.Element);
        /**
         * @paramLabel arrayLiteral
         */
        constructor(arrayLiteral: MusicKit.PlayableMusicItem[]);
        entries: MusicKit.ApplicationMusicPlayer.Queue.Entries
    }
}